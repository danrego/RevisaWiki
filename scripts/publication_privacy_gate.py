#!/usr/bin/env python3
"""Check an explicit publication tree without printing matched private values.

Default scope is git ls-files. --allowlist accepts a JSON list of relative paths
or an object with a files list/dictionary. Archives are inspected recursively.
Private additional literals can be supplied in a local JSON file with --denylist;
that file must stay outside the publication tree.
"""
import argparse, collections, gzip, hashlib, io, json, pathlib, re, subprocess, sys, zipfile

MAX_MEMBER=128*1024*1024
MAX_TOTAL=768*1024*1024
MAX_DEPTH=4
RULES={
 'private-home-path':re.compile(r'/(?:Users|home)/[^/\s"<>]+/|[A-Z]:[\\/]Users[\\/][^\\/\s"<>]+[\\/]',re.I),
 'private-workspace-id':re.compile(r'g-p-[a-f0-9]{20,}',re.I),
 'private-temporary-path':re.compile(r'/(?:private/)?var/folders/[A-Za-z0-9_/-]{8,}'),
 'local-file-url':re.compile(r'file:'+r'//[^\s"<>]+',re.I),
 'embedded-image':re.compile(r'data:image/[^;,]+;base64,[A-Za-z0-9+/=]{100,}',re.I),
 'github-private-image-link':re.compile(r'https?://(?:user-images\.githubusercontent\.com|private-user-images\.githubusercontent\.com|github\.com/user-attachments)/[^\s"<>]+',re.I),
 'secret-token':re.compile(r'(?:github_pat_[A-Za-z0-9_]{15,}|gh[pousr]_[A-Za-z0-9]{20,}|sk-[A-Za-z0-9]{20,}|-----BEGIN (?:RSA |OPENSSH |EC )?PRIVATE KEY-----|central'+r'authLoginToken=|Bearer\s+[A-Za-z0-9._-]{20,})'),
}
URL=re.compile(r'https?://[^\s"<>]+',re.I)
EMAIL_GRAMMAR=re.compile(r'\b[A-Za-z0-9.!#$%&*+/?^_`{|}~-]+@[A-Za-z0-9-]+(?:\.[A-Za-z0-9-]+)*\.(?:[A-Za-z]{2,63}|xn--[A-Za-z0-9-]{2,59})(?![A-Za-z0-9-])')
EMAIL_LOCAL_CHARS=frozenset('ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789.!#$%&*+/?^_`{|}~-')
EMAIL_DOMAIN_CHARS=frozenset('ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789.-')

def email_matches(text):
 # Locate actual separators first: a long address-free string is scanned once.
 # Keep the original grammar, Unicode word boundary, spans and nonoverlap rule.
 cursor=0
 for separator in re.finditer('@',text):
  at=separator.start()
  if at<cursor:continue
  left=at
  while left>cursor and text[left-1]in EMAIL_LOCAL_CHARS:left-=1
  start=left
  while start<at:
   before=text[start-1]if start else ''
   current=text[start]
   if bool(before and(before.isalnum()or before=='_'))!=(current.isalnum()or current=='_'):break
   start+=1
  if start==at:continue
  end=at+1
  while end<len(text)and text[end]in EMAIL_DOMAIN_CHARS:end+=1
  found=EMAIL_GRAMMAR.match(text,start,end)
  if found:
   cursor=found.end()
   yield found

class EmailReader:
 def finditer(self,text):return email_matches(text)
 def __getattr__(self,name):return getattr(EMAIL_GRAMMAR,name)

