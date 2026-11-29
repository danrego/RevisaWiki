'use strict';
// Reuse the seven existing load/mismatch scenarios, adapting release identities only.
const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto'),assert=require('node:assert/strict'),Module=require('node:module');
const root=path.resolve(__dirname,'..'),file=path.join(root,'tests/v2221/bootstrap_contract.cjs'),source=fs.readFileSync(file,'utf8');
assert.equal(crypto.createHash('sha256').update(source).digest('hex'),'a083521448c59831c74ed6fbead21dd26e5f01a287459f2bfeb84a263a54479c');
process.env.REVISAWIKI_RELEASE_DIR=path.join(root,'dist/2.22.2.1');process.env.REVISAWIKI_RELEASE_MANIFEST=path.join(root,'dist/2.22.2.1/MANIFESTO_RUNTIME.json');
const adapted=source.replaceAll('2.22.1','2.22.2.1').replaceAll('2_22_1','2_22_2_1');
const loaded=new Module(file,module);loaded.filename=file;loaded.paths=Module._nodeModulePaths(path.dirname(file));loaded._compile(adapted,file);