EMAIL=EmailReader()
# Exact reviewed public vendor bytes, with the same two original credit emails.
APPROVED_PUBLIC_CREDIT_FILES={
 'c28d1b9e6e83901da233beffb0524866165746e46c050a53467a40ae2fd13a6a':{
  '5803a8c7911909ffb80f687f0046a1cd22b007c3343a4414204f0cdea9fefee3',
  'a18c5e9bd1772123cb476f8c538c13c34e015a6ae730f7567fd569e8eb200ae3',
 }
}
# Reviewed public identifiers occur in immutable bibliographic source fields.
# Approval binds both the complete immutable article bytes and the exact token.
# A modified article or another email-like identifier still requires review.
APPROVED_PUBLIC_CITATION_IDENTIFIERS={
 '31ce4a8f12b22feb936ac0e64a3acc46a02026ddc53e5486cb97b0a60c07ba60':{
  'e286e60a87f20a0f6bd9988b63b612465b9b8c4230f97cb312e46c2b11b51001'
 },
 '8cac0ca1f3765a0e8153dc15da381cf08abe4844b59d9a4c06df4ba3847b0601':{
  'c761634a595538dc63bade052d18e2eeb123a13492be4fad238adceda66bb4ca'
 }
}
# Three declarations in immutable public site CSS contain a namespace-like tail.
# Bind the complete stylesheet and each declaration, not arbitrary CSS or names.
APPROVED_PUBLIC_CSS_PROPERTIES={
 'd1ec81ce22ecbfd63a3c8f85d8dba22553faf7a3227dcc9cc4b66901bd4917fb':{
  '748b28f0fa7be1410947496ce1c8527c76ae1a22ab298388ec0f986d4c880d33',
  '459e9e5d86a5befe4f08b087168f3901c418a993096b001dde6ddf6663ecca9b',
  '49e61808257d9d856d5cbec3c7714a4c40b3ec4721da689dfc9a1c512f6228e3'
 }
}
# Two JavaScript object-property fragments resemble wiki account destinations
# after whitespace formatting. Approval requires the entire reviewed runtime,
# its exact byte count and both exact fragment hashes, each occurring once.
APPROVED_RUNTIME_OBJECT_KEYS={
 '2d4e9facd84f75c8e4d1f43ce47e13c1d6ce285ce022d863c9d7f7986a5c9219':{'bytes': 2096985, 'tokens': {'91d9e76f01c6f79c6e51863de4ae799613ac1027ea4587fc51c69bc990d3249d': 1, 'ffbfe426853ca74b959ba5f96b1be6132490f940a72da0905aa2168df997775b': 1}},
 '7335250a35e09281b0e73ce50548060a51961864207954c8a628b16e7a99c2f7':{'bytes': 2096985, 'tokens': {'91d9e76f01c6f79c6e51863de4ae799613ac1027ea4587fc51c69bc990d3249d': 1, 'ffbfe426853ca74b959ba5f96b1be6132490f940a72da0905aa2168df997775b': 1}},
 'eaf16aa5b2dd376fd74a09174a1f7788134a84666b6d3aa0b38fb2ac10bef716':{'bytes': 2096985, 'tokens': {'91d9e76f01c6f79c6e51863de4ae799613ac1027ea4587fc51c69bc990d3249d': 1, 'ffbfe426853ca74b959ba5f96b1be6132490f940a72da0905aa2168df997775b': 1}},
 'bed183e151f6873ee7f78d514658febb0c6710c8b20750f5dd61a03e29e74e9d':{'bytes': 2094813, 'tokens': {'91d9e76f01c6f79c6e51863de4ae799613ac1027ea4587fc51c69bc990d3249d': 1, 'ffbfe426853ca74b959ba5f96b1be6132490f940a72da0905aa2168df997775b': 1}},
 'de0cacdac995e46b9164136b2a17388ad703c8a1f840bc73262233e36630e1d3':{'bytes': 2096800, 'tokens': {'91d9e76f01c6f79c6e51863de4ae799613ac1027ea4587fc51c69bc990d3249d': 1, 'ffbfe426853ca74b959ba5f96b1be6132490f940a72da0905aa2168df997775b': 1}},
 'a0c0fa168613585e7506e17e37170da739582feb913e0ef5248f9e7f20b4ad84':{'bytes': 6999949, 'tokens': {'91d9e76f01c6f79c6e51863de4ae799613ac1027ea4587fc51c69bc990d3249d': 1, 'ffbfe426853ca74b959ba5f96b1be6132490f940a72da0905aa2168df997775b': 1}},
 '540c86aa9b4006a09fc3ee1ed61ce05e5758492288d268578b371c7c49387cce':{'bytes': 6998221, 'tokens': {'91d9e76f01c6f79c6e51863de4ae799613ac1027ea4587fc51c69bc990d3249d': 1, 'ffbfe426853ca74b959ba5f96b1be6132490f940a72da0905aa2168df997775b': 1}},
 'd354498ac123368cc3fb7fe13383e559b14d82362ffb46b7606e75435f694706':{'bytes': 6993247, 'tokens': {'91d9e76f01c6f79c6e51863de4ae799613ac1027ea4587fc51c69bc990d3249d': 1, 'ffbfe426853ca74b959ba5f96b1be6132490f940a72da0905aa2168df997775b': 1}},
 'f734f780d6b2bcbe454031b370dce4dc47106c0c1aed63152ffe56f610b719b2':{'bytes': 6989663, 'tokens': {'91d9e76f01c6f79c6e51863de4ae799613ac1027ea4587fc51c69bc990d3249d': 1, 'ffbfe426853ca74b959ba5f96b1be6132490f940a72da0905aa2168df997775b': 1}},
 '5605d166aaf919b049e8633843eceb954d66a19a2e982531b648e0c6a0178e6a':{'bytes': 6983384, 'tokens': {'91d9e76f01c6f79c6e51863de4ae799613ac1027ea4587fc51c69bc990d3249d': 1, 'ffbfe426853ca74b959ba5f96b1be6132490f940a72da0905aa2168df997775b': 1}},
 '4d6a64aa8397687574ac023e9c5114ec5d98b5ca7317839d1fe361a2aed3d02c':{'bytes': 2095987, 'tokens': {'91d9e76f01c6f79c6e51863de4ae799613ac1027ea4587fc51c69bc990d3249d': 1, 'ffbfe426853ca74b959ba5f96b1be6132490f940a72da0905aa2168df997775b': 1}},
 'c63debd1b8d2605a849c1396b2bb3b8fc64dd10d5d388b3d882e5bcb4bc90dd0':{'bytes': 6977462, 'tokens': {'91d9e76f01c6f79c6e51863de4ae799613ac1027ea4587fc51c69bc990d3249d': 1, 'ffbfe426853ca74b959ba5f96b1be6132490f940a72da0905aa2168df997775b': 1}},
 'a8296d952fe55cda715171dbfcf66ab0d4c9fa0271e0ddc34d79114a694074b2':{'bytes': 2094275, 'tokens': {'91d9e76f01c6f79c6e51863de4ae799613ac1027ea4587fc51c69bc990d3249d': 1, 'ffbfe426853ca74b959ba5f96b1be6132490f940a72da0905aa2168df997775b': 1}},
 '18df5c488dbda7c83a5791fa557b12563af382711bdf1c6f0eb0a8fcab306330':{'bytes': 6975750, 'tokens': {'91d9e76f01c6f79c6e51863de4ae799613ac1027ea4587fc51c69bc990d3249d': 1, 'ffbfe426853ca74b959ba5f96b1be6132490f940a72da0905aa2168df997775b': 1}},
 'faafb2ea946a80c23b87dd76fa708bcf8aa2cad9c25207e56cf5f4e856ad0e4e':{'bytes': 2091495, 'tokens': {'91d9e76f01c6f79c6e51863de4ae799613ac1027ea4587fc51c69bc990d3249d': 1, 'ffbfe426853ca74b959ba5f96b1be6132490f940a72da0905aa2168df997775b': 1}},
 '3e060962a92f1c9e5155e97de223ea899d1d8aa037d8bc671c84776f2992ccd0':{'bytes': 6889017, 'tokens': {'91d9e76f01c6f79c6e51863de4ae799613ac1027ea4587fc51c69bc990d3249d': 1, 'ffbfe426853ca74b959ba5f96b1be6132490f940a72da0905aa2168df997775b': 1}},
 'd43863582f9348c1a06af2fe7926cd9c2bd84b2767b3bd6479b8b8b60f542d20':{'bytes': 2091495, 'tokens': {'91d9e76f01c6f79c6e51863de4ae799613ac1027ea4587fc51c69bc990d3249d': 1, 'ffbfe426853ca74b959ba5f96b1be6132490f940a72da0905aa2168df997775b': 1}},
 '31b5014395d6f11fb28ddf7af058ee5e30d1997f41c1e54fb5c46c895cad8d6d':{'bytes': 6878712, 'tokens': {'91d9e76f01c6f79c6e51863de4ae799613ac1027ea4587fc51c69bc990d3249d': 1, 'ffbfe426853ca74b959ba5f96b1be6132490f940a72da0905aa2168df997775b': 1}},
 '7b7d9e6e0c91da8e8bf999bb7b7c02077b842e6f60e9d7409d8892e4c60b4f3f':{'bytes': 2091479, 'tokens': {'91d9e76f01c6f79c6e51863de4ae799613ac1027ea4587fc51c69bc990d3249d': 1, 'ffbfe426853ca74b959ba5f96b1be6132490f940a72da0905aa2168df997775b': 1}},
 'b00838e659e7586b2ad25996b67adf333a8b61231b622d2a579c131c556819b3':{'bytes': 6878388, 'tokens': {'91d9e76f01c6f79c6e51863de4ae799613ac1027ea4587fc51c69bc990d3249d': 1, 'ffbfe426853ca74b959ba5f96b1be6132490f940a72da0905aa2168df997775b': 1}},
 'cafae2cc73e064a33a873a5ac3cd5864eab88ed58855ff3fa869425800e0b426':{'bytes': 2091479, 'tokens': {'91d9e76f01c6f79c6e51863de4ae799613ac1027ea4587fc51c69bc990d3249d': 1, 'ffbfe426853ca74b959ba5f96b1be6132490f940a72da0905aa2168df997775b': 1}},
 '18c8e4eed6fd369e2a217ba97caa206f4bdc4cbb32d2fd1277512a2060fb1fdb':{'bytes': 6878233, 'tokens': {'91d9e76f01c6f79c6e51863de4ae799613ac1027ea4587fc51c69bc990d3249d': 1, 'ffbfe426853ca74b959ba5f96b1be6132490f940a72da0905aa2168df997775b': 1}},
 'cf6bf5dc546e24002bb900daf55b26b3251839f84bdd6f4f16c59a994c1e75e7':{'bytes': 2091359, 'tokens': {'91d9e76f01c6f79c6e51863de4ae799613ac1027ea4587fc51c69bc990d3249d': 1, 'ffbfe426853ca74b959ba5f96b1be6132490f940a72da0905aa2168df997775b': 1}},
 'dfb72da7abce99a649faed4188bf80219ecf0bb5c85f7748e593fe335d7d82b8':{'bytes': 6876615, 'tokens': {'91d9e76f01c6f79c6e51863de4ae799613ac1027ea4587fc51c69bc990d3249d': 1, 'ffbfe426853ca74b959ba5f96b1be6132490f940a72da0905aa2168df997775b': 1}},
 '0e1f73a576541d3ef6943bc5d62f2841753385837435bf6dc33cfb55e13fc052':{'bytes': 2091097, 'tokens': {'91d9e76f01c6f79c6e51863de4ae799613ac1027ea4587fc51c69bc990d3249d': 1, 'ffbfe426853ca74b959ba5f96b1be6132490f940a72da0905aa2168df997775b': 1}},
 'a301ca2d6efe21c95234a1a4d5236026892ed985c529562f641b5b2f361c09c9':{'bytes': 6874864, 'tokens': {'91d9e76f01c6f79c6e51863de4ae799613ac1027ea4587fc51c69bc990d3249d': 1, 'ffbfe426853ca74b959ba5f96b1be6132490f940a72da0905aa2168df997775b': 1}},
 'e6a9f3d8af2b1ae7730c4b3e400a21f0cc2a52e7b7d74749efe02f5d440f6194':{'bytes': 2090741, 'tokens': {'91d9e76f01c6f79c6e51863de4ae799613ac1027ea4587fc51c69bc990d3249d': 1, 'ffbfe426853ca74b959ba5f96b1be6132490f940a72da0905aa2168df997775b': 1}},
 'a56307f3d13ab670b6296389e4e7892eed22442ca23dc84f1c2be00ce747a650':{'bytes': 6873703, 'tokens': {'91d9e76f01c6f79c6e51863de4ae799613ac1027ea4587fc51c69bc990d3249d': 1, 'ffbfe426853ca74b959ba5f96b1be6132490f940a72da0905aa2168df997775b': 1}},
 'f01de07744a1634399660ffbe0b34b7401e7e53d8572a8a13fdddf75fc95a870':{'bytes': 2090669, 'tokens': {'91d9e76f01c6f79c6e51863de4ae799613ac1027ea4587fc51c69bc990d3249d': 1, 'ffbfe426853ca74b959ba5f96b1be6132490f940a72da0905aa2168df997775b': 1}},
 '591f027c1217a177447f53edc38bbef4fc3252e42278f3fb83a3453479179a49':{'bytes': 6873323, 'tokens': {'91d9e76f01c6f79c6e51863de4ae799613ac1027ea4587fc51c69bc990d3249d': 1, 'ffbfe426853ca74b959ba5f96b1be6132490f940a72da0905aa2168df997775b': 1}},
 '8c7a7c7485fec74f401779975b12f0b6ae5ee9c2df390a801638c0d0edfbd33a':{'bytes': 2090445, 'tokens': {'91d9e76f01c6f79c6e51863de4ae799613ac1027ea4587fc51c69bc990d3249d': 1, 'ffbfe426853ca74b959ba5f96b1be6132490f940a72da0905aa2168df997775b': 1}},
 '109d5d8adf8d1216c5e0cbe74446436bc300c14b45516d7d4713c5519f69571b':{'bytes': 6869762, 'tokens': {'91d9e76f01c6f79c6e51863de4ae799613ac1027ea4587fc51c69bc990d3249d': 1, 'ffbfe426853ca74b959ba5f96b1be6132490f940a72da0905aa2168df997775b': 1}},
 '3962e4e75b4caf85f678fb1545959a18bcf40ab56ff60f9fac3182a5ebb076ef':{'bytes': 2086055, 'tokens': {'91d9e76f01c6f79c6e51863de4ae799613ac1027ea4587fc51c69bc990d3249d': 1, 'ffbfe426853ca74b959ba5f96b1be6132490f940a72da0905aa2168df997775b': 1}},
 '39d00d633402b829e9662e71914692af4671e88fde6b759178d33ed0d553361f':{'bytes': 6822677, 'tokens': {'91d9e76f01c6f79c6e51863de4ae799613ac1027ea4587fc51c69bc990d3249d': 1, 'ffbfe426853ca74b959ba5f96b1be6132490f940a72da0905aa2168df997775b': 1}},

 'bd24724234f17c9be4265f0a93fe3f9d0a7c60f6ca5fa7e039b007d2d7e96279':{'bytes': 2085918, 'tokens': {'91d9e76f01c6f79c6e51863de4ae799613ac1027ea4587fc51c69bc990d3249d': 1, 'ffbfe426853ca74b959ba5f96b1be6132490f940a72da0905aa2168df997775b': 1}},
 '03ad437a43e4e31ac156242ac145a63fbf75d64264eab043bf01f53f9a28cd8c':{'bytes': 6821116, 'tokens': {'91d9e76f01c6f79c6e51863de4ae799613ac1027ea4587fc51c69bc990d3249d': 1, 'ffbfe426853ca74b959ba5f96b1be6132490f940a72da0905aa2168df997775b': 1}},

 'a39e457feb3374bbe5ec7cbab57be70b47d75f7121d290f76d209c7debfa64f8':{'bytes': 2049261, 'tokens': {'91d9e76f01c6f79c6e51863de4ae799613ac1027ea4587fc51c69bc990d3249d': 1, 'ffbfe426853ca74b959ba5f96b1be6132490f940a72da0905aa2168df997775b': 1}},
 '9c0b6fe3d4121548c5d82003d026d4e0b61c1f22cf15495d76d7a77e39c79132':{'bytes': 6200018, 'tokens': {'91d9e76f01c6f79c6e51863de4ae799613ac1027ea4587fc51c69bc990d3249d': 1, 'ffbfe426853ca74b959ba5f96b1be6132490f940a72da0905aa2168df997775b': 1}},
 '79eb4abeb089501c90050de76345414e3aa8dd68a2d2b8367bacac91e19775db':{'bytes': 2049037, 'tokens': {'91d9e76f01c6f79c6e51863de4ae799613ac1027ea4587fc51c69bc990d3249d': 1, 'ffbfe426853ca74b959ba5f96b1be6132490f940a72da0905aa2168df997775b': 1}},
 '238c42288367a96055994735f1429f32858d790e67884907e51d1851bd544071':{'bytes': 6198812, 'tokens': {'91d9e76f01c6f79c6e51863de4ae799613ac1027ea4587fc51c69bc990d3249d': 1, 'ffbfe426853ca74b959ba5f96b1be6132490f940a72da0905aa2168df997775b': 1}},
 '4a52eab186dfffaf8e8d1236637c890b8dd1a8c5967da8f3871ffd81b31bf1a6':{'bytes': 2046442, 'tokens': {'91d9e76f01c6f79c6e51863de4ae799613ac1027ea4587fc51c69bc990d3249d': 1, 'ffbfe426853ca74b959ba5f96b1be6132490f940a72da0905aa2168df997775b': 1}},
 'f147cd3164f85ddf4bfb8bcad5d34ebcdc7f59ce35efc8d13b1f1bdf9dd248aa':{'bytes': 6180092, 'tokens': {'91d9e76f01c6f79c6e51863de4ae799613ac1027ea4587fc51c69bc990d3249d': 1, 'ffbfe426853ca74b959ba5f96b1be6132490f940a72da0905aa2168df997775b': 1}},

 '7bd7766c0f75f75e5c03112cb885dde67ec8c1966102380f6755b5b10e1c3f10':{'bytes': 2025914, 'tokens': {'91d9e76f01c6f79c6e51863de4ae799613ac1027ea4587fc51c69bc990d3249d': 1, 'ffbfe426853ca74b959ba5f96b1be6132490f940a72da0905aa2168df997775b': 1}},
 '33c6083fd1c6b373a8e27116f2b1f4218a3b851e56c8e365d1646b1c2b0fe94e':{'bytes': 4112454, 'tokens': {'91d9e76f01c6f79c6e51863de4ae799613ac1027ea4587fc51c69bc990d3249d': 1, 'ffbfe426853ca74b959ba5f96b1be6132490f940a72da0905aa2168df997775b': 1}},
 '4d878d299cfe446d2b97dfb4e1850fa6d30657d6d3ce8110901faefea2fcf3f6':{'bytes': 2022822, 'tokens': {'91d9e76f01c6f79c6e51863de4ae799613ac1027ea4587fc51c69bc990d3249d': 1, 'ffbfe426853ca74b959ba5f96b1be6132490f940a72da0905aa2168df997775b': 1}},
 '9518cff8076b64f58bd646a40b32b11c124d5c061bc14b5aad0f69d69c01cbf3':{'bytes': 4109362, 'tokens': {'91d9e76f01c6f79c6e51863de4ae799613ac1027ea4587fc51c69bc990d3249d': 1, 'ffbfe426853ca74b959ba5f96b1be6132490f940a72da0905aa2168df997775b': 1}},
 '675e88458812262cea2f105c1a0562b9e252193d6c1f83c341282f16faf955d5':{'bytes': 2019156, 'tokens': {'91d9e76f01c6f79c6e51863de4ae799613ac1027ea4587fc51c69bc990d3249d': 1, 'ffbfe426853ca74b959ba5f96b1be6132490f940a72da0905aa2168df997775b': 1}},
 '8d0339a299278986abceeb13203d63d45c32337f5dbcacaf88c46e2f67bd5215':{'bytes': 4105696, 'tokens': {'91d9e76f01c6f79c6e51863de4ae799613ac1027ea4587fc51c69bc990d3249d': 1, 'ffbfe426853ca74b959ba5f96b1be6132490f940a72da0905aa2168df997775b': 1}},

 '59db7d3d0af553995c4206ad0791b3531f7033745e27e371521b05c8dbd25773':{'bytes': 2013148, 'tokens': {'91d9e76f01c6f79c6e51863de4ae799613ac1027ea4587fc51c69bc990d3249d': 1, 'ffbfe426853ca74b959ba5f96b1be6132490f940a72da0905aa2168df997775b': 1}},
 '8e86f34747de380d7329c911c1517d4a19fdf812fd92fc668be064686a90778a':{'bytes': 4099688, 'tokens': {'91d9e76f01c6f79c6e51863de4ae799613ac1027ea4587fc51c69bc990d3249d': 1, 'ffbfe426853ca74b959ba5f96b1be6132490f940a72da0905aa2168df997775b': 1}},
 '62ddce9af468b24aa18398574119e2287c45f982c1155a30a0e764042f92f684':{'bytes': 2011905, 'tokens': {'91d9e76f01c6f79c6e51863de4ae799613ac1027ea4587fc51c69bc990d3249d': 1, 'ffbfe426853ca74b959ba5f96b1be6132490f940a72da0905aa2168df997775b': 1}},
 'b5b31488e2b47526059d240c4cee65c4cf49c1460ab5b45b46d76bc0915088e0':{'bytes': 4098445, 'tokens': {'91d9e76f01c6f79c6e51863de4ae799613ac1027ea4587fc51c69bc990d3249d': 1, 'ffbfe426853ca74b959ba5f96b1be6132490f940a72da0905aa2168df997775b': 1}},
 '24c6862c7bdd50769722d3bb3412407f71f2125f9946e48820c46f28eaf0aed4':{'bytes': 2011788, 'tokens': {'91d9e76f01c6f79c6e51863de4ae799613ac1027ea4587fc51c69bc990d3249d': 1, 'ffbfe426853ca74b959ba5f96b1be6132490f940a72da0905aa2168df997775b': 1}},
 '41c0c96e9b277a0187da755b2df9d476119cdabff3e6ba0d8dd97eb62101beda':{'bytes': 4098328, 'tokens': {'91d9e76f01c6f79c6e51863de4ae799613ac1027ea4587fc51c69bc990d3249d': 1, 'ffbfe426853ca74b959ba5f96b1be6132490f940a72da0905aa2168df997775b': 1}},
 '678771321cfa8b547c1a55a598d5553959809f730d9683c7ea22ba9a80fcea62':{'bytes': 2006761, 'tokens': {'91d9e76f01c6f79c6e51863de4ae799613ac1027ea4587fc51c69bc990d3249d': 1, 'ffbfe426853ca74b959ba5f96b1be6132490f940a72da0905aa2168df997775b': 1}},
 'cbeb232955cf732b14eb283d2764764fa2c39bc20c1de3b1a0ada34e021e9c37':{'bytes': 4093301, 'tokens': {'91d9e76f01c6f79c6e51863de4ae799613ac1027ea4587fc51c69bc990d3249d': 1, 'ffbfe426853ca74b959ba5f96b1be6132490f940a72da0905aa2168df997775b': 1}},
 '16d00adf55a18898ba5810d18b6052674d9cdf7fda8c3ef37fd98b9200b78bd1':{'bytes': 2006570, 'tokens': {'91d9e76f01c6f79c6e51863de4ae799613ac1027ea4587fc51c69bc990d3249d': 1, 'ffbfe426853ca74b959ba5f96b1be6132490f940a72da0905aa2168df997775b': 1}},
 '427d9bddbfcca339aa04a5730ee7ab77e931a08e9b9d539076ad75f49d01dfea':{'bytes': 4093110, 'tokens': {'91d9e76f01c6f79c6e51863de4ae799613ac1027ea4587fc51c69bc990d3249d': 1, 'ffbfe426853ca74b959ba5f96b1be6132490f940a72da0905aa2168df997775b': 1}},
 '7a3e44656212ed9d64ab7d16d5fbb524cddfccef8ed1c79f6c5490fc34e8af9f':{'bytes':1993688,'tokens':{'91d9e76f01c6f79c6e51863de4ae799613ac1027ea4587fc51c69bc990d3249d':1,'ffbfe426853ca74b959ba5f96b1be6132490f940a72da0905aa2168df997775b':1}},
 'd0dbee3aa1f84afab19a8b1c1b88e1ff71ad9c8bd141dfa35c35353669c6430a':{'bytes':4080228,'tokens':{'91d9e76f01c6f79c6e51863de4ae799613ac1027ea4587fc51c69bc990d3249d':1,'ffbfe426853ca74b959ba5f96b1be6132490f940a72da0905aa2168df997775b':1}},
 '7f45dde66cdde7ceeb1761feb3f99b4d64eb36f9a125b3da05902b252f805db6':{'bytes':1991706,'tokens':{'91d9e76f01c6f79c6e51863de4ae799613ac1027ea4587fc51c69bc990d3249d':1,'ffbfe426853ca74b959ba5f96b1be6132490f940a72da0905aa2168df997775b':1}},
 'df0a99dd925ee51b1ff206805fb9f007386879dbae7221f4b50f62e98cc3e03c':{'bytes':4078246,'tokens':{'91d9e76f01c6f79c6e51863de4ae799613ac1027ea4587fc51c69bc990d3249d':1,'ffbfe426853ca74b959ba5f96b1be6132490f940a72da0905aa2168df997775b':1}},
 'be4459dcfaf67979cc3b7844aa61b78671c402fa9ce362c710faa41d34a0656a':{'bytes':1991496,'tokens':{'91d9e76f01c6f79c6e51863de4ae799613ac1027ea4587fc51c69bc990d3249d':1,'ffbfe426853ca74b959ba5f96b1be6132490f940a72da0905aa2168df997775b':1}},
 '669f17e438c100f01fd10c5f684f51bc004f6d32a4677e28836bc8960b79074f':{'bytes':4078036,'tokens':{'91d9e76f01c6f79c6e51863de4ae799613ac1027ea4587fc51c69bc990d3249d':1,'ffbfe426853ca74b959ba5f96b1be6132490f940a72da0905aa2168df997775b':1}},
 'c0d1e610346ca7c04882c3baf083c2fc29d7b6713046ecd304643d60aa902f1a':{'bytes':1990951,'tokens':{'91d9e76f01c6f79c6e51863de4ae799613ac1027ea4587fc51c69bc990d3249d':1,'ffbfe426853ca74b959ba5f96b1be6132490f940a72da0905aa2168df997775b':1}},
 'f47ab0d6652384313b3ea00f805345f87f6c84fd2a34c1e84e99e37444620379':{'bytes':4077491,'tokens':{'91d9e76f01c6f79c6e51863de4ae799613ac1027ea4587fc51c69bc990d3249d':1,'ffbfe426853ca74b959ba5f96b1be6132490f940a72da0905aa2168df997775b':1}},
 '27265cb997b4aa5d9fbef90e01714144da69d1af77ab233b6858aaa953869785':{'bytes':1990918,'tokens':{'91d9e76f01c6f79c6e51863de4ae799613ac1027ea4587fc51c69bc990d3249d':1,'ffbfe426853ca74b959ba5f96b1be6132490f940a72da0905aa2168df997775b':1}},
 '816f0c3c1c7ce0286262850a97d7309071ea954f58549ce144ee5065f2f4c54a':{'bytes':4077458,'tokens':{'91d9e76f01c6f79c6e51863de4ae799613ac1027ea4587fc51c69bc990d3249d':1,'ffbfe426853ca74b959ba5f96b1be6132490f940a72da0905aa2168df997775b':1}},
 '09e73dfa59e8562d2da33e332bfb1f3bb7a215052e78b2df4fbb231fb7883303':{'bytes': 4075163, 'tokens': {'91d9e76f01c6f79c6e51863de4ae799613ac1027ea4587fc51c69bc990d3249d': 1, 'ffbfe426853ca74b959ba5f96b1be6132490f940a72da0905aa2168df997775b': 1}},
 'e647f7c89682ea93aafc184bf722ed6d6a2043568f43d0c87688ebb556d8f36e':{'bytes': 1988623, 'tokens': {'91d9e76f01c6f79c6e51863de4ae799613ac1027ea4587fc51c69bc990d3249d': 1, 'ffbfe426853ca74b959ba5f96b1be6132490f940a72da0905aa2168df997775b': 1}},
 'c22909d6dea27b24a41033748246f3d629604bf0e4bcf74e9a1c7655c873f628':{'bytes':1986168,'tokens':{'91d9e76f01c6f79c6e51863de4ae799613ac1027ea4587fc51c69bc990d3249d':1,'ffbfe426853ca74b959ba5f96b1be6132490f940a72da0905aa2168df997775b':1}},
 '43ebf30a3599ac961c50c0850e4cc3f9c7e0ab2c42617230955830ce143dc677':{'bytes':4072708,'tokens':{'91d9e76f01c6f79c6e51863de4ae799613ac1027ea4587fc51c69bc990d3249d':1,'ffbfe426853ca74b959ba5f96b1be6132490f940a72da0905aa2168df997775b':1}},
 'c5083ff46e783bb2cc22f7bdbdb2f3cb26808e1574aeae07a89743d05e24e814':{'bytes': 1848392, 'tokens': {'91d9e76f01c6f79c6e51863de4ae799613ac1027ea4587fc51c69bc990d3249d': 1, 'ffbfe426853ca74b959ba5f96b1be6132490f940a72da0905aa2168df997775b': 1}},
 '3aa2940e9776e5f52ba9a82d1d707accca202f095850898cd787a1b000ee669d':{'bytes': 3934932, 'tokens': {'91d9e76f01c6f79c6e51863de4ae799613ac1027ea4587fc51c69bc990d3249d': 1, 'ffbfe426853ca74b959ba5f96b1be6132490f940a72da0905aa2168df997775b': 1}},
 'f15cf77634cfd48d4daef5e00d8312a52fd9017b5808590ac07e06cdda0b6ff5':{'bytes': 1847467, 'tokens': {'91d9e76f01c6f79c6e51863de4ae799613ac1027ea4587fc51c69bc990d3249d': 1, 'ffbfe426853ca74b959ba5f96b1be6132490f940a72da0905aa2168df997775b': 1}},
 'cea9b070374d5c851c7b0f11920b8069fb1f2f2341f9ef77462719ea095a16cb':{'bytes': 3934007, 'tokens': {'91d9e76f01c6f79c6e51863de4ae799613ac1027ea4587fc51c69bc990d3249d': 1, 'ffbfe426853ca74b959ba5f96b1be6132490f940a72da0905aa2168df997775b': 1}},
 '49bf6ca013db6bade4f5e6dee62129b9cc3adb74d13e5481199e347bed01d8dd':{'bytes': 3933220, 'tokens': {'91d9e76f01c6f79c6e51863de4ae799613ac1027ea4587fc51c69bc990d3249d': 1, 'ffbfe426853ca74b959ba5f96b1be6132490f940a72da0905aa2168df997775b': 1}},

 'cca3b7c1794ac801011e8da0ecca394953ab7da4bece5ab5575f81eb7a8893a5':{'bytes': 1846680, 'tokens': {'91d9e76f01c6f79c6e51863de4ae799613ac1027ea4587fc51c69bc990d3249d': 1, 'ffbfe426853ca74b959ba5f96b1be6132490f940a72da0905aa2168df997775b': 1}},

 '95fe7a3dfbac3af6dfe8d4fea214eaaebabf5731068a1ddbc197551440f97b72':{'bytes': 2095257, 'tokens': {'5d778bfd027ea19e7c596776176c61cde30417e6c5f545dc66fb327827c5470e': 1, 'ffbfe426853ca74b959ba5f96b1be6132490f940a72da0905aa2168df997775b': 1}},
 '4819ba030455344529bf81ee9de317e4b39aa3e0af00ed56ab88f71e99c51596':{'bytes': 4180852, 'tokens': {'5d778bfd027ea19e7c596776176c61cde30417e6c5f545dc66fb327827c5470e': 1, 'ffbfe426853ca74b959ba5f96b1be6132490f940a72da0905aa2168df997775b': 1}},
 '6ffbca0154115bc9fcea9118c3c4ef047caeccef63d766b4135f10c5bb982133':{'bytes': 2095537, 'tokens': {'5d778bfd027ea19e7c596776176c61cde30417e6c5f545dc66fb327827c5470e': 1, 'ffbfe426853ca74b959ba5f96b1be6132490f940a72da0905aa2168df997775b': 1}},
 '0daf261c3a10b5e79ee41e0e23128c58efd207cd9608d0ecaf8f1766c4e60601':{'bytes': 4181132, 'tokens': {'5d778bfd027ea19e7c596776176c61cde30417e6c5f545dc66fb327827c5470e': 1, 'ffbfe426853ca74b959ba5f96b1be6132490f940a72da0905aa2168df997775b': 1}},
 '76f9a1b96723a6d1900e1e5b5ea2cb68bc1131f984d43b00cb6682f18e9a0bd3':{'bytes': 2095205, 'tokens': {'5d778bfd027ea19e7c596776176c61cde30417e6c5f545dc66fb327827c5470e': 1, 'ffbfe426853ca74b959ba5f96b1be6132490f940a72da0905aa2168df997775b': 1}},
 '376e18d672d6b27c9f28ca0526503b8fcc6e1a89a10f88b0eb72bcbf23c9e172':{'bytes': 4180800, 'tokens': {'5d778bfd027ea19e7c596776176c61cde30417e6c5f545dc66fb327827c5470e': 1, 'ffbfe426853ca74b959ba5f96b1be6132490f940a72da0905aa2168df997775b': 1}},
 '1e3edc53f8da4fe4b50225d7d911b4d6d5d6727bc927cf053fb9184b61edf128':{
  'bytes':2095518,
  'tokens':{'5d778bfd027ea19e7c596776176c61cde30417e6c5f545dc66fb327827c5470e': 1, 'ffbfe426853ca74b959ba5f96b1be6132490f940a72da0905aa2168df997775b': 1},
 },
 '30e64e602ce7380be64fc1d777f0623799e12b3b51fea93b9f0887684ee413ca':{
  'bytes':4200052,
  'tokens':{'5d778bfd027ea19e7c596776176c61cde30417e6c5f545dc66fb327827c5470e': 1, 'ffbfe426853ca74b959ba5f96b1be6132490f940a72da0905aa2168df997775b': 1},
 },
 'c04f761c65393b220dfeafc350e55f7a7a5f3fa3a19525e17a2a6645b6f2d8e8':{
  'bytes':2094895,
  'tokens':{'5d778bfd027ea19e7c596776176c61cde30417e6c5f545dc66fb327827c5470e': 1, 'ffbfe426853ca74b959ba5f96b1be6132490f940a72da0905aa2168df997775b': 1},
 },
 '84b7b74d7b1b09bb6de39aaf231f3bc0c92698eaa315ad75bca4e3d3b9496330':{
  'bytes':4199368,
  'tokens':{'5d778bfd027ea19e7c596776176c61cde30417e6c5f545dc66fb327827c5470e': 1, 'ffbfe426853ca74b959ba5f96b1be6132490f940a72da0905aa2168df997775b': 1},
 },
 '7e46265ea44c5bfdcb55e2cd50b07d2b7762147ab22524f556b57977945f2dbf':{
  'bytes':2090691,
  'tokens':{
   '5d778bfd027ea19e7c596776176c61cde30417e6c5f545dc66fb327827c5470e':1,
   'ffbfe426853ca74b959ba5f96b1be6132490f940a72da0905aa2168df997775b':1,
  },
 },
 '19278a1b5e2b316285a15b99246d3b156230f467a9537821f88b5a5b66816890':{
  'bytes':2089124,
  'tokens':{
   '5d778bfd027ea19e7c596776176c61cde30417e6c5f545dc66fb327827c5470e':1,
   'ffbfe426853ca74b959ba5f96b1be6132490f940a72da0905aa2168df997775b':1,
  },
 },
 '4b32f9e6fa2d2dbb6283e418ab18f16047bb7b7ba7dd41ac21ec568232ca99a1':{
  'bytes':2014958,
  'tokens':{
   '5d778bfd027ea19e7c596776176c61cde30417e6c5f545dc66fb327827c5470e':1,
   'ffbfe426853ca74b959ba5f96b1be6132490f940a72da0905aa2168df997775b':1,
  },
 },
 '100f25c2950078619787b26dc474d1019f2e0badae85ce210cffa3b07a9196e1':{
  'bytes':2009616,
  'tokens':{
   '5d778bfd027ea19e7c596776176c61cde30417e6c5f545dc66fb327827c5470e':1,
   'ffbfe426853ca74b959ba5f96b1be6132490f940a72da0905aa2168df997775b':1,
  },
 },
 '0e5d0f2377293ebbd863bed4a04762851ee409fae567ec1ffc5adb6e660fa92f':{
  'bytes':1793859,
  'tokens':{
   '91d9e76f01c6f79c6e51863de4ae799613ac1027ea4587fc51c69bc990d3249d':1,
   'ffbfe426853ca74b959ba5f96b1be6132490f940a72da0905aa2168df997775b':1,
  },
 },
 'd436af7d43c9db533073d085df7ea05037c30d03c497c316278de20c887a4f57':{
  'bytes':3880399,
  'tokens':{
   '91d9e76f01c6f79c6e51863de4ae799613ac1027ea4587fc51c69bc990d3249d':1,
   'ffbfe426853ca74b959ba5f96b1be6132490f940a72da0905aa2168df997775b':1,
  },
 },
 '14450e6edba919d8fe22f69054ca01cc4c20bee608d20c762164896ebeac5091':{
  'bytes':1840327,
  'tokens':{'91d9e76f01c6f79c6e51863de4ae799613ac1027ea4587fc51c69bc990d3249d':1,'ffbfe426853ca74b959ba5f96b1be6132490f940a72da0905aa2168df997775b':1},
 },
 '07c06dd1a9f5cf2a332d508362b83873502b192d05747fd1886ede5c9cad76f1':{
  'bytes':3926867,
  'tokens':{'91d9e76f01c6f79c6e51863de4ae799613ac1027ea4587fc51c69bc990d3249d':1,'ffbfe426853ca74b959ba5f96b1be6132490f940a72da0905aa2168df997775b':1},
 },
 'f96bdb5dfbe6f727df343eca5b472ebcbf9e7f088ba10663b657b38423c2ea23':{'bytes':1840874,'tokens':{'91d9e76f01c6f79c6e51863de4ae799613ac1027ea4587fc51c69bc990d3249d': 1, 'ffbfe426853ca74b959ba5f96b1be6132490f940a72da0905aa2168df997775b': 1}},
 'cb2bf27faa2aa1f51093ac4f2eba10c50d5d5422fbb616d73f858166272744fc':{'bytes':3927414,'tokens':{'91d9e76f01c6f79c6e51863de4ae799613ac1027ea4587fc51c69bc990d3249d': 1, 'ffbfe426853ca74b959ba5f96b1be6132490f940a72da0905aa2168df997775b': 1}},
 '2c0d3739cf6c81255e9296d5743117ae21ff0508ee59a53fa6526cda906443d2':{'bytes': 2067247, 'tokens': {'91d9e76f01c6f79c6e51863de4ae799613ac1027ea4587fc51c69bc990d3249d': 1, 'ffbfe426853ca74b959ba5f96b1be6132490f940a72da0905aa2168df997775b': 1}},
 'a7a4041802941319631170ee85d7be9f87c8bbd08afb76c633de82b7027974a2':{'bytes': 6517932, 'tokens': {'91d9e76f01c6f79c6e51863de4ae799613ac1027ea4587fc51c69bc990d3249d': 1, 'ffbfe426853ca74b959ba5f96b1be6132490f940a72da0905aa2168df997775b': 1}},
 '90e0e10539365e11c7bd24a9f9184484bf14ca5e7faf0e61354505371adcfddf':{'bytes': 2067375, 'tokens': {'91d9e76f01c6f79c6e51863de4ae799613ac1027ea4587fc51c69bc990d3249d': 1, 'ffbfe426853ca74b959ba5f96b1be6132490f940a72da0905aa2168df997775b': 1}},
 'a4a9651159637acfd85c5d5230e15b54145577b966afb82950e4957f2116e927':{'bytes': 6520065, 'tokens': {'91d9e76f01c6f79c6e51863de4ae799613ac1027ea4587fc51c69bc990d3249d': 1, 'ffbfe426853ca74b959ba5f96b1be6132490f940a72da0905aa2168df997775b': 1}},
}
# RevisaWiki 2.23.8 retains the previously reviewed JavaScript account
# properties as expressions. Only these exact runtime bytes qualify.
APPROVED_RUNTIME_OBJECT_KEYS.update({
 'b40605138c0230007cc4818c64e655c793a7e8d478c74f4f108836d1d8749f1d':{
  'bytes':2096672,
  'tokens':{'91d9e76f01c6f79c6e51863de4ae799613ac1027ea4587fc51c69bc990d3249d':1,
            'ffbfe426853ca74b959ba5f96b1be6132490f940a72da0905aa2168df997775b':1},
 },
 '1cad63c3a988c426d1c00388874711520305e983d59ff0ca6bf1ee532c71a009':{
  'bytes':7057450,
  'tokens':{'91d9e76f01c6f79c6e51863de4ae799613ac1027ea4587fc51c69bc990d3249d':1,
            'ffbfe426853ca74b959ba5f96b1be6132490f940a72da0905aa2168df997775b':1},
 },
})
# RevisaWiki 2.23.9 retains both reviewed JavaScript properties.
APPROVED_RUNTIME_OBJECT_KEYS.update({
 '954dd71848a50cae355f69813c35a35e41ac1599a79295bda43f6757d2d26f26':{'bytes':2061027,'tokens':{'91d9e76f01c6f79c6e51863de4ae799613ac1027ea4587fc51c69bc990d3249d': 1, 'ffbfe426853ca74b959ba5f96b1be6132490f940a72da0905aa2168df997775b': 1}},
 '44b2c34ad8fac63625e51a17c100d1c849de8529b51dea94647f4d913c824974':{'bytes':7083595,'tokens':{'91d9e76f01c6f79c6e51863de4ae799613ac1027ea4587fc51c69bc990d3249d': 1, 'ffbfe426853ca74b959ba5f96b1be6132490f940a72da0905aa2168df997775b': 1}},
})
# RevisaWiki 2.23.9.1 retains both reviewed JavaScript properties.
APPROVED_RUNTIME_OBJECT_KEYS.update({
 'ab50aabae00452bcdae8ba1d09e9b1fcf39bcb7149fac940c7ea77aed2bc5827':{'bytes':2061684,'tokens':{'91d9e76f01c6f79c6e51863de4ae799613ac1027ea4587fc51c69bc990d3249d': 1, 'ffbfe426853ca74b959ba5f96b1be6132490f940a72da0905aa2168df997775b': 1}},
 '5b3f6c0e6a3de2ec3d3e679e5c18747922c07c1398725d807274d74a0ec99d25':{'bytes':7107865,'tokens':{'91d9e76f01c6f79c6e51863de4ae799613ac1027ea4587fc51c69bc990d3249d': 1, 'ffbfe426853ca74b959ba5f96b1be6132490f940a72da0905aa2168df997775b': 1}},
})
# The RC formatter emits a JavaScript property named "user", followed by
# two local bindings. Bind that exact false positive to the reviewed runtime.
APPROVED_RUNTIME_OBJECT_KEYS.update({
 'a8db05bbe318222fb50d5f2e598697ec1bd088e3a6d70f1d8c37a08974e848db':{
  'bytes':1742783,
  'tokens':{'a9e1c43d65202dcf11047203de759e48d742fe88e9bd64aede56c49a81716bc3':1},
 },
})
# Exact fictional URL-userinfo fixtures exercise URL grammar without real accounts.
# Only reviewed complete source bytes and exact fictional URL literals qualify.
# Some authority-spoofing negatives use public hostnames as userinfo; no personal identity is present.
# Reserved documentation/test domains: https://www.rfc-editor.org/rfc/rfc2606.html
APPROVED_SYNTHETIC_URL_FIXTURES={
 '38702d29d0060cb3afde61abe591812a86058fce33682cd93139b3366cd72b51':{'410504aa598cc37372f0ff9d9c9859d1e0803df4ddf8b9c43d6556f86f070fd9'},
 '82bf0d011eeb3ed6de32526d3506a6b91bd2a1ddea460cad63622809a5b39908':{'a34610cafad11b3e4554e3093b3acb94c1764c8e77b5ca27deddc5dd59605362'},
 '5b18d685c06a5bbcd2f3e3c07188bdd7ab5194ed891b5b40d4dd435ecb946894':{'88ea6f85d62ab24778c7ef01b8859a64270ab74f74dd49933de1261f850ce07c'},
 'ea4dbbedfc166655bb5cfe6865371afc9d1c251b4050e520f1674b055e0002cb':{'da2dcf3acd0c4547e70094e71d173ecea4fa55e11f92964341b79d76094f2051'},
 '0343f9f07debc32a87954a2cf59a3adae3ba18f577891af13a8825bdd86fb709':{'a692a7ec69ebe3d4ec689358982cfcb744e5c4aca3a51eaecbe735ae2fb1cdbf'},
 'b28dd7494340a2bb160b9b82728f15f290480fc1073e4030f4a77623e048023f':{'b8d9c14d7ef8344ce6504afb66c08c682e3516be3f88005b637730c529434752'},
 'd4fe1b0666f7e760b90cf0357e66a72d2f80ca6183f87e5f89c4336a5cac208c':{'fad4a52f13cdf2c676bcd11791670f4144922ff0c923de042cb34f60318288b8', '5348ba074302193f007726c9f495e009528a9daf2725ce976ebe7dfe00591a10', 'afb5cda965d1c45bc7516055faa5175df700b61d05666ccd503933fd5b860a40'},
}
APPROVED_SYNTHETIC_WIKI_NAMESPACE_FIXTURES={
 '1c1f745f2e8adc81df35fd9cf9fd4f339fa2be998f0fbe027049af9f5f636502':{'8d23e4f465673ff8a69aad160a76a5cffc13b3ce9dc5a5f50e1e565ba54f897f','d5b366ddea4e0ad2b4e278cff09240d55fbeef61406d790d923e6091a9d6a14e'}
}
PUBLIC_NOREPLY='revisawiki@reserved.invalid'
IMAGE_MAGIC=(b'\x89PNG',b'\xff\xd8',b'GIF8',b'RIFF',b'BM',b'%PDF')
IMAGE_SUFFIXES={'.png','.jpg','.jpeg','.gif','.webp','.tif','.tiff','.bmp','.heic','.pdf','.svg'}


# Privacy adaptation: only technical distribution destinations retain account names.
TECHNICAL_SCRIPT_TITLE='User:Daniel G Rego/RevisaWiki.js'
WIKI_USER_DESTINATION=re.compile('(?<![A-Za-z0-9_])(?:User|User[ _]talk|Usuário(?:[ _]Discussão)?|Usuária|Utilizador(?:a)?|Utilisateur(?:rice)?|Benutzer|Utente|Usuario):[^\\s\\]\\[<>|"\\\'`}{][^\\n\\]\\[<>|"\\\'`}{]{0,159}',re.I)
def identity_findings(text,reviewed_css=frozenset()):
 from urllib.parse import unquote
 decoded=unquote(text).replace('+',' ')
 owner=TECHNICAL_SCRIPT_TITLE.split(':',1)[1].split('/',1)[0]
 owner_pattern=r'[ _]+'.join(re.escape(part)for part in owner.split())
 technical=re.compile(r'(?:User|Usuário|Usuária):'+owner_pattern+'/(?:RevisaWiki(?:\\.js|/(?:Dados|Carregador|Catalogo|Regras)\\.js)?|(?-i:RevisaWiki/Infocaixas/parte[0-9]{4}\\.json)|common\\.js)(?=$|[\\s\\]\\[<>"\\\'`|}?&#,]|\\.(?=\\s|$))',re.I)
 masked=technical.sub(lambda m:' '*len(m.group()),decoded)
 css_property=re.compile(r'--image-size-'+r'user'+r':var\(--image-size-(?:standard|small|large)\)(?=[;}])')
 masked=css_property.sub(lambda m:' '*len(m.group())if hashlib.sha256(m.group().encode()).hexdigest()in reviewed_css else m.group(),masked)
 fictional=re.compile(r'^(?:Teste|Test|Example|Exemplo|Fulano|Beltrano|Sicrano|Editor de teste|Conta de Teste|Nome da Conta|Anônimo|Colaborador)(?:[/ _]|$)',re.I)
 result=[]
 matches=[m for m in WIKI_USER_DESTINATION.finditer(masked)if not fictional.match(m.group().split(':',1)[1])]
 if matches:result.append(('unreviewed-wiki-user-destination',len(matches),masked[:matches[0].start()].count('\n')+1))
 matches=list(re.finditer(owner_pattern,masked,re.I))
 if matches:result.append(('nontechnical-owner-identity',len(matches),masked[:matches[0].start()].count('\n')+1))
 return result

def reviewed_runtime_identity_view(text,content_hash):
 """Mask exact reviewed source only for wiki-identity recognition.

 JSON strings are decoded by the standard library, never by an escape-pattern
 parser or a supplied metadata hash. Only a string whose complete UTF-8 bytes
 are the approved runtime qualifies. Other fields, prefixes and suffixes stay
 visible. No email, secret, path or private-denylist reader uses this view.
 """
 def reviewed(value,digest):
  record=APPROVED_RUNTIME_OBJECT_KEYS.get(digest)
  if not record:return None
  raw=value.encode('utf-8')
  if len(raw)!=record['bytes']or hashlib.sha256(raw).hexdigest()!=digest:return None
  matches=[match for match in WIKI_USER_DESTINATION.finditer(value)
           if hashlib.sha256(match.group().encode('utf-8')).hexdigest()in record['tokens']]
  counts=collections.Counter(hashlib.sha256(match.group().encode('utf-8')).hexdigest()for match in matches)
  if dict(counts)!=record['tokens']:return None
  parts=[];cursor=0
  for match in matches:
   parts.extend((value[cursor:match.start()],' '*len(match.group())))
   cursor=match.end()
  parts.append(value[cursor:])
  return ''.join(parts)
 direct=reviewed(text,content_hash)
 if direct is not None:return direct
 decoder=json.JSONDecoder();parts=[];cursor=0;copied=0
 minimum=min(record['bytes']//4 for record in APPROVED_RUNTIME_OBJECT_KEYS.values())
 while True:
  start=text.find('"',cursor)
  if start<0:break
  try:value,end=decoder.raw_decode(text,start)
  except (json.JSONDecodeError,ValueError):
   cursor=start+1
   continue
  cursor=end
  if not isinstance(value,str)or len(value)<minimum:continue
  try:digest=hashlib.sha256(value.encode('utf-8')).hexdigest()
  except UnicodeEncodeError:continue
  if reviewed(value,digest)is None:continue
  # Mask only this independently verified string in the identity view. Keep
  # physical newlines so findings outside it still have their source lines.
  literal=text[start:end]
  parts.extend((text[copied:start],re.sub(r'[^\n]',' ',literal)))
  copied=end
 if not parts:return text
 parts.append(text[copied:])
 return ''.join(parts)

def reviewed_fixture_view(text,content_hash):
 approved=APPROVED_SYNTHETIC_URL_FIXTURES.get(content_hash,frozenset())
 namespaces=APPROVED_SYNTHETIC_WIKI_NAMESPACE_FIXTURES.get(content_hash,frozenset())
 if not approved and not namespaces:return text
 pattern=re.compile(r"https?://[^\s\"'<>]+",re.I)
 text=pattern.sub(lambda match:' '*len(match.group()) if hashlib.sha256(match.group().encode()).hexdigest() in approved else match.group(),text)
 # These literal namespace lookalikes are not real-account evidence. Retain
 # the exact template-title fixture, including its ambiguous native basename.
 pattern=re.compile(r"(?:Usuário|User):[^\s\]\[<>|\"'`}{]+")
 return pattern.sub(lambda match:' '*len(match.group()) if hashlib.sha256(match.group().encode()).hexdigest() in namespaces else match.group(),text)

def safe_relative(value):
 p=pathlib.PurePosixPath(value)
 return bool(value) and not p.is_absolute() and '..' not in p.parts and '\\' not in value and '\0' not in value

def load_allowlist(path):
 x=json.loads(path.read_text())
 if isinstance(x,dict):x=x.get('files',x.get('paths',[]))
 if isinstance(x,dict):return list(x)
 if isinstance(x,list):return [v if isinstance(v,str)else v['path']for v in x]
 raise ValueError('Unsupported allowlist schema')

class Scanner:
 def __init__(self,denylist):self.findings=[];self.files=0;self.archives=0;self.total=0;self.denied=denylist
 def fail(self,path,rule,count=1,line=None):
  value={'file':path if safe_relative(path.split('!/',1)[0])else '[unsafe-entry-name]','rule':rule,'matches':count}
  if line is not None:value['line']=line
  self.findings.append(value)
 def scan(self,path,data,depth=0):
  self.files+=1;self.total+=len(data)
  if len(data)>MAX_MEMBER or self.total>MAX_TOTAL or depth>MAX_DEPTH:self.fail(path,'archive-or-file-size-limit');return
  if pathlib.PurePosixPath(path).suffix.lower()in IMAGE_SUFFIXES or data.startswith(IMAGE_MAGIC):self.fail(path,'image-or-screenshot-file');return
  if data.startswith(b'\x1f\x8b'):
   self.archives+=1
   try:
    with gzip.GzipFile(fileobj=io.BytesIO(data))as h:plain=h.read(MAX_MEMBER+1)
   except Exception:self.fail(path,'unreadable-gzip');return
   self.scan(path+'!/content',plain,depth+1);return
  if data.startswith(b'PK\x03\x04'):
   self.archives+=1
   try:
    with zipfile.ZipFile(io.BytesIO(data))as z:
     for info in z.infolist():
      if info.is_dir():continue
      if not safe_relative(info.filename):self.fail(path,'unsafe-archive-member-name');continue
      if info.file_size>MAX_MEMBER or info.flag_bits&1:self.fail(path,'unsupported-archive-member');continue
      with z.open(info)as h:plain=h.read(MAX_MEMBER+1)
      self.scan(path+'!/'+info.filename,plain,depth+1)
   except Exception:self.fail(path,'unreadable-zip')
   return
  try:text=data.decode('utf-8')
  except UnicodeDecodeError:self.fail(path,'unreviewed-binary-file');return
  content_hash=hashlib.sha256(data).hexdigest()
  fixture_view=reviewed_fixture_view(text,content_hash)
  identity_view=reviewed_runtime_identity_view(fixture_view,content_hash)
  for rule,count,line in identity_findings(identity_view,APPROVED_PUBLIC_CSS_PROPERTIES.get(content_hash,set())):self.fail(path,rule,count,line)
  # Imported citation URLs can legitimately contain home-directory-like paths.
  non_url=URL.sub(lambda m:' '*len(m[0]),text)
  for name,rx in RULES.items():
   subject=non_url if name in {'private-home-path','private-workspace-id','private-temporary-path'}else text
   matches=list(rx.finditer(subject))
   if matches:self.fail(path,name,len(matches),subject[:matches[0].start()].count('\n')+1)
  for literal in self.denied:
   if literal and literal in text:self.fail(path,'private-local-denylist',text.count(literal))
  reviewed_emails=APPROVED_PUBLIC_CREDIT_FILES.get(content_hash,set())|APPROVED_PUBLIC_CITATION_IDENTIFIERS.get(content_hash,set())
  for m in EMAIL.finditer(fixture_view):
   value=m[0]
   if value==PUBLIC_NOREPLY:continue
   digest=hashlib.sha256(value.encode()).hexdigest()
   if digest in reviewed_emails:continue
   self.fail(path,'unreviewed-email',1,text[:m.start()].count('\n')+1)


def run(argv=None):
 ap=argparse.ArgumentParser(description=__doc__)
 ap.add_argument('--root',type=pathlib.Path,default=pathlib.Path('.'))
 ap.add_argument('--allowlist',type=pathlib.Path)
 ap.add_argument('--denylist',type=pathlib.Path)
 ap.add_argument('--report',type=pathlib.Path)
 args=ap.parse_args(argv);root=args.root.resolve()
 paths=load_allowlist(args.allowlist)if args.allowlist else subprocess.check_output(['git','ls-files','-z'],cwd=root).decode().split('\0')[:-1]
 denied=json.loads(args.denylist.read_text())if args.denylist else []
 if not isinstance(denied,list)or not all(isinstance(x,str)for x in denied):raise ValueError('The private denylist must contain only strings')
 scan=Scanner(denied)
 for name in paths:
  if not safe_relative(name):scan.fail('[unsafe-entry-name]','unsafe-publication-path');continue
  p=root/name
  if p.is_symlink():scan.fail(name,'unreviewed-symlink');continue
  if not p.is_file():scan.fail(name,'missing-publication-file');continue
  scan.scan(name,p.read_bytes())
 result={'status':'passed'if not scan.findings else'failed','allowlistedFiles':len(paths),'inspectedMembers':scan.files,'archivesInspected':scan.archives,'inspectedBytes':scan.total,'findingCount':len(scan.findings),'findings':scan.findings,'matchedPrivateValuesIncluded':False,'networkRequests':0,'wikipediaWrites':0}
 if args.report:args.report.write_text(json.dumps(result,ensure_ascii=False,indent=2)+'\n')
 print(json.dumps(result,ensure_ascii=False,indent=2))
 return 1 if scan.findings else 0
if __name__=='__main__':
 try:exit_code=run()
 except Exception as error:
  print(json.dumps({'status':'failed','errorType':type(error).__name__,'matchedPrivateValuesIncluded':False,'networkRequests':0}))
  exit_code=2
 sys.exit(exit_code)
