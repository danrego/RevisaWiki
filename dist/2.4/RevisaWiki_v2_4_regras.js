/* RevisaWiki, regras e índice de infocaixas. CC BY-SA 4.0. */
(function(root){const e={version:'2.4',catalogSha256:'dbab87439302aacf65f052f34fdbff9a85848756ca5a8b99d897eadc0a3d222c',infoboxManifest:{'data':{'schema':1,'snapshotId':'finite-reader-contracts-2222','headers':{'Info/Biografia':['parte0001'],'Infobox person':['parte0001'],'Infobox football biography':['parte0001'],'Infobox scientist':['parte0001']},'shards':[{'id':'parte0001','sha256':'c7b748281e028ed6f0bb79e137b2871a7c92a96a590c1632cb8c4a6e0ac37a23','bytes':42891}],'nativeAliases':[{'title':'Info/Biografia','aliases':[],'revision':73325613,'sha256':'3cfd020fb6674b0f637d15e167b1654cf7977c778331371804974924d8bf489d'},{'title':'Infobox person','aliases':[],'revision':63097825,'sha256':'8837c3d380be59d1fad2ef5f710b4529f14ed263414e15d82d25d6bf0e9d1e89'},{'title':'Info/Futebolista','aliases':[],'revision':73340185,'sha256':'9a2ef626202052d72c6f0348f4d53026095592e4b7aadc2eac1f4d35b4ac4524'}]},'sha256':'91f58c7cb34f2035dcdf0e7229a6db423197b2b74286b00f773c2ae9fd4f5c3f'},factory:function RevisaWikiRulesFactory(e){const{v24SyntaxProtected:t,v24SyntaxApply:n,templates:r,v2217InfoboxName:o,parsedTemplate:i,nameOf:a,v24SyntaxMaskRanges:s,root:root,v2217PrincipalInfobox:l,v2217VerifiedPersonBox:c,v2217InfoboxFields:u,v24SyntaxHash:f,v2215ArticleDraftContext:d,v24SyntaxParts:v,v2215CitationModelRoles:p,v2215PortugueseCitationKey:m,nativeCitationAccepts:g,v218CitationDateValue:h,v219SupplementalCitationDateValue:y,v24SyntaxTemplates:b,v219LocalCitationRedirectProfile:C,migrateForeignTemplate:x,v2212OpaqueCiteWebHeader:P,DEFAULTS:k,pageContextOptions:w,v219CitationLanguageBareReferencePlan:S,v219CitationLanguageBareReferenceProof:R,v2216AutonamePlan:I,v2216AutonameProof:L,v219CitationLanguageInventory:A,v219NativeReferenceObserver:O,v219CitationLanguageBareReferenceSitesRetained:E,v219NativeCitationRoles:N,validDate:T,normalizeDate:F,v218CitationNativeContext:j,v2215CitationReader:q,v219AtomicNamedReferenceEdits:_,v2217PreservationProjection:B,v222AuditProjectionToken:M,v2217ProjectionKey:H,v222Previous_v211RetainedAdjustments:D,portalIdentity:$,refTokens:z,v219IndexedSyntaxContext:V,INFOBOX_CATALOG:U,BRAZIL_STATE_PORTAL_ALIASES:K,biographyPortalSlots:J,v24SyntaxTag:W,v24SyntaxAttrs:G,v24SyntaxLiteralIdentity:Y,v2217PortalFieldAllowed:X,v220BioSingleDifference:Q,profileAccepts:Z,v2217InfoboxDeathContext:ee,v2217InfoboxPersonMigration:te,v215LiteralTemplateIdentity:ne,V2217_PERSON_FIELDS:re,v2151FieldSyntaxContract:oe,v2215ReferenceCollectorScope:ie,v219MarkdownLiteralRanges:ae,v219WholeQuotedCodeRanges:se,v219QuotedTemplateRanges:le,v24SyntaxContext:ce,v219OriginalTemplateHeaderAllowed:ue,v215TemplateTitle:fe,v215SameTemplateTitle:de,v2216LayoutSlots:ve,protectedView:pe,topNodes:me,v2217ReferenceManualSection:ge,v219NativeCitationStateInterface:he,v2111ReferenceFreeTemplate:ye,v24SyntaxBodySafe:be,v2216ReferenceGraph:Ce,rendererRanges:xe,v2216ReferenceLiteralReservations:Pe,referenceNameUses:ke,decodedReferenceName:we,v2215ReferenceCollectorRows:Se,v219NativeReferenceCollectorAlias:Re,v219ReferenceCollectorTargeted:Ie,norm:Le,v2217ReferenceAtomicCombinedEdits:Ae,v2217ReferenceSourceUnheaded:Oe,v2217ReferenceOwnedCollectorEdit:Ee,v219NativeNoteProfiles:Ne,v24SyntaxReferences:Te,v219ReferenceBindingState:Fe,v24SyntaxScan:je,v2216ReferenceReuseEdits:qe,v2216ReferenceStepWitness:_e,v25ReferenceProofNormalization:Be,v219RawNamedReferenceClasses:Me,v2215AliasScope:He,v20DefinitionContext:De,editorialWikiLinkRanges:$e,footerRole:ze,v2212CitationSourceContext:Ve,v2212CitationOwner:Ue,foreignEntries:Ke,v2217HeadingKey:Je,v2217HeadingProducers:We,v2212CitationContext:Ge,v2215PdName:Ye,v2216LayoutIdentity:Xe,v2217TalkMetadataKind:Qe,v2216TalkNodes:Ze,scanProtectedView:et,v2216LayoutStandalone:tt,v2216LayoutRemoval:nt,v2216LayoutSister:rt,v216EmptyEndHeadingPlan:ot,v216EmptyEndHeadingProof:it,v2217AnchorRetainedEdits:at,v221CitationArchiveSafetyContext:st,v221CitationOriginalAccessSafe:lt,v221CitationMigrationSafe:ct,COMMON_OCCUPATIONS:ut,v28BiographyWebsiteValue:ft,v2217StandaloneInfobox:dt,v2217CountryValues:vt,v221BioUniqueFields:pt,v220LiteralReferenceBodySafe:mt,v221BioPrincipal:gt,v221BiographyPlan:ht,v221BiographyProof:yt,v221MissingDefaultCollectorPlan:bt,v221MissingDefaultCollectorProof:Ct,v219LateOccupationPlan:xt,v219LateOccupationProof:Pt,syntaxRepairPrefix:kt,v2216ObsoleteOwnerRemovalAllowed:wt,structuralRanges:St,inRangeExcept:Rt,v2216LayoutSortEvents:It,v2216LayoutList:Lt,malformedRefs:At,footerTokens:Ot,v2216LayoutPureProgram:Et,v219CitationEmptyPartsPlan:Nt,v219CitationEmptyPartsProof:Tt,v219SourceCompatibilityPlan:Ft,v2217ReferenceOwnerContext:jt,v2217ReferenceLiteralCall:qt,v2217CitationTarget:_t,v281CitationObligation:Bt,v24SyntaxName:Mt,v27SafeAutomationEdits:Ht,v2216ReferenceAdjacentEdits:Dt,v29ReferenceRepairEdits:$t,v24SyntaxReferenceEdits:zt,v219ReferenceOccupiedNames:Vt,v2216ReferencePunctuationEdits:Ut,v218LegacyMarkupPlan:Kt,v218LegacyMarkupProof:Jt,v261QueryTalkProjectProofs:Wt,v2217TalkPreparationPlan:Gt,mergeEditorialRanges:Yt,structuralQuoteRanges:Xt,V2215_CITATION_READER_PINS:Qt,mapTemplateTree:Zt,v281CitationRetention:en,v219NamedReferenceRetention:tn,v219CitationLanguageRetention:nn,v2215NativeCitationReadAudit:rn,v2215NamedDefinitionConsistencyAudit:on,v2214LiteralValueAudit:an,v2214ReferenceActivationAudit:sn,v215DefinitionProtectedRanges:ln,v219UnknownTemplateRanges:cn,v2217DelimiterProfile:un,v27RawDiff:fn,v211CountAnchor:dn,v27LexicalDiff:vn,v27SequenceHunks:pn,v28PotentialPersonSource:mn,v24SyntaxScope:gn,discussionProtectionRanges:hn,v27SafeContext:yn,biographyNodes:bn,v2213PrincipalPersonNodes:Cn,v28LiteralInfoboxFields:xn,v273MarriagePotentialInfobox:Pn,v2213PrincipalFlags:kn,BIOGRAPHY_MUSIC_BOXES:wn,V273_MARRIAGE_MUSIC:Sn,BIOGRAPHY_INFOBOXES:Rn,V273_MARRIAGE_PROFILES:In,BIOGRAPHY_SOLO_TYPES:Ln,attrsOf:An,v2151LeadOpening:On,v2151LeadHead:En,v2151LeadTransferContract:Nn,v2151LeadProofTuple:Tn,v2151LeadFactField:Fn,V221_INFOBOX_MAPPINGS:jn,principalBiographyBox:qn,biographyIsWoman:_n,v219NativeOccupationFieldAllowed:Bn,structuralReaders:Mn,v272LiteralTables:Hn,tableAttrs:Dn,v2216LayoutLiteralComposite:$n,v221BioMappingEdits:zn,v220StructureScope:Vn,v220UniqueWikiLinkCloser:Un,V2217_BIBLE_BOOKS:Kn,v211FreshnessKey:Jn,v211CountMemo:Wn,v211CountUnits:Gn,v212CountStructuralDiff:Yn,v211CountLookup:Xn,v25SafeAttributes:Qn}=e;const Zn={...e.V222_CATALOG,v2222:JSON.parse("\u007b\"infoboxes\":\u007b\"schema\":1,\"nativePins\":\u007b\"Predefinição:Info\":\u007b\"revision\":73035397,\"sha256\":\"b69c573849b1e91054cf0c4f3cfcd2728fab44cdc67c0df23d93018b20ecb766\"},\"Predefinição:Info/Aeronave\":\u007b\"revision\":70468097,\"sha256\":\"c4bf046e9df2ceae5a95ea0517b22372cdf0060a2bc0c13a31b2d7562563a4c2\"},\"Predefinição:Info/Empresa\":\u007b\"revision\":71838243,\"sha256\":\"9192854d3979b93b58782ae90c7c320d5c87dd6e321af487ada546d43f816968\"},\"Predefinição:Info/Filme\":\u007b\"revision\":73333197,\"sha256\":\"4d118633aa991a29c440e27f493e58b2dfada636e5390d43bf6beb38e298fcd4\"},\"Predefinição:Info/Museu\":\u007b\"revision\":68740014,\"sha256\":\"b08b3f0f9cebe0c893cf527da0f2ebc79d65750e618a5f2d1ec849276da2912f\"},\"Predefinição:Info/Álbum\":\u007b\"revision\":72967282,\"sha256\":\"86ad27909b5606de25d2ac51562f650c9843f3e11228cfc344e79991493d3608\"},\"Predefinição:Infocaixa\":\u007b\"revision\":70262218,\"sha256\":\"bb4027b93e2204eca74ba57387235111451d43ecb91c25d8eef962c835d036cb\"},\"Predefinição:Info/Artista de histórias em quadrinhos\":\u007b\"revision\":70849460,\"sha256\":\"36bfb500485ea4cb16cc53f1735daf4c651c51c84e3060159601fb8ea414682a\"},\"Predefinição:Info/Biografia\":\u007b\"revision\":73325613,\"sha256\":\"3cfd020fb6674b0f637d15e167b1654cf7977c778331371804974924d8bf489d\"},\"Predefinição:Info/Lutador de wrestling profissional\":\u007b\"revision\":69488735,\"sha256\":\"7a1c290e4695328fafe63b5baaffcee8b85d2f99eae09bddf99fd73b276e5267\"},\"Predefinição:Ficha de persona\":\u007b\"revision\":50341076,\"sha256\":\"8dfc12f053840e727bf6215c76703c05002eccc824c5e2650566c2cd2d73e4b7\"},\"Predefinição:Info/Conflito militar\":\u007b\"revision\":72740211,\"sha256\":\"7234a3e1e48f1120600813cb00e937afca5d78147f63529fbfa120a8508b1611\"},\"Predefinição:GBR\":\u007b\"revision\":72328180,\"sha256\":\"03cdd165de78fe9f99dd77222399a2f2ee02bb51779c2c6557cdcb65585405da\"},\"Predefinição:Info/Aeroporto\":\u007b\"revision\":71844736,\"sha256\":\"324f32eeaee4ba34e4b9b4092a1cc20ea86314692098c40e61a272964170b41a\"},\"Predefinição:Info/Área protegida\":\u007b\"revision\":72580143,\"sha256\":\"d4055c64ce5c03ad839a63d42735358d44584f5cd950b9b2f66935fbaf03d078\"},\"Predefinição:Info/Computador\":\u007b\"revision\":72837193,\"sha256\":\"464ca1a18802dacca46a2547532ece3540a07cbd926f11ba939877d38e8c7daa\"},\"Predefinição:Info/Edifício\":\u007b\"revision\":72808110,\"sha256\":\"3b420e872475ad54556b434ec9c62e35e16c25aca3c2dd5f2475afb19cf33543\"},\"Módulo:InfoboxImage\":\u007b\"revision\":72932632,\"sha256\":\"8dd398d625774293c9b1ae766cdccd1dcda3dec574e7365036cdc12feef2a4b7\"},\"Predefinição:Info/Titular de cargo\":\u007b\"revision\":72581852,\"sha256\":\"595b3670500abe76a116717727be7af1020354ca3df87387b088cb5a562dda28\"},\"Predefinição:Info/Futebolista\":\u007b\"revision\":73340185,\"sha256\":\"9a2ef626202052d72c6f0348f4d53026095592e4b7aadc2eac1f4d35b4ac4524\"},\"Predefinição:Info/Futebol\":\u007b\"revision\":72594140,\"sha256\":\"66661319de81dd61af2665db5258fd77d9062bda004d54b0561e1c60bcdd8aba\"},\"Template:Infobox officeholder\":\u007b\"revision\":1375799275,\"sha256\":\"c076e3aa39c69df2994bf9c62b3bf4885e80056ce03d1e29aa9158c90f59a4af\"},\"Template:Infobox scientist\":\u007b\"revision\":1372074307,\"sha256\":\"4a7ec437eaab607f24f5cb10a8d26046872173374fa565888df7c79ace679cc4\"},\"Template:Infobox football biography\":\u007b\"revision\":1375474059,\"sha256\":\"82f2de1249f37b830a8ea72555e8007a7fa5810a4a37ac9c0fef80800c2e589a\"},\"Predefinição:IMDb nome\":\u007b\"revision\":70676560,\"sha256\":\"89a2d6b596693e83bc9a8aeba3ce94dc4dc84ab22e356c138594449000111b81\"},\"Predefinição:IMDb título\":\u007b\"revision\":72346521,\"sha256\":\"1c1899c3e917f098ba304264c25e2a6195a0a7bb67a42e98ed1b560bd460e866\"},\"Predefinição:Info/Navio\":\u007b\"revision\":72041787,\"sha256\":\"940bb2e08da1d08b6b3490d748479cae1c3f08cd4be62c6d1a192cbd4e250771\"},\"Predefinição:Info/Corpo de água\":\u007b\"revision\":72847434,\"sha256\":\"383c8270fd0cb0e131360c24693bd0a22a8c00aceabce60db93c628a24f3e962\"}},\"keyRules\":[\u007b\"owner\":\"Info/Biografia\",\"source\":\"nascimento_pais\",\"target\":\"nascimento_país\",\"conflicts\":[\"nascimento_país\"],\"kind\":\"text\",\"items\":[7],\"native\":\u007b\"title\":\"Predefinição:Info/Biografia\",\"revision\":73325613,\"sha256\":\"3cfd020fb6674b0f637d15e167b1654cf7977c778331371804974924d8bf489d\"}},\u007b\"owner\":\"Info/Biografia\",\"source\":\"periodo_atividade\",\"target\":\"período_atividade\",\"conflicts\":[\"período_atividade\",\"atividade\",\"actividade\",\"atividade_período\"],\"kind\":\"text\",\"items\":[7],\"native\":\u007b\"title\":\"Predefinição:Info/Biografia\",\"revision\":73325613,\"sha256\":\"3cfd020fb6674b0f637d15e167b1654cf7977c778331371804974924d8bf489d\"}},\u007b\"owner\":\"Info/Empresa\",\"source\":\"founder\",\"target\":\"fundador\",\"conflicts\":[\"fundador\",\"fundadores\"],\"kind\":\"text\",\"items\":[7],\"native\":\u007b\"title\":\"Predefinição:Info/Empresa\",\"revision\":71838243,\"sha256\":\"9192854d3979b93b58782ae90c7c320d5c87dd6e321af487ada546d43f816968\"}},\u007b\"owner\":\"Info/Biografia\",\"source\":\"birth_name\",\"target\":\"nome_nascimento\",\"conflicts\":[\"nome_nascimento\",\"nome de nascimento\"],\"kind\":\"text\",\"items\":[26],\"native\":\u007b\"title\":\"Predefinição:Info/Biografia\",\"revision\":73325613,\"sha256\":\"3cfd020fb6674b0f637d15e167b1654cf7977c778331371804974924d8bf489d\"}},\u007b\"owner\":\"Info/Biografia\",\"source\":\"citizenship\",\"target\":\"cidadania\",\"conflicts\":[\"cidadania\"],\"kind\":\"text\",\"items\":[27],\"native\":\u007b\"title\":\"Predefinição:Info/Biografia\",\"revision\":73325613,\"sha256\":\"3cfd020fb6674b0f637d15e167b1654cf7977c778331371804974924d8bf489d\"}},\u007b\"owner\":\"Info/Biografia\",\"source\":\"known_for\",\"target\":\"conhecido_por\",\"conflicts\":[\"conhecido_por\",\"conhecido por\",\"títulos\"],\"kind\":\"text\",\"items\":[29],\"native\":\u007b\"title\":\"Predefinição:Info/Biografia\",\"revision\":73325613,\"sha256\":\"3cfd020fb6674b0f637d15e167b1654cf7977c778331371804974924d8bf489d\"}},\u007b\"owner\":\"Info/Biografia\",\"source\":\"works\",\"target\":\"obras\",\"conflicts\":[\"obras\"],\"kind\":\"text\",\"items\":[29],\"native\":\u007b\"title\":\"Predefinição:Info/Biografia\",\"revision\":73325613,\"sha256\":\"3cfd020fb6674b0f637d15e167b1654cf7977c778331371804974924d8bf489d\"}},\u007b\"owner\":\"Info/Biografia\",\"source\":\"credits\",\"target\":\"créditos\",\"conflicts\":[\"créditos\"],\"kind\":\"text\",\"items\":[29],\"native\":\u007b\"title\":\"Predefinição:Info/Biografia\",\"revision\":73325613,\"sha256\":\"3cfd020fb6674b0f637d15e167b1654cf7977c778331371804974924d8bf489d\"}},\u007b\"owner\":\"Info/Biografia\",\"source\":\"notable_works\",\"target\":\"obras_notáveis\",\"conflicts\":[\"obras_notáveis\"],\"kind\":\"text\",\"items\":[29],\"native\":\u007b\"title\":\"Predefinição:Info/Biografia\",\"revision\":73325613,\"sha256\":\"3cfd020fb6674b0f637d15e167b1654cf7977c778331371804974924d8bf489d\"}},\u007b\"owner\":\"Info/Biografia\",\"source\":\"years_active\",\"target\":\"período_atividade\",\"conflicts\":[\"período_atividade\",\"atividade\",\"actividade\",\"atividade_período\"],\"kind\":\"text\",\"items\":[30],\"native\":\u007b\"title\":\"Predefinição:Info/Biografia\",\"revision\":73325613,\"sha256\":\"3cfd020fb6674b0f637d15e167b1654cf7977c778331371804974924d8bf489d\"}},\u007b\"owner\":\"Info/Biografia\",\"source\":\"employer\",\"target\":\"empregador\",\"conflicts\":[\"empregador\",\"empregadora\"],\"kind\":\"text\",\"items\":[30],\"native\":\u007b\"title\":\"Predefinição:Info/Biografia\",\"revision\":73325613,\"sha256\":\"3cfd020fb6674b0f637d15e167b1654cf7977c778331371804974924d8bf489d\"}},\u007b\"owner\":\"Info/Biografia\",\"source\":\"organisation\",\"target\":\"organização\",\"conflicts\":[\"organização\",\"organizações\",\"organization\",\"organizations\"],\"kind\":\"text\",\"items\":[30],\"native\":\u007b\"title\":\"Predefinição:Info/Biografia\",\"revision\":73325613,\"sha256\":\"3cfd020fb6674b0f637d15e167b1654cf7977c778331371804974924d8bf489d\"}},\u007b\"owner\":\"Info/Biografia\",\"source\":\"organization\",\"target\":\"organização\",\"conflicts\":[\"organização\",\"organizações\",\"organisation\",\"organizations\"],\"kind\":\"text\",\"items\":[30],\"native\":\u007b\"title\":\"Predefinição:Info/Biografia\",\"revision\":73325613,\"sha256\":\"3cfd020fb6674b0f637d15e167b1654cf7977c778331371804974924d8bf489d\"}},\u007b\"owner\":\"Info/Biografia\",\"source\":\"organizations\",\"target\":\"organizações\",\"conflicts\":[\"organizações\",\"organização\",\"organisation\",\"organization\"],\"kind\":\"text\",\"items\":[30],\"native\":\u007b\"title\":\"Predefinição:Info/Biografia\",\"revision\":73325613,\"sha256\":\"3cfd020fb6674b0f637d15e167b1654cf7977c778331371804974924d8bf489d\"}},\u007b\"owner\":\"Info/Biografia\",\"source\":\"native_name\",\"target\":\"nome_nativo\",\"conflicts\":[\"nome_nativo\"],\"kind\":\"text\",\"items\":[31],\"native\":\u007b\"title\":\"Predefinição:Info/Biografia\",\"revision\":73325613,\"sha256\":\"3cfd020fb6674b0f637d15e167b1654cf7977c778331371804974924d8bf489d\"}},\u007b\"owner\":\"Info/Biografia\",\"source\":\"native_name_lang\",\"target\":\"nome_nativo_lang\",\"conflicts\":[\"nome_nativo_lang\"],\"kind\":\"language\",\"items\":[31],\"native\":\u007b\"title\":\"Predefinição:Info/Biografia\",\"revision\":73325613,\"sha256\":\"3cfd020fb6674b0f637d15e167b1654cf7977c778331371804974924d8bf489d\"}},\u007b\"owner\":\"Info/Biografia\",\"source\":\"death_cause\",\"target\":\"causa_morte\",\"conflicts\":[\"causa_morte\",\"morte_causa\"],\"kind\":\"text\",\"items\":[28],\"native\":\u007b\"title\":\"Predefinição:Info/Biografia\",\"revision\":73325613,\"sha256\":\"3cfd020fb6674b0f637d15e167b1654cf7977c778331371804974924d8bf489d\"}},\u007b\"owner\":\"Info/Biografia\",\"source\":\"resting_place\",\"target\":\"sepultamento\",\"conflicts\":[\"sepultamento\",\"enterro\",\"enterro_local\",\"burial_place\"],\"kind\":\"text\",\"items\":[28],\"native\":\u007b\"title\":\"Predefinição:Info/Biografia\",\"revision\":73325613,\"sha256\":\"3cfd020fb6674b0f637d15e167b1654cf7977c778331371804974924d8bf489d\"}},\u007b\"owner\":\"Info/Biografia\",\"source\":\"burial_place\",\"target\":\"enterro_local\",\"conflicts\":[\"enterro_local\",\"enterro\",\"sepultamento\",\"resting_place\"],\"kind\":\"text\",\"items\":[28],\"native\":\u007b\"title\":\"Predefinição:Info/Biografia\",\"revision\":73325613,\"sha256\":\"3cfd020fb6674b0f637d15e167b1654cf7977c778331371804974924d8bf489d\"}},\u007b\"owner\":\"Info/Biografia\",\"source\":\"workplaces\",\"target\":\"instituicoes_trabalho\",\"conflicts\":[\"instituicoes_trabalho\",\"instituicao_trabalho\"],\"kind\":\"text\",\"items\":[8],\"native\":\u007b\"title\":\"Predefinição:Info/Biografia\",\"revision\":73325613,\"sha256\":\"3cfd020fb6674b0f637d15e167b1654cf7977c778331371804974924d8bf489d\"}},\u007b\"owner\":\"Info/Biografia\",\"source\":\"doctoral_advisor\",\"target\":\"orientador\",\"conflicts\":[\"orientador\",\"orientadores\",\"orientadora\",\"orientadoras\",\"doctoral_advisors\"],\"kind\":\"text\",\"items\":[8],\"native\":\u007b\"title\":\"Predefinição:Info/Biografia\",\"revision\":73325613,\"sha256\":\"3cfd020fb6674b0f637d15e167b1654cf7977c778331371804974924d8bf489d\"}},\u007b\"owner\":\"Info/Biografia\",\"source\":\"doctoral_advisors\",\"target\":\"orientadores\",\"conflicts\":[\"orientadores\",\"orientador\",\"orientadora\",\"orientadoras\",\"doctoral_advisor\"],\"kind\":\"text\",\"items\":[8],\"native\":\u007b\"title\":\"Predefinição:Info/Biografia\",\"revision\":73325613,\"sha256\":\"3cfd020fb6674b0f637d15e167b1654cf7977c778331371804974924d8bf489d\"}},\u007b\"owner\":\"Info/Biografia\",\"source\":\"doctoral_students\",\"target\":\"orientados\",\"conflicts\":[\"orientados\",\"orientado\",\"orientada\",\"orientadas\"],\"kind\":\"text\",\"items\":[8],\"native\":\u007b\"title\":\"Predefinição:Info/Biografia\",\"revision\":73325613,\"sha256\":\"3cfd020fb6674b0f637d15e167b1654cf7977c778331371804974924d8bf489d\"}},\u007b\"owner\":\"Info/Biografia\",\"source\":\"field\",\"target\":\"campo\",\"conflicts\":[\"campo\",\"fields\"],\"kind\":\"text\",\"items\":[8],\"native\":\u007b\"title\":\"Predefinição:Info/Biografia\",\"revision\":73325613,\"sha256\":\"3cfd020fb6674b0f637d15e167b1654cf7977c778331371804974924d8bf489d\"}},\u007b\"owner\":\"Info/Biografia\",\"source\":\"fields\",\"target\":\"campo\",\"conflicts\":[\"campo\",\"field\"],\"kind\":\"text\",\"items\":[8],\"native\":\u007b\"title\":\"Predefinição:Info/Biografia\",\"revision\":73325613,\"sha256\":\"3cfd020fb6674b0f637d15e167b1654cf7977c778331371804974924d8bf489d\"}},\u007b\"owner\":\"Info/Biografia\",\"source\":\"module\",\"target\":\"módulo\",\"conflicts\":[\"módulo\"],\"kind\":\"module\",\"items\":[32],\"native\":\u007b\"title\":\"Predefinição:Info/Biografia\",\"revision\":73325613,\"sha256\":\"3cfd020fb6674b0f637d15e167b1654cf7977c778331371804974924d8bf489d\"}},\u007b\"owner\":\"Info/Biografia\",\"source\":\"module2\",\"target\":\"módulo2\",\"conflicts\":[\"módulo2\"],\"kind\":\"module\",\"items\":[32],\"native\":\u007b\"title\":\"Predefinição:Info/Biografia\",\"revision\":73325613,\"sha256\":\"3cfd020fb6674b0f637d15e167b1654cf7977c778331371804974924d8bf489d\"}},\u007b\"owner\":\"Info/Biografia\",\"source\":\"module3\",\"target\":\"módulo3\",\"conflicts\":[\"módulo3\"],\"kind\":\"module\",\"items\":[32],\"native\":\u007b\"title\":\"Predefinição:Info/Biografia\",\"revision\":73325613,\"sha256\":\"3cfd020fb6674b0f637d15e167b1654cf7977c778331371804974924d8bf489d\"}},\u007b\"owner\":\"Info/Biografia\",\"source\":\"module4\",\"target\":\"módulo4\",\"conflicts\":[\"módulo4\"],\"kind\":\"module\",\"items\":[32],\"native\":\u007b\"title\":\"Predefinição:Info/Biografia\",\"revision\":73325613,\"sha256\":\"3cfd020fb6674b0f637d15e167b1654cf7977c778331371804974924d8bf489d\"}},\u007b\"owner\":\"Info/Biografia\",\"source\":\"module5\",\"target\":\"módulo5\",\"conflicts\":[\"módulo5\"],\"kind\":\"module\",\"items\":[32],\"native\":\u007b\"title\":\"Predefinição:Info/Biografia\",\"revision\":73325613,\"sha256\":\"3cfd020fb6674b0f637d15e167b1654cf7977c778331371804974924d8bf489d\"}},\u007b\"owner\":\"Info/Biografia\",\"source\":\"module6\",\"target\":\"módulo6\",\"conflicts\":[\"módulo6\"],\"kind\":\"module\",\"items\":[32],\"native\":\u007b\"title\":\"Predefinição:Info/Biografia\",\"revision\":73325613,\"sha256\":\"3cfd020fb6674b0f637d15e167b1654cf7977c778331371804974924d8bf489d\"}},\u007b\"owner\":\"Info/Biografia\",\"source\":\"website\",\"target\":\"site\",\"conflicts\":[\"site\",\"url\",\"sítio\",\"site_oficial\",\"homepage\"],\"kind\":\"native-alias\",\"items\":[33],\"native\":\u007b\"title\":\"Predefinição:Info/Biografia\",\"revision\":73325613,\"sha256\":\"3cfd020fb6674b0f637d15e167b1654cf7977c778331371804974924d8bf489d\"}},\u007b\"owner\":\"Info/Navio\",\"source\":\"propulsao\",\"target\":\"propulsão\",\"conflicts\":[\"propulsão\"],\"kind\":\"text\",\"items\":[48],\"native\":\u007b\"title\":\"Predefinição:Info/Navio\",\"revision\":72041787,\"sha256\":\"940bb2e08da1d08b6b3490d748479cae1c3f08cd4be62c6d1a192cbd4e250771\"}},\u007b\"owner\":\"Info/Navio\",\"source\":\"tripulacao\",\"target\":\"tripulação\",\"conflicts\":[\"tripulação\",\"guarnição\"],\"kind\":\"text\",\"items\":[48],\"native\":\u007b\"title\":\"Predefinição:Info/Navio\",\"revision\":72041787,\"sha256\":\"940bb2e08da1d08b6b3490d748479cae1c3f08cd4be62c6d1a192cbd4e250771\"}},\u007b\"owner\":\"Info/Navio\",\"source\":\"lancamento\",\"target\":\"lançamento\",\"conflicts\":[\"lançamento\",\"lançado\"],\"kind\":\"text\",\"items\":[48],\"native\":\u007b\"title\":\"Predefinição:Info/Navio\",\"revision\":72041787,\"sha256\":\"940bb2e08da1d08b6b3490d748479cae1c3f08cd4be62c6d1a192cbd4e250771\"}},\u007b\"owner\":\"Info/Museu\",\"source\":\"fechamento\",\"target\":\"encerramento\",\"conflicts\":[\"encerramento\",\"dissolvido\",\"extinção\"],\"kind\":\"text\",\"items\":[49],\"native\":\u007b\"title\":\"Predefinição:Info/Museu\",\"revision\":68740014,\"sha256\":\"b08b3f0f9cebe0c893cf527da0f2ebc79d65750e618a5f2d1ec849276da2912f\"}},\u007b\"owner\":\"Info/Aeroporto\",\"source\":\"nome_nativo\",\"target\":\"nome2\",\"conflicts\":[\"nome2\"],\"kind\":\"text\",\"items\":[50],\"native\":\u007b\"title\":\"Predefinição:Info/Aeroporto\",\"revision\":71844736,\"sha256\":\"324f32eeaee4ba34e4b9b4092a1cc20ea86314692098c40e61a272964170b41a\"}},\u007b\"owner\":\"Info/Aeroporto\",\"source\":\"operador\",\"target\":\"administração\",\"conflicts\":[\"administração\"],\"kind\":\"text\",\"items\":[50],\"native\":\u007b\"title\":\"Predefinição:Info/Aeroporto\",\"revision\":71844736,\"sha256\":\"324f32eeaee4ba34e4b9b4092a1cc20ea86314692098c40e61a272964170b41a\"}},\u007b\"owner\":\"Info/Aeroporto\",\"source\":\"abertura\",\"target\":\"inauguração\",\"conflicts\":[\"inauguração\"],\"kind\":\"text\",\"items\":[50],\"native\":\u007b\"title\":\"Predefinição:Info/Aeroporto\",\"revision\":71844736,\"sha256\":\"324f32eeaee4ba34e4b9b4092a1cc20ea86314692098c40e61a272964170b41a\"}},\u007b\"owner\":\"Info/Aeroporto\",\"source\":\"elevacao_m\",\"target\":\"altitude\",\"conflicts\":[\"altitude\"],\"kind\":\"number\",\"items\":[50],\"native\":\u007b\"title\":\"Predefinição:Info/Aeroporto\",\"revision\":71844736,\"sha256\":\"324f32eeaee4ba34e4b9b4092a1cc20ea86314692098c40e61a272964170b41a\"}},\u007b\"owner\":\"Info/Corpo de água\",\"source\":\"prof_med\",\"target\":\"profundidade\",\"conflicts\":[\"profundidade\"],\"kind\":\"text\",\"items\":[67],\"native\":\u007b\"title\":\"Predefinição:Info/Corpo de água\",\"revision\":72847434,\"sha256\":\"383c8270fd0cb0e131360c24693bd0a22a8c00aceabce60db93c628a24f3e962\"}},\u007b\"owner\":\"Info/Corpo de água\",\"source\":\"prof_max\",\"target\":\"profundidade_max\",\"conflicts\":[\"profundidade_max\"],\"kind\":\"text\",\"items\":[67],\"native\":\u007b\"title\":\"Predefinição:Info/Corpo de água\",\"revision\":72847434,\"sha256\":\"383c8270fd0cb0e131360c24693bd0a22a8c00aceabce60db93c628a24f3e962\"}},\u007b\"owner\":\"Info/Corpo de água\",\"source\":\"mapa\",\"target\":\"imagem_mapa\",\"conflicts\":[\"imagem_mapa\"],\"kind\":\"file\",\"items\":[68],\"native\":\u007b\"title\":\"Predefinição:Info/Corpo de água\",\"revision\":72847434,\"sha256\":\"383c8270fd0cb0e131360c24693bd0a22a8c00aceabce60db93c628a24f3e962\"}},\u007b\"owner\":\"Info/Área protegida\",\"source\":\"cidade_proxima\",\"target\":\"localidade\",\"conflicts\":[\"localidade\",\"cidade\"],\"kind\":\"locality\",\"items\":[69],\"native\":\u007b\"title\":\"Predefinição:Info/Área protegida\",\"revision\":72580143,\"sha256\":\"d4055c64ce5c03ad839a63d42735358d44584f5cd950b9b2f66935fbaf03d078\"}},\u007b\"owner\":\"Info/Computador\",\"source\":\"alimentacao\",\"target\":\"energia\",\"conflicts\":[\"energia\"],\"kind\":\"text\",\"items\":[70],\"native\":\u007b\"title\":\"Predefinição:Info/Computador\",\"revision\":72837193,\"sha256\":\"464ca1a18802dacca46a2547532ece3540a07cbd926f11ba939877d38e8c7daa\"}},\u007b\"owner\":\"Info/Conflito militar\",\"source\":\"units1\",\"target\":\"unidade1\",\"conflicts\":[\"unidade1\"],\"kind\":\"units\",\"items\":[71],\"native\":\u007b\"title\":\"Predefinição:Info/Conflito militar\",\"revision\":72740211,\"sha256\":\"7234a3e1e48f1120600813cb00e937afca5d78147f63529fbfa120a8508b1611\"}},\u007b\"owner\":\"Info/Conflito militar\",\"source\":\"units2\",\"target\":\"unidade2\",\"conflicts\":[\"unidade2\"],\"kind\":\"units\",\"items\":[71],\"native\":\u007b\"title\":\"Predefinição:Info/Conflito militar\",\"revision\":72740211,\"sha256\":\"7234a3e1e48f1120600813cb00e937afca5d78147f63529fbfa120a8508b1611\"}},\u007b\"owner\":\"Info/Conflito militar\",\"source\":\"units3\",\"target\":\"unidade3\",\"conflicts\":[\"unidade3\"],\"kind\":\"units\",\"items\":[71],\"native\":\u007b\"title\":\"Predefinição:Info/Conflito militar\",\"revision\":72740211,\"sha256\":\"7234a3e1e48f1120600813cb00e937afca5d78147f63529fbfa120a8508b1611\"}},\u007b\"owner\":\"Info/Conflito militar\",\"source\":\"imagem_tamanho\",\"target\":\"imagem-tamanho\",\"conflicts\":[\"imagem-tamanho\",\"imagens_tamanho\"],\"kind\":\"size\",\"items\":[72],\"native\":\u007b\"title\":\"Predefinição:Info/Conflito militar\",\"revision\":72740211,\"sha256\":\"7234a3e1e48f1120600813cb00e937afca5d78147f63529fbfa120a8508b1611\"}}],\"civilFlagFields\":\u007b\"info/cientista\":[\"nacionalidade\",\"cidadania\"],\"info/escritor\":[\"nacionalidade\",\"cidadania\"],\"info/titular de cargo\":[\"nacionalidade\"]},\"femaleOccupations\":\u007b\"redator\":\"redatora\",\"ator\":\"atriz\",\"escritor\":\"escritora\",\"empresário\":\"empresária\",\"político\":\"política\",\"músico\":\"música\",\"engenheiro\":\"engenheira\",\"médico\":\"médica\",\"cientista\":\"cientista\",\"jornalista\":\"jornalista\",\"maquilhador\":\"maquilhadora\",\"diretor\":\"diretora\",\"realizador\":\"realizadora\",\"professor\":\"professora\",\"pesquisador\":\"pesquisadora\",\"investigador\":\"investigadora\",\"advogado\":\"advogada\",\"cantor\":\"cantora\",\"compositor\":\"compositora\",\"pintor\":\"pintora\",\"arquiteto\":\"arquiteta\",\"arquitecto\":\"arquitecta\",\"ilustrador\":\"ilustradora\",\"fotógrafo\":\"fotógrafa\"},\"airportCountryCalls\":[\"GBR\"],\"registry\":\u007b\"schema\":1,\"snapshotId\":\"finite-reader-contracts-2222\",\"nativeAliases\":[\u007b\"title\":\"Info/Biografia\",\"aliases\":[],\"revision\":73325613,\"sha256\":\"3cfd020fb6674b0f637d15e167b1654cf7977c778331371804974924d8bf489d\"},\u007b\"title\":\"Infobox person\",\"aliases\":[],\"revision\":63097825,\"sha256\":\"8837c3d380be59d1fad2ef5f710b4529f14ed263414e15d82d25d6bf0e9d1e89\"},\u007b\"title\":\"Info/Futebolista\",\"aliases\":[],\"revision\":73340185,\"sha256\":\"9a2ef626202052d72c6f0348f4d53026095592e4b7aadc2eac1f4d35b4ac4524\"}],\"records\":[\u007b\"id\":\"pt-native-biography-foreign-key-repair\",\"state\":\"active\",\"source\":\u007b\"wiki\":\"pt\",\"title\":\"Predefinição:Info/Biografia\",\"aliases\":[],\"revision\":73325613,\"sha256\":\"3cfd020fb6674b0f637d15e167b1654cf7977c778331371804974924d8bf489d\"},\"target\":\u007b\"wiki\":\"pt\",\"title\":\"Predefinição:Info/Biografia\",\"revision\":73325613,\"sha256\":\"3cfd020fb6674b0f637d15e167b1654cf7977c778331371804974924d8bf489d\",\"accepted\":[\"alma_mater\",\"assinatura\",\"cônjuge\",\"data_morte\",\"data_nascimento\",\"educação\",\"filhos\",\"imagem\",\"imagem_alt\",\"imagem_legenda\",\"legenda\",\"local_morte\",\"local_nascimento\",\"morte_data\",\"morte_local\",\"nacionalidade\",\"nascimento_data\",\"nascimento_local\",\"nome\",\"nome_completo\",\"ocupação\",\"outros_nomes\",\"progenitores\",\"prêmios\"]},\"proof\":\u007b\"kind\":\"native-contract\",\"defaults\":\"equivalent\",\"suppressions\":\"equivalent\",\"aliasPrecedence\":\"equivalent\",\"dynamic\":\"equivalent\",\"embedding\":\"standalone\",\"defaultScope\":\"explicit-facts\",\"presentation\":\"native-target-layout\",\"nativeSideEffects\":[\u007b\"kind\":\"maintenance-categories\",\"evidence\":\"native-existing-entity-badges-or-local-template-tracking\",\"explicitFactsUnchanged\":true}],\"nativeRepair\":\u007b\"status\":\"verified\",\"originIndependent\":true,\"unconsumedKeys\":[\"name\",\"image\",\"caption\",\"birth_place\",\"death_place\",\"other_names\",\"education\",\"spouse\",\"children\",\"occupation\",\"awards\",\"signature\",\"birth_date\",\"death_date\",\"parents\"],\"nativeReader\":\u007b\"status\":\"verified\",\"coverage\":\"complete\",\"forwarding\":\"resolved\",\"lua\":\"resolved\",\"revision\":73325613,\"sha256\":\"3cfd020fb6674b0f637d15e167b1654cf7977c778331371804974924d8bf489d\"}}},\"fields\":\u007b\"name\":\u007b\"target\":\"nome\",\"transform\":\"identity\",\"evidence\":\u007b\"status\":\"verified\",\"role\":\"person.display.name\",\"sourceConsumed\":false,\"targetConsumed\":true,\"semantics\":\"equivalent\"},\"foreignEvidence\":[\u007b\"wiki\":\"en\",\"title\":\"Template:Infobox person\",\"key\":\"name\",\"revision\":1377571195,\"sha256\":\"cc45e87d74d05111aca4a333291854320a264553a3f7a6b227d14ff8be244ef1\",\"role\":\"person.display.name\",\"consumed\":true,\"semantics\":\"equivalent\"}]},\"nome\":\u007b\"target\":\"nome\",\"transform\":\"identity\",\"evidence\":\u007b\"status\":\"verified\",\"role\":\"person.display.name\",\"sourceConsumed\":true,\"targetConsumed\":true,\"semantics\":\"equivalent\"}},\"image\":\u007b\"target\":\"imagem\",\"transform\":\"identity\",\"evidence\":\u007b\"status\":\"verified\",\"role\":\"person.image.file\",\"sourceConsumed\":false,\"targetConsumed\":true,\"semantics\":\"equivalent\"},\"foreignEvidence\":[\u007b\"wiki\":\"en\",\"title\":\"Template:Infobox person\",\"key\":\"image\",\"revision\":1377571195,\"sha256\":\"cc45e87d74d05111aca4a333291854320a264553a3f7a6b227d14ff8be244ef1\",\"role\":\"person.image.file\",\"consumed\":true,\"semantics\":\"equivalent\"}]},\"imagem\":\u007b\"target\":\"imagem\",\"transform\":\"identity\",\"evidence\":\u007b\"status\":\"verified\",\"role\":\"person.image.file\",\"sourceConsumed\":true,\"targetConsumed\":true,\"semantics\":\"equivalent\"}},\"caption\":\u007b\"target\":\"legenda\",\"transform\":\"identity\",\"evidence\":\u007b\"status\":\"verified\",\"role\":\"person.image.caption\",\"sourceConsumed\":false,\"targetConsumed\":true,\"semantics\":\"equivalent\"},\"foreignEvidence\":[\u007b\"wiki\":\"en\",\"title\":\"Template:Infobox person\",\"key\":\"caption\",\"revision\":1377571195,\"sha256\":\"cc45e87d74d05111aca4a333291854320a264553a3f7a6b227d14ff8be244ef1\",\"role\":\"person.image.caption\",\"consumed\":true,\"semantics\":\"equivalent\"}]},\"legenda\":\u007b\"target\":\"legenda\",\"transform\":\"identity\",\"evidence\":\u007b\"status\":\"verified\",\"role\":\"person.image.caption\",\"sourceConsumed\":true,\"targetConsumed\":true,\"semantics\":\"equivalent\"}},\"birth_place\":\u007b\"target\":\"nascimento_local\",\"transform\":\"identity\",\"evidence\":\u007b\"status\":\"verified\",\"role\":\"person.birth.place\",\"sourceConsumed\":false,\"targetConsumed\":true,\"semantics\":\"equivalent\"},\"foreignEvidence\":[\u007b\"wiki\":\"en\",\"title\":\"Template:Infobox person\",\"key\":\"birth_place\",\"revision\":1377571195,\"sha256\":\"cc45e87d74d05111aca4a333291854320a264553a3f7a6b227d14ff8be244ef1\",\"role\":\"person.birth.place\",\"consumed\":true,\"semantics\":\"equivalent\"}]},\"nascimento_local\":\u007b\"target\":\"nascimento_local\",\"transform\":\"identity\",\"evidence\":\u007b\"status\":\"verified\",\"role\":\"person.birth.place\",\"sourceConsumed\":true,\"targetConsumed\":true,\"semantics\":\"equivalent\"}},\"death_place\":\u007b\"target\":\"morte_local\",\"transform\":\"identity\",\"evidence\":\u007b\"status\":\"verified\",\"role\":\"person.death.place\",\"sourceConsumed\":false,\"targetConsumed\":true,\"semantics\":\"equivalent\"},\"foreignEvidence\":[\u007b\"wiki\":\"en\",\"title\":\"Template:Infobox person\",\"key\":\"death_place\",\"revision\":1377571195,\"sha256\":\"cc45e87d74d05111aca4a333291854320a264553a3f7a6b227d14ff8be244ef1\",\"role\":\"person.death.place\",\"consumed\":true,\"semantics\":\"equivalent\"}]},\"morte_local\":\u007b\"target\":\"morte_local\",\"transform\":\"identity\",\"evidence\":\u007b\"status\":\"verified\",\"role\":\"person.death.place\",\"sourceConsumed\":true,\"targetConsumed\":true,\"semantics\":\"equivalent\"}},\"other_names\":\u007b\"target\":\"outros_nomes\",\"transform\":\"identity\",\"evidence\":\u007b\"status\":\"verified\",\"role\":\"person.other.names\",\"sourceConsumed\":false,\"targetConsumed\":true,\"semantics\":\"equivalent\"},\"foreignEvidence\":[\u007b\"wiki\":\"en\",\"title\":\"Template:Infobox person\",\"key\":\"other_names\",\"revision\":1377571195,\"sha256\":\"cc45e87d74d05111aca4a333291854320a264553a3f7a6b227d14ff8be244ef1\",\"role\":\"person.other.names\",\"consumed\":true,\"semantics\":\"equivalent\"}]},\"outros_nomes\":\u007b\"target\":\"outros_nomes\",\"transform\":\"identity\",\"evidence\":\u007b\"status\":\"verified\",\"role\":\"person.other.names\",\"sourceConsumed\":true,\"targetConsumed\":true,\"semantics\":\"equivalent\"}},\"education\":\u007b\"target\":\"educação\",\"transform\":\"identity\",\"evidence\":\u007b\"status\":\"verified\",\"role\":\"person.education.information\",\"sourceConsumed\":false,\"targetConsumed\":true,\"semantics\":\"equivalent\"},\"foreignEvidence\":[\u007b\"wiki\":\"en\",\"title\":\"Template:Infobox person\",\"key\":\"education\",\"revision\":1377571195,\"sha256\":\"cc45e87d74d05111aca4a333291854320a264553a3f7a6b227d14ff8be244ef1\",\"role\":\"person.education.information\",\"consumed\":true,\"semantics\":\"equivalent\"}]},\"educação\":\u007b\"target\":\"educação\",\"transform\":\"identity\",\"evidence\":\u007b\"status\":\"verified\",\"role\":\"person.education.information\",\"sourceConsumed\":true,\"targetConsumed\":true,\"semantics\":\"equivalent\"}},\"alma_mater\":\u007b\"target\":\"alma_mater\",\"transform\":\"identity\",\"evidence\":\u007b\"status\":\"verified\",\"role\":\"person.education.institution\",\"sourceConsumed\":true,\"targetConsumed\":true,\"semantics\":\"equivalent\"}},\"spouse\":\u007b\"target\":\"cônjuge\",\"transform\":\"identity\",\"evidence\":\u007b\"status\":\"verified\",\"role\":\"person.spouse.information\",\"sourceConsumed\":false,\"targetConsumed\":true,\"semantics\":\"equivalent\"},\"foreignEvidence\":[\u007b\"wiki\":\"en\",\"title\":\"Template:Infobox person\",\"key\":\"spouse\",\"revision\":1377571195,\"sha256\":\"cc45e87d74d05111aca4a333291854320a264553a3f7a6b227d14ff8be244ef1\",\"role\":\"person.spouse.information\",\"consumed\":true,\"semantics\":\"equivalent\"}]},\"cônjuge\":\u007b\"target\":\"cônjuge\",\"transform\":\"identity\",\"evidence\":\u007b\"status\":\"verified\",\"role\":\"person.spouse.information\",\"sourceConsumed\":true,\"targetConsumed\":true,\"semantics\":\"equivalent\"}},\"children\":\u007b\"target\":\"filhos\",\"transform\":\"identity\",\"evidence\":\u007b\"status\":\"verified\",\"role\":\"person.children.information\",\"sourceConsumed\":false,\"targetConsumed\":true,\"semantics\":\"equivalent\"},\"foreignEvidence\":[\u007b\"wiki\":\"en\",\"title\":\"Template:Infobox person\",\"key\":\"children\",\"revision\":1377571195,\"sha256\":\"cc45e87d74d05111aca4a333291854320a264553a3f7a6b227d14ff8be244ef1\",\"role\":\"person.children.information\",\"consumed\":true,\"semantics\":\"equivalent\"}]},\"filhos\":\u007b\"target\":\"filhos\",\"transform\":\"identity\",\"evidence\":\u007b\"status\":\"verified\",\"role\":\"person.children.information\",\"sourceConsumed\":true,\"targetConsumed\":true,\"semantics\":\"equivalent\"}},\"occupation\":\u007b\"target\":\"ocupação\",\"transform\":\"identity\",\"evidence\":\u007b\"status\":\"verified\",\"role\":\"person.occupation.information\",\"sourceConsumed\":false,\"targetConsumed\":true,\"semantics\":\"equivalent\"},\"foreignEvidence\":[\u007b\"wiki\":\"en\",\"title\":\"Template:Infobox person\",\"key\":\"occupation\",\"revision\":1377571195,\"sha256\":\"cc45e87d74d05111aca4a333291854320a264553a3f7a6b227d14ff8be244ef1\",\"role\":\"person.occupation.information\",\"consumed\":true,\"semantics\":\"equivalent\"}]},\"ocupação\":\u007b\"target\":\"ocupação\",\"transform\":\"identity\",\"evidence\":\u007b\"status\":\"verified\",\"role\":\"person.occupation.information\",\"sourceConsumed\":true,\"targetConsumed\":true,\"semantics\":\"equivalent\"}},\"awards\":\u007b\"target\":\"prêmios\",\"transform\":\"identity\",\"evidence\":\u007b\"status\":\"verified\",\"role\":\"person.awards.information\",\"sourceConsumed\":false,\"targetConsumed\":true,\"semantics\":\"equivalent\"},\"foreignEvidence\":[\u007b\"wiki\":\"en\",\"title\":\"Template:Infobox person\",\"key\":\"awards\",\"revision\":1377571195,\"sha256\":\"cc45e87d74d05111aca4a333291854320a264553a3f7a6b227d14ff8be244ef1\",\"role\":\"person.awards.information\",\"consumed\":true,\"semantics\":\"equivalent\"}]},\"prêmios\":\u007b\"target\":\"prêmios\",\"transform\":\"identity\",\"evidence\":\u007b\"status\":\"verified\",\"role\":\"person.awards.information\",\"sourceConsumed\":true,\"targetConsumed\":true,\"semantics\":\"equivalent\"}},\"signature\":\u007b\"target\":\"assinatura\",\"transform\":\"identity\",\"evidence\":\u007b\"status\":\"verified\",\"role\":\"person.signature.file\",\"sourceConsumed\":false,\"targetConsumed\":true,\"semantics\":\"equivalent\"},\"foreignEvidence\":[\u007b\"wiki\":\"en\",\"title\":\"Template:Infobox person\",\"key\":\"signature\",\"revision\":1377571195,\"sha256\":\"cc45e87d74d05111aca4a333291854320a264553a3f7a6b227d14ff8be244ef1\",\"role\":\"person.signature.file\",\"consumed\":true,\"semantics\":\"equivalent\"}]},\"assinatura\":\u007b\"target\":\"assinatura\",\"transform\":\"identity\",\"evidence\":\u007b\"status\":\"verified\",\"role\":\"person.signature.file\",\"sourceConsumed\":true,\"targetConsumed\":true,\"semantics\":\"equivalent\"}},\"birth_date\":\u007b\"target\":\"nascimento_data\",\"transform\":\"date-ymd-to-dmy\",\"evidence\":\u007b\"status\":\"verified\",\"role\":\"person.birth.date\",\"sourceConsumed\":false,\"targetConsumed\":true,\"semantics\":\"equivalent\"},\"foreignEvidence\":[\u007b\"wiki\":\"en\",\"title\":\"Template:Infobox person\",\"key\":\"birth_date\",\"revision\":1377571195,\"sha256\":\"cc45e87d74d05111aca4a333291854320a264553a3f7a6b227d14ff8be244ef1\",\"role\":\"person.birth.date\",\"consumed\":true,\"semantics\":\"equivalent\"}],\"transformEvidence\":\u007b\"source\":\"gregorian-iso-date\",\"target\":\"gregorian-pt-long-date\",\"age\":false,\"categorySideEffects\":false}},\"nascimento_data\":\u007b\"target\":\"nascimento_data\",\"transform\":\"identity\",\"evidence\":\u007b\"status\":\"verified\",\"role\":\"person.birth.date\",\"sourceConsumed\":true,\"targetConsumed\":true,\"semantics\":\"equivalent\"}},\"death_date\":\u007b\"target\":\"morte_data\",\"transform\":\"date-ymd-to-dmy\",\"evidence\":\u007b\"status\":\"verified\",\"role\":\"person.death.date\",\"sourceConsumed\":false,\"targetConsumed\":true,\"semantics\":\"equivalent\"},\"foreignEvidence\":[\u007b\"wiki\":\"en\",\"title\":\"Template:Infobox person\",\"key\":\"death_date\",\"revision\":1377571195,\"sha256\":\"cc45e87d74d05111aca4a333291854320a264553a3f7a6b227d14ff8be244ef1\",\"role\":\"person.death.date\",\"consumed\":true,\"semantics\":\"equivalent\"}],\"transformEvidence\":\u007b\"source\":\"gregorian-iso-date\",\"target\":\"gregorian-pt-long-date\",\"age\":false,\"categorySideEffects\":false}},\"morte_data\":\u007b\"target\":\"morte_data\",\"transform\":\"identity\",\"evidence\":\u007b\"status\":\"verified\",\"role\":\"person.death.date\",\"sourceConsumed\":true,\"targetConsumed\":true,\"semantics\":\"equivalent\"}},\"parents\":\u007b\"target\":\"progenitores\",\"transform\":\"identity\",\"evidence\":\u007b\"status\":\"verified\",\"role\":\"person.parents.information\",\"sourceConsumed\":false,\"targetConsumed\":true,\"semantics\":\"equivalent\"},\"foreignEvidence\":[\u007b\"wiki\":\"en\",\"title\":\"Template:Infobox person\",\"key\":\"parents\",\"revision\":1377571195,\"sha256\":\"cc45e87d74d05111aca4a333291854320a264553a3f7a6b227d14ff8be244ef1\",\"role\":\"person.parents.information\",\"consumed\":true,\"semantics\":\"equivalent\"}]},\"progenitores\":\u007b\"target\":\"progenitores\",\"transform\":\"identity\",\"evidence\":\u007b\"status\":\"verified\",\"role\":\"person.parents.information\",\"sourceConsumed\":true,\"targetConsumed\":true,\"semantics\":\"equivalent\"}},\"local_nascimento\":\u007b\"target\":\"local_nascimento\",\"transform\":\"identity\",\"evidence\":\u007b\"status\":\"verified\",\"role\":\"person.birth.place\",\"sourceConsumed\":true,\"targetConsumed\":true,\"semantics\":\"equivalent\"}},\"local_morte\":\u007b\"target\":\"local_morte\",\"transform\":\"identity\",\"evidence\":\u007b\"status\":\"verified\",\"role\":\"person.death.place\",\"sourceConsumed\":true,\"targetConsumed\":true,\"semantics\":\"equivalent\"}},\"data_nascimento\":\u007b\"target\":\"data_nascimento\",\"transform\":\"identity\",\"evidence\":\u007b\"status\":\"verified\",\"role\":\"person.birth.date\",\"sourceConsumed\":true,\"targetConsumed\":true,\"semantics\":\"equivalent\"}},\"data_morte\":\u007b\"target\":\"data_morte\",\"transform\":\"identity\",\"evidence\":\u007b\"status\":\"verified\",\"role\":\"person.death.date\",\"sourceConsumed\":true,\"targetConsumed\":true,\"semantics\":\"equivalent\"}},\"imagem_legenda\":\u007b\"target\":\"imagem_legenda\",\"transform\":\"identity\",\"evidence\":\u007b\"status\":\"verified\",\"role\":\"person.image.caption\",\"sourceConsumed\":true,\"targetConsumed\":true,\"semantics\":\"equivalent\"}},\"imagem_alt\":\u007b\"target\":\"imagem_alt\",\"transform\":\"identity\",\"evidence\":\u007b\"status\":\"verified\",\"role\":\"person.image.alternative-text\",\"sourceConsumed\":true,\"targetConsumed\":true,\"semantics\":\"equivalent\"}},\"nacionalidade\":\u007b\"target\":\"nacionalidade\",\"transform\":\"identity\",\"evidence\":\u007b\"status\":\"verified\",\"role\":\"person.nationality.information\",\"sourceConsumed\":true,\"targetConsumed\":true,\"semantics\":\"equivalent\"}},\"nome_completo\":\u007b\"target\":\"nome_completo\",\"transform\":\"identity\",\"evidence\":\u007b\"status\":\"verified\",\"role\":\"person.full.name\",\"sourceConsumed\":true,\"targetConsumed\":true,\"semantics\":\"equivalent\"}}},\"preconditions\":\u007b\"literalNonemptyWhenPresentKeys\":[\"name\"],\"positional\":\"reject\"},\"mode\":\"native-repair\"},\u007b\"id\":\"pt-native-person-wrapper\",\"state\":\"active\",\"source\":\u007b\"wiki\":\"pt\",\"title\":\"Predefinição:Infobox person\",\"aliases\":[],\"revision\":63097825,\"sha256\":\"8837c3d380be59d1fad2ef5f710b4529f14ed263414e15d82d25d6bf0e9d1e89\"},\"target\":\u007b\"wiki\":\"pt\",\"title\":\"Predefinição:Info/Biografia\",\"revision\":73325613,\"sha256\":\"3cfd020fb6674b0f637d15e167b1654cf7977c778331371804974924d8bf489d\",\"accepted\":[\"alma_mater\",\"assinatura\",\"cônjuge\",\"educação\",\"filhos\",\"imagem\",\"legenda\",\"morte_data\",\"morte_local\",\"nacionalidade\",\"nascimento_data\",\"nascimento_local\",\"nome\",\"nome_de_batismo\",\"ocupação\",\"outros_nomes\",\"parentesco\",\"prêmios\"]},\"proof\":\u007b\"kind\":\"native-contract\",\"defaults\":\"equivalent\",\"suppressions\":\"equivalent\",\"aliasPrecedence\":\"equivalent\",\"dynamic\":\"equivalent\",\"embedding\":\"standalone\",\"defaultScope\":\"explicit-facts\",\"presentation\":\"native-target-layout\",\"nativeSideEffects\":[\u007b\"kind\":\"maintenance-categories\",\"evidence\":\"native-existing-entity-badges-or-local-template-tracking\",\"explicitFactsUnchanged\":true}],\"nativeWrapper\":\u007b\"status\":\"verified\",\"originIndependent\":true,\"unconsumedKeys\":[],\"sourceReader\":\u007b\"status\":\"verified\",\"coverage\":\"complete\",\"forwarding\":\"resolved\",\"lua\":\"absent\",\"revision\":63097825,\"sha256\":\"8837c3d380be59d1fad2ef5f710b4529f14ed263414e15d82d25d6bf0e9d1e89\"},\"targetReader\":\u007b\"status\":\"verified\",\"coverage\":\"complete\",\"forwarding\":\"resolved\",\"lua\":\"resolved\",\"revision\":73325613,\"sha256\":\"3cfd020fb6674b0f637d15e167b1654cf7977c778331371804974924d8bf489d\"}}},\"fields\":\u007b\"name\":\u007b\"target\":\"nome\",\"transform\":\"identity\",\"evidence\":\u007b\"status\":\"verified\",\"role\":\"person.display.name\",\"sourceConsumed\":true,\"targetConsumed\":true,\"semantics\":\"equivalent\"}},\"image\":\u007b\"target\":\"imagem\",\"transform\":\"identity\",\"evidence\":\u007b\"status\":\"verified\",\"role\":\"person.image.file\",\"sourceConsumed\":true,\"targetConsumed\":true,\"semantics\":\"equivalent\"}},\"caption\":\u007b\"target\":\"legenda\",\"transform\":\"identity\",\"evidence\":\u007b\"status\":\"verified\",\"role\":\"person.image.caption\",\"sourceConsumed\":true,\"targetConsumed\":true,\"semantics\":\"equivalent\"}},\"birth_place\":\u007b\"target\":\"nascimento_local\",\"transform\":\"identity\",\"evidence\":\u007b\"status\":\"verified\",\"role\":\"person.birth.place\",\"sourceConsumed\":true,\"targetConsumed\":true,\"semantics\":\"equivalent\"}},\"death_place\":\u007b\"target\":\"morte_local\",\"transform\":\"identity\",\"evidence\":\u007b\"status\":\"verified\",\"role\":\"person.death.place\",\"sourceConsumed\":true,\"targetConsumed\":true,\"semantics\":\"equivalent\"}},\"other_names\":\u007b\"target\":\"outros_nomes\",\"transform\":\"identity\",\"evidence\":\u007b\"status\":\"verified\",\"role\":\"person.other.names\",\"sourceConsumed\":true,\"targetConsumed\":true,\"semantics\":\"equivalent\"}},\"education\":\u007b\"target\":\"educação\",\"transform\":\"identity\",\"evidence\":\u007b\"status\":\"verified\",\"role\":\"person.education.information\",\"sourceConsumed\":true,\"targetConsumed\":true,\"semantics\":\"equivalent\"}},\"alma_mater\":\u007b\"target\":\"alma_mater\",\"transform\":\"identity\",\"evidence\":\u007b\"status\":\"verified\",\"role\":\"person.education.institution\",\"sourceConsumed\":true,\"targetConsumed\":true,\"semantics\":\"equivalent\"}},\"spouse\":\u007b\"target\":\"cônjuge\",\"transform\":\"identity\",\"evidence\":\u007b\"status\":\"verified\",\"role\":\"person.spouse.information\",\"sourceConsumed\":true,\"targetConsumed\":true,\"semantics\":\"equivalent\"}},\"children\":\u007b\"target\":\"filhos\",\"transform\":\"identity\",\"evidence\":\u007b\"status\":\"verified\",\"role\":\"person.children.information\",\"sourceConsumed\":true,\"targetConsumed\":true,\"semantics\":\"equivalent\"}},\"occupation\":\u007b\"target\":\"ocupação\",\"transform\":\"identity\",\"evidence\":\u007b\"status\":\"verified\",\"role\":\"person.occupation.information\",\"sourceConsumed\":true,\"targetConsumed\":true,\"semantics\":\"equivalent\"}},\"awards\":\u007b\"target\":\"prêmios\",\"transform\":\"identity\",\"evidence\":\u007b\"status\":\"verified\",\"role\":\"person.awards.information\",\"sourceConsumed\":true,\"targetConsumed\":true,\"semantics\":\"equivalent\"}},\"signature\":\u007b\"target\":\"assinatura\",\"transform\":\"identity\",\"evidence\":\u007b\"status\":\"verified\",\"role\":\"person.signature.file\",\"sourceConsumed\":true,\"targetConsumed\":true,\"semantics\":\"equivalent\"}},\"birth_date\":\u007b\"target\":\"nascimento_data\",\"transform\":\"date-ymd-to-dmy\",\"evidence\":\u007b\"status\":\"verified\",\"role\":\"person.birth.date\",\"sourceConsumed\":true,\"targetConsumed\":true,\"semantics\":\"equivalent\"},\"transformEvidence\":\u007b\"source\":\"gregorian-iso-date\",\"target\":\"gregorian-pt-long-date\",\"age\":false,\"categorySideEffects\":false}},\"death_date\":\u007b\"target\":\"morte_data\",\"transform\":\"date-ymd-to-dmy\",\"evidence\":\u007b\"status\":\"verified\",\"role\":\"person.death.date\",\"sourceConsumed\":true,\"targetConsumed\":true,\"semantics\":\"equivalent\"},\"transformEvidence\":\u007b\"source\":\"gregorian-iso-date\",\"target\":\"gregorian-pt-long-date\",\"age\":false,\"categorySideEffects\":false}},\"birth_name\":\u007b\"target\":\"nome_de_batismo\",\"transform\":\"identity\",\"evidence\":\u007b\"status\":\"verified\",\"role\":\"person.native-wrapper.full-name\",\"sourceConsumed\":true,\"targetConsumed\":true,\"semantics\":\"equivalent\"}},\"nationality\":\u007b\"target\":\"nacionalidade\",\"transform\":\"identity\",\"evidence\":\u007b\"status\":\"verified\",\"role\":\"person.nationality.information\",\"sourceConsumed\":true,\"targetConsumed\":true,\"semantics\":\"equivalent\"}},\"parents\":\u007b\"target\":\"parentesco\",\"transform\":\"identity\",\"evidence\":\u007b\"status\":\"verified\",\"role\":\"person.native-wrapper.kinship\",\"sourceConsumed\":true,\"targetConsumed\":true,\"semantics\":\"equivalent\"}},\"ocupation\":\u007b\"target\":\"ocupação\",\"transform\":\"identity\",\"evidence\":\u007b\"status\":\"verified\",\"role\":\"person.occupation.information\",\"sourceConsumed\":true,\"targetConsumed\":true,\"semantics\":\"equivalent\"}}},\"preconditions\":\u007b\"requiredKeys\":[\"name\"],\"literalNonemptyKeys\":[\"name\"],\"positional\":\"reject\",\"mutuallyExclusiveNonempty\":[[\"education\",\"alma_mater\"]]},\"mode\":\"native-wrapper\"},\u007b\"id\":\"en-person-explicit-subset\",\"state\":\"active\",\"source\":\u007b\"wiki\":\"en\",\"title\":\"Template:Infobox person\",\"aliases\":[],\"revision\":1377571195,\"sha256\":\"cc45e87d74d05111aca4a333291854320a264553a3f7a6b227d14ff8be244ef1\"},\"target\":\u007b\"wiki\":\"pt\",\"title\":\"Predefinição:Info/Biografia\",\"revision\":73325613,\"sha256\":\"3cfd020fb6674b0f637d15e167b1654cf7977c778331371804974924d8bf489d\",\"accepted\":[\"alma_mater\",\"assinatura\",\"cônjuge\",\"educação\",\"filhos\",\"imagem\",\"legenda\",\"morte_data\",\"morte_local\",\"nascimento_data\",\"nascimento_local\",\"nome\",\"ocupação\",\"outros_nomes\",\"progenitores\",\"prêmios\",\"nome_nascimento\",\"cidadania\",\"conhecido_por\",\"obras\",\"créditos\",\"obras_notáveis\",\"período_atividade\",\"empregador\",\"organização\",\"organizações\",\"nome_nativo\",\"nome_nativo_lang\",\"causa_morte\",\"sepultamento\",\"enterro_local\",\"módulo\",\"módulo2\",\"módulo3\",\"módulo4\",\"módulo5\",\"módulo6\",\"site\"]},\"proof\":\u007b\"kind\":\"native-contract\",\"defaults\":\"equivalent\",\"suppressions\":\"equivalent\",\"aliasPrecedence\":\"equivalent\",\"dynamic\":\"equivalent\",\"embedding\":\"standalone\",\"defaultScope\":\"explicit-facts\",\"presentation\":\"native-target-layout\",\"nativeSideEffects\":[\u007b\"kind\":\"maintenance-categories\",\"evidence\":\"native-existing-entity-badges-or-local-template-tracking\",\"explicitFactsUnchanged\":true}],\"sourceConsumers\":[\u007b\"title\":\"Module:Person date\",\"revision\":1325970701,\"sha256\":\"5a0321bd7f13b9a0f1919d3b1767202d717a6c4852b1fae465286fb09c30311e\",\"contract\":\"complete valid ISO dates return the original scalar without calculating an age\"}]},\"fields\":\u007b\"name\":\u007b\"target\":\"nome\",\"transform\":\"identity\",\"evidence\":\u007b\"status\":\"verified\",\"role\":\"person.display.name\",\"sourceConsumed\":true,\"targetConsumed\":true,\"semantics\":\"equivalent\"}},\"image\":\u007b\"target\":\"imagem\",\"transform\":\"identity\",\"evidence\":\u007b\"status\":\"verified\",\"role\":\"person.image.file\",\"sourceConsumed\":true,\"targetConsumed\":true,\"semantics\":\"equivalent\"}},\"caption\":\u007b\"target\":\"legenda\",\"transform\":\"identity\",\"evidence\":\u007b\"status\":\"verified\",\"role\":\"person.image.caption\",\"sourceConsumed\":true,\"targetConsumed\":true,\"semantics\":\"equivalent\"}},\"birth_place\":\u007b\"target\":\"nascimento_local\",\"transform\":\"identity\",\"evidence\":\u007b\"status\":\"verified\",\"role\":\"person.birth.place\",\"sourceConsumed\":true,\"targetConsumed\":true,\"semantics\":\"equivalent\"}},\"death_place\":\u007b\"target\":\"morte_local\",\"transform\":\"identity\",\"evidence\":\u007b\"status\":\"verified\",\"role\":\"person.death.place\",\"sourceConsumed\":true,\"targetConsumed\":true,\"semantics\":\"equivalent\"}},\"other_names\":\u007b\"target\":\"outros_nomes\",\"transform\":\"identity\",\"evidence\":\u007b\"status\":\"verified\",\"role\":\"person.other.names\",\"sourceConsumed\":true,\"targetConsumed\":true,\"semantics\":\"equivalent\"}},\"education\":\u007b\"target\":\"educação\",\"transform\":\"identity\",\"evidence\":\u007b\"status\":\"verified\",\"role\":\"person.education.information\",\"sourceConsumed\":true,\"targetConsumed\":true,\"semantics\":\"equivalent\"}},\"alma_mater\":\u007b\"target\":\"alma_mater\",\"transform\":\"identity\",\"evidence\":\u007b\"status\":\"verified\",\"role\":\"person.education.institution\",\"sourceConsumed\":true,\"targetConsumed\":true,\"semantics\":\"equivalent\"}},\"spouse\":\u007b\"target\":\"cônjuge\",\"transform\":\"identity\",\"evidence\":\u007b\"status\":\"verified\",\"role\":\"person.spouse.information\",\"sourceConsumed\":true,\"targetConsumed\":true,\"semantics\":\"equivalent\"}},\"children\":\u007b\"target\":\"filhos\",\"transform\":\"identity\",\"evidence\":\u007b\"status\":\"verified\",\"role\":\"person.children.information\",\"sourceConsumed\":true,\"targetConsumed\":true,\"semantics\":\"equivalent\"}},\"occupation\":\u007b\"target\":\"ocupação\",\"transform\":\"identity\",\"evidence\":\u007b\"status\":\"verified\",\"role\":\"person.occupation.information\",\"sourceConsumed\":true,\"targetConsumed\":true,\"semantics\":\"equivalent\"}},\"awards\":\u007b\"target\":\"prêmios\",\"transform\":\"identity\",\"evidence\":\u007b\"status\":\"verified\",\"role\":\"person.awards.information\",\"sourceConsumed\":true,\"targetConsumed\":true,\"semantics\":\"equivalent\"}},\"signature\":\u007b\"target\":\"assinatura\",\"transform\":\"identity\",\"evidence\":\u007b\"status\":\"verified\",\"role\":\"person.signature.file\",\"sourceConsumed\":true,\"targetConsumed\":true,\"semantics\":\"equivalent\"}},\"birth_date\":\u007b\"target\":\"nascimento_data\",\"transform\":\"date-ymd-to-dmy\",\"evidence\":\u007b\"status\":\"verified\",\"role\":\"person.birth.date\",\"sourceConsumed\":true,\"targetConsumed\":true,\"semantics\":\"equivalent\"},\"transformEvidence\":\u007b\"source\":\"gregorian-iso-date\",\"target\":\"gregorian-pt-long-date\",\"age\":false,\"categorySideEffects\":false}},\"death_date\":\u007b\"target\":\"morte_data\",\"transform\":\"date-ymd-to-dmy\",\"evidence\":\u007b\"status\":\"verified\",\"role\":\"person.death.date\",\"sourceConsumed\":true,\"targetConsumed\":true,\"semantics\":\"equivalent\"},\"transformEvidence\":\u007b\"source\":\"gregorian-iso-date\",\"target\":\"gregorian-pt-long-date\",\"age\":false,\"categorySideEffects\":false}},\"parents\":\u007b\"target\":\"progenitores\",\"transform\":\"identity\",\"evidence\":\u007b\"status\":\"verified\",\"role\":\"person.parents.information\",\"sourceConsumed\":true,\"targetConsumed\":true,\"semantics\":\"equivalent\"}},\"birth_name\":\u007b\"target\":\"nome_nascimento\",\"transform\":\"identity\",\"evidence\":\u007b\"status\":\"verified\",\"role\":\"person.birth.name\",\"sourceConsumed\":true,\"targetConsumed\":true,\"semantics\":\"equivalent\"}},\"citizenship\":\u007b\"target\":\"cidadania\",\"transform\":\"identity\",\"evidence\":\u007b\"status\":\"verified\",\"role\":\"person.citizenship\",\"sourceConsumed\":true,\"targetConsumed\":true,\"semantics\":\"equivalent\"}},\"known_for\":\u007b\"target\":\"conhecido_por\",\"transform\":\"identity\",\"evidence\":\u007b\"status\":\"verified\",\"role\":\"person.known.for\",\"sourceConsumed\":true,\"targetConsumed\":true,\"semantics\":\"equivalent\"}},\"works\":\u007b\"target\":\"obras\",\"transform\":\"identity\",\"evidence\":\u007b\"status\":\"verified\",\"role\":\"person.works\",\"sourceConsumed\":true,\"targetConsumed\":true,\"semantics\":\"equivalent\"}},\"credits\":\u007b\"target\":\"créditos\",\"transform\":\"identity\",\"evidence\":\u007b\"status\":\"verified\",\"role\":\"person.credits\",\"sourceConsumed\":true,\"targetConsumed\":true,\"semantics\":\"equivalent\"}},\"notable_works\":\u007b\"target\":\"obras_notáveis\",\"transform\":\"identity\",\"evidence\":\u007b\"status\":\"verified\",\"role\":\"person.notable.works\",\"sourceConsumed\":true,\"targetConsumed\":true,\"semantics\":\"equivalent\"}},\"years_active\":\u007b\"target\":\"período_atividade\",\"transform\":\"identity\",\"evidence\":\u007b\"status\":\"verified\",\"role\":\"person.years.active\",\"sourceConsumed\":true,\"targetConsumed\":true,\"semantics\":\"equivalent\"}},\"employer\":\u007b\"target\":\"empregador\",\"transform\":\"identity\",\"evidence\":\u007b\"status\":\"verified\",\"role\":\"person.employer\",\"sourceConsumed\":true,\"targetConsumed\":true,\"semantics\":\"equivalent\"}},\"organisation\":\u007b\"target\":\"organização\",\"transform\":\"identity\",\"evidence\":\u007b\"status\":\"verified\",\"role\":\"person.organisation\",\"sourceConsumed\":true,\"targetConsumed\":true,\"semantics\":\"equivalent\"}},\"organization\":\u007b\"target\":\"organização\",\"transform\":\"identity\",\"evidence\":\u007b\"status\":\"verified\",\"role\":\"person.organization\",\"sourceConsumed\":true,\"targetConsumed\":true,\"semantics\":\"equivalent\"}},\"organizations\":\u007b\"target\":\"organizações\",\"transform\":\"identity\",\"evidence\":\u007b\"status\":\"verified\",\"role\":\"person.organizations\",\"sourceConsumed\":true,\"targetConsumed\":true,\"semantics\":\"equivalent\"}},\"native_name\":\u007b\"target\":\"nome_nativo\",\"transform\":\"identity\",\"evidence\":\u007b\"status\":\"verified\",\"role\":\"person.native.name\",\"sourceConsumed\":true,\"targetConsumed\":true,\"semantics\":\"equivalent\"}},\"native_name_lang\":\u007b\"target\":\"nome_nativo_lang\",\"transform\":\"identity\",\"evidence\":\u007b\"status\":\"verified\",\"role\":\"person.native.name.lang\",\"sourceConsumed\":true,\"targetConsumed\":true,\"semantics\":\"equivalent\"}},\"death_cause\":\u007b\"target\":\"causa_morte\",\"transform\":\"identity\",\"evidence\":\u007b\"status\":\"verified\",\"role\":\"person.death.cause\",\"sourceConsumed\":true,\"targetConsumed\":true,\"semantics\":\"equivalent\"}},\"resting_place\":\u007b\"target\":\"sepultamento\",\"transform\":\"identity\",\"evidence\":\u007b\"status\":\"verified\",\"role\":\"person.resting.place\",\"sourceConsumed\":true,\"targetConsumed\":true,\"semantics\":\"equivalent\"}},\"burial_place\":\u007b\"target\":\"enterro_local\",\"transform\":\"identity\",\"evidence\":\u007b\"status\":\"verified\",\"role\":\"person.burial.place\",\"sourceConsumed\":true,\"targetConsumed\":true,\"semantics\":\"equivalent\"}},\"module\":\u007b\"target\":\"módulo\",\"transform\":\"identity\",\"evidence\":\u007b\"status\":\"verified\",\"role\":\"person.embedded.module\",\"sourceConsumed\":true,\"targetConsumed\":true,\"semantics\":\"equivalent\"}},\"module2\":\u007b\"target\":\"módulo2\",\"transform\":\"identity\",\"evidence\":\u007b\"status\":\"verified\",\"role\":\"person.embedded.module2\",\"sourceConsumed\":true,\"targetConsumed\":true,\"semantics\":\"equivalent\"}},\"module3\":\u007b\"target\":\"módulo3\",\"transform\":\"identity\",\"evidence\":\u007b\"status\":\"verified\",\"role\":\"person.embedded.module3\",\"sourceConsumed\":true,\"targetConsumed\":true,\"semantics\":\"equivalent\"}},\"module4\":\u007b\"target\":\"módulo4\",\"transform\":\"identity\",\"evidence\":\u007b\"status\":\"verified\",\"role\":\"person.embedded.module4\",\"sourceConsumed\":true,\"targetConsumed\":true,\"semantics\":\"equivalent\"}},\"module5\":\u007b\"target\":\"módulo5\",\"transform\":\"identity\",\"evidence\":\u007b\"status\":\"verified\",\"role\":\"person.embedded.module5\",\"sourceConsumed\":true,\"targetConsumed\":true,\"semantics\":\"equivalent\"}},\"module6\":\u007b\"target\":\"módulo6\",\"transform\":\"identity\",\"evidence\":\u007b\"status\":\"verified\",\"role\":\"person.embedded.module6\",\"sourceConsumed\":true,\"targetConsumed\":true,\"semantics\":\"equivalent\"}},\"website\":\u007b\"target\":\"site\",\"transform\":\"identity\",\"evidence\":\u007b\"status\":\"verified\",\"role\":\"person.website\",\"sourceConsumed\":true,\"targetConsumed\":true,\"semantics\":\"equivalent\"}}},\"preconditions\":\u007b\"requiredKeys\":[\"name\"],\"literalNonemptyKeys\":[\"name\"],\"positional\":\"reject\",\"mutuallyExclusiveNonempty\":[[\"education\",\"alma_mater\"],[\"works\",\"credits\",\"notable_works\"],[\"organisation\",\"organization\",\"organizations\"],[\"burial_place\",\"resting_place\"]]}},\u007b\"id\":\"en-football-literal-subset\",\"state\":\"active\",\"source\":\u007b\"wiki\":\"en\",\"title\":\"Template:Infobox football biography\",\"aliases\":[],\"revision\":1375474059,\"sha256\":\"82f2de1249f37b830a8ea72555e8007a7fa5810a4a37ac9c0fef80800c2e589a\"},\"target\":\u007b\"wiki\":\"pt\",\"title\":\"Predefinição:Info/Futebolista\",\"revision\":73340185,\"sha256\":\"9a2ef626202052d72c6f0348f4d53026095592e4b7aadc2eac1f4d35b4ac4524\",\"accepted\":[\"data_nascimento\",\"imagem\",\"imagem_legenda\",\"imagem_tamanho\",\"morte_data\",\"morte_local\",\"nascimento_local\",\"nome\",\"nomecompleto\",\"posição\"]},\"proof\":\u007b\"kind\":\"native-contract\",\"defaults\":\"equivalent\",\"suppressions\":\"equivalent\",\"aliasPrecedence\":\"equivalent\",\"dynamic\":\"equivalent\",\"embedding\":\"standalone\",\"defaultScope\":\"explicit-facts\",\"presentation\":\"native-target-layout\",\"nativeSideEffects\":[\u007b\"kind\":\"maintenance-categories\",\"evidence\":\"native-existing-entity-badges-or-local-template-tracking\",\"explicitFactsUnchanged\":true}],\"sourceConsumers\":[\u007b\"title\":\"Module:Person date\",\"revision\":1325970701,\"sha256\":\"5a0321bd7f13b9a0f1919d3b1767202d717a6c4852b1fae465286fb09c30311e\",\"contract\":\"complete valid ISO dates return the original scalar without calculating an age\"},\u007b\"title\":\"Module:Footballer positions\",\"revision\":1329576279,\"sha256\":\"811339da2ab9e41b22b16d292b8be2f48049f5e5aac2b84999656c987c84607c\",\"contract\":\"only four fixed canonical playing roles; no free-text translation or career-statistic reconstruction\"}]},\"fields\":\u007b\"name\":\u007b\"target\":\"nome\",\"transform\":\"identity\",\"evidence\":\u007b\"status\":\"verified\",\"role\":\"person.display.name\",\"sourceConsumed\":true,\"targetConsumed\":true,\"semantics\":\"equivalent\"}},\"full_name\":\u007b\"target\":\"nomecompleto\",\"transform\":\"identity\",\"evidence\":\u007b\"status\":\"verified\",\"role\":\"person.full.name\",\"sourceConsumed\":true,\"targetConsumed\":true,\"semantics\":\"equivalent\"}},\"fullname\":\u007b\"target\":\"nomecompleto\",\"transform\":\"identity\",\"evidence\":\u007b\"status\":\"verified\",\"role\":\"person.full.name\",\"sourceConsumed\":true,\"targetConsumed\":true,\"semantics\":\"equivalent\"}},\"image\":\u007b\"target\":\"imagem\",\"transform\":\"identity\",\"evidence\":\u007b\"status\":\"verified\",\"role\":\"person.image.file\",\"sourceConsumed\":true,\"targetConsumed\":true,\"semantics\":\"equivalent\"}},\"caption\":\u007b\"target\":\"imagem_legenda\",\"transform\":\"identity\",\"evidence\":\u007b\"status\":\"verified\",\"role\":\"person.image.caption\",\"sourceConsumed\":true,\"targetConsumed\":true,\"semantics\":\"equivalent\"}},\"image_size\":\u007b\"target\":\"imagem_tamanho\",\"transform\":\"identity\",\"evidence\":\u007b\"status\":\"verified\",\"role\":\"person.image.size\",\"sourceConsumed\":true,\"targetConsumed\":true,\"semantics\":\"equivalent\"}},\"birth_date\":\u007b\"target\":\"data_nascimento\",\"transform\":\"date-ymd-to-dmy\",\"evidence\":\u007b\"status\":\"verified\",\"role\":\"person.birth.date\",\"sourceConsumed\":true,\"targetConsumed\":true,\"semantics\":\"equivalent\"},\"transformEvidence\":\u007b\"source\":\"gregorian-iso-date\",\"target\":\"gregorian-pt-long-date\",\"age\":false,\"categorySideEffects\":false}},\"birth_place\":\u007b\"target\":\"nascimento_local\",\"transform\":\"identity\",\"evidence\":\u007b\"status\":\"verified\",\"role\":\"person.birth.place\",\"sourceConsumed\":true,\"targetConsumed\":true,\"semantics\":\"equivalent\"}},\"death_date\":\u007b\"target\":\"morte_data\",\"transform\":\"date-ymd-to-dmy\",\"evidence\":\u007b\"status\":\"verified\",\"role\":\"person.death.date\",\"sourceConsumed\":true,\"targetConsumed\":true,\"semantics\":\"equivalent\"},\"transformEvidence\":\u007b\"source\":\"gregorian-iso-date\",\"target\":\"gregorian-pt-long-date\",\"age\":false,\"categorySideEffects\":false}},\"death_place\":\u007b\"target\":\"morte_local\",\"transform\":\"identity\",\"evidence\":\u007b\"status\":\"verified\",\"role\":\"person.death.place\",\"sourceConsumed\":true,\"targetConsumed\":true,\"semantics\":\"equivalent\"}},\"position\":\u007b\"target\":\"posição\",\"transform\":\"literal-map\",\"evidence\":\u007b\"status\":\"verified\",\"role\":\"football.playing.position\",\"sourceConsumed\":true,\"targetConsumed\":true,\"semantics\":\"equivalent\"},\"values\":\u007b\"goalkeeper\":\"goleiro\",\"Goalkeeper\":\"goleiro\",\"defender\":\"defensor\",\"Defender\":\"defensor\",\"midfielder\":\"meio-campista\",\"Midfielder\":\"meio-campista\",\"forward\":\"atacante\",\"Forward\":\"atacante\"}}},\"preconditions\":\u007b\"requiredKeys\":[\"name\"],\"literalNonemptyKeys\":[\"name\"],\"bareFileKeys\":[\"image\"],\"requiresNonemptyWhenPresent\":\u007b\"image\":[\"caption\"],\"caption\":[\"image\"]},\"positional\":\"reject\"}},\u007b\"id\":\"ca-internal-person-header-collision\",\"state\":\"unresolved\",\"source\":\u007b\"wiki\":\"ca\",\"title\":\"Plantilla:Infobox person\",\"aliases\":[],\"revision\":39124816,\"sha256\":\"93ea6ecbfe101e2c1de5f85fdfb03947ba50381a99116cf9c2fe4eff6eda84bd\"},\"discovery\":\u007b\"status\":\"different-native-reader-and-wikidata-fallback\",\"activation\":\"never-by-title-or-key-resemblance\"}},\u007b\"id\":\"en-scientist-explicit-subset\",\"state\":\"active\",\"source\":\u007b\"wiki\":\"en\",\"title\":\"Template:Infobox scientist\",\"aliases\":[],\"revision\":1372074307,\"sha256\":\"4a7ec437eaab607f24f5cb10a8d26046872173374fa565888df7c79ace679cc4\"},\"target\":\u007b\"wiki\":\"pt\",\"title\":\"Predefinição:Info/Biografia\",\"revision\":73325613,\"sha256\":\"3cfd020fb6674b0f637d15e167b1654cf7977c778331371804974924d8bf489d\",\"accepted\":[\"alma_mater\",\"assinatura\",\"cônjuge\",\"educação\",\"filhos\",\"imagem\",\"legenda\",\"morte_data\",\"morte_local\",\"nascimento_data\",\"nascimento_local\",\"nome\",\"ocupação\",\"outros_nomes\",\"progenitores\",\"prêmios\",\"nome_nascimento\",\"cidadania\",\"conhecido_por\",\"obras\",\"créditos\",\"obras_notáveis\",\"período_atividade\",\"empregador\",\"organização\",\"organizações\",\"nome_nativo\",\"nome_nativo_lang\",\"causa_morte\",\"sepultamento\",\"enterro_local\",\"módulo\",\"módulo2\",\"módulo3\",\"módulo4\",\"módulo5\",\"módulo6\",\"site\",\"instituicoes_trabalho\",\"orientador\",\"orientadores\",\"orientados\",\"campo\"]},\"proof\":\u007b\"kind\":\"native-contract\",\"defaults\":\"equivalent\",\"suppressions\":\"equivalent\",\"aliasPrecedence\":\"equivalent\",\"dynamic\":\"equivalent\",\"embedding\":\"standalone\",\"defaultScope\":\"explicit-facts\",\"presentation\":\"native-target-layout\",\"nativeSideEffects\":[\u007b\"kind\":\"maintenance-categories\",\"evidence\":\"native-existing-entity-badges-or-local-template-tracking\",\"explicitFactsUnchanged\":true}],\"sourceConsumers\":[\u007b\"title\":\"Module:Person date\",\"revision\":1325970701,\"sha256\":\"5a0321bd7f13b9a0f1919d3b1767202d717a6c4852b1fae465286fb09c30311e\",\"contract\":\"complete valid ISO dates return the original scalar without calculating an age\"}]},\"fields\":\u007b\"name\":\u007b\"target\":\"nome\",\"transform\":\"identity\",\"evidence\":\u007b\"status\":\"verified\",\"role\":\"person.display.name\",\"sourceConsumed\":true,\"targetConsumed\":true,\"semantics\":\"equivalent\"}},\"image\":\u007b\"target\":\"imagem\",\"transform\":\"identity\",\"evidence\":\u007b\"status\":\"verified\",\"role\":\"person.image.file\",\"sourceConsumed\":true,\"targetConsumed\":true,\"semantics\":\"equivalent\"}},\"caption\":\u007b\"target\":\"legenda\",\"transform\":\"identity\",\"evidence\":\u007b\"status\":\"verified\",\"role\":\"person.image.caption\",\"sourceConsumed\":true,\"targetConsumed\":true,\"semantics\":\"equivalent\"}},\"birth_place\":\u007b\"target\":\"nascimento_local\",\"transform\":\"identity\",\"evidence\":\u007b\"status\":\"verified\",\"role\":\"person.birth.place\",\"sourceConsumed\":true,\"targetConsumed\":true,\"semantics\":\"equivalent\"}},\"death_place\":\u007b\"target\":\"morte_local\",\"transform\":\"identity\",\"evidence\":\u007b\"status\":\"verified\",\"role\":\"person.death.place\",\"sourceConsumed\":true,\"targetConsumed\":true,\"semantics\":\"equivalent\"}},\"other_names\":\u007b\"target\":\"outros_nomes\",\"transform\":\"identity\",\"evidence\":\u007b\"status\":\"verified\",\"role\":\"person.other.names\",\"sourceConsumed\":true,\"targetConsumed\":true,\"semantics\":\"equivalent\"}},\"education\":\u007b\"target\":\"educação\",\"transform\":\"identity\",\"evidence\":\u007b\"status\":\"verified\",\"role\":\"person.education.information\",\"sourceConsumed\":true,\"targetConsumed\":true,\"semantics\":\"equivalent\"}},\"alma_mater\":\u007b\"target\":\"alma_mater\",\"transform\":\"identity\",\"evidence\":\u007b\"status\":\"verified\",\"role\":\"person.education.institution\",\"sourceConsumed\":true,\"targetConsumed\":true,\"semantics\":\"equivalent\"}},\"spouse\":\u007b\"target\":\"cônjuge\",\"transform\":\"identity\",\"evidence\":\u007b\"status\":\"verified\",\"role\":\"person.spouse.information\",\"sourceConsumed\":true,\"targetConsumed\":true,\"semantics\":\"equivalent\"}},\"children\":\u007b\"target\":\"filhos\",\"transform\":\"identity\",\"evidence\":\u007b\"status\":\"verified\",\"role\":\"person.children.information\",\"sourceConsumed\":true,\"targetConsumed\":true,\"semantics\":\"equivalent\"}},\"occupation\":\u007b\"target\":\"ocupação\",\"transform\":\"identity\",\"evidence\":\u007b\"status\":\"verified\",\"role\":\"person.occupation.information\",\"sourceConsumed\":true,\"targetConsumed\":true,\"semantics\":\"equivalent\"}},\"awards\":\u007b\"target\":\"prêmios\",\"transform\":\"identity\",\"evidence\":\u007b\"status\":\"verified\",\"role\":\"person.awards.information\",\"sourceConsumed\":true,\"targetConsumed\":true,\"semantics\":\"equivalent\"}},\"signature\":\u007b\"target\":\"assinatura\",\"transform\":\"identity\",\"evidence\":\u007b\"status\":\"verified\",\"role\":\"person.signature.file\",\"sourceConsumed\":true,\"targetConsumed\":true,\"semantics\":\"equivalent\"}},\"birth_date\":\u007b\"target\":\"nascimento_data\",\"transform\":\"date-ymd-to-dmy\",\"evidence\":\u007b\"status\":\"verified\",\"role\":\"person.birth.date\",\"sourceConsumed\":true,\"targetConsumed\":true,\"semantics\":\"equivalent\"},\"transformEvidence\":\u007b\"source\":\"gregorian-iso-date\",\"target\":\"gregorian-pt-long-date\",\"age\":false,\"categorySideEffects\":false}},\"death_date\":\u007b\"target\":\"morte_data\",\"transform\":\"date-ymd-to-dmy\",\"evidence\":\u007b\"status\":\"verified\",\"role\":\"person.death.date\",\"sourceConsumed\":true,\"targetConsumed\":true,\"semantics\":\"equivalent\"},\"transformEvidence\":\u007b\"source\":\"gregorian-iso-date\",\"target\":\"gregorian-pt-long-date\",\"age\":false,\"categorySideEffects\":false}},\"parents\":\u007b\"target\":\"progenitores\",\"transform\":\"identity\",\"evidence\":\u007b\"status\":\"verified\",\"role\":\"person.parents.information\",\"sourceConsumed\":true,\"targetConsumed\":true,\"semantics\":\"equivalent\"}},\"birth_name\":\u007b\"target\":\"nome_nascimento\",\"transform\":\"identity\",\"evidence\":\u007b\"status\":\"verified\",\"role\":\"person.birth.name\",\"sourceConsumed\":true,\"targetConsumed\":true,\"semantics\":\"equivalent\"}},\"citizenship\":\u007b\"target\":\"cidadania\",\"transform\":\"identity\",\"evidence\":\u007b\"status\":\"verified\",\"role\":\"person.citizenship\",\"sourceConsumed\":true,\"targetConsumed\":true,\"semantics\":\"equivalent\"}},\"known_for\":\u007b\"target\":\"conhecido_por\",\"transform\":\"identity\",\"evidence\":\u007b\"status\":\"verified\",\"role\":\"person.known.for\",\"sourceConsumed\":true,\"targetConsumed\":true,\"semantics\":\"equivalent\"}},\"works\":\u007b\"target\":\"obras\",\"transform\":\"identity\",\"evidence\":\u007b\"status\":\"verified\",\"role\":\"person.works\",\"sourceConsumed\":true,\"targetConsumed\":true,\"semantics\":\"equivalent\"}},\"credits\":\u007b\"target\":\"créditos\",\"transform\":\"identity\",\"evidence\":\u007b\"status\":\"verified\",\"role\":\"person.credits\",\"sourceConsumed\":true,\"targetConsumed\":true,\"semantics\":\"equivalent\"}},\"notable_works\":\u007b\"target\":\"obras_notáveis\",\"transform\":\"identity\",\"evidence\":\u007b\"status\":\"verified\",\"role\":\"person.notable.works\",\"sourceConsumed\":true,\"targetConsumed\":true,\"semantics\":\"equivalent\"}},\"years_active\":\u007b\"target\":\"período_atividade\",\"transform\":\"identity\",\"evidence\":\u007b\"status\":\"verified\",\"role\":\"person.years.active\",\"sourceConsumed\":true,\"targetConsumed\":true,\"semantics\":\"equivalent\"}},\"employer\":\u007b\"target\":\"empregador\",\"transform\":\"identity\",\"evidence\":\u007b\"status\":\"verified\",\"role\":\"person.employer\",\"sourceConsumed\":true,\"targetConsumed\":true,\"semantics\":\"equivalent\"}},\"organisation\":\u007b\"target\":\"organização\",\"transform\":\"identity\",\"evidence\":\u007b\"status\":\"verified\",\"role\":\"person.organisation\",\"sourceConsumed\":true,\"targetConsumed\":true,\"semantics\":\"equivalent\"}},\"organization\":\u007b\"target\":\"organização\",\"transform\":\"identity\",\"evidence\":\u007b\"status\":\"verified\",\"role\":\"person.organization\",\"sourceConsumed\":true,\"targetConsumed\":true,\"semantics\":\"equivalent\"}},\"organizations\":\u007b\"target\":\"organizações\",\"transform\":\"identity\",\"evidence\":\u007b\"status\":\"verified\",\"role\":\"person.organizations\",\"sourceConsumed\":true,\"targetConsumed\":true,\"semantics\":\"equivalent\"}},\"native_name\":\u007b\"target\":\"nome_nativo\",\"transform\":\"identity\",\"evidence\":\u007b\"status\":\"verified\",\"role\":\"person.native.name\",\"sourceConsumed\":true,\"targetConsumed\":true,\"semantics\":\"equivalent\"}},\"native_name_lang\":\u007b\"target\":\"nome_nativo_lang\",\"transform\":\"identity\",\"evidence\":\u007b\"status\":\"verified\",\"role\":\"person.native.name.lang\",\"sourceConsumed\":true,\"targetConsumed\":true,\"semantics\":\"equivalent\"}},\"death_cause\":\u007b\"target\":\"causa_morte\",\"transform\":\"identity\",\"evidence\":\u007b\"status\":\"verified\",\"role\":\"person.death.cause\",\"sourceConsumed\":true,\"targetConsumed\":true,\"semantics\":\"equivalent\"}},\"resting_place\":\u007b\"target\":\"sepultamento\",\"transform\":\"identity\",\"evidence\":\u007b\"status\":\"verified\",\"role\":\"person.resting.place\",\"sourceConsumed\":true,\"targetConsumed\":true,\"semantics\":\"equivalent\"}},\"burial_place\":\u007b\"target\":\"enterro_local\",\"transform\":\"identity\",\"evidence\":\u007b\"status\":\"verified\",\"role\":\"person.burial.place\",\"sourceConsumed\":true,\"targetConsumed\":true,\"semantics\":\"equivalent\"}},\"website\":\u007b\"target\":\"site\",\"transform\":\"identity\",\"evidence\":\u007b\"status\":\"verified\",\"role\":\"person.website\",\"sourceConsumed\":true,\"targetConsumed\":true,\"semantics\":\"equivalent\"}},\"workplaces\":\u007b\"target\":\"instituicoes_trabalho\",\"transform\":\"identity\",\"evidence\":\u007b\"status\":\"verified\",\"role\":\"science.workplaces\",\"sourceConsumed\":true,\"targetConsumed\":true,\"semantics\":\"equivalent\"}},\"doctoral_advisor\":\u007b\"target\":\"orientador\",\"transform\":\"identity\",\"evidence\":\u007b\"status\":\"verified\",\"role\":\"science.advisor\",\"sourceConsumed\":true,\"targetConsumed\":true,\"semantics\":\"equivalent\"}},\"doctoral_advisors\":\u007b\"target\":\"orientadores\",\"transform\":\"identity\",\"evidence\":\u007b\"status\":\"verified\",\"role\":\"science.advisor\",\"sourceConsumed\":true,\"targetConsumed\":true,\"semantics\":\"equivalent\"}},\"doctoral_students\":\u007b\"target\":\"orientados\",\"transform\":\"identity\",\"evidence\":\u007b\"status\":\"verified\",\"role\":\"science.doctoral_students\",\"sourceConsumed\":true,\"targetConsumed\":true,\"semantics\":\"equivalent\"}},\"field\":\u007b\"target\":\"campo\",\"transform\":\"identity\",\"evidence\":\u007b\"status\":\"verified\",\"role\":\"science.field\",\"sourceConsumed\":true,\"targetConsumed\":true,\"semantics\":\"equivalent\"}},\"fields\":\u007b\"target\":\"campo\",\"transform\":\"identity\",\"evidence\":\u007b\"status\":\"verified\",\"role\":\"science.field\",\"sourceConsumed\":true,\"targetConsumed\":true,\"semantics\":\"equivalent\"}}},\"preconditions\":\u007b\"requiredKeys\":[\"name\"],\"literalNonemptyKeys\":[\"name\"],\"positional\":\"reject\",\"mutuallyExclusiveNonempty\":[[\"education\",\"alma_mater\"],[\"works\",\"credits\",\"notable_works\"],[\"organisation\",\"organization\",\"organizations\"],[\"burial_place\",\"resting_place\"],[\"doctoral_advisor\",\"doctoral_advisors\"],[\"field\",\"fields\"]]}}]},\"airportRunways\":\u007b\"native\":\u007b\"title\":\"Predefinição:Info/Aeroporto/Pistas\",\"revision\":71844714,\"sha256\":\"068186596ea707ad981141e236a193f72dedb6b1f30492b74c872e44bf129914\"},\"surfaces\":\u007b\"asfalto\":\"ASPH\",\"concreto\":\"CONC\",\"asfalto/concreto\":\"ASPH/CONC\",\"asfalto / concreto\":\"ASPH/CONC\",\"asph\":\"ASPH\",\"conc\":\"CONC\",\"asph/conc\":\"ASPH/CONC\"}},\"nativeOwnerAliases\":[\u007b\"owner\":\"Info/Cientista\",\"to\":\"Info/Biografia\",\"source\":\u007b\"title\":\"Predefinição:Info/Cientista\",\"revision\":55468951,\"sha256\":\"6f3e48559cabf0b1b108f882361802d0e5585b15db386ec7f1d4532332e913c0\"},\"target\":\u007b\"title\":\"Predefinição:Info/Biografia\",\"revision\":73325613,\"sha256\":\"3cfd020fb6674b0f637d15e167b1654cf7977c778331371804974924d8bf489d\"},\"sourceText\":\"#REDIRECIONAMENTO [[Predefinição:Info/Biografia]]\"},\u007b\"owner\":\"Info/Escritor\",\"to\":\"Info/Biografia\",\"source\":\u007b\"title\":\"Predefinição:Info/Escritor\",\"revision\":46988224,\"sha256\":\"6f3e48559cabf0b1b108f882361802d0e5585b15db386ec7f1d4532332e913c0\"},\"target\":\u007b\"title\":\"Predefinição:Info/Biografia\",\"revision\":73325613,\"sha256\":\"3cfd020fb6674b0f637d15e167b1654cf7977c778331371804974924d8bf489d\"},\"sourceText\":\"#REDIRECIONAMENTO [[Predefinição:Info/Biografia]]\"}],\"foreignReferenceGuardKeys\":\u007b\"Infobox person\":[\"birth_name\",\"burial_place\",\"citizenship\",\"credits\",\"death_cause\",\"employer\",\"known_for\",\"module\",\"module2\",\"module3\",\"module4\",\"module5\",\"module6\",\"native_name\",\"native_name_lang\",\"notable_works\",\"organisation\",\"organization\",\"organizations\",\"resting_place\",\"website\",\"works\",\"years_active\"],\"Infobox scientist\":[\"birth_name\",\"burial_place\",\"citizenship\",\"credits\",\"death_cause\",\"doctoral_advisor\",\"doctoral_advisors\",\"doctoral_students\",\"employer\",\"field\",\"fields\",\"known_for\",\"module\",\"module2\",\"module3\",\"module4\",\"module5\",\"module6\",\"native_name\",\"native_name_lang\",\"notable_works\",\"organisation\",\"organization\",\"organizations\",\"resting_place\",\"website\",\"workplaces\",\"works\",\"years_active\"],\"Infobox football biography\":[\"club-update\",\"nationalteam-update\"]},\"nativeBiographyReaderKeys\":[\"Ocupação\",\"abrev_autor_bot\",\"abrev_autor_zoo\",\"actividade\",\"afiliação\",\"afiliações\",\"agencia\",\"agência\",\"alma_mater\",\"alt\",\"altura\",\"altura_cm\",\"altura_m\",\"ano de estreia\",\"anos em serviço\",\"anos_de_serviço\",\"antecessor\",\"apelido\",\"apelidos\",\"assinatura\",\"assinatura_alt\",\"assinatura_tamanho\",\"assinatura_tipo\",\"atividade\",\"atividade_fim\",\"atividade_fim_r\",\"atividade_início\",\"atividade_início_r\",\"atividade_período\",\"batalhas\",\"batalhas/guerras\",\"batismo_data\",\"bgcolour\",\"campo\",\"cargo\",\"casamento_pais\",\"casamento_progenit\",\"causa_morte\",\"child\",\"cidadania\",\"cidade natal\",\"colaboradores\",\"comando\",\"comandos\",\"companheira\",\"companheiro\",\"condecorações\",\"conflitos\",\"conhecido por\",\"conhecido_por\",\"conjuge\",\"conselhos_administração\",\"créditos\",\"cônjuge\",\"cônjuges\",\"dados1\",\"dados10\",\"dados11\",\"dados12\",\"dados13\",\"dados2\",\"dados3\",\"dados4\",\"dados5\",\"dados6\",\"dados7\",\"dados8\",\"dados9\",\"data_batismo\",\"data_desaparecimento\",\"data_falecimento\",\"data_morte\",\"data_nascimento\",\"data_sepultamento\",\"data_título1\",\"data_título2\",\"data_título3\",\"desc\",\"descendência\",\"editora\",\"editoras\",\"educação\",\"embed\",\"empregador\",\"empregadora\",\"enterro\",\"enterro_local\",\"epoca\",\"era\",\"escola\",\"estilo\",\"etnia\",\"expand\",\"extensão_vocal\",\"faleceu\",\"falecimento\",\"familia\",\"família\",\"filha\",\"filhas\",\"filho\",\"filhos\",\"filiação\",\"filmes\",\"fortuna\",\"força\",\"foto\",\"gravadora\",\"gravadoras\",\"género\",\"género_musical\",\"géneromusical\",\"gênero\",\"gênero_musical\",\"gêneromusical\",\"hierarquia\",\"homepage\",\"honrarias\",\"ideias_notáveis\",\"idéias_notáveis\",\"image_upright\",\"imagem\",\"imagem tamanho\",\"imagem_alt\",\"imagem_brasão\",\"imagem_brasão_tamanho\",\"imagem_classe\",\"imagem_escala\",\"imagem_horizontal\",\"imagem_legenda\",\"imagem_tamanho\",\"imagem_upright\",\"imagemtamanho\",\"indicativo_chamada\",\"instituicao_trabalho\",\"instituicoes_trabalho\",\"instrumento\",\"instrumentos\",\"instrumentos_notáveis\",\"interesses\",\"lang\",\"lealdade\",\"legenda\",\"legenda_brasão\",\"local_desaparecimento\",\"local_descoberta_corpo\",\"local_falecimento\",\"local_morte\",\"local_nascimento\",\"local_trabalho\",\"localfaleceu\",\"localnasc\",\"magnum_opus\",\"mandato\",\"mandato_fim\",\"mandato_início\",\"medalhas\",\"modelos\",\"modelos de instrumentos\",\"monumentos\",\"morte_causa\",\"morte_data\",\"morte_local\",\"movimento\",\"movimento_estético\",\"movimentos\",\"mãe\",\"módulo\",\"módulo2\",\"módulo3\",\"módulo4\",\"módulo5\",\"módulo6\",\"nacionalidade\",\"nasceu\",\"nascimento\",\"nascimento_cidade\",\"nascimento_data\",\"nascimento_local\",\"nascimento_país\",\"nocat\",\"nocat_wdimage\",\"nome\",\"nome de nascimento\",\"nome_artistico\",\"nome_completo\",\"nome_de_batismo\",\"nome_filhas\",\"nome_filhos\",\"nome_mãe\",\"nome_nascimento\",\"nome_nativo\",\"nome_nativo_lang\",\"nome_outros\",\"nome_pai\",\"nome_título1\",\"nome_título2\",\"nome_título3\",\"nomes artísticos\",\"nomes1d\",\"nomes1r\",\"nomes_outros\",\"notas\",\"obras\",\"obras_notáveis\",\"ocupacao\",\"ocupação\",\"ocupação10d\",\"ocupação10r\",\"ocupação1d\",\"ocupação1r\",\"ocupação2d\",\"ocupação2r\",\"ocupação3d\",\"ocupação3r\",\"ocupação4d\",\"ocupação4r\",\"ocupação5d\",\"ocupação5r\",\"ocupação6d\",\"ocupação6r\",\"ocupação7d\",\"ocupação7r\",\"ocupação8d\",\"ocupação8r\",\"ocupação9d\",\"ocupação9r\",\"ocupações\",\"oponentes\",\"organização\",\"organizações\",\"orientada\",\"orientadas\",\"orientado\",\"orientador\",\"orientadora\",\"orientadoras\",\"orientadores\",\"orientados\",\"outras_filiações_políticas\",\"outras_ocupações\",\"outros\",\"outros_nomes\",\"pai\",\"pais_de_residencia\",\"paisagem\",\"parceira\",\"parceiras\",\"parceiro\",\"parceiros\",\"parentes\",\"parentesco\",\"partido\",\"partido_politico\",\"partido_político\",\"patente\",\"país\",\"país_de_residência\",\"período\",\"período_atividade\",\"período_musical\",\"período_no_cargo\",\"peso\",\"pessoal1d\",\"pessoal1r\",\"pessoal2d\",\"pessoal2r\",\"pessoal3d\",\"pessoal3r\",\"pessoal4d\",\"pessoal4r\",\"pessoal5d\",\"pessoal5r\",\"premio\",\"principais_críticas\",\"principais_críticos\",\"principais_prêmios\",\"principais_trabalhos\",\"profissão\",\"progenitores\",\"prole\",\"pronuncia\",\"pronúncia\",\"prémio\",\"prémios\",\"prêmio\",\"prêmios\",\"pseudónimo\",\"pseudônimo\",\"relações\",\"religião\",\"residência\",\"rodapé\",\"rótulo1\",\"rótulo10\",\"rótulo11\",\"rótulo12\",\"rótulo13\",\"rótulo2\",\"rótulo3\",\"rótulo4\",\"rótulo5\",\"rótulo6\",\"rótulo7\",\"rótulo8\",\"rótulo9\",\"sepultamento\",\"sepultamento_coordenadas\",\"serviço\",\"sigla_autoral\",\"site\",\"site_oficial\",\"situação\",\"status_desaparecimento\",\"subtítulo\",\"sucessor\",\"sufixo_catimg1\",\"sítio\",\"televisão\",\"template_name\",\"tempo de serviço\",\"tese\",\"tipo_mandato\",\"tipo_vocal\",\"titulo\",\"trabalho civil\",\"trabalhos\",\"treinamento\",\"título\",\"título-classe\",\"título-estilo\",\"título_incorporado\",\"títulos\",\"tópico-estilo\",\"tópico1\",\"tópico10\",\"tópico11\",\"tópico12\",\"tópico13\",\"tópico2\",\"tópico3\",\"tópico4\",\"tópico5\",\"tópico6\",\"tópico7\",\"tópico8\",\"tópico9\",\"unidade\",\"unidades\",\"url\",\"vice\",\"vice_título\",\"website\",\"época\"],\"inlineProgramPins\":\u007b\"Predefinição:Lang\":\u007b\"revision\":63959626,\"sha256\":\"e820508118cb1f22148a509e8909b4a8c30edeee07f68e670d7406ce6a4df430\"},\"Predefinição:ISBN\":\u007b\"revision\":67618988,\"sha256\":\"9fe39a6f27c2bcffbafbc1dd06d9a273a75bb47a72d43179fb3f2415b6be757f\"},\"Predefinição:Nowrap\":\u007b\"revision\":62919652,\"sha256\":\"5f38bc993697d47ed3e0580e1e333883828b3cf76feb1f344078c32eda5f04be\"},\"Predefinição:Dni\":\u007b\"revision\":69218531,\"sha256\":\"432cf8b204cd233daa07ac432f4ec41608b4617b3709b4675c017e81b39aef9b\"},\"Predefinição:Sub\":\u007b\"revision\":34674923,\"sha256\":\"98c7ce11cff42f61dc4273408654dd01338c6ac1a8f2843ecbbae4b4087b31df\"},\"Predefinição:Exp\":\u007b\"revision\":46302493,\"sha256\":\"925c36b20ae22cb97c0d4dbdf04cfc8112e11e966dc1c0dc56fe6c4737bec2e4\"},\"Predefinição:Small\":\u007b\"revision\":69177620,\"sha256\":\"3fe3c23867c885324c0df55c712d8b9b8b977aece9dfa702c42b58ef88157704\"},\"Predefinição:Smaller\":\u007b\"revision\":54501739,\"sha256\":\"508defe6227832d7919719f790a125e2ae3591121bcdb73d180e29960b86a1a7\"},\"Predefinição:DataExt\":\u007b\"revision\":72119775,\"sha256\":\"fe2c10d265f39ca0b30294c8a78457d4f5aa1d248915cfd64045737000004bb1\"},\"Predefinição:Morte\":\u007b\"revision\":69218537,\"sha256\":\"38bf59a322754fa3954c165db7531a344f84d61cc262f75c5f83976fd8a0fe65\"},\"Predefinição:Sup\":\u007b\"revision\":46315549,\"sha256\":\"5f435fc6c162bb51dcb32fc17127542a4594a1f112b3de95fc1af90f308cbbab\"},\"Predefinição:Lista sem marcas\":\u007b\"revision\":60788492,\"sha256\":\"1490a8cdd5357b8bf36e902796771cf1707161def85244e6b264f4798f1327d1\"},\"Predefinição:Langx\":\u007b\"revision\":70249591,\"sha256\":\"fcc4bc3598ab1c5c267ab8ca96d0401e1dbab98858c1f849156074981f2495ee\"},\"Predefinição:Nobreak\":\u007b\"revision\":27521037,\"sha256\":\"b50f280497894de0df931438639a77620226ed37b3748d7e8aa00a49e31259b6\"},\"Predefinição:URL\":\u007b\"revision\":72135033,\"sha256\":\"577fdc96d4ed5cedde69b75f755fc6c6eeb378d40fc3bc61bde38ab5da490e82\"},\"Predefinição:Lista simples\":\u007b\"revision\":69807403,\"sha256\":\"f445a48876899604e78719b6bfc1d2d2e57cf554824c0453e58beec369565693\"},\"Predefinição:Plainlist\":\u007b\"revision\":62301792,\"sha256\":\"bf12dfd34e4d69d4c82af74832973e006f57d321183834a805c78da6c8e03b71\"},\"Predefinição:Unbulleted list\":\u007b\"revision\":60995174,\"sha256\":\"9596229befffe8c0ded5266709befe5b67d2452fe42a8a2a2781e64085c05a1e\"},\"Predefinição:Hlist\":\u007b\"revision\":69207558,\"sha256\":\"abf4ec6db6f566ef3309c7a7fd51907baa7ee3f2d0cdefee885321fc47a77335\"},\"Predefinição:Ubl\":\u007b\"revision\":68628796,\"sha256\":\"2d926f9482b3c82f5c2cc51449de260ca2779ae63620427e0d6890b75a61927b\"},\"Predefinição:Redimensionar\":\u007b\"revision\":69172674,\"sha256\":\"500eaed72eeada712e08669e0e837aca168d83293bcb3fea9e90a7d190ab8d29\"},\"Predefinição:Url\":\u007b\"revision\":60995184,\"sha256\":\"a8ff9816b2ef99bf64b3b305a15388c540824250cb71afa22b3c7242e2befa22\"},\"Módulo:URL\":\u007b\"revision\":49448117,\"sha256\":\"aa9b75404a117f3712225958bed9ff99fbc381ed09d05485fb306e1596e6f5e9\"}},\"legacyReferenceConsumers\":[\u007b\"key\":\"período_atividade\",\"native\":\u007b\"revision\":73325613,\"sha256\":\"3cfd020fb6674b0f637d15e167b1654cf7977c778331371804974924d8bf489d\"},\"reader\":\"| dados43             = \u007b\u007bse vazio|\u007b\u007b\u007bperíodo_atividade|}}}|\u007b\u007b\u007batividade|}}}|\u007b\u007b\u007bactividade|}}}|\u007b\u007b\u007batividade_período|}}}}}\",\"superscript\":true,\"referenceNoteObserved\":true},\u007b\"key\":\"batalhas/guerras\",\"native\":\u007b\"revision\":73325613,\"sha256\":\"3cfd020fb6674b0f637d15e167b1654cf7977c778331371804974924d8bf489d\"},\"reader\":\"| dados97             = \u007b\u007bse vazio|\u007b\u007b\u007bbatalhas/guerras|}}}|\u007b\u007b\u007bbatalhas|}}}|\u007b\u007b\u007bconflitos|}}}}}\",\"superscript\":true,\"referenceNoteObserved\":true},\u007b\"key\":\"condecorações\",\"native\":\u007b\"revision\":73325613,\"sha256\":\"3cfd020fb6674b0f637d15e167b1654cf7977c778331371804974924d8bf489d\"},\"reader\":\"| dados98             = \u007b\u007bse vazio|\u007b\u007b\u007bcondecorações|}}}|\u007b\u007b\u007bmedalhas|}}}|\u007b\u007b\u007bhonrarias|}}}}}\",\"superscript\":true,\"referenceNoteObserved\":true},\u007b\"key\":\"unidades\",\"native\":\u007b\"revision\":73325613,\"sha256\":\"3cfd020fb6674b0f637d15e167b1654cf7977c778331371804974924d8bf489d\"},\"reader\":\"| dados95             = \u007b\u007bse vazio|\u007b\u007b\u007bunidades|}}}|\u007b\u007b\u007bunidade|}}}}}\",\"superscript\":true,\"referenceNoteObserved\":true},\u007b\"key\":\"tempo de serviço\",\"native\":\u007b\"revision\":73325613,\"sha256\":\"3cfd020fb6674b0f637d15e167b1654cf7977c778331371804974924d8bf489d\"},\"reader\":\"| dados93             = \u007b\u007bse vazio|\u007b\u007b\u007btempo de serviço|}}}|\u007b\u007b\u007banos em serviço|}}}|\u007b\u007b\u007banos_de_serviço|}}}}}\",\"superscript\":true,\"referenceNoteObserved\":true},\u007b\"key\":\"comando\",\"native\":\u007b\"revision\":73325613,\"sha256\":\"3cfd020fb6674b0f637d15e167b1654cf7977c778331371804974924d8bf489d\"},\"reader\":\"| dados96             = \u007b\u007bse vazio|\u007b\u007b\u007bcomando|}}}|\u007b\u007b\u007bcomandos|}}}}}\",\"superscript\":true,\"referenceNoteObserved\":true},\u007b\"key\":\"lealdade\",\"native\":\u007b\"revision\":73325613,\"sha256\":\"3cfd020fb6674b0f637d15e167b1654cf7977c778331371804974924d8bf489d\"},\"reader\":\"| dados91             = \u007b\u007bse vazio|\u007b\u007b\u007blealdade|}}}|\u007b\u007b\u007bpaís|}}}}}\",\"superscript\":true,\"referenceNoteObserved\":true},\u007b\"key\":\"serviço\",\"native\":\u007b\"revision\":73325613,\"sha256\":\"3cfd020fb6674b0f637d15e167b1654cf7977c778331371804974924d8bf489d\"},\"reader\":\"| dados92             = \u007b\u007bse vazio|\u007b\u007b\u007bserviço|}}}|\u007b\u007b\u007bforça|}}}}}\",\"superscript\":true,\"referenceNoteObserved\":true},\u007b\"key\":\"nome_nascimento\",\"native\":\u007b\"revision\":73325613,\"sha256\":\"3cfd020fb6674b0f637d15e167b1654cf7977c778331371804974924d8bf489d\"},\"reader\":\"| 1 = \u007b\u007b#if:\u007b\u007bse vazio|\u007b\u007b\u007bnome_nascimento|}}}|\u007b\u007b\u007bnome de nascimento|}}}}}|<span class=\\\"nickname\\\">\u007b\u007bse vazio|\u007b\u007b\u007bnome_nascimento|}}}|\u007b\u007b\u007bnome de nascimento|}}}}}</span>}}\",\"superscript\":true,\"referenceNoteObserved\":true},\u007b\"key\":\"nome_completo\",\"native\":\u007b\"revision\":73325613,\"sha256\":\"3cfd020fb6674b0f637d15e167b1654cf7977c778331371804974924d8bf489d\"},\"reader\":\"| dados1              = \u007b\u007bse vazio|\u007b\u007b\u007bnome_completo|}}}|\u007b\u007b\u007bnome_de_batismo|}}}}}\",\"superscript\":true,\"referenceNoteObserved\":true},\u007b\"key\":\"outros_nomes\",\"native\":\u007b\"revision\":73325613,\"sha256\":\"3cfd020fb6674b0f637d15e167b1654cf7977c778331371804974924d8bf489d\"},\"reader\":\"| dados3              = \u007b\u007bse vazio|\u007b\u007b\u007boutros_nomes|}}}|\u007b\u007b\u007bnome_outros|}}}|\u007b\u007b\u007bnomes_outros|}}}|\u007b\u007b\u007bapelido|}}}|\u007b\u007b\u007bapelidos|}}}}}\",\"superscript\":true,\"referenceNoteObserved\":true},\u007b\"key\":\"cônjuge\",\"native\":\u007b\"revision\":73325613,\"sha256\":\"3cfd020fb6674b0f637d15e167b1654cf7977c778331371804974924d8bf489d\"},\"reader\":\"| dados34             = \u007b\u007bse vazio|\u007b\u007b\u007bcônjuge|}}}|\u007b\u007b\u007bconjuge|}}}|\u007b\u007b\u007bcônjuges|}}}}}\",\"superscript\":true,\"referenceNoteObserved\":true},\u007b\"key\":\"instituicoes_trabalho\",\"native\":\u007b\"revision\":73325613,\"sha256\":\"3cfd020fb6674b0f637d15e167b1654cf7977c778331371804974924d8bf489d\"},\"reader\":\"| dados145            = \u007b\u007bbr separated entries|1=\u007b\u007bse vazio|\u007b\u007b\u007binstituicao_trabalho|}}}|\u007b\u007b\u007binstituicoes_trabalho|}}}}}|2=\u007b\u007b\u007blocal_trabalho|}}}}}\",\"superscript\":true,\"referenceNoteObserved\":true,\"requiresEmptyOrAbsent\":[\"instituicao_trabalho\"]},\u007b\"key\":\"magnum_opus\",\"native\":\u007b\"revision\":73325613,\"sha256\":\"3cfd020fb6674b0f637d15e167b1654cf7977c778331371804974924d8bf489d\"},\"reader\":\"| dados85             = \u007b\u007b\u007bmagnum_opus|}}}\",\"superscript\":true,\"referenceNoteObserved\":true},\u007b\"key\":\"principais_trabalhos\",\"native\":\u007b\"revision\":73325613,\"sha256\":\"3cfd020fb6674b0f637d15e167b1654cf7977c778331371804974924d8bf489d\"},\"reader\":\"| dados50             = \u007b\u007bse vazio|\u007b\u007b\u007bprincipais_trabalhos|}}}|\u007b\u007b\u007btrabalhos|}}}}}\",\"superscript\":true,\"referenceNoteObserved\":true},\u007b\"key\":\"alt\",\"native\":\u007b\"revision\":73325613,\"sha256\":\"3cfd020fb6674b0f637d15e167b1654cf7977c778331371804974924d8bf489d\"},\"reader\":\"| alt=\u007b\u007bse vazio|\u007b\u007b\u007bimagem_alt|}}}|\u007b\u007b\u007balt|}}}}}\",\"superscript\":false,\"referenceNoteObserved\":true,\"imageModuleNative\":\u007b\"revision\":72932632,\"sha256\":\"8dd398d625774293c9b1ae766cdccd1dcda3dec574e7365036cdc12feef2a4b7\"}}]}}")};const er=new Map;function v222CategoryProducerGuard(api){if(typeof api?.guard==='function')api.guard()}function v222CategoryProducerReferenceUrls(e){const t=new Set;for(const n of e.references||[])for(const e of n?.snaks?.P854||[]){const n=e?.snaktype==='value'&&e?.datatype==='url'&&e?.datavalue?.type==='string'&&e?.datavalue?.value;if(typeof n==='string'&&/^https?:\/\//.test(n)){try{const e=new URL(n);if(e.hostname&&!e.username&&!e.password&&!/(?:^|\.)(?:wikipedia\.org|wikidata\.org|facebook\.com|instagram\.com|tiktok\.com|twitter\.com|x\.com|algomais\.com|algomais\.org)$/.test(e.hostname))t.add(n)}catch{}}}return[...t]}function v222CategoryProducerValues(e,t){const n=(e?.claims?.[t]||[]).filter(e=>['normal','preferred'].includes(e?.rank)),r=[];for(const e of n){const n=e?.mainsnak;if(n?.snaktype!=='value'||n.property!==t||n.datatype!=='wikibase-item'||n.datavalue?.type!=='wikibase-entityid'||!/^Q[1-9]\d*$/.test(n.datavalue?.value?.id||''))return null;r.push(n.datavalue.value.id)}return{rows:n,values:[...new Set(r)]}}function v222CategoryProducerPage(e,t,n){if(!e||!Array.isArray(e.pages))return null;const r=new Map;for(const t of[...e.normalized||[],...e.redirects||[]]){if(typeof t.from!=='string'||typeof t.to!=='string'||r.has(t.from))return null;r.set(t.from,t.to)}let o=t,i=new Set;while(r.has(o)){if(i.has(o)||i.size>=8)return null;i.add(o);o=r.get(o)}const a=e.pages.filter(e=>e.title===o);if(a.length!==1)return null;const s=a[0];return s.ns===n&&Number.isSafeInteger(s.pageid)&&s.pageid>0&&s.missing!==true&&s.invalid!==true&&!Object.hasOwn(s.pageprops||{},'disambiguation')?s:null}function v222CategoryProducerBody(e){const t=e?.revisions;if(!Array.isArray(t)||t.length!==1||!Number.isSafeInteger(t[0].revid)||t[0].revid<1)return null;const n=t[0].slots?.main,r=n?.content??n?.['*'];return typeof r==='string'&&r.length<262144&&(!n.contentmodel||n.contentmodel==='wikitext')?r:null}function v222CategoryProducerDefinitionView(e){const r=t(e),o=[];for(const t of r.ranges){if(t.kind!=='quotation-markup')continue;const n=e.slice(t.start,t.end),r=/^('{2,3})([\s\S]*)\1$/.exec(n);if(!r||!r[2].includes('[[')||r[2].replace(/\[\[[^\[\]\n]+\]\]/g,'').replace(/[\s,.;]/g,''))continue;o.push({start:t.start,end:t.end,text:' '.repeat(r[1].length)+r[2]+' '.repeat(r[1].length)})}return n(r.view,o)}function v222CategoryProducerCriterionTopics(e,t){const n=t.automatic,l=v222CategoryProducerDefinitionView(e);if(!n||/__HIDDENCAT__/i.test(l)||/^\s*#(?:redirect|redirecionamento)\b/i.test(l))return[];const c=r(l).nodes.filter(e=>e.depth===0);for(const t of c){const n=e.slice(t.start,t.end),r=o(n);if(r&&/(?:redirecion|redirect|contêiner|container|categoria ambígua|desambig)/i.test(r))return[]}const u=v2222CategoryCriterionTopics(e,t);if(u!==null)return u;const f=[];if(n.property==='P31'){for(const t of c){const n=e.slice(t.start,t.end),r=i(n);if(!['cat main','artigo principal','ap','principal'].includes(a(r.parts[0]))||r.parts.length!==2||/[{}<>|\r\n]/.test(r.parts[1]))continue;f.push(v222InferenceTitle(r.parts[1]))}const t=s(l,c);for(const e of t.matchAll(/(?:cont[eé]m|re[uú]ne)\s+(?:p[aá]ginas|artigos)\s+sobre\s+(?:o[sa]?\s+)?\[\[([^|\]#]+)(?:\|[^\]]+)?\]\]/giu))f.push(v222InferenceTitle(e[1]))}else{const t=[s(l,c)];for(const n of c){const r=i(e.slice(n.start,n.end));if(['cat2','categoria com artigo','categoria com artigos'].includes(a(r.parts[0]))&&r.parts.length>=2)t.push(v222CategoryProducerDefinitionView(r.parts[1]))}for(const e of t){const t=e.replace(/\[\[[^|\]#]+\|((?:cidade-estado|cidade|município|concelho|região administrativa|comuna))\]\]/giu,'$1');for(const e of t.matchAll(/(?:nascid[oa]s?|naturais)\s+(?:n[ao]s?|em|d[aeo]s?)\s+(?:(?:cidade-estado|cidade|município|municípo|concelho|região administrativa|comuna)\s+(?:\[\[[^\]\n]+\]\]\s+)?(?:d[aeo]\s+)?)?\[\[([^|\]#]+)(?:\|[^\]]+)?\]\]/giu))f.push(v222InferenceTitle(e[1]))}}return[...new Set(f)].filter(e=>e&&!e.includes(':'))}function v222CategoryProducerCriterion(e,t){const n=v222CategoryProducerCriterionTopics(e,t);return n.length===1&&n[0]===v222InferenceTitle(t.automatic.topicTitle)}async function v222CategoryProducerRead(e,t,api,n,r=''){v222CategoryProducerGuard(api);const o=t.action==='parse'?'POST':'GET',i=api.cache&&['get','set','clear'].every(e=>typeof api.cache[e]==='function')?api.cache:er,a='v222-cat:'+e+':'+(t.action==='parse'?n+':'+t.title:JSON.stringify(t)),s=i.get(a),l=Date.now();if(s&&l-s.time<12e4&&(t.action!=='parse'||s.source===r))return s.data;let c;if(typeof api.request==='function')c=await api.request(e,t,{method:o,sourceHash:n});else{if(typeof root.fetch!=='function')return null;const n=new URLSearchParams({...t,format:'json',formatversion:'2',origin:'*'}),r=e==='wikidata'?'https://www.wikidata.org/w/api.php':'https://pt.wikipedia.org/w/api.php',i=typeof root.AbortController==='function'?new root.AbortController:null;let a;const abort=()=>i?.abort();if(api.signal&&i){if(api.signal.aborted)i.abort();else api.signal.addEventListener('abort',abort,{once:true})}try{if(i)a=root.setTimeout(()=>i.abort(),6e3);const e=await root.fetch(r+(o==='GET'?'?'+n.toString():''),{method:o,credentials:'omit',cache:'no-store',redirect:'error',...o==='POST'?{body:n,headers:{'Content-Type':'application/x-www-form-urlencoded;charset=UTF-8'}}:{},...i?{signal:i.signal}:api.signal?{signal:api.signal}:{}});if(!e.ok)return null;const t=await e.text();if(t.length>4194304)return null;c=JSON.parse(t)}finally{if(a)root.clearTimeout(a);if(api.signal&&i)api.signal.removeEventListener('abort',abort)}}v222CategoryProducerGuard(api);if(!c||c.error||c.warnings&&Object.keys(c.warnings).length)return null;if(i.size>=32)i.clear();i.set(a,{time:l,data:c,...t.action==='parse'?{source:r}:{}});return c}function v222CategoryProducerAnchors(e,cfg){const n=v222CategoryAutomaticTargets(),r=[],o=l(e,cfg);if(o&&c(o)){const t=u(o.raw),i=t?.fields.filter(e=>['local_nascimento','nascimento_local','local de nascimento','local_nasc','localnasc','nascimento_cidade','nasceu'].includes(e.key)&&e.value.trim())||[];if(i.length===1){const t=i[0],a=e.slice(o.node.start+t.start,o.node.start+t.end),s=[...a.matchAll(/\[\[([^|\]#]+)(?:\|[^\]]+)?\]\]/g)],l=s[0]&&v222InferenceTitle(s[0][1]);if(l&&!/\?|\b(?:ou|talvez|possivelmente|provavelmente|desconhecid[oa]|incert[oa])\b/iu.test(a)){for(const i of n){if(i.automatic.property!=='P19'||v222InferenceTitle(i.automatic.topicTitle)!==l)continue;const n={start:o.node.start+t.start,end:o.node.start+t.end,text:a,role:'birthplace-field',topicTitle:i.automatic.topicTitle,referenceUrls:[...v222InferenceReferenceUrls(a,e)]};if(n.referenceUrls.length&&v222CategoryBirthAnchor(e,n,i.automatic,cfg))r.push({contract:i,anchor:n})}}}}const i=t(e);for(const t of e.matchAll(/'{3}[^'\n]+'{3}/g)){if(i.ranges.some(e=>e.start<=t.index&&t.index<e.end&&e.kind!=='quotation-markup')||!v222InferenceTop(e,t.index))continue;const o=e.slice(t.index).split(/\r?\n[ \t]*\r?\n|\r?\n==/,1)[0].slice(0,4e3),a=/^'{3}[^'\n]+'{3}[ \t]*(?:\([^\n]*?\)[ \t]*)?(?:é|foi|são)[ \t]+(?:(?:um|uma|o|a|os|as)[ \t]+)?\[\[([^|\]#]+)(?:\|[^\]]*)?\]\]/u.exec(o);if(a){for(const i of n){if(i.automatic.property!=='P31'||v222InferenceTitle(a[1])!==v222InferenceTitle(i.automatic.topicTitle))continue;const n={start:t.index,end:t.index+o.length,text:o,role:'definition-class',topicTitle:i.automatic.topicTitle,referenceUrls:[...v222InferenceReferenceUrls(o,e)]};if(n.referenceUrls.length&&v222CategoryScientificAnchor(e,n,i.automatic))r.push({contract:i,anchor:n})}}break}return r}function v222CategoryProducerNativeState(e,cfg,t,n){const r=t?.parse;if(!r||v222InferenceTitle(r.title)!==v222InferenceTitle(cfg.pageTitle)||!Array.isArray(r.categories)||r.parsewarnings!==undefined&&!Array.isArray(r.parsewarnings)||(r.parsewarnings||[]).length||r.warnings&&Object.keys(r.warnings).length)return null;const selected=v24CategoryState(e,cfg,r.categories);if(!selected)return null;return{kind:'rendered-category-state',sourceHash:f(e),pageTitle:cfg.pageTitle,namespaceNumber:0,itemId:n,generatedCategoriesChecked:true,...selected,parseWarnings:[],pageId:r.pageid||null}}function v222CategoryProducerSubjectIdentity(e,cfg,n,r){const o=new Set([r.sitelinks?.ptwiki?.title,...Object.values(r.labels||{}).map(e=>e.value),...Object.values(r.aliases||{}).flatMap(e=>e.map(e=>e.value))].filter(e=>typeof e==='string').map(v222InferenceTitle));const i=/^'{3}([^'\n]+)'{3}/.exec(n.anchor.text);if(i)return o.has(v222InferenceTitle(i[1]));const a=l(e,cfg);if(!a)return false;const s=t(e);for(const t of e.matchAll(/'{3}([^'\n]+)'{3}/g)){if(s.ranges.some(e=>e.start<=t.index&&t.index<e.end&&e.kind!=='quotation-markup')||!v222InferenceTop(e,t.index))continue;if(!o.has(v222InferenceTitle(t[1])))return false;break}const c=a.fields.filter(e=>['nome','nome_completo'].includes(e.key)&&e.value.trim());return c.some(e=>!/[{}<>\[\]\n]/.test(e.value)&&o.has(v222InferenceTitle(e.value.replace(/^'{2,3}|'{2,3}$/g,''))))}function v222CategoryProducerContradictions(e,cfg,t,n){const r=v222CategoryProducerValues(n,t.contract.automatic.property);if(!r||r.values.length!==1)return true;const o=v222CategoryProducerValues(n,'P31');if(!o||!o.values.length)return true;if(t.contract.automatic.property==='P19')return!o.values.includes('Q5')||v222InferenceSubjectConflict(e,cfg);return o.values.includes('Q5')||(t.contract.automatic.requiresPublication?!v2222CategoryPublicationProof(n,t):v222InferenceSubjectConflict(e,cfg))}async function v231PrepareInferenceCategoryEvidence(e,t={},api={}){const cfg={...t};delete cfg.v222CategoryContext;delete cfg.v222CategoryProofs;if(!v222InferenceScope(e,cfg)||cfg.categories===false||cfg.endMatter===false||!cfg.pageTitle||!/<ref\b/i.test(e))return cfg;const r=v222CategoryProducerAnchors(e,cfg);if(!r.length)return cfg;const o=f(e),i=[...new Set(r.map(e=>e.contract.automatic.topicTitle))],a=[...new Set(r.map(e=>e.contract.targetCategory))];try{const t=await v222CategoryProducerRead('ptwiki',{action:'query',titles:[cfg.pageTitle,...i].join('|'),prop:'pageprops',ppprop:'wikibase_item|disambiguation',redirects:1},api,o),s=v222CategoryProducerPage(t?.query,cfg.pageTitle,0),l=s?.pageprops?.wikibase_item;if(!/^Q[1-9]\d*$/.test(l||''))return cfg;const c=new Map;for(const e of i){const n=v222CategoryProducerPage(t.query,e,0),r=n?.pageprops?.wikibase_item;if(/^Q[1-9]\d*$/.test(r||''))c.set(e,{page:n,id:r})}if(!c.size)return cfg;const[u,f,d]=await Promise.all([v222CategoryProducerRead('ptwiki',{action:'parse',title:cfg.pageTitle,text:e,contentmodel:'wikitext',prop:'categories|parsewarnings'},api,o,e),v222CategoryProducerRead('ptwiki',{action:'query',titles:a.join('|'),prop:'pageprops|revisions|categories',ppprop:'wikibase_item|disambiguation|hiddencat',rvprop:'ids|timestamp|content',rvslots:'main',cllimit:'max',redirects:1},api,o),v222CategoryProducerRead('wikidata',{action:'wbgetentities',ids:[...new Set([l,...[...c.values()].map(e=>e.id)])].join('|'),props:'claims|sitelinks|labels|aliases',languages:'pt|en|es|fr|de',sitefilter:'ptwiki'},api,o)]);v222CategoryProducerGuard(api);const v=v222CategoryProducerNativeState(e,cfg,u,l),p=d?.entities?.[l];if(!v||!p||p.id!==l||p.sitelinks?.ptwiki?.title!==s.title||p.missing!==undefined||!Number.isSafeInteger(p.lastrevid)||!f?.query||f.continue)return cfg;const m=[],g=new Map;for(const e of a){const t=v222CategoryProducerPage(f.query,e,14),n=v222CategoryProducerBody(t);if(t&&t.title===e&&n!==null&&Array.isArray(t.categories)&&t.categories.every(e=>e&&e.ns===14&&typeof e.title==='string'&&e.title.startsWith('Categoria:'))&&!Object.hasOwn(t.pageprops||{},'hiddencat'))g.set(e,{page:t,body:n})}const h=new Map,y=[...new Set(r.flatMap(e=>{const t=g.get(e.contract.targetCategory);if(!t)return[];const n=v24CriterionTopics(t.body,e.contract,t.page.revisions[0].revid);return n.length===1&&n[0]!==v222InferenceTitle(e.contract.automatic.topicTitle)?n:[]}))];if(y.length){const e=await v222CategoryProducerRead('ptwiki',{action:'query',titles:y.join('|'),prop:'pageprops',ppprop:'wikibase_item|disambiguation',redirects:1},api,o);for(const t of y){const n=v222CategoryProducerPage(e?.query,t,0),r=n?.pageprops?.wikibase_item;if(/^Q[1-9]\d*$/.test(r||''))h.set(t,r)}}for(const t of r){const{contract:n,anchor:r}=t,i=c.get(n.automatic.topicTitle),s=g.get(n.targetCategory),u=s&&v24CriterionTopics(s.body,n,s.page.revisions[0].revid);if(!i||!s||!u||u.length!==1||!(u[0]===v222InferenceTitle(n.automatic.topicTitle)||h.get(u[0])===i.id)||!v222CategoryProducerSubjectIdentity(e,cfg,t,p)||v222CategoryProducerContradictions(e,cfg,t,p))continue;const f=d.entities?.[i.id];if(!f||f.id!==i.id||f.missing!==undefined||f.sitelinks?.ptwiki?.title!==i.page.title)continue;const y=v222CategoryProducerValues(p,n.automatic.property);if(!y||y.values.length!==1||y.values[0]!==i.id)continue;let b=null,C=[];for(const e of y.rows){if(e.qualifiers!==undefined&&(!e.qualifiers||typeof e.qualifiers!=='object'||Array.isArray(e.qualifiers)||Object.keys(e.qualifiers).length)||e.mainsnak?.datavalue?.value?.id!==i.id)continue;const t=v222CategoryProducerReferenceUrls(e),o=r.referenceUrls.filter(e=>t.includes(e));if(o.length){b={property:n.automatic.property,value:i.id,rank:e.rank,qualifiersPresent:false,referenceUrls:t};C=o;break}}if(!b)continue;const x={kind:'referenced-wikidata-category',sourceHash:o,itemId:l,targetCategory:n.targetCategory,profileId:n.profileId,criterionHash:n.criterionHash,subjectKind:n.automatic.subjectKind,categoryTopicTitle:n.automatic.topicTitle,categoryTopicItemId:i.id,exactCategoryCriterionConfirmed:true,moreSpecificCategoryChecked:true,specificityScope:{kind:'complete-eligible-source-contract-candidate-pool',cataloguedAutomaticContracts:v222CategoryAutomaticTargets().length,sourceCandidateTargets:a,currentParentListsChecked:a,globalTaxonomyTraversed:false,generatedCategoriesChecked:true},contradictionsChecked:true,contradictionsFound:false,publicationEvidence:v2222CategoryPublicationProof(p,t),humanInstanceConfirmed:n.automatic.property==='P19',statements:[b],articleEvidence:[{...r,valueItemId:i.id,referenceUrls:C}],categoryDefinitionTopicTitle:u[0],categoryDefinitionTopicItemId:i.id,nativeCategoryRevision:s.page.revisions[0].revid,wikidataRevision:p.lastrevid};if(v222CategoryEvidenceValid(e,{...cfg,v222CategoryContext:v},x))m.push(x)}const b=new Set(m.map(e=>e.targetCategory)),C=new Set;for(const e of m)for(const t of g.get(e.targetCategory)?.page.categories||[])if(b.has(t.title))C.add(t.title);const x=m.filter(e=>!C.has(e.targetCategory));if(!x.length)return cfg;cfg.v222CategoryContext=v;cfg.v222CategoryProofs=x;const P=n(e,v222InferenceCategoryEdits(e,cfg)),k=v222InferencePortalRequests(P,{...cfg,v2212PortalProofRequired:false});if(k.length){const e=await v222CategoryProducerRead('ptwiki',{action:'query',titles:k.map(e=>'Portal:'+e).join('|'),prop:'info',redirects:1},api,o);const t=k.filter(t=>!!v222CategoryProducerPage(e?.query,'Portal:'+t,100));cfg.v2212OriginalDraftHash=o;const n=cfg.v2212PortalAvailability;cfg.v2212PortalAvailability={sourceHash:o,exists:[...new Set([...n?.sourceHash===o&&Array.isArray(n.exists)?n.exists:[],...t])]};cfg.v2212PortalProofRequired=true}v222CategoryProducerGuard(api);return cfg}catch{v222CategoryProducerGuard(api);return cfg}}function v222Scope(e,cfg={}){return typeof e==='string'&&e.length<=4194304&&(!cfg.contentModel||cfg.contentModel==='wikitext')&&(!cfg.model||cfg.model==='wikitext')&&!cfg.pageDisambiguation&&!cfg.sectionOnly&&!cfg.discussionPage&&(cfg.namespaceNumber===0||cfg.namespaceNumber===10||d(cfg,e))}function v222Fields(e){const t=v(e.slice(2,-2));if(!t)return null;const n=[];for(const e of t.slice(1)){const t=/^([ \t\r\n]*)([^={}\[\]<>\r\n]+?)([ \t]*)=([\s\S]*)$/.exec(e.text);if(!t)continue;const r=t[2].replace(/^[ \t\r\n]+|[ \t\r\n]+$/g,''),o=/^[ \t\r\n]*/.exec(t[2])[0].length;if(!r||/^\d+$/.test(r))continue;const i=2+e.start+t[1].length+o;n.push({key:r,keyStart:i,keyEnd:i+r.length,value:t[4],valueStart:2+e.start+t[1].length+t[2].length+t[3].length+1,start:2+e.start,end:2+e.end,part:e})}return{parts:t,header:t[0].text,fields:n}}function v2222PreviousOwnerEditsPlan(e,t){const r=[];let o=-1;for(const n of t.slice().sort((e,t)=>e.start-t.start||e.end-t.end)){if(n.start<o||n.start<0||n.end<n.start||n.end>e.length||e.slice(n.start,n.end)===n.text)continue;r.push({...n,count:Number.isInteger(n.count)&&n.count>0?n.count:1});o=n.end}return{sourceHash:f(e),text:n(e,r),edits:r}}function v222EditsPlan(e,t){return v2222PreviousOwnerEditsPlan(e,v2222CitationOwnerEdits(e,t))}function v222PlanProof(e,t,r,cfg,o){if(!r||typeof e!=='string'||typeof t!=='string'||r.sourceHash!==f(e)||r.text!==t||!Array.isArray(r.edits))return false;try{if(n(e,r.edits)!==t)return false;const i=o(e,cfg);return i.text===t&&JSON.stringify(i.edits)===JSON.stringify(r.edits)}catch(e){return false}}function v222Protected(e){return t(e)}function v222CitationRoles(e,t){const n=p(e,t);const r=t.kind==='map'?['Map','MapURL','MapFormat','TransMap']:t.kind==='mailing-list'?['MailingList']:[];const o=n.filter(e=>!r.includes(e));if(t.kind==='episode'){if(['began','início'].includes(e))o.push('Native-Episode-Start');if(['ended','fim'].includes(e))o.push('Native-Episode-End')}return[...new Set(o)].sort()}function v222CitationKeyTarget(e,t){for(const[n,r,o]of Zn.syntax.citationModel){if(o&&o!==t.oldid)continue;if(n===e)return r;if(n.includes('#')){const[t,o]=n.split('#'),escape=e=>e.replace(/[.*+?^${}()|[\]\\]/g,'\\$&'),i=new RegExp('^'+escape(t)+'([1-9]\\d*)'+escape(o)+'$').exec(e);if(i)return r.replace('#',i[1])}}return m(e)}function v222CitationRepairTarget(e,t){const n={'url_seção':'capítulourl',autora:'autor',sobrename:'ultimo','sobrenome-editor':'editor-sobrenome','local de publicação':'local-publicação','localdepublicação':'local-publicação','local-publicacao':'local-publicação',fecha:'data','année':'ano'};const r=/^(autora|sobrename|sobrenome-editor)([1-9]\d*)$/.exec(e);const o=r?n[r[1]]+r[2]:Object.hasOwn(n,e)?n[e]:null;if(!o)return null;if(e==='url_seção'&&['map','episode','conference'].includes(t.kind))return null;return o}function v222CitationUnique(e,t,n,r){return t.length>0&&!n.some(n=>{if(n===e)return false;if(n.key===e.key)return true;const o=v222CitationRepairTarget(n.key,r)||n.key;return v222CitationRoles(o,r).some(e=>t.includes(e))})}function v222CitationTargetAccepted(e,t,n){if(g(e.native,t))return true;return Zn.syntax.citationModel.some(([e,r,o])=>{if(!o||o!==n.oldid)return false;if(t===r)return true;if(!r.includes('#'))return false;const[i,a]=r.split('#');return t.startsWith(i)&&t.endsWith(a)&&/^[1-9]\d*$/.test(t.slice(i.length,t.length-a.length||undefined))})}function v222CitationDateLiteral(e){const t=e.trim(),n=h(t,'archive')||y(t,'archive');return!!n&&/^(?:\d{4}-\d{2}-\d{2}|\d{1,2} de [A-Za-zÀ-ÿ]+ de \d{4})$/.test(t)}function v222CitationURLLiteral(e){return/^https?:\/\/[^\s{}<>\[\]|]+$/i.test(e.trim())}function v222CitationPageLocator(e){return e.split(/[ \t]*[–-][ \t]*/).every(e=>/^[1-9]\d*$/.test(e)||!!e&&/^(?=[MDCLXVI]+$)M{0,3}(?:CM|CD|D?C{0,3})(?:XC|XL|L?X{0,3})(?:IX|IV|V?I{0,3})$/i.test(e))}function v222CitationStateIntent(e){if(typeof e!=='string')return false;const t=e.toLowerCase().replace(/_/g,'-');return['status-url','url-status','urlstatus','url-estado','statusurl','urlmorto','url-morto','urlmorta','url-morta','dead-url','deadurl','datali','li','ligação inativa','ligação inactiva','ligação-inativa','ligação-inactiva'].includes(t)}function v222OpaqueCitationHeaderPlan(e,cfg={}){const t=[];if(!v222Scope(e,cfg)||cfg.citations===false)return v222EditsPlan(e,t);const n=v222Protected(e),r=b(n.view);if(r.unclosed.length)return v222EditsPlan(e,t);for(const o of r.nodes){if(o.depth!==0||o.size!==2||n.ranges.some(e=>e.start<o.end&&o.start<e.end))continue;const r=e.slice(o.start,o.end),i=v(r.slice(2,-2));if(!i)continue;const a=i[0].text;if(!/^[ \t]*(?:[Cc]ite book|[Cc]ite journal)[ \t]*$/.test(a))continue;const s=C(r),l=x(r,cfg);if(!s?.v219LocalCitationRedirect||!l||l.blocked||l.text===r||l.proof?.sourceHash!==f(r)||l.proof.composedNativeMigration!==false||l.proof.nativeAliasOldid!==s.nativeAliasOldid||l.proof.nativeTemplateOldid!==s.nativeTemplateOldid)continue;const c=v(l.text.slice(2,-2));if(!c||c.length!==i.length||c[0].text.trim()!==s.target||i.slice(1).some((e,t)=>e.text!==c[t+1].text))continue;const u="\u007b\u007b"+c[0].text+r.slice(2+a.length);if(u!==l.text)continue;t.push({start:o.start+2,end:o.start+2+a.length,text:c[0].text,count:1,kind:'opaque-citation-proved-header',proof:{sourceHash:f(r),nativeAliasOldid:s.nativeAliasOldid,nativeTemplateOldid:s.nativeTemplateOldid,target:s.target,argumentHash:f(i.slice(1).map(e=>e.text).join('|'))}})}return v222EditsPlan(e,t)}function v222OpaqueCitationHeaderProof(e,t,n,cfg={}){return v222PlanProof(e,t,n,cfg,v222OpaqueCitationHeaderPlan)}function v222OpaqueCitationHeaderProjection(e,cfg={}){const t=v222OpaqueCitationHeaderPlan(e,cfg),n=t.edits.length&&v222OpaqueCitationHeaderProof(e,t.text,t,cfg)?t.text:e;return P(n)}function v222CitationBareAutonameCertificate(e,t,r={}){const cfg=w({...k,...r});if(typeof e!=='string'||typeof t!=='string'||e===t||e.length>524288||t.length>524288||!v222Scope(e,cfg)||cfg.references===false||cfg.bareReferences===false||cfg.neutralReferenceNames===false)return null;const o=S(e,cfg);if(!o.edits.length||!R(e,o.text,o,cfg))return null;const i=I(o.text,cfg);if(!i.edits.length||!L(o.text,i.text,i,cfg)||A(i.text,cfg).key!==A(t,cfg).key)return null;const a=O(o.text),s=O(i.text),l=O(t);if([a,s,l].some(e=>e.unclosed.length||e.empties.length||e.shield.unclosed.length)||a.refs.length!==s.refs.length||s.refs.length!==l.refs.length)return null;const c=[];for(let e=0;e<a.refs.length;e++){const n=a.refs[e],r=s.refs[e],u=l.refs[e];if(!n.valid||!r.valid||!u.valid||!n.attrs||!r.attrs||!u.attrs||JSON.stringify(r.attrs)!==JSON.stringify(u.attrs)||r.body===null!==(u.body===null)||!r.renderer?.valid||!u.renderer?.valid||(r.group||'')!==(u.group||''))return null;if((n.attrs.name||'')===(r.attrs.name||''))continue;const opening=e=>e.start+e.raw.length,f=o.text.slice(n.start,opening(n)),d=i.text.slice(r.start,opening(r)),v=t.slice(u.start,opening(u));if(d!==v)return null;c.push({start:u.start,end:opening(u),text:f})}if(c.length!==i.edits.length)return null;const u=n(t,c);if(!E(e,u,o,null,cfg))return null;return{kind:'proved-bare-reference-and-automatic-name-composition',sourceHash:f(e),candidateHash:f(t),bareHash:f(o.text),namedHash:f(i.text),siteWitnessHash:f(u),bareEdits:o.edits.length,nameEdits:i.edits.length,inventoryHash:f(A(t,cfg).key)}}function v222CitationLanguageDateBinding(e,t,n,cfg={},r=e.value,o=false){if(!o||cfg.dates===false||cfg.automaticCitationDateValues===false||e.positional||!g(t,e.key))return r;const i=N(e.key),a=i.length===1?i[0]:null,s={Date:'date',AccessDate:'access',ArchiveDate:'archive'};if(!Object.hasOwn(s,a)||n.filter(e=>!e.positional&&g(t,e.key)&&N(e.key).includes(a)).length!==1)return r;const l=e.value.replace(/^[ \t\r\n]+|[ \t\r\n]+$/g,'');if(!l||/[{}\[\]<>\u0000-\u001f\u007f-\u009f\u00a0\u1680\u2000-\u200f\u2028-\u202f\u205f-\u206f\u3000\uFEFF\uE000-\uF8FF]/u.test(l))return r;let c=h(l,s[a])||y(l,s[a]);if(!c){const e=/^(0?[1-9]|[12]\d|3[01])-(0?[1-9]|1[0-2])-([1-9]\d{3})$/.exec(l);if(!e)return r;const t=Number(e[1]),n=Number(e[2]),o=Number(e[3]);if(t<=12||!T(t,n,o))return r;const i=['janeiro','fevereiro','março','abril','maio','junho','julho','agosto','setembro','outubro','novembro','dezembro'],u=t+' de '+i[n-1]+' de '+o;if(F(l,()=>{})!==u)return r;c=h(u,s[a])||y(u,s[a]);if(!c||c.identity?.day!==t||c.identity?.month!==n||c.identity?.year!==o)return r}if(c.precision!=='day'||!c.identity||!T(c.identity.day,c.identity.month,c.identity.year))return r;return['v222-native-citation-date-binding',a,c.identity.year,c.identity.month,c.identity.day]}function v222CitationValue(e,t,cfg={}){const n=e.trim();let r=null;if(t.includes('Language')){const e={jp:'ja',pt_BR:'pt-BR','en/fr':'en, fr',Ukranian:'uk'};if(Object.hasOwn(e,n))r=e[n]}if(t.includes('Page')||t.includes('Pages')){const e=/^(?:pp?\.|págs?\.)[ \t]+((?:[1-9]\d*|[ivxlcdmIVXLCDM]+)(?:[ \t]*[–-][ \t]*(?:[1-9]\d*|[ivxlcdmIVXLCDM]+))?)$/.exec(n);if(e&&v222CitationPageLocator(e[1]))r=e[1]}if(t.includes('Identifier:PMC')&&/^PMC[1-9]\d*$/.test(n))r=n.slice(3);if(t.includes('Identifier:ISBN')){const e=/^ISBN(?:-1[03])?:?[ \t]+(?:ISBN(?:-1[03])?:?[ \t]+)([\dXx -]+)$/.exec(n);if(e){const t=e[1].replace(/[ -]/g,'');let n=false;if(/^97[89]\d{10}$/.test(t))n=[...t].reduce((e,t,n)=>e+ +t*(n%2?3:1),0)%10===0;if(/^\d{9}[\dXx]$/.test(t))n=[...t.toUpperCase()].reduce((e,t,n)=>e+(t==='X'?10:+t)*(10-n),0)%11===0;if(n)r=e[1]}}if(t.includes('Title')&&cfg.automaticCitationTitleValues!==false){if(!/[{}<>\[\]|]/.test(n)&&!/(?:https?:|mailto:|www\.)/i.test(n)&&!/(?:\r?\n)[ \t]*(?:\r?\n)/.test(n)){const e=n.replace(/([\p{Script=Latin}0-9])[ \t]*\r?\n[ \t]*(?=[\p{Script=Latin}0-9])/gu,'$1 ').replace(/(?<=[\p{Script=Latin}0-9])\u200B(?=[\p{Script=Latin}0-9])/gu,'');if(e!==n)r=e}}if(r===null||r===n)return null;const o=e.indexOf(n);return e.slice(0,o)+r+e.slice(o+n.length)}function v222CitationsPlan(e,cfg={}){const t=[];if(!v222Scope(e,cfg)||cfg.citations===false)return v222EditsPlan(e,t);const n=v222Protected(e),r=b(n.view).nodes;for(const o of r){if(o.size!==2)continue;const r=e.slice(o.start,o.end),i=v222Fields(r),a=j(r),s=a&&q(a);if(!i||!s)continue;const l=i.fields,add=(e,n,r,i,a)=>t.push({start:o.start+e,end:o.start+n,text:r,count:1,kind:i,proof:{reader:s.module,oldid:s.oldid,...a}});const c=l.filter(e=>v222CitationStateIntent(e.key)||v222CitationRoles(e.key,s).some(e=>['DeadURL','UrlStatus'].includes(e)));const u=l.filter(e=>v222CitationRoles(e.key,s).includes('ArchiveURL')),f=l.filter(e=>v222CitationRoles(e.key,s).includes('ArchiveDate'));const d=u.length===1&&f.length===1&&v222CitationDateLiteral(u[0].value)&&v222CitationURLLiteral(f[0].value);if(d&&cfg.automaticCitationDateValues!==false){const e=u[0],t=f[0];add(e.valueStart,e.end,t.value,'citation-archive-pair',{pair:[e.key,t.key],role:'ArchiveURL'});add(t.valueStart,t.end,e.value,'citation-archive-pair',{pair:[e.key,t.key],role:'ArchiveDate'})}for(const e of l){if(n.view.slice(o.start+e.keyStart,o.start+e.keyEnd)!==e.key)continue;const r=v222CitationRoles(e.key,s);if(c.length>1&&c.includes(e))continue;const i=cfg.automaticParameterNames!==false&&(v222CitationKeyTarget(e.key,s)||v222CitationRepairTarget(e.key,s));if(i&&i!==e.key){const t=v222CitationRoles(i,s),n=v222CitationRepairTarget(e.key,s)===i,o=n?t:r;if(o.length&&JSON.stringify(o)===JSON.stringify(t)&&(n||JSON.stringify(r)===JSON.stringify(t))&&v222CitationUnique(e,o,l,s)&&v222CitationTargetAccepted(a,i,s))add(e.keyStart,e.keyEnd,i,n?'citation-parameter-repair':'citation-portuguese-key',{from:e.key,to:i,roles:t})}if(e.key==='status-url'&&e.value.trim()==='dead'&&cfg.automaticParameterNames!==false&&l.filter(e=>e.key==='status-url').length===1&&!l.some(t=>t!==e&&(v222CitationStateIntent(t.key)||v222CitationRoles(t.key,s).some(e=>['DeadURL','UrlStatus'].includes(e))))){add(e.keyStart,e.keyEnd,'urlmorta','citation-dead-key',{from:'status-url',to:'urlmorta',role:'DeadURL'});const t=e.value.indexOf('dead');add(e.valueStart+t,e.valueStart+t+4,'sim','citation-dead-state',{from:'dead',to:'sim'})}if(!r.length||!v222CitationUnique(e,r,l,s)||d&&[u[0],f[0]].includes(e))continue;const v=v222CitationValue(e.value,r,cfg);if(v!==null&&n.view.slice(o.start+e.valueStart,o.start+e.end)===e.value){add(e.valueStart,e.end,v,'citation-literal-value',{key:e.key,roles:r,before:e.value,after:v});if(r.includes('Title'))t.at(-1).count=Math.max(1,(e.value.match(/\r?\n|\u200B/g)||[]).length-(v.match(/\r?\n|\u200B/g)||[]).length)}}}const o=v222EditsPlan(e,t);return v222EditsPlan(e,_(e,o.edits,cfg))}function v222CitationsProof(e,t,n,cfg={}){return v222PlanProof(e,t,n,cfg,v222CitationsPlan)}const tr={map:new Map,bytes:0};const nr=[];function v222AuditOptionsSnapshot(e){let t=8192,n=0;const copy=(e,r)=>{if(--t<0||r>16)throw Error('audit-option-scope');if(e===null||typeof e==='undefined'||typeof e==='boolean')return e;if(typeof e==='number'){if(!Number.isFinite(e))throw Error('audit-option-number');return e}if(typeof e==='string'){n+=e.length;if(n>1048576)throw Error('audit-option-size');return e}if(typeof e!=='object'||!Array.isArray(e)&&Object.getPrototypeOf(e)!==Object.prototype||Object.getOwnPropertySymbols(e).length)throw Error('audit-option-type');if(Array.isArray(e)&&e.length>8192)throw Error('audit-option-array-size');const o=Object.getOwnPropertyDescriptors(e),i=Array.isArray(e)?[]:{};if(Array.isArray(e)&&(Object.keys(o).length!==e.length+1||Array.from({length:e.length},(e,t)=>String(t)).some(e=>!Object.hasOwn(o,e))))throw Error('audit-option-array-shape');for(const t of Object.keys(o).sort()){if(Array.isArray(e)&&t==='length')continue;const n=o[t];if(!n.enumerable||!Object.hasOwn(n,'value'))throw Error('audit-option-descriptor');Object.defineProperty(i,t,{value:copy(n.value,r+1),enumerable:true,writable:false,configurable:false})}return Object.freeze(i)};const r=copy(e,0),encode=e=>e===undefined?['undefined']:e===null?['null']:Array.isArray(e)?['array',e.map(encode)]:typeof e==='object'?['object',Object.keys(e).sort().map(t=>[t,encode(e[t])])]:[typeof e,Object.is(e,-0)?'-0':e];return{value:r,key:JSON.stringify(encode(r))}}function v222AuditPolicyKey(e){try{return v222AuditOptionsSnapshot(w({...k,...e})).key}catch{return null}}function v222WithOriginalAuditContext(e,t,n,r){let o=null;if(nr.length<8&&typeof e==='string'&&typeof t==='string'&&e.length<=524288&&t.length<=524288){try{const r=v222AuditOptionsSnapshot(n),i=v222AuditPolicyKey(r.value);if(i!==null)o={before:e,after:t,originalOptions:n,options:r.value,optionsKey:r.key,policyKey:i,inputs:new Set,busy:false}}catch{}}nr.push(null);try{const i=o?.options||n,a=B(e,i),s=B(t,i);if(o){o.projectedAfter=s;o.inputs.add(a);nr[nr.length-1]=o}return r(a,s)}finally{nr.pop()}}function v222AuditProjectionResult(e,t,n,r){const o=nr[nr.length-1];if(r!==M||!o||o.busy||!o.inputs.has(e)||o.inputs.size>=32||typeof t!=='string'||t.length>524288||v222AuditPolicyKey(n)!==o.policyKey)return t;o.inputs.add(t);return t}function v222OriginalReferenceBindingGuard(e,t,n,r){if(r?.accepted)return r;const o=nr[nr.length-1];if(!o||o.busy||!o.inputs.has(e)||t!==o.projectedAfter||o.before===o.after||v222AuditPolicyKey(n)!==o.policyKey||!['A posição de uma definição nomeada mudou fora dos ajustes confirmados.','A ordem das chamadas ou a associação com a fonte mudou fora dos ajustes confirmados.'].includes(r?.reason))return r;o.busy=true;try{if(v222AuditOptionsSnapshot(o.originalOptions).key!==o.optionsKey)return r;const e=v222ReferenceBindingFallback(o.before,o.after,o.options);if(!e.accepted||!v222ReferenceBindingFallbackProof(o.before,o.after,e,o.options))return r;return{accepted:true,reason:'',checked:e.proof.referenceCount}}catch{return r}finally{o.busy=false}}function v222CoreStages(){const e=[['category-source','v24EarlyCategoryPlan','v24EarlyCategoryProof'],['talk-indent','v2238TalkIndentPlan','v2238TalkIndentProof'],["biography-footer-v223","v223BiographyPlan","v223BiographyProof"],["archive-local-v223","v223ArchiveLocalPlan","v223ArchiveLocalProof"],["image-captions-v223","v223CaptionPlan","v223CaptionProof"],['layout-heading','v2222LayoutHeadingPlan','v2222LayoutHeadingProof'],['layout-inline','v2222LayoutInlinePlan','v2222LayoutInlineProof'],['layout-composite','v2222LayoutCompositePlan','v2222LayoutCompositeProof'],['talk-article-header','v2222TalkArticleHeaderPlan','v2222TalkArticleHeaderProof'],['talk','v2222TalkPlan','v2222TalkProof'],['context','v2222ContextPlan','v2222ContextProof'],['prose','v2222ProsePlan','v2222ProseProof'],['infobox-v2222','v2222InfoboxPlan','v2222InfoboxProof'],...[['reference-link-prerequisite-initial','v2222ReferenceLinkPrerequisitePlan','v2222ReferenceLinkPrerequisiteProof'],['reference-infobox-prerequisite-initial','v2222ReferenceInfoboxPlan','v2222ReferenceInfoboxProof'],['citation-headers-initial','v2222CitationHeadersPlan','v2222CitationHeadersProof'],['citation-fields-initial','v2222CitationFieldsPlan','v2222CitationFieldsProof'],['citation-values-initial','v2222CitationValuesPlan','v2222CitationValuesProof'],['citation-native-state-initial','v2222CitationStatePlan','v2222CitationStateProof'],['citation-languages-initial','v2222CitationLanguagesPlan','v2222CitationLanguagesProof'],['citation-structured-initial','v2222CitationStructuredPlan','v2222CitationStructuredProof'],['reference-syntax-initial','v2222ReferenceSyntaxPlan','v2222ReferenceSyntaxProof'],['reference-dead-link-initial','v2222ReferenceDeadLinkPlan','v2222ReferenceDeadLinkProof'],['reference-bible-initial','v2222ReferenceBiblePlan','v2222ReferenceBibleProof'],['reference-collector-initial','v2222ReferenceCollectorPlan','v2222ReferenceCollectorProof']],['description-prefix-initial','v2221DescriptionPrefixPlan','v2221DescriptionPrefixProof'],['approved-obsolete-removal-initial','v2221ApprovedObsoleteRemovalPlan','v2221ApprovedObsoleteRemovalProof'],['foreign-infobox','v2221InfoboxPipelinePlan','v2221InfoboxPipelineProof'],['inference','v222InferencePlan','v222InferenceProof'],['flags','v222FlagPlan','v222FlagProof'],['structure-TemplatePrefix','v222StructureTemplatePrefixPlan','v222StructureTemplatePrefixProof'],['structure-HtmlClosures','v222StructureHtmlClosuresPlan','v222StructureHtmlClosuresProof'],['structure-HtmlHeadings','v222StructureHtmlHeadingsPlan','v222StructureHtmlHeadingsProof'],['structure-HeadingAliases','v222StructureHeadingAliasesPlan','v222StructureHeadingAliasesProof'],['structure-GalleryBullet','v222StructureGalleryBulletPlan','v222StructureGalleryBulletProof'],['structure-ListBreaks','v222StructureListBreaksPlan','v222StructureListBreaksProof'],['structure-BlankListGaps','v222StructureBlankListGapsPlan','v222StructureBlankListGapsProof'],['structure-ImageDimensions','v222StructureImageDimensionsPlan','v222StructureImageDimensionsProof'],['structure-UrlProtocol','v222StructureUrlProtocolPlan','v222StructureUrlProtocolProof'],['structure-PercentLinks','v222StructurePercentLinksPlan','v222StructurePercentLinksProof'],['structure-YouTube','v222StructureYouTubePlan','v222StructureYouTubeProof'],['structure-CopiedIsbn','v222StructureCopiedIsbnPlan','v222StructureCopiedIsbnProof'],['structure-Categories','v222StructureCategoriesPlan','v222StructureCategoriesProof'],['citation-empty-anonymous-prerequisite-initial','v2221CitationEmptyPartsPrerequisitePlan','v2221CitationEmptyPartsPrerequisiteProof'],['citation-month-year-prerequisite-initial','v2221CitationMonthYearPrerequisitePlan','v2221CitationMonthYearPrerequisiteProof'],['citation-generic-types-initial','v2221CitationTypedPlan','v2221CitationTypedProof'],['citations','v222CitationsPlan','v222CitationsProof'],['focused-reference-prerequisite-initial','v2221FocusedReferencePrerequisitePlan','v2221FocusedReferencePrerequisiteProof'],['infoboxes','v222InfoboxPlan','v222InfoboxProof'],['ref-attributes','v222ReferenceAttributesPlan','v222ReferenceAttributesProof'],['ref-dedup','v222ReferenceDedupPlan','v222ReferenceDedupProof'],['reference-punctuation-initial','v2221ReferencePunctuationPlan','v2221ReferencePunctuationProof'],['reference-definitions-initial','v2221ReferenceDefinitionsPlan','v2221ReferenceDefinitionsProof'],['references-initial','v2221ReferencePlan','v2221ReferenceProof'],['ref-collectors','v222ReferenceCollectorsPlan','v222ReferenceCollectorsProof'],['ref-collector-spacing','v222ReferenceCollectorSpacingPlan','v222ReferenceCollectorSpacingProof'],['ref-short-gap','v222ReferenceShortGapPlan','v222ReferenceShortGapProof'],['ref-prose-spacing','v222ReferenceProseSpacingPlan','v222ReferenceProseSpacingProof'],['talk-footer','v222TalkFooterPlan','v222TalkFooterProof'],['native-syntax','v222NativeSyntaxPlan','v222NativeSyntaxProof']];e.push(...[['description-prefix','v2221DescriptionPrefixPlan','v2221DescriptionPrefixProof'],['approved-obsolete-removal','v2221ApprovedObsoleteRemovalPlan','v2221ApprovedObsoleteRemovalProof'],['citation-empty-anonymous-prerequisite','v2221CitationEmptyPartsPrerequisitePlan','v2221CitationEmptyPartsPrerequisiteProof'],['citation-month-year-prerequisite','v2221CitationMonthYearPrerequisitePlan','v2221CitationMonthYearPrerequisiteProof'],['citation-generic-types','v2221CitationTypedPlan','v2221CitationTypedProof'],['citation-headers','v2221CitationHeadersPlan','v2221CitationHeadersProof'],['citation-fields','v2221CitationFieldsPlan','v2221CitationFieldsProof'],['citation-languages','v2221CitationLanguagesPlan','v2221CitationLanguagesProof'],['citation-structured-fields','v2221CitationStructuredFieldsPlan','v2221CitationStructuredFieldsProof'],['citation-values','v2221CitationValuesPlan','v2221CitationValuesProof'],['citation-empty-calls','v2221CitationEmptyCallsPlan','v2221CitationEmptyCallsProof'],['foreign-infobox-final','v2221InfoboxPipelinePlan','v2221InfoboxPipelineProof'],['focused-reference-prerequisite','v2221FocusedReferencePrerequisitePlan','v2221FocusedReferencePrerequisiteProof'],['focused-infobox','v2221FocusedInfoboxPlan','v2221FocusedInfoboxProof'],['focused-portals','v2221FocusedPortalsPlan','v2221FocusedPortalsProof'],['talk-additions','v2221TalkAdditionsPlan','v2221TalkAdditionsProof'],['reference-punctuation','v2221ReferencePunctuationPlan','v2221ReferencePunctuationProof'],['reference-definitions','v2221ReferenceDefinitionsPlan','v2221ReferenceDefinitionsProof'],['references','v2221ReferencePlan','v2221ReferenceProof'],['layout-columns','v2221LayoutColumnsPlan','v2221LayoutColumnsProof'],['layout-bibliography','v2221LayoutBibliographyPlan','v2221LayoutBibliographyProof'],['layout-sisters','v2221LayoutSistersPlan','v2221LayoutSistersProof'],['layout-portals','v2221LayoutPortalsPlan','v2221LayoutPortalsProof'],['layout-authority','v2221LayoutAuthorityPlan','v2221LayoutAuthorityProof'],['layout-stubs','v2221LayoutStubsPlan','v2221LayoutStubsProof'],['layout-footer','v2221LayoutFooterPlan','v2221LayoutFooterProof'],['layout-whitespace','v2221LayoutWhitespacePlan','v2221LayoutWhitespaceProof'],['layout-talk','v2221LayoutTalkPlan','v2221LayoutTalkProof']],...[['description-prefix','v2221DescriptionPrefixPlan','v2221DescriptionPrefixProof'],['approved-obsolete-removal','v2221ApprovedObsoleteRemovalPlan','v2221ApprovedObsoleteRemovalProof'],['citation-empty-anonymous-prerequisite','v2221CitationEmptyPartsPrerequisitePlan','v2221CitationEmptyPartsPrerequisiteProof'],['citation-month-year-prerequisite','v2221CitationMonthYearPrerequisitePlan','v2221CitationMonthYearPrerequisiteProof'],['citation-generic-types','v2221CitationTypedPlan','v2221CitationTypedProof'],['citation-headers','v2221CitationHeadersPlan','v2221CitationHeadersProof'],['citation-fields','v2221CitationFieldsPlan','v2221CitationFieldsProof'],['citation-languages','v2221CitationLanguagesPlan','v2221CitationLanguagesProof'],['citation-structured-fields','v2221CitationStructuredFieldsPlan','v2221CitationStructuredFieldsProof'],['citation-values','v2221CitationValuesPlan','v2221CitationValuesProof'],['citation-empty-calls','v2221CitationEmptyCallsPlan','v2221CitationEmptyCallsProof'],['foreign-infobox-final','v2221InfoboxPipelinePlan','v2221InfoboxPipelineProof'],['focused-reference-prerequisite','v2221FocusedReferencePrerequisitePlan','v2221FocusedReferencePrerequisiteProof'],['focused-infobox','v2221FocusedInfoboxPlan','v2221FocusedInfoboxProof'],['focused-portals','v2221FocusedPortalsPlan','v2221FocusedPortalsProof'],['talk-additions','v2221TalkAdditionsPlan','v2221TalkAdditionsProof'],['reference-punctuation','v2221ReferencePunctuationPlan','v2221ReferencePunctuationProof'],['reference-definitions','v2221ReferenceDefinitionsPlan','v2221ReferenceDefinitionsProof'],['references','v2221ReferencePlan','v2221ReferenceProof'],['layout-columns','v2221LayoutColumnsPlan','v2221LayoutColumnsProof'],['layout-bibliography','v2221LayoutBibliographyPlan','v2221LayoutBibliographyProof'],['layout-sisters','v2221LayoutSistersPlan','v2221LayoutSistersProof'],['layout-portals','v2221LayoutPortalsPlan','v2221LayoutPortalsProof'],['layout-authority','v2221LayoutAuthorityPlan','v2221LayoutAuthorityProof'],['layout-stubs','v2221LayoutStubsPlan','v2221LayoutStubsProof'],['layout-footer','v2221LayoutFooterPlan','v2221LayoutFooterProof'],['layout-whitespace','v2221LayoutWhitespacePlan','v2221LayoutWhitespaceProof'],['layout-talk','v2221LayoutTalkPlan','v2221LayoutTalkProof']]);e.push(...[['reference-link-prerequisite','v2222ReferenceLinkPrerequisitePlan','v2222ReferenceLinkPrerequisiteProof'],['reference-infobox-prerequisite','v2222ReferenceInfoboxPlan','v2222ReferenceInfoboxProof'],['citation-headers','v2222CitationHeadersPlan','v2222CitationHeadersProof'],['citation-fields','v2222CitationFieldsPlan','v2222CitationFieldsProof'],['citation-values','v2222CitationValuesPlan','v2222CitationValuesProof'],['citation-native-state','v2222CitationStatePlan','v2222CitationStateProof'],['citation-languages','v2222CitationLanguagesPlan','v2222CitationLanguagesProof'],['citation-structured','v2222CitationStructuredPlan','v2222CitationStructuredProof'],['reference-syntax','v2222ReferenceSyntaxPlan','v2222ReferenceSyntaxProof'],['reference-dead-link','v2222ReferenceDeadLinkPlan','v2222ReferenceDeadLinkProof'],['reference-bible','v2222ReferenceBiblePlan','v2222ReferenceBibleProof'],['reference-collector','v2222ReferenceCollectorPlan','v2222ReferenceCollectorProof']]);e.push(...[['infobox-v2222','v2222InfoboxPlan','v2222InfoboxProof']]);e.push(...[['layout-heading','v2222LayoutHeadingPlan','v2222LayoutHeadingProof'],['layout-inline','v2222LayoutInlinePlan','v2222LayoutInlineProof'],['layout-composite','v2222LayoutCompositePlan','v2222LayoutCompositeProof'],['talk-article-header','v2222TalkArticleHeaderPlan','v2222TalkArticleHeaderProof'],['talk','v2222TalkPlan','v2222TalkProof'],['context','v2222ContextPlan','v2222ContextProof'],['prose','v2222ProsePlan','v2222ProseProof']]);return e.filter(e=>typeof Vr[e[1]]==='function'&&typeof Vr[e[2]]==='function').map(e=>[e[0],Vr[e[1]],Vr[e[2]]])}function v222CorePrefix(e,t={}){const n={text:e,steps:[],count:0};if(typeof e!=='string')return n;const cfg=w({...k,...t});for(const[e,t,r]of v222CoreStages()){const o=n.text;let i;try{i=t(o,cfg);if(!i||i.text===o||!r(o,i.text,i,cfg))continue}catch{continue}const a=i.edits||[],s=a.reduce((e,t)=>e+(t.count??1),0);if(!Number.isSafeInteger(s)||s<1||a.some(e=>!Number.isSafeInteger(e.count??1)||(e.count??1)<0))continue;n.text=i.text;n.steps.push({family:e,before:o,after:i.text,edits:a,count:s});n.count+=s}return n}function v222CoreProjection(e,t={}){if(typeof e!=='string')return e;const n=H(e,t),r=n!==null?tr.map.get(n):null;if(r)return r.text;const o=v222CorePrefix(e,t),i=o.text;if(n!==null){const e=(n.length+i.length)*2+128;if(e<=16777216){tr.map.set(n,{text:i,bytes:e});tr.bytes+=e;while(tr.map.size>24||tr.bytes>16777216){const e=tr.map.keys().next().value,t=tr.map.get(e);tr.map.delete(e);tr.bytes-=t.bytes}}}return i}function v222RetainedAdjustments(e,t,n=[],r={}){const fallback=()=>D(e,t,n,r);if(typeof e!=='string'||typeof t!=='string'||e===t)return fallback();const o=v222CorePrefix(e,r);if(!o.count)return fallback();if(v222CorePrefix(t,r).text!==t)return fallback();const i=o.text===t?{count:0,exact:true,events:[],topics:[]}:D(o.text,t,n,r);if(!i.exact||!Number.isSafeInteger(i.count))return fallback();const a=f(e),s=f(t),l=o.steps.flatMap((n,r)=>n.edits.flatMap((o,i)=>Array.from({length:o.count??1},(l,c)=>({id:a+':v222:'+r+':'+i+':'+c,rule:'v222-source-bound-component',kind:o.kind||n.family,sourceHash:a,outputHash:s,sourceAnchors:[{start:0,end:e.length}],outputAnchors:[{start:0,end:t.length}],phaseSourceHash:f(n.before),phaseAnchors:[{start:o.start,end:o.end}],family:n.family}))));const c=o.count+i.count;return{...i,count:c,exact:true,events:l.concat(i.events||[]),sourceHash:a,outputHash:s,unit:'retained-source-repair-component',unresolved:[],unresolvedFragments:0,text:c+' ajuste'+(c===1?'':'s')+' aplicado'+(c===1?'':'s')}}function v222Catalog(){return Zn}const rr=Zn.inference;const or=new Map(rr.portalRows.map(e=>[e[0],e]));const ir=new Map(rr.portalTargets.flatMap(([e,t])=>[[e,t],[t,t]]));const ar=new Map(rr.portalTargets.map(([,e])=>[$(e),e]));const sr=new Map(rr.categoryContracts.map(e=>[e[2],e]));const lr=new Map(rr.categoryAutomatic);const cr=new Map(rr.flagCalls);const ur=new Set(['info/animal','info/animal de estimação','info/cavalo de corrida','info/raça de cão','info/personagem fictícia','info/filme','info/livro','info/empresa','info/organização','info/clube de futebol','info/banda','info/conflito militar','info/localidade','info/taxonomia','info/grupo étnico']);const fr=Object.freeze({'info/biografia':['nacionalidade','cidadania'],'info/político':['nacionalidade'],'info/ator':['nacionalidade']});function v222InferenceEmpty(e){return{source:e,sourceHash:typeof e==='string'?f(e):null,text:e,edits:[]}}function v222InferenceTitle(e){const t=String(e).normalize('NFC').replace(/_/g,' ').replace(/[ \t]+/g,' ').trim();return t?t[0].toLocaleUpperCase('pt')+t.slice(1):''}function v222InferenceScope(e,cfg={}){return typeof e==='string'&&cfg.namespaceNumber===0&&!cfg.discussionPage&&!cfg.sectionOnly&&!cfg.pageRedirect&&!cfg.pageDisambiguation&&(!cfg.contentModel||cfg.contentModel==='wikitext')&&!/^\s*#(?:redirect|redirecionamento)\b/i.test(e)&&!/^\s*\{\{\s*(?:desambig|desambiguação|disambig)(?=[|}])/i.test(e)}function v222InferenceView(e){const n=t(e);return s(n.view,z(n.view))}function v222InferenceTop(e,t){const n=V(e,t);return!!n&&!['templates','html','tables','links','external'].some(e=>n[e]?.length)}function v222InferenceCategories(e){const t=v222InferenceView(e),n=[];for(const r of t.matchAll(/\[\[[ \t]*(?:Categoria|Category)[ \t]*:[ \t]*([^\[\]\n|]+)(?:\|[^\]\n]*)?\]\]/gi)){if(!v222InferenceTop(e,r.index))continue;const t=v222InferenceTitle(r[1]);if(!t||/[{}<>#]/.test(t))continue;n.push({title:t,start:r.index,end:r.index+r[0].length,raw:e.slice(r.index,r.index+r[0].length)})}return n}function v222InferenceOpening(e){const n=t(e);for(const t of e.matchAll(/'{3}[^'\n]+'{3}/g)){if(n.ranges.some(e=>e.start<=t.index&&t.index<e.end&&e.kind!=='quotation-markup')||!v222InferenceTop(e,t.index))continue;const r=e.slice(t.index+t[0].length).split(/\r?\n[ \t]*\r?\n|\r?\n==/,1)[0].slice(0,1e3).replace(/<ref\b[\s\S]*$/i,'').replace(/\[\[([^|\]#]+)(?:\|([^\]]*))?\]\]/g,(e,t,n)=>n===undefined?t:n);return r.replace(/^\s*\([^\n]*?\)\s*/,'').trim()}return''}function v222InferenceSubjectConflict(e,cfg={}){if(v2221FocusedBiographyConflict(e,cfg))return true;if(/^(?:lista|listas|anexo)(?:\s|:)/i.test(cfg.pageTitle||''))return true;const t=l(e,cfg);if(t&&ur.has(t.name)&&U[t.name])return true;const n=v222InferenceOpening(e);return/^(?:é|foi|são|foram)\s+(?:um|uma|uns|umas)?\s*(?:personagem|cão|cachorro|cavalo|gato|animal|banda|organização|empresa|grupo|equipe)(?=[\s.,])/iu.test(n)||/^(?:é|foi)\s+[^,.!?\n]{0,90}\bfictíci[oa]\b/iu.test(n)}function v222InferenceFooterPoint(e,t){let n=t.length?Math.min(...t.map(e=>e.start)):e.trimEnd().length;for(const r of t){if(r.start!==n)continue;const t=e.lastIndexOf('\n',r.start-1)+1;if(!e.slice(t,r.start).trim())n=t;else return null}const a=r(v222InferenceView(e)).nodes.filter(e=>e.depth===0&&e.start<n);for(const t of a){const r=e.slice(t.start,t.end),a=o(r);if(a&&/^(?:defaultsort|ordenar|ordenação)(?:\s*:|$)/i.test(i(r).parts[0])&&/^\s*$/.test(e.slice(t.end,n))){const r=e.lastIndexOf('\n',t.start-1)+1;if(!e.slice(r,t.start).trim())n=r}}return n}function v222InferenceCountryCovered(e,t,n=t){return v2222CountryCovered(e,n)||v222InferencePortalIdentity(e)==='Brasil'&&t.some(e=>K.has($(e)))}function v222InferenceHasLink(e,t){return[...e.matchAll(/\[\[([^|\]#]+)(?:\|[^\]]*)?\]\]/g)].some(e=>v222InferenceTitle(e[1])===v222InferenceTitle(t))}function v222InferencePortalIdentity(e){const t=v222InferenceTitle(e);return v24VerifiedPortalAliases.get(t)||ir.get(t)||ar.get($(e))||'unverified:'+e}function v222InferencePortalAvailable(e,cfg,t){if(cfg.v2212PortalProofRequired!==true)return true;const n=cfg.v2212PortalAvailability;if(!n||!Array.isArray(n.exists)||!n.exists.some(e=>v222InferencePortalIdentity(e)===t))return false;const r=typeof cfg.citationOriginalSource==='string'?cfg.citationOriginalSource:typeof cfg.biographyOriginalSource==='string'?cfg.biographyOriginalSource:e,o=cfg.v2212OriginalDraftHash||f(r);return typeof o==='string'&&n.sourceHash===o&&(n.source===undefined||typeof n.source==='string'&&f(n.source)===n.sourceHash)}function v222InferencePortalRequests(e,cfg={}){if(!v222InferenceScope(e,cfg))return[];const t=v222InferencePortalEdits(e,{...cfg,v2212PortalProofRequired:false});return[...new Set(t.flatMap(e=>e.proof.portals))]}function v222InferencePortalEdits(e,cfg={}){if(cfg.portals===false||cfg.endMatter===false)return[];const t=v222InferenceCategories(e),n=v222InferenceSubjectConflict(e,cfg),i=[];for(const e of t){const t=or.get(e.title);if(!t||t[2]&&n||t[2]&&cfg.automaticBiographyPortals===false||!t[2]&&cfg.automaticTopicPortals===false)continue;for(const n of t[1]){const[t,r]=rr.portalTargets[n];if(!i.some(e=>e.target===r))i.push({argument:t,target:r,category:e.title})}}if(!i.length)return[];const a=v222InferenceView(e),s=r(a).nodes.filter(t=>t.depth===0&&['portal','portal2','portal3'].includes(o(e.slice(t.start,t.end)))&&v222InferenceTop(e,t.start));if(s.length>1)return[];let l=[],c=s[0];if(c){const t=J(e.slice(c.start,c.end));if(t.unsafe)return[];l=[...t.slots].sort((e,t)=>e[0]-t[0]).map(([,e])=>e.value.trim());if(l.some(e=>!e||/[{}<>\r\n]/.test(e)))return[]}const u=new Set,d=[],v=[];for(const e of l){const t=v222InferencePortalIdentity(e);if(!u.has(t)){u.add(t);d.push(e)}}const p=l.length-d.length;for(const t of i){if(!v222InferencePortalAvailable(e,cfg,t.target))continue;if(u.has(t.target)||u.has(v222InferencePortalIdentity(t.argument)))continue;const n=d.concat(i.filter(e=>e.target!==t.target).map(e=>e.argument));if(v222InferenceCountryCovered(t.argument,n,d))continue;if(d.length>=10)break;u.add(t.target);d.push(t.argument);v.push(t)}if(!v.length&&!p)return[];const m="\u007b\u007bPortal3|"+d.join('|')+'}}',g={sourceHash:f(e),categories:v.map(e=>e.category),portals:v.map(e=>e.target),existingArguments:l};if(c)return[{start:c.start,end:c.end,text:m,count:v.length+p,kind:'v222-category-portals',proof:g}];const h=v222InferenceFooterPoint(e,t);if(h===null)return[];const y=h&&e[h-1]!=='\n'?'\n\n':'',b=h<e.length?'\n\n':'\n';return[{start:h,end:h,text:y+m+b,count:v.length+p,kind:'v222-category-portals',proof:g}]}function v222CategoryContractData(e){const t={};for(const[n,r]of rr.categoryParams[e[3]])t[rr.categoryParamKeys[n]]=rr.categoryParamValues[r];return{targetCategory:'Categoria:'+rr.categoryTargets[e[0]],profileId:rr.categoryProfiles[e[1]],criterionHash:e[2],facts:t,automatic:lr.get(e[3])||v2222CategoryAutomatic(e)||null}}function v222CategoryAutomaticTargets(){return rr.categoryContracts.map(v222CategoryContractData).filter(e=>e.automatic).concat(v24CategoryRules)}function v222CategoryContracts(){return rr.categoryContracts.map(v222CategoryContractData)}function v222InferenceReferenceUrls(e,n=e){const r=new Set,o=t(n).view,i=z(o);for(const o of z(t(e).view)){const t=W(e,o.start);if(!t||t.name!=='ref'||t.close)continue;let a=e.slice(o.start,o.end);if(t.self){const e=G(t.attrs);if(!Y(e,true))continue;const r=i.filter(t=>{const r=W(n,t.start),o=r&&G(r.attrs);return r&&!r.self&&!r.close&&Y(o,true)&&o.name===e.name&&(o.group||'')===(e.group||'')});if(r.length!==1)continue;a=n.slice(r[0].start,r[0].end)}for(const e of a.matchAll(/https?:\/\/[^\s<>|{}\]"']+/g))r.add(e[0].replace(/[.,;]$/,''))}return r}function v222InferenceExactReference(e,t){if(!t||!Number.isSafeInteger(t.start)||!Number.isSafeInteger(t.end)||t.start<0||t.end<=t.start||t.end>e.length||e.slice(t.start,t.end)!==t.text||!Array.isArray(t.referenceUrls)||!t.referenceUrls.length)return false;const n=t.text,r=v222InferenceReferenceUrls(n,e);return t.referenceUrls.every(e=>typeof e==='string'&&/^https?:\/\//.test(e)&&r.has(e))}function v222CategoryContextValid(e,cfg){const t=cfg.v222CategoryContext;return!!t&&t.kind==='rendered-category-state'&&t.sourceHash===f(e)&&t.pageTitle===cfg.pageTitle&&t.namespaceNumber===0&&/^Q[1-9]\d*$/.test(t.itemId||'')&&t.generatedCategoriesChecked===true&&Array.isArray(t.thematicCategories)&&t.thematicCategories.every(title=>/^(?:Nascidos|Mortos) em [1-9][0-9]{0,3}$/.test(title))&&Array.isArray(t.parseWarnings)&&t.parseWarnings.length===0&&v222InferenceCategories(e).every(e=>Array.isArray(t.nonThematicCategories)&&(t.nonThematicCategories.includes(e.title)||t.thematicCategories.includes(e.title)))}function v222InferenceActiveAnchor(e,n,r){const o=t(e);if(o.ranges.some(e=>e.start<=n.start&&n.start<e.end&&e.kind!=='quotation-markup'))return false;return[...n.text.matchAll(/\[\[([^|\]#]+)(?:\|[^\]]*)?\]\]/g)].some(e=>v222InferenceTitle(e[1])===v222InferenceTitle(r)&&o.view.slice(n.start+e.index,n.start+e.index+e[0].length)===e[0])}function v222CategoryScientificAnchor(e,t,n){if(t.role!=='definition-class'||t.topicTitle!==n.topicTitle||!v222InferenceActiveAnchor(e,t,n.topicTitle))return false;const o=t.start,i=e.search(/^==/m);if(i>=0&&o>=i)return false;const a=v222InferenceView(e);if(!v222InferenceTop(e,o))return false;const l=t.text,c=a.slice(0,o),u=r(c).nodes.filter(e=>e.depth===0),f=s(c,u);return/^'{3}[^'\n]+'{3}[ \t]*(?:\([^\n]*?\)[ \t]*)?(?:é|foi|são)[ \t]+/u.test(l)&&v222InferenceHasLink(l,n.topicTitle)&&!/\b(?:não|possivelmente|provavelmente|supostamente|hipoteticamente|talvez|personagem|fictíci[oa])\b/iu.test(l)&&f.trim()===''}function v222CategoryBirthAnchor(e,t,n,cfg){if(t.role!=='birthplace-field'||t.topicTitle!==n.topicTitle||!v222InferenceActiveAnchor(e,t,n.topicTitle))return false;const r=l(e,cfg);if(!c(r))return false;const o=u(r.raw);if(!o)return false;const i=o.fields.filter(e=>['local_nascimento','nascimento_local','local de nascimento','local_nasc'].includes(e.key)&&e.value.trim());if(i.length!==1)return false;const a=i[0],s=r.node.start+a.start,f=e.slice(s,r.node.start+a.end);return t.start===s&&t.end===r.node.start+a.end&&f===t.text&&v222InferenceHasLink(f,n.topicTitle)&&X(r,r.fields.find(e=>e.key===a.key&&e.value===a.value))}function v222CategoryEvidenceValid(e,cfg,t){const n=cfg.v222CategoryContext;if(!t||t.kind!=='referenced-wikidata-category'||t.sourceHash!==f(e)||t.itemId!==n.itemId||t.exactCategoryCriterionConfirmed!==true||t.moreSpecificCategoryChecked!==true||t.contradictionsChecked!==true||t.contradictionsFound!==false)return false;const extra=v24CategoryRuleByHash.get(t.criterionHash),r=sr.get(t.criterionHash);if(!extra&&!r||extra&&extra.revision!==t.nativeCategoryRevision)return false;const o=extra||v222CategoryContractData(r),i=o.automatic;if(n.thematicCategories.length&&i?.property!=='P19')return false;if(!i||t.targetCategory!==o.targetCategory||t.profileId!==o.profileId||t.subjectKind!==i.subjectKind||t.categoryTopicTitle!==i.topicTitle||!/^Q[1-9]\d*$/.test(t.categoryTopicItemId||''))return false;const a=t.statements;if(!Array.isArray(a)||a.length!==1)return false;const s=a[0];if(s.property!==i.property||s.value!==t.categoryTopicItemId||!['normal','preferred'].includes(s.rank)||s.qualifiersPresent!==false||!Array.isArray(s.referenceUrls)||!s.referenceUrls.length||s.referenceUrls.some(e=>typeof e!=='string'||!/^https?:\/\//.test(e)))return false;if(!Array.isArray(t.articleEvidence)||t.articleEvidence.length!==1)return false;const l=t.articleEvidence[0];if(i.requiresPublication&&!v2222CategoryPublicationValid(t,l))return false;if(l.valueItemId!==t.categoryTopicItemId||!v222InferenceExactReference(e,l)||!l.referenceUrls.some(e=>s.referenceUrls.includes(e)))return false;if(i.property==='P19')return t.humanInstanceConfirmed===true&&v222CategoryBirthAnchor(e,l,i,cfg);return v222CategoryScientificAnchor(e,l,i)}function v222InferenceCategoryEdits(e,cfg={}){if(cfg.categories===false||cfg.endMatter===false||!v222CategoryContextValid(e,cfg)||!Array.isArray(cfg.v222CategoryProofs))return[];const t=[],n=new Set;for(const r of cfg.v222CategoryProofs){if(!v222CategoryEvidenceValid(e,cfg,r)||n.has(r.targetCategory))continue;n.add(r.targetCategory);t.push(r.targetCategory)}if(!t.length)return[];const r=e.trimEnd().length,o=(r?'\n\n':'')+t.map(e=>'[['+e+']]').join('\n')+'\n';if(!v24CategoryPlacementSafe(e,{start:r}))return[];return[{start:r,end:e.length,text:o,count:t.length,kind:'v222-evidence-categories',proof:{sourceHash:f(e),categories:t}}]}
const v231CategoryBannerNames = new Set(['Sem cat', 'Sem categoria', 'Semcategoria', 'Semcat', 'Uncategorized']);

function v231CategoryBannerEdits(source, cfg) {
    if (cfg.categories === false || cfg.endMatter === false || !v222InferenceScope(source, cfg) ||
        cfg.model && cfg.model !== 'wikitext' || !/\{\{[^{}|\n]{0,64}(?:sem[ _]*cat|uncategorized)/i.test(source)) return [];
    const view = v222InferenceView(source);
    if (/^\s*#(?:redirect|redirecionamento)\b/i.test(view)) return [];
    const edits = [];
    for (const node of r(view).nodes) {
        if (node.depth !== 0 || !v222InferenceTop(source, node.start)) continue;
        const raw = source.slice(node.start + 2, node.end - 2);
        if (/[{}<>\[\]]/.test(raw)) continue;
        const [header, ...params] = raw.split('|');
        const name = header.replace(/_/g, ' ').trim()
            .replace(/^(?:Predefinição|Template)\s*:\s*/i, '').replace(/[ \t]+/g, ' ');
        if (!v231CategoryBannerNames.has(name.charAt(0).toUpperCase() + name.slice(1))) continue;
        // Only literal values of the two native fields can be discarded with the notice.
        if (!params.every(param => /^\s*(?:data|esconder)\s*=[\p{L}\p{M}\d \t\r\n.,/:_\-]*$/u.test(param))) continue;
        edits.push({ ...nt(source, node), count: 1 });
    }
    return edits;
}

function v231CategoryBannerTracker(row) {
    // The notice may create a dated category that does not yet have a category page.
    return typeof row?.category === 'string' &&
        /^!Artigos sem categoria(?: desde .+)?$/.test(row.category.replace(/_/g, ' '));
}

async function v24PrepareEarlierCategoryEvidence(source, options = {}, api = {}) {
    const cfg = { ...options };
    delete cfg.v231CategoryBannerProof;
    if (!cfg.pageTitle || !v231CategoryBannerEdits(source, cfg).length) {
        return v231PrepareInferenceCategoryEvidence(source, cfg, api);
    }
    const sourceHash = f(source);
    try {
        const native = await v222CategoryProducerRead('ptwiki', {
            action: 'parse', title: cfg.pageTitle, text: source, contentmodel: 'wikitext',
            prop: 'categories|parsewarnings',
        }, api, sourceHash, source);
        const parsed = native?.parse;
        if (v222InferenceTitle(parsed?.title || '') === v222InferenceTitle(cfg.pageTitle) &&
            Array.isArray(parsed.categories)) {
            const titles = [...new Set(parsed.categories.filter(row =>
                typeof row?.category === 'string' && !row.category.startsWith('!') &&
                !row.hidden && !row.missing
            ).map(row => 'Categoria:' + row.category.replace(/_/g, ' ')))].slice(0, 50);
            if (titles.length) {
                const lookup = await v222CategoryProducerRead('ptwiki', {
                    action: 'query', titles: titles.join('|'), prop: 'info|pageprops|templates',
                    ppprop: 'hiddencat', tllimit: 'max',
                    tltemplates: 'Predefinição:Redirecionamento de categoria|Predefinição:Categoria ambígua|Predefinição:Categoria contêiner',
                }, api, sourceHash);
                const page = !lookup?.continue && titles.map(title =>
                    v222CategoryProducerPage(lookup?.query, title, 14)).find(page =>
                    page && !page.redirect && !page.templates?.length &&
                    !Object.hasOwn(page.pageprops || {}, 'hiddencat'));
                if (page) cfg.v231CategoryBannerProof = { sourceHash, pageTitle: cfg.pageTitle, category: page.title };
            }
        }
    } catch {
        v222CategoryProducerGuard(api);
    }
    return v231PrepareInferenceCategoryEvidence(source, cfg, api);
}

function v222InferencePlan(source, cfg = {}) {
    const empty = v222InferenceEmpty(source);
    if (!v222InferenceScope(source, cfg)) return empty;
    const categoryEdits = v222InferenceCategoryEdits(source, cfg);
    const categoryText = n(source, categoryEdits);
    const proof = cfg.v231CategoryBannerProof;
    const hasCategory = categoryEdits.length > 0 ||
        proof?.pageTitle === cfg.pageTitle && proof?.sourceHash === empty.sourceHash &&
        typeof proof.category === 'string' && proof.category.startsWith('Categoria:');
    const banners = hasCategory ? v231CategoryBannerEdits(categoryText, cfg) : [];
    const afterBanners = n(categoryText, banners);
    const portalEdits = v222InferencePortalEdits(afterBanners, cfg);
    const text = n(afterBanners, portalEdits);
    if (text === source) return empty;
    const count = categoryEdits.concat(banners, portalEdits).reduce((sum, edit) => sum + edit.count, 0);
    const edits = Q(source, text, 'v222Inference', {
        categories: categoryEdits.map(edit => edit.proof),
        portals: portalEdits.map(edit => edit.proof),
        banners: banners.length,
    });
    if (edits.length) {
        edits[0].count = count;
        edits[0].kind = 'v222-inference';
    }
    return { ...empty, text, edits };
}
function v222InferenceProof(e,t,n,cfg={}){if(!n||n.source!==e||n.sourceHash!==f(e)||n.text!==t)return false;const r=v222InferencePlan(e,cfg);return r.text===t&&JSON.stringify(r.edits)===JSON.stringify(n.edits)}function v222FlagKey(e){const t=v(e.slice(2,-2));if(!t||t.length>2)return null;let n=t[0].text.trim().replace(/_/g,' ').replace(/[ \t]+/g,' ').replace(/^(?:Predefinição|Template)\s*:\s*/i,'');if(!n||/[{}<>\r\n]/.test(n))return null;n=n[0].toLocaleUpperCase('pt')+n.slice(1);if(t.length===1)return"\u007b\u007b"+n+'}}';if(t[1].text!==t[1].text.trim()||/[={}<>\r\n]/.test(t[1].text))return null;return"\u007b\u007b"+n+'|'+t[1].text+'}}'}function v222FlagCivilian(e,t,cfg={}){if(!c(t)||v222InferenceSubjectConflict(e,cfg))return false;if(t.fields.some(e=>e.value.trim()&&['patente','lealdade','ramo','unidade','guerras','batalhas','seleção','seleção_nacional','equipe','posição','modalidade','esporte','desporto','navio','comando','serviço_militar'].includes(e.key)))return false;const n=t.fields.filter(e=>['ocupação','ocupacao','profissão','profissao'].includes(e.key)).map(e=>e.value).join(' ')+' '+v222InferenceOpening(e).split(/[.!?]/,1)[0];return!/\b(?:militar|general|almirante|soldado|coronel|futebolista|atleta|jogador|jogadora|treinador|treinadora|nadador|nadadora|esportista|desportista|piloto de corrida|personagem)\b/iu.test(n)}function v222FlagPlan(e,cfg={}){const t=v222InferenceEmpty(e);if((!v222InferenceScope(e,cfg)&&!v23DraftPortalScope(e,cfg))||cfg.infoboxes===false||cfg.automaticInfoboxValues===false)return t;const o=l(e,cfg),i=o&&v2237FlagFields(e,o,cfg,Mr.civilFlagFields[o.name]||fr[o.name]);if(!i)return t;const a=u(o.raw);if(!a)return t;const s=[];for(const l of a.fields){if(!i.includes(l.key)||a.fields.filter(e=>e.key===l.key).length!==1||!X(o,l)&&!v2237FlagNativeField(o,l))continue;const c=o.node.start+l.start,u=e.slice(c,o.node.start+l.end),f=u.indexOf('=');if(f<0)continue;const d=u.slice(f+1),v=v2221FocusedValueView(d,true),p=r(v).nodes.filter(e=>e.depth===0),m=v2237FlagValue(d,v,p,cr);if(!m.length)continue;const x=n(d,m);s.push({start:c+f+1,end:o.node.start+l.end,text:x,count:m.length,kind:'v222-flag-country-text',proof:{sourceHash:t.sourceHash,template:o.name,field:l.key,sourceCall:m.map(x=>x.key),targetText:x}})}return{...t,text:n(e,s),edits:s}}function v222FlagProof(e,t,n,cfg={}){if(!n||n.source!==e||n.sourceHash!==f(e)||n.text!==t)return false;const r=v222FlagPlan(e,cfg);return r.text===t&&JSON.stringify(r.edits)===JSON.stringify(n.edits)}function v222InfoboxSizeMigration(e,cfg={}){if(o(e)!=='infobox person'||cfg.multilingual===false||cfg.automaticParameterNames===false||cfg.automaticBiographyFields===false)return null;const t=v222Fields(e),r=U['info/biografia'];if(!t||!r||!Z(r,'imagem_tamanho'))return null;const i=t.fields.filter(e=>e.key==='image_size');if(i.length!==1||!/^\s*(?:[1-9]\d{0,3}(?:px)?)?\s*$/.test(i[0].value))return null;if(t.fields.some(e=>e!==i[0]&&['imagem_tamanho','imagem tamanho','imagemtamanho','imagesize','tamanho_imagem','foto_tamanho'].includes(e.key)))return null;const a=u(e);if(!a)return null;cfg={...cfg,v2217DeceasedContext:ee(a,e,cfg)};const s=n(e,[{start:i[0].keyStart,end:i[0].keyEnd,text:'imagem_tamanho'}]),l=te(s,cfg);if(!l)return null;return{...l,count:l.count+1,kind:'native-person-image-size-migration'}}function v222InfoboxPlan(e,cfg={}){const t=[];if(!v222Scope(e,cfg)||cfg.namespaceNumber!==0&&!d(cfg,e)||cfg.infoboxes===false||cfg.automaticParameterNames===false||cfg.multilingual===false)return v222EditsPlan(e,t);const n=v222Protected(e),r=O(e).refs;for(const i of b(n.view).nodes){if(i.size!==2||r.some(e=>e.start<=i.start&&i.end<=e.end))continue;const n=e.slice(i.start,i.end),a=o(n),s=v222Fields(n);if(!a||!s)continue;const l=v222InfoboxSizeMigration(n,cfg);if(l){t.push({start:i.start,end:i.end,text:l.text,count:l.count,kind:l.kind,proof:{nativeOldids:l.nativeOldids,sourceInterface:a}});continue}const c=U[a];if(!c||!ne(n,c))continue;const u=s.fields,add=(e,n,r,o,a)=>t.push({start:i.start+e,end:i.start+n,text:r,count:1,kind:o,proof:a});const f=a==='info/empresa'&&c.oldid===71838243,d=a==='info/assentamento'&&c.oldid===72898161,v=f?['website','homepage','site','pagina','página']:d?['sítio','website']:null;if(v){const e=u.filter(e=>v.includes(e.key));if(e.length===1){const t=e[0],n=f?'site':'sítio';if(t.key!==n&&Z(c,n))add(t.keyStart,t.keyEnd,n,'native-infobox-site-key',{template:c.title,oldid:c.oldid,from:t.key,to:n})}}if(a==='info/biografia')for(const e of u){const t=re[e.key];if(!t||t===e.key||Z(c,e.key)||!Z(c,t))continue;if(u.filter(t=>t.key===e.key).length!==1)continue;const n=u.filter(e=>e.key===t);if(n.length!==1||e.value!==n[0].value)continue;const r=oe(c),o=r?.families.get(t);if(o&&u.some(t=>t!==e&&t!==n[0]&&r.families.get(t.key)===o))continue;add(e.start-1,e.end,'','redundant-ignored-infobox-key',{template:c.title,from:e.key,retained:t,value:e.value})}}return v222EditsPlan(e,t)}function v222InfoboxProof(e,t,n,cfg={}){return v222PlanProof(e,t,n,cfg,v222InfoboxPlan)}function v222MagicIdentity(e){if(typeof e!=='string')return null;const t=e.trim().replace(/^#/,'').replace(/:$/,'');for(const[e,n,r]of Zn.syntax.magicAliases)for(const o of n){const n=o.replace(/^#/,'').replace(/:$/,'');if(r?t===n:t.toLowerCase()===n.toLowerCase())return e}return null}function v222MagicEnglishHeader(e){const t=v222MagicIdentity(e);if(!t)return e;const n=Zn.syntax.magic.find(e=>e[2]===t&&e[3]!=='switch-default-branch-marker');return n?n[0]:e}function v222NativeMagicRow(e,t=null){for(const n of Zn.syntax.magic){if(t&&n[3]!==t)continue;if(n[4]?e===n[0]:e.toLowerCase()===n[0].toLowerCase())return n}if(['ORDENACAOPADRAO','ORDEMPADRAO','ORDEMPADRÃO'].includes(e))return[''+e,'ORDENAÇÃOPADRÃO','defaultsort','variable-or-colon-function',true];return null}function v222NativeLinkNodes(e){const t=[],n=[];for(let r=0;r<e.length-1;r++){if(e.slice(r,r+2)==='[['){t.push(r);r++}else if(e.slice(r,r+2)===']]'){if(t.length)n.push({start:t.pop(),end:r+2});r++}}return n}function v222NativeNamespacePrefix(e){const t=/^([ \t\r\n]*:?\s*)([^:{}\[\]|\r\n]+):/.exec(e);if(!t)return null;const n=t[2].replace(/_/g,' ').trim();const r=Zn.syntax.namespaces.find(e=>e[0].slice(0,-1).toLowerCase()===n.toLowerCase());return r?{start:t[1].length,end:t[1].length+t[2].length,text:r[1].slice(0,-1),id:r[2]}:null}function v222NativeImageOption(e){const t=e.trim();for(const[n,r,o]of Zn.syntax.image){if(!n.includes('$1')){if(t===n){const n=e.indexOf(t);return{start:n,end:n+t.length,text:r,id:o}}continue}const[i,a]=n.split('$1');if(!t.startsWith(i)||!t.endsWith(a))continue;const s=t.slice(i.length,t.length-a.length||undefined);if(o==='img_page'&&!/^[1-9]\d*$/.test(s))continue;if(o==='img_upright'&&!/^\d+(?:[.,]\d+)?$/.test(s))continue;const l=e.indexOf(t),c=r.split('$1')[0];return{start:l,end:l+i.length,text:c,id:o}}return null}function v222NativeSyntaxPlan(e,cfg={}){const t=[];if(!v222Scope(e,cfg)||cfg.markup===false||cfg.multilingual===false)return v222EditsPlan(e,t);const n=v222Protected(e),r=n.view,add=(e,n,r,o,i)=>t.push({start:e,end:n,text:r,count:1,kind:o,proof:i});for(const t of b(r).nodes){if(t.size!==2)continue;const n=e.slice(t.start,t.end),o=v(n.slice(2,-2));if(!o)continue;const i=o[0].text,a=/^([ \t\r\n]*)(?:(subst:|safesubst:)[ \t]*)?(#?[^:{}|\r\n]+?)([ \t]*)(:|$)/i.exec(i);if(!a)continue;const s=a[3],l=v222NativeMagicRow(s),c=a[5]===':',u=t.start+2+a[0].indexOf(s);if(l&&l[3]!=='behavior-switch'&&l[3]!=='redirect-directive'&&l[3]!=='switch-default-branch-marker'){const e=['colon-parser-function','parser-function'].includes(l[3]);const t=e||['defaultsort','displaytitle'].includes(l[2]);const n=l[3]!=='variable-or-colon-function'||(c?Zn.syntax.magicColonIds:Zn.syntax.magicVariableIds).includes(l[2]);if(n&&(!t||c)&&(c||o.length===1)&&r.slice(u,u+s.length)===s)add(u,u+s.length,l[1],'native-magic-alias',{nativeId:l[2],from:s,to:l[1]})}if(v222MagicIdentity(s)==='switch'&&c){for(const e of o.slice(1)){const n=/^([ \t\r\n]*)(#default)([ \t]*)=/i.exec(e.text);if(!n)continue;const o=t.start+2+e.start+n[1].length;if(r.slice(o,o+n[2].length)===n[2])add(o,o+n[2].length,'#padrão','native-switch-default',{nativeId:'default'})}}if(!c||!l){const e=v222NativeNamespacePrefix(i);if(e&&e.id===10)add(t.start+2+e.start,t.start+2+e.end,e.text,'native-transclusion-namespace',{namespaceId:10})}}const o=[...r.matchAll(/\bhttps?:\/\/[^\s<>]+/gi)].map(e=>({start:e.index,end:e.index+e[0].length})),i=/__[A-Za-zÀ-ÿ]+__/g;let a;while(a=i.exec(r)){if(o.some(e=>e.start<=a.index&&a.index<e.end))continue;const e=v222NativeMagicRow(a[0],'behavior-switch');if(e)add(a.index,a.index+a[0].length,e[1],'native-behavior-alias',{nativeId:e[2]})}const s=/^(\uFEFF?[ \t]*)(#REDIRECT)(?=[ \t]*\[\[)/i.exec(r);if(s)add(s[1].length,s[1].length+s[2].length,'#REDIRECIONAMENTO','native-redirect-alias',{nativeId:'redirect'});for(const t of v222NativeLinkNodes(r)){const n=e.slice(t.start+2,t.end-2),o=v(n);if(!o)continue;const i=v222NativeNamespacePrefix(o[0].text);if(i)add(t.start+2+i.start,t.start+2+i.end,i.text,'native-link-namespace',{namespaceId:i.id});const a=o[0].text,s=/^\s*([^:{}\[\]|]+):/.exec(a),l=s&&s[1].replace(/_/g,' ').trim(),c=l&&Object.entries(Zn.syntax.namespaceAliases).find(([e])=>e.toLowerCase()===l.toLowerCase())?.[1];if(c!==6||/^\s*:/.test(a))continue;for(const n of o.slice(1)){const o=v222NativeImageOption(n.text);if(!o)continue;const i=t.start+2+n.start+o.start,a=t.start+2+n.start+o.end;if(r.slice(i,a)===e.slice(i,a))add(i,a,o.text,'native-image-option',{nativeId:o.id})}}return v222EditsPlan(e,t)}function v222NativeSyntaxProof(e,t,n,cfg={}){return v222PlanProof(e,t,n,cfg,v222NativeSyntaxPlan)}const dr=Object.freeze({references:63785697,notes:59102402,notelist:59274856,reflist:56151616,combined:73218466});const vr=Object.freeze(['nota','lower-alpha','Nota','nt']);const pr=Object.freeze(['attributes','outer-whitespace','orphan-reuses','collectors','collector-spacing','short-reference-gap','prose-spacing']);const mr=Object.freeze({revision:70692962,sha256:'05cd4f6f1f122ebb7238c94e4f64010342339e9d0bb76b29a632a6e7301b12f4',fields:Object.freeze(['commons','commonscat','largura','media','meta','metacat','ocultar','título','wikcionario','wikcionariocat','wikcionário','wikcionáriocat','wikidata','wikilivros','wikilivroscat','wikinoticias','wikinoticiascat','wikinotícias','wikinotíciascat','wikiquote','wikiquotecat','wikisource','wikisourcecat','wikispecies','wikiversidade','wikivoyage'])});const gr=new Set;function v222ReferenceScope(e,cfg={}){return typeof e==='string'&&ie(e,cfg)}function v222ReferenceOutside(e,n,r,o=null,i=false,a=null){const s=a||[...ae(e),...se(e),...le(e,false)];if(s.some(e=>e.start<r&&n<e.end))return false;const l=ce(o||t(e).view,n);return!['templates','tables','links','external',...i?[]:['html']].some(e=>l[e]?.length)}function v222ReferenceEdits(e,t){const n=t.filter(t=>Number.isInteger(t.start)&&Number.isInteger(t.end)&&t.start>=0&&t.end>=t.start&&t.end<=e.length&&typeof t.text==='string'&&e.slice(t.start,t.end)!==t.text).sort((e,t)=>e.start-t.start||e.end-t.end);return n.filter((e,t)=>!n.some((n,r)=>t!==r&&n.start<e.end&&e.start<n.end))}function v222ReferenceHeadingFreeCorrelatos(e){const t=i(e);if(!ue(t.parts[0])||!de(fe(t.parts[0]),'Correlatos')||/[{}<>\[\]]|''|__|\x7e{3}/.test(e.slice(2,-2)))return false;const n=ve(e);return!!n&&[...n].every(([e,t])=>mr.fields.includes(e)&&!/[\r\n]/.test(t.trim())&&(e!=='largura'||/^[1-9]\d{0,3}$/.test(t.trim())))}function v222ReferenceManualOwner(e,t){let n=pe(e);const r=[];for(const o of me(n))if(o.end<=t&&v222ReferenceHeadingFreeCorrelatos(e.slice(o.start,o.end))&&v222ReferenceOutside(e,o.start,o.end,n))r.push(o);for(const e of r.sort((e,t)=>t.start-e.start))n=n.slice(0,e.start)+n.slice(e.start,e.end).replace(/[^\r\n]/g,' ')+n.slice(e.end);return ge(e,t,n)}function v222ReferenceAttributeFields(e){const t=[],n=new Set,r=/\s+([A-Za-z][A-Za-z-]*)(\s*(?:==|=|:)\s*)(?:"([^"<>]*)"|'([^'<>]*)'|([^\s"'=<>`]+))/g;let o,i=0;while(o=r.exec(e)){if(e.slice(i,o.index).trim())return null;const a=o[1],s={nome:'name',grupo:'group'}[a.toLowerCase()]||a.toLowerCase(),l=o[3]??o[4]??o[5];if(!['name','group'].includes(s)||n.has(s)||!l||l!==l.trim()||/[{}\[\]<>|&\r\n]/.test(l))return null;n.add(s);t.push({key:s,value:l,start:o.index+o[0].indexOf(a),keyEnd:o.index+o[0].indexOf(a)+a.length,operatorStart:o.index+o[0].indexOf(a)+a.length,operatorEnd:o.index+o[0].indexOf(a)+a.length+o[2].length,original:a,operator:o[2]});i=r.lastIndex}return e.slice(i).trim()?null:t}function v222ReferenceAttributeEdits(e){const r=t(e).view,o=[],i=[...ae(e),...se(e)];for(let t=r.indexOf('<');t>=0;){const a=W(r,t);t=r.indexOf('<',a?a.end:t+1);if(!a||a.name!=='ref'||a.close||a.typo||!v222ReferenceOutside(e,a.start,a.end,r,false,i))continue;const s=v222ReferenceAttributeFields(a.attrs);if(!s)continue;const l=[];let c=0;for(const e of s){if(e.original!==e.key){l.push({start:e.start,end:e.keyEnd,text:e.key});c++}if(e.operator.trim()!=='='){l.push({start:e.operatorStart,end:e.operatorEnd,text:'='});c++}}if(!l.length)continue;const u=n(a.attrs,l),f=a.raw.indexOf(a.attrs),d=a.raw.slice(0,f)+u+a.raw.slice(f+a.attrs.length),v=JSON.stringify([s.find(e=>e.key==='group')?.value||'',s.find(e=>e.key==='name')?.value||'']);o.push({start:a.start,end:a.end,text:d,count:c,kind:'v222-native-ref-attributes',proof:{key:v,fields:s.map(e=>[e.key,e.value]),before:a.raw,selfClosing:a.self}})}const a=n(e,o),s=O(a),l=new Set,c=new Map;for(const e of s.refs){if(!e.attrs?.name||e.body===null)continue;const t=JSON.stringify([e.group||'',e.attrs.name]);if(!c.has(t))c.set(t,new Set);c.get(t).add(e.body)}for(const e of s.helpers||[])for(const t of e.calls||[]){if(!t.value||t.body===null)continue;const e=JSON.stringify([t.group||'',t.value]);if(!c.has(e))c.set(e,new Set);c.get(e).add(t.body)}for(const e of[...s.unclosed,...s.empties])l.add(JSON.stringify([e.group||'',e.attrs?.name||'']));for(const[e,t]of c)if(t.size>1)l.add(e);const u=le(a,false);let f=0;return o.filter(e=>{const t=e.start+f,n=t+e.text.length;f+=e.text.length-(e.end-e.start);return!l.has(e.proof.key)&&(!e.proof.selfClosing||c.has(e.proof.key))&&!u.some(e=>e.start<n&&t<e.end)})}function v222ReferenceKnownProducers(e,t=[],n=null){const r=O(e,true),o=r.view;if(r.unclosed.length||r.empties.length||/\{\{\{|\{\{\s*#(?:invoke|tag)\s*:/i.test(o))return false;if(r.refs.some(e=>(n===null||e.group===n||!e.attrs)&&(!e.valid||!Y(e.attrs))))return false;const a=r.helpers||[];for(const e of a){if(e.attributeScope||e.helperKind==='generated-note'&&(n===null||!e.nativeGroup||e.nativeGroup===n))return false;if(e.helperKind==='note'&&!e.eligible)return false}for(const n of b(o).nodes){if(t.some(e=>e.start<=n.start&&e.end>=n.end)||a.some(e=>e.start<=n.start&&e.end>=n.end))continue;const r=e.slice(n.start,n.end),o=fe(i(r).parts[0]);if(he(r)||ye(r))continue;if(['Correlatos','Ver também','Veja também','Links externos','Portal3','Controle de autoridade','Controlo de autoria','Controlo de autoridade','Taxonbar'].some(e=>de(o,e))&&!/[<>]/.test(r)&&!r.slice(2,-2).includes("\u007b\u007b"))continue;return false}return true}function v222ReferenceOrphanEdits(e){return v2221ReferenceOrphanEdits(e)}function v222ReferenceComparableBody(e){const t=e.replace(/^[ \t\r\n]+|[ \t\r\n]+$/g,'');return t&&!/[\r\n<>]/.test(t)&&!/^\s*[=*#:;|!]/.test(t)&&be(t)?t:null}function v222ReferenceOuterWhitespaceEdits(e){const t=Ce(e),n=xe(t.view),r=new Map,o=Pe(e),i=[];for(const t of ke(e))o.add(we(t.value).normalize('NFC'));for(const e of t.refs){if(!e.eligible||e.name||e.body===null)continue;const t=v222ReferenceComparableBody(e.body);if(!t)continue;const o=JSON.stringify([e.group,n.filter(t=>t.end<=e.start).length,t]);if(!r.has(o))r.set(o,[]);r.get(o).push(e)}let a=1;for(const e of r.values()){if(e.length<2||new Set(e.map(e=>e.body)).size<2)continue;let t;do{t='ref-auto-'+a++}while(o.has(t));o.add(t);e.forEach((n,r)=>i.push({start:n.start,end:n.end,text:'<ref name="'+t+'"'+(n.group?' group="'+n.group+'"':'')+(r?' />':'>'+n.body+'</ref>'),count:1,kind:'v222-reference-outer-whitespace',proof:{group:n.group,name:t,definition:!r,body:e[0].body,comparisonBody:v222ReferenceComparableBody(n.body),firstStart:e[0].start}}))}return i}function v222ReferenceHeading(e,t){const n=/(?:^|\n)(==)[ \t]*(Notas|Notes|Referência|Referências|Referencias|References|Notas e referências)[ \t]*\1[ \t]*\r?\n[ \t\r\n]*$/i.exec(e.slice(0,t));return n?{start:n.index+(n[0][0]==='\n'?1:0),end:t,name:n[2],level:2}:null}function v222ReferenceCollectorRows(e){const n=Se(e),r=t(e).view,o=n.rows.map(t=>({...t,heading:v222ReferenceHeading(e,t.start)||t.heading}));for(let t=r.indexOf('<');t>=0;){const n=W(r,t);t=r.indexOf('<',n?n.end:t+1);if(!n||n.name!=='div'||n.close||n.self||!v222ReferenceOutside(e,n.start,n.end,r))continue;const i=G(n.attrs);if(!i||Object.keys(i).length!==1||i.class!=='references')continue;const a=/^[ \t\r\n]*/.exec(e.slice(n.end))[0],s=W(e,n.end+a.length);if(!s||s.name!=='references'||s.close||s.typo)continue;const l=G(s.attrs);if(!l||Object.keys(l).some(e=>e!=='group')||!Y(l))continue;let c=s.end;if(!s.self){const t=/^[ \t\r\n]*<\/references\s*>/i.exec(e.slice(c));if(!t)continue;c+=t[0].length}const u=/^[ \t\r\n]*<\/div\s*>/i.exec(e.slice(c));if(!u)continue;c+=u[0].length;const f=e.lastIndexOf('\n',n.start-1)+1,d=e.indexOf('\n',c);if(e.slice(f,n.start).trim()||e.slice(c,d<0?e.length:d).trim())continue;o.push({start:n.start,end:c,raw:e.slice(n.start,c),head:'references',native:true,wrapper:true,entries:[],plain:true,group:l.group||'',kind:l.group?'notes':'references',heading:v222ReferenceHeading(e,n.start)})}return o.sort((e,t)=>e.start-t.start||e.end-t.end).filter((e,t,n)=>!n.some((n,r)=>t!==r&&n.start<e.start&&n.end>=e.end))}function v222ReferenceCollectorContract(e){if(e.native)return{groups:[e.group||''],notes:!!e.group,default:!e.group};const t=fe(e.head),n=ve(e.raw);if(!n)return null;const r=['Notas','Notas e referências','Referências'].some(e=>de(t,e))||Re(t);if(r){if(n.size)return null;if(de(t,'Notas'))return{groups:['nota','lower-alpha'],notes:true,default:false};if(de(t,'Notas e referências'))return{groups:['nota','lower-alpha','Nota','nt',''],notes:true,default:true};return{groups:[''],notes:false,default:true}}if(!e.reflist&&!e.notelist)return null;if([...n.keys()].some(e=>!['1','colwidth','largcol','larguracol','group','grupo'].includes(e)))return null;const o=['1','colwidth','largcol','larguracol'].filter(e=>n.has(e));if(o.length>1)return null;if(o.length&&!/^(?:[1-9]\d?|[1-9]\d?(?:\.\d+)?(?:em|px))$/.test(n.get(o[0]).trim()))return null;if(n.has('group')&&n.has('grupo'))return null;const i=(n.get('group')??n.get('grupo')??(e.notelist?'lower-alpha':'')).trim();if(e.notelist&&!['nota','upper-alpha','upper-roman','lower-alpha','lower-greek','lower-roman'].includes(i))return null;if(/[{}<>\[\]|&\r\n]/.test(i))return null;return{groups:[i],notes:!!i,default:!i,width:o.length?n.get(o[0]):null}}function v222ReferenceCollectorEdits(e,cfg={}){if(cfg.unifiedNotesReferences===false||cfg.automaticReferenceCollectorHeadings===false||cfg.headings===false)return[];const t=v222ReferenceCollectorRows(e);if(!t.length||Ie(e)||/\[\[\s*#|\{\{\s*(?:âncora|anchor)\b|<[A-Za-z][^>]*\bid\s*=/i.test(e))return[];const n=t.map(v222ReferenceCollectorContract),r=O(e),o=v222ReferenceKnownProducers(e,t),i=new Set(r.refs.map(e=>e.group||''));for(const e of r.helpers||[])for(const t of e.calls||[])i.add(t.group||'');if(o&&t.length===1&&de(t[0].head,'Notas')&&n[0]&&!r.refs.length&&!r.helpers.length){const e=t[0],n=e.heading&&e.heading.level===2&&['notas','notes'].includes(Le(e.heading.name))?e.heading:null,r=n?.start??e.start;return[{start:r,end:e.end,text:'',count:1+(n?1:0),kind:'v222-proved-empty-notes',proof:{contract:dr.notes,closedProducers:true,referenceCalls:0,helperCalls:0,customTitlesAndContentPreserved:true,occurrences:{collectors:1,headings:n?1:0}}}]}if(o&&t.length===1&&de(t[0].head,'Notas')&&n[0]&&r.refs.some(e=>!e.group&&e.body!==null)&&r.refs.every(e=>!e.container&&e.end<=t[0].start)&&r.helpers.every(e=>e.end<=t[0].start)&&[...i].every(e=>['','nota','lower-alpha'].includes(e))){const n=t[0],o=n.heading&&n.heading.level===2&&['notas','notes'].includes(Le(n.heading.name))?n.heading:null,a=v222ReferenceManualOwner(e,n.start);if(!a||o&&a.start===o.start&&a.syntax==='wiki'&&a.level===2){const e=o?.start??n.start,t=[...i].some(Boolean)?"\u007b\u007bNotas e referências}}":"\u007b\u007bReferências}}";return[{start:e,end:n.end,text:t,count:1+(o?1:0),kind:'v222-missing-default-renderer-after-notes',proof:{contracts:dr,headingFreeCorrelatosContract:mr,closedProducers:true,groups:[...i],defaultReferenceDefinitions:r.refs.filter(e=>!e.group&&e.body!==null).length,allProducersBeforeCollector:true,noDefinitionsInCollectors:true,occurrences:{collectors:1,headings:o?1:0}}}]}}if([...i].some(e=>e&&!vr.includes(e))&&Ae(e,cfg).length)return[];const a=n.every(Boolean),s=t[0],l=t.at(-1),c=s.heading?.start??s.start,u=t.every((n,r)=>!r||!e.slice(t[r-1].end,n.heading?.start??n.start).trim()),f=r.refs.every(e=>e.end<=c),d=[...i].every(e=>vr.includes(e)||e===''),v=n.some(e=>e?.default),p=[...i].some(e=>vr.includes(e));const m=n.every(e=>e&&e.groups.every(e=>vr.includes(e)||e==='')),g=t.every((e,t)=>!e.heading||e.heading.level===2&&(n[t]?.notes?['notas','notes','notas e referências']:['referência','referências','referencias','references']).includes(Le(e.heading.name)));const h=new Set;let y=false;for(const e of n){if(!e)continue;if(e.width&&/(?:em|px)$/.test(e.width.trim())&&e.groups.some(e=>!h.has(e)))y=true;for(const t of e.groups)h.add(t)}const b=v222ReferenceManualOwner(e,s.start),C=!b||b.start>=c&&b.end<=s.start&&b.syntax==='wiki'&&b.level===2&&['notas','notes','notas e referências','referência','referências','referencias','references'].includes(Le(b.name))||!Oe(s)&&['ver também','ligações externas','bibliografia','leitura adicional'].includes(Le(b.name))&&!!e.slice(b.end,s.start).trim();if(o&&a&&u&&f&&d&&m&&g&&!y&&C&&v&&t.length<=8&&n.some(e=>e.notes)){const n=p?"\u007b\u007bNotas e referências}}":"\u007b\u007bReferências}}";const r=t.filter(e=>e.raw!==n).length||1,o=new Set(t.filter(e=>e.heading).map(e=>e.heading.start)).size,a=t.filter(e=>e.wrapper).length;if(e.slice(c,l.end)!==n)return[{start:c,end:l.end,text:n,count:r+o+a,kind:'v222-reference-collector-convergence',proof:{contracts:dr,headingFreeCorrelatosContract:mr,rows:t.map(e=>e.raw),groups:[...i],closedProducers:true,noDefinitionsInCollectors:true,customWidthsOnlyOnRedundantCollectors:true,notesPresent:p,occurrences:{collectors:r,headings:o,wrappers:a}}}]}return t.flatMap((t,r)=>{const o=n[r];if(!o||!o.default||o.notes||t.kind==='combined'||!t.reflist&&!t.native)return[];if(o.width&&/(?:em|px)$/.test(o.width.trim()))return[];const i=t.heading,a=i?.level===2?i.start:t.start;if(i&&!/^(?:Referência|Referências|Referencias|References)$/i.test(i.name))return[];const s=Ee(e,t,a,"\u007b\u007bReferências}}",cfg),l=s.target,c=s.start<t.start;return e.slice(s.start,t.end)===l?[]:[{start:s.start,end:t.end,text:l,count:1+(c?1:0)+(t.wrapper?1:0),kind:'v222-responsive-default-collector',proof:{original:t.raw,legacyWidth:o.width||null,contract:dr.references,heading:c?i?.name||null:null,retainedManualOwner:!c?ge(e,t.start,pe(e)):null,occurrences:{collectors:1,headings:c?1:0,wrappers:t.wrapper?1:0}}}]})}function v222ReferenceSpacingEdits(e){const t=v222ReferenceCollectorRows(e),n=[],r=e.includes('\r\n')?'\r\n':'\n';for(const o of t){if(o.heading||!o.raw.startsWith("\u007b\u007b")||!v222ReferenceCollectorContract(o))continue;const t=/[ \t\r\n]*$/.exec(e.slice(0,o.start))[0],i=/^[ \t\r\n]*/.exec(e.slice(o.end))[0],a=o.start-t.length,s=o.end+i.length;const l=(e.slice(0,a)?r+r:'')+o.raw+(e.slice(s)?r+r:i?r:'');if(e.slice(a,s)!==l)n.push({start:a,end:s,text:l,count:1,kind:'v222-independent-collector-spacing',proof:{collector:o.raw,leadingContent:!!e.slice(0,a),trailingContent:!!e.slice(s)}})}return v222ReferenceEdits(e,n)}function v222ReferenceShortCallEdits(e){const n=t(e).view,r=[],o=[...ae(e),...se(e),...le(e,false)];for(const t of Ne(e)){if(t.attributeScope||t.helperKind!=='generated-note'||!/^\{\{[Ss]fn(?:[|}])/.test(t.raw)||!v222ReferenceOutside(e,t.start,t.end,n,false,o))continue;const i=/[ \t]+$/.exec(e.slice(0,t.start));if(!i)continue;const a=t.start-i[0].length;if(!/[.,;:!?]/.test(e[a-1]||''))continue;r.push({start:a,end:t.start,text:'',count:1,kind:'v222-short-reference-gap',proof:{call:t.raw,nativeOldid:t.nativeOldid}})}return r}function v222ReferenceProseSpacingEdits(e){const n=t(e),r=n.view,o=b(r).nodes,i=Te(e).refs,a=[],s=[...ae(e),...se(e),...le(e,false)];const outside=(t,n)=>!o.some(e=>e.start<n&&t<e.end)&&!i.some(e=>e.start<n&&t<e.end)&&v222ReferenceOutside(e,t,n,r,false,s);for(const t of e.matchAll(/[^\r\n]+/g)){const e=t[0],n=t.index;if(/^[ \t]*[=|!;:]|https?:|[\d"'«»“”`=<>+*/\\]/i.test(e))continue;for(const t of e.matchAll(/(?<=\p{L}\p{L})[ \t]+(?=[,.](?:[ \t]|$))/gu)){const e=n+t.index,r=e+t[0].length;if(outside(e,r))a.push({start:e,end:r,text:'',count:1,kind:'v222-prose-punctuation-spacing',proof:{lineStart:n,role:'horizontal-space-before-punctuation'}})}for(const t of e.matchAll(/\(([ \t]+)?([\p{L}][\p{L} \t-]*?)([ \t]+)?\)/gu)){if(!t[1]&&!t[3]||!/[\p{L}]{2}/u.test(t[2]))continue;const e=n+t.index,r=e+t[0].length;if(!outside(e,r))continue;a.push({start:e,end:r,text:'('+t[2]+')',count:(t[1]?1:0)+(t[3]?1:0),kind:'v222-prose-parenthesis-spacing',proof:{lineStart:n,role:'simple-prose-parenthesis'}})}}return v222ReferenceEdits(e,a)}function v222ReferenceSubplan(e,t,cfg={}){const r={source:e,sourceHash:typeof e==='string'?f(e):null,text:e,edits:[],kind:t};if(!v222ReferenceScope(e,cfg))return r;let o=[];if(t==='attributes')o=v222ReferenceAttributeEdits(e);else if(t==='outer-whitespace'&&cfg.automaticIdenticalReferences!==false)o=v222ReferenceOuterWhitespaceEdits(e);else if(t==='orphan-reuses')o=v222ReferenceOrphanEdits(e);else if(t==='collectors')o=v222ReferenceCollectorEdits(e,cfg);else if(t==='collector-spacing')o=v222ReferenceSpacingEdits(e);else if(t==='short-reference-gap'&&cfg.refPunctuation!==false)o=v222ReferenceShortCallEdits(e);else if(t==='prose-spacing'&&cfg.refPunctuation!==false)o=v222ReferenceProseSpacingEdits(e);const i=v222ReferenceEdits(e,o);return i.length?{...r,edits:i,text:n(e,i)}:r}function v222ReferenceSubproof(e,t,r,cfg,o){try{if(typeof e!=='string'||typeof t!=='string'||!r||r.kind!==o||!Array.isArray(r.edits)||r.source!==e||r.sourceHash!==f(e)||r.text!==t||n(e,r.edits)!==t)return false;const i=v222ReferenceSubplan(e,o,cfg);return i.text===t&&JSON.stringify(i.edits)===JSON.stringify(r.edits)}catch{return false}}function v222ReferenceAttributesPlan(e,cfg={}){return v2221ReferenceAttributesPlan(e,cfg)}function v222ReferenceAttributesProof(e,t,n,cfg={}){return v2221ReferenceAttributesProof(e,t,n,cfg)}function v222ReferenceDedupPlan(e,cfg={}){return v222ReferenceSubplan(e,'outer-whitespace',cfg)}function v222ReferenceDedupProof(e,t,n,cfg={}){return v222ReferenceSubproof(e,t,n,cfg,'outer-whitespace')}function v222ReferenceOrphansPlan(e,cfg={}){return v2221ReferenceOrphansPlan(e,cfg)}function v222ReferenceOrphansProof(e,t,n,cfg={}){return v2221ReferenceOrphansProof(e,t,n,cfg)}function v222ReferenceCollectorsPlan(e,cfg={}){return v2221ReferenceCollectorsPlan(e,cfg)}function v222ReferenceCollectorsProof(e,t,n,cfg={}){return v2221ReferenceCollectorsProof(e,t,n,cfg)}function v222ReferenceCollectorSpacingPlan(e,cfg={}){return v2221ReferenceSpacingPlan(e,cfg)}function v222ReferenceCollectorSpacingProof(e,t,n,cfg={}){return v2221ReferenceSpacingProof(e,t,n,cfg)}function v222ReferenceShortGapPlan(e,cfg={}){return v222ReferenceSubplan(e,'short-reference-gap',cfg)}function v222ReferenceShortGapProof(e,t,n,cfg={}){return v222ReferenceSubproof(e,t,n,cfg,'short-reference-gap')}function v222ReferenceProseSpacingPlan(e,cfg={}){return v222ReferenceSubplan(e,'prose-spacing',cfg)}function v222ReferenceProseSpacingProof(e,t,n,cfg={}){return v222ReferenceSubproof(e,t,n,cfg,'prose-spacing')}function v222ReferencePlan(e,cfg={}){const t={source:e,sourceHash:typeof e==='string'?f(e):null,text:e,edits:[],steps:[]};if(!v222ReferenceScope(e,cfg))return t;let n=e;const r=[];for(const e of pr){const t=v222ReferenceSubplan(n,e,cfg);if(t.text!==n){r.push({kind:e,sourceHash:t.sourceHash,edits:t.edits,text:t.text});n=t.text}}if(n===e)return t;const o=r.reduce((e,t)=>e+t.edits.reduce((e,t)=>e+(t.count??1),0),0);return{...t,text:n,steps:r,edits:[{start:0,end:e.length,text:n,count:o,kind:'v222-reference-plan',proof:{sourceHash:t.sourceHash,steps:r.map(e=>e.kind)}}]}}function v222ReferenceProof(e,t,r,cfg={}){try{if(typeof e!=='string'||typeof t!=='string'||!r||!Array.isArray(r.edits)||r.source!==e||r.sourceHash!==f(e)||r.text!==t||n(e,r.edits)!==t)return false;const o=v222ReferencePlan(e,cfg);return o.text===t&&JSON.stringify(o.edits)===JSON.stringify(r.edits)&&JSON.stringify(o.steps)===JSON.stringify(r.steps)}catch{return false}}function v222ReferenceBindingSites(e,t){const n=[...t.refs.map((e,t)=>({...e,index:t,kind:'ref'})),...t.helpers.map((e,t)=>({...e,index:t,kind:'helper'}))].sort((e,t)=>e.start-t.start||e.end-t.end);let r='',o=0;const i=[];for(const t of n){if(t.start<o)return null;r+=e.slice(o,t.start);i.push({kind:t.kind,index:t.index,offset:r.length});o=t.end}r+=e.slice(o);const normalize=e=>e.replace(/[ \t\r\n]+/g,' '),a=normalize(r);for(const e of i){const t=normalize(r.slice(0,e.offset)).length,n=a.slice(Math.max(0,t-40),t),o=a.slice(t,t+40),i=n+o;if(!i||a.indexOf(i)!==a.lastIndexOf(i))return null;e.left=n;e.right=o;delete e.offset}return i}function v222ReferenceBindingRead(e,cfg={}){const t=O(e),n=Fe(e,cfg,false,true);if(je(e).issues.length||t.unclosed.length||t.empties.length||t.shield.unclosed.length||t.refs.length>256||t.helpers.length>64||n.unread||n.opaqueRefs.length||n.opaqueCollectors.length||t.refs.some(e=>!e.valid||!e.attrs||e.container||!e.renderer?.valid||!Y(e.attrs)||Object.hasOwn(e.attrs,'name')&&!e.attrs.name||Object.keys(e.attrs).some(e=>!['name','group'].includes(e)))||t.helpers.some(e=>!e.eligible||e.attributeScope||e.helperKind!=='note')||n.rawClasses.some(([,e])=>e.length!==1)||n.calls.some(e=>e[3]!=='resolved'))return null;const r=v222ReferenceBindingSites(e,t);if(!r)return null;const o=[],a=[...t.refs,...t.helpers,...xe(t.view)];for(const n of me(t.view)){if(a.some(e=>e.start<=n.start&&n.end<=e.end))continue;const r=e.slice(n.start,n.end),s=i(r).parts[0];if(ye(r)||v222ReferenceHeadingFreeCorrelatos(r)||['Portal3','Controle de autoridade','Controlo de autoria','Controlo de autoridade','Authority control','Authority Control','Taxonbar'].some(e=>de(s,e)))continue;o.push([r,t.refs.filter(e=>e.end<=n.start).length,t.helpers.filter(e=>e.end<=n.start).length])}return{observed:t,state:n,sites:r,opaqueProducers:o}}function v222ReferenceBindingVariants(e,cfg={}){const t=[{text:e,path:[],generated:[]}],r=S(e,cfg);if(r.edits.length&&R(e,r.text,r,cfg))t.push({text:r.text,path:[{kind:'literal-bare-url',sourceHash:r.sourceHash,outputHash:f(r.text),count:r.edits.length}],generated:[]});for(const e of t.slice()){const r=qe(e.text,cfg);if(!r.length||r.some(e=>e.kind!=='identical-reference-reuse'))continue;const o=n(e.text,r);if(!_e(e.text,o,r)||JSON.stringify(r)!==JSON.stringify(qe(e.text,cfg)))continue;const i=[...new Set(r.map(e=>e.witness.name))],a=[...e.path,{kind:'literal-identical-reference-reuse',sourceHash:f(e.text),outputHash:f(o),count:r.length}];t.push({text:o,path:a,generated:i});const s=I(o,cfg);if(s.edits.length&&s.families.every(e=>i.includes(e.before))&&L(o,s.text,s,cfg))t.push({text:s.text,path:[...a,{kind:'proved-descriptive-name',sourceHash:s.sourceHash,outputHash:f(s.text),count:s.edits.length}],generated:s.families.map(e=>e.after)})}return t}function v222ReferenceBindingFallback(e,t,n={}){const reject=e=>({accepted:false,reason:e}),cfg=w({...k,...n});if(typeof e!=='string'||typeof t!=='string'||e===t||e.length>524288||t.length>524288||!v222ReferenceScope(e,cfg)||cfg.automaticIdenticalReferences===false)return reject('outside-finite-reference-binding-scope');const r=f(e)+':'+f(t);if(gr.has(r))return reject('reference-binding-reentry');gr.add(r);try{const n=v222ReferenceBindingRead(e,cfg),r=v222ReferenceBindingRead(t,cfg);if(!n||!r||n.observed.refs.length!==r.observed.refs.length||JSON.stringify(n.sites)!==JSON.stringify(r.sites)||JSON.stringify(n.opaqueProducers)!==JSON.stringify(r.opaqueProducers)||JSON.stringify(n.observed.helpers.map(e=>e.raw))!==JSON.stringify(r.observed.helpers.map(e=>e.raw)))return reject('unproved-reference-site-or-helper');for(let e=0;e<n.observed.refs.length;e++){const t=n.observed.refs[e],o=r.observed.refs[e];if(t.attrs.name&&(t.attrs.name!==o.attrs.name||(t.group||'')!==(o.group||'')||t.body===null!==(o.body===null)))return reject('preexisting-reference-identity-changed')}const o=new Set(n.observed.refs.filter(e=>e.attrs.name).map(e=>JSON.stringify([e.group||'',e.attrs.name]))),i=qe(e,cfg).length>0;if(!i)return reject('no-proved-anonymous-family');for(const i of v222ReferenceBindingVariants(e,cfg)){const a=v222ReferenceBindingRead(i.text,cfg);if(!a)continue;if(JSON.stringify(a.state.topology)!==JSON.stringify(r.state.topology))continue;if(r.observed.refs.some(e=>e.attrs.name&&!o.has(JSON.stringify([e.group||'',e.attrs.name]))&&!i.generated.includes(e.attrs.name)))continue;const s=v222ReferenceBindingRead(Be(i.text,cfg),cfg),l=v222ReferenceBindingRead(Be(t,cfg),cfg);if(!s||!l||JSON.stringify(s.state.calls)!==JSON.stringify(l.state.calls)||JSON.stringify(s.state.definitions)!==JSON.stringify(l.state.definitions)||JSON.stringify(s.state.opaqueCollectors)!==JSON.stringify(l.state.opaqueCollectors))continue;return{accepted:true,reason:'',proof:{kind:'original-source-reference-only-binding',sourceHash:f(e),candidateHash:f(t),path:i.path,preexistingNames:[...o],referenceCount:n.observed.refs.length,helperCount:n.observed.helpers.length,siteHash:f(JSON.stringify(n.sites)),resolvedGraphHash:f(JSON.stringify(s.state.calls)),definitionsHash:f(JSON.stringify(s.state.definitions))}}}return reject('no-reference-only-producer-equivalence')}catch{return reject('unreadable-reference-only-proof')}finally{gr.delete(r)}}function v222ReferenceBindingFallbackProof(e,t,n,cfg={}){if(!n?.accepted||n.proof?.sourceHash!==f(e)||n.proof?.candidateHash!==f(t))return false;const r=v222ReferenceBindingFallback(e,t,cfg);return r.accepted&&JSON.stringify(r)===JSON.stringify(n)}function v222RawNamedDefinitionAudit(e,t,n={}){if(typeof e!=='string'||typeof t!=='string'||e===t||e.length>4194304||t.length>4194304||!/<ref\b/i.test(e))return[];const cfg=w({...k,...n});if(cfg.sectionOnly||cfg.discussionPage||cfg.section!==undefined&&cfg.section!==null&&cfg.section!==''||cfg.contentModel&&cfg.contentModel!=='wikitext'||cfg.model&&cfg.model!=='wikitext'||!(cfg.namespaceNumber===0||d(cfg,e)))return[];const r=Me(e),o=Me(t),i=[];let a=null;for(const[n,s]of r){const r=o.get(n);if(s.size!==1||!r||r.size<=1)continue;if(!a)a={sourceHash:f(e),candidateHash:f(t)};i.push({code:'new-raw-named-reference-split',severity:'warning',start:-1,message:'Definições idênticas de uma referência passaram a ter códigos diferentes.',detail:{...a,identityHash:f(n),beforeBodies:1,afterBodies:r.size}})}return i}const hr='sha256:dbb31685d21b8cce1f4b139c5e330237031adbd5e4195dd8301316599f66ce44';const yr=Object.freeze(['template-prefix','html-closures','html-headings','heading-aliases','gallery-empty','list-breaks','blank-list-gaps','image-digits','url-protocol','percent-links','youtube','isbn-links','categories']);function v222StructureScope(e,cfg={}){return typeof e==='string'&&He(e,cfg,false)&&cfg.markup!==false&&cfg.structuralRepairs!==false&&!cfg.discussionPage&&!De(cfg)}function v222StructureContext(e){const n=t(e),o=n.view,i=[...n.ranges,...ae(e),...se(e),...le(e,false)];return{view:o,ranges:i,nodes:r(o).nodes,blocked:(e,t)=>i.some(n=>n.start<t&&e<n.end)}}function v222StructurePlainOwner(e,t,n,{template:r=false,link:o=false}={}){if(e.blocked(t,n))return false;const i=ce(e.view,t);return!i.html.length&&!i.tables.length&&!i.templates.length&&!i.links.length&&!i.external.length}function v222StructureEdit(e,t,n,r,o,i={}){return{start:t,end:n,text:r,count:1,kind:o,proof:{sourceHash:f(e),...i}}}function v222StructureCategoryEdits(e,cfg={}){if(cfg.categories===false||cfg.endMatter===false)return[];const t=v222StructureContext(e),n=[],r=$e(t.view).filter(n=>/^\[\[(?:Categoria|Category):[^\[\]{}<>\r\n]+\]\]$/i.test(e.slice(n.start,n.end))&&v222StructurePlainOwner(t,n.start,n.end,{link:true}));for(let t=1;t<r.length;t++){const o=r[t-1],i=r[t],a=e.slice(o.end,i.start);if(!/^[ \t\r\n]*$/.test(a))continue;if(a!=='\n')n.push(v222StructureEdit(e,o.end,i.start,'\n','v222-category-line-boundary',{categoryCallsPreserved:true}))}for(const o of r){const r=t.nodes.filter(e=>e.end<=o.start).at(-1);if(!r||e.slice(r.end,o.start).trim()||e.slice(r.end,o.start).includes('\n'))continue;const a=e.slice(r.start,r.end),s=i(a).parts[0],l=de(s,'Esboço-livro'),c=de(s,'Taxonbar'),u=ze(a,cfg.footerProfiles||{})||(l?'stub':c?'taxonbar':null);if(['stub','navbox','authority','portal','sort','taxonbar'].includes(u)&&v222StructurePlainOwner(t,r.start,r.end,{template:true}))n.push(v222StructureEdit(e,r.end,o.start,'\n','v222-footer-category-boundary',{role:u}))}return n}function v222StructureEmptyBulletEdits(e,cfg={}){if(cfg.endMatter===false)return[];const t=v222StructureContext(e),n=[];for(const r of e.matchAll(/^\*[ \t]*(?:\r?\n|$)(?:[ \t]*\r?\n)*/gm)){const o=r.index,a=o+r[0].length;if(!v222StructurePlainOwner(t,o,a))continue;const s=e.slice(0,o).trimEnd(),l=e.slice(a),c=s.slice(s.lastIndexOf('\n')+1),u=l.split(/\r?\n/)[0];if(!/^<\/gallery[ \t]*>$/i.test(c)||/^\*\*/.test(u))continue;const f=t.nodes.find(e=>e.start===a),d=f&&['Referências','Notas','Notas e referências','Reflist','Notelist'].some(t=>de(i(e.slice(f.start,f.end)).parts[0],t));if(!d&&!/^={2,6}[ \t]*(?:Referências|Referência|Notas|Bibliografia|Ligações externas)[ \t]*={2,6}[ \t]*$/.test(u)&&!/^\[\[Categoria:/.test(u))continue;n.push(v222StructureEdit(e,o,a,'','v222-empty-gallery-tail-bullet',{closedGallery:true,dependentSubitems:false}))}return n}function v222StructureListBreakEdits(e){const t=v222StructureContext(e),n=[];for(const r of e.matchAll(/^([*#])(?=[^*#:;])[^\r\n]*?(<br[ \t]*\/?[ \t]*>)[ \t]*(?=\r?\n\1(?![*#:;]))/gim)){const o=r.index+r[0].lastIndexOf(r[2]);if(!v222StructurePlainOwner(t,o,o+r[2].length))continue;n.push(v222StructureEdit(e,o,o+r[2].length,'','v222-terminal-list-break',{sameLevelPeer:true}))}return n}function v222StructureFullwidthImageEdits(e,cfg={}){if(cfg.images===false||!/[０-９]/.test(e))return[];const t=v222StructureContext(e),n=[];for(const r of $e(t.view)){const o=e.slice(r.start,r.end);if(!/^\[\[(?:File|Image|Ficheiro|Imagem|Arquivo):/i.test(o)||!v222StructurePlainOwner(t,r.start,r.end,{link:true}))continue;const i=v(o.slice(2,-2));if(!i)continue;for(const t of i.slice(1)){const o=t.text.trim();if(!/^[0-9０-９]+(?:x[0-9０-９]+)?px$/.test(o)||!/[０-９]/.test(o))continue;const i=o.replace(/[０-９]/g,e=>String(e.charCodeAt(0)-65296)),a=i.slice(0,-2).split('x').map(Number);if(a.some(e=>e<1||e>1e4))continue;const s=t.text.indexOf(o),l=r.start+2+t.start+s;n.push(v222StructureEdit(e,l,l+o.length,i,'v222-fullwidth-image-dimension',{dimensionOnly:true}))}}return n}function v222StructureHtmlCloseEdits(e,cfg={}){const t=v222StructureContext(e),n=[],r=[],o=new Set(['br','hr','img','meta','link','input','source','wbr','area','base','col','embed','param','track']);for(let i=t.view.indexOf('<');i>=0;){const a=W(t.view,i);i=t.view.indexOf('<',a?a.end:i+1);if(!a||t.blocked(a.start,a.end))continue;if(!a.close&&!a.self&&!o.has(a.name)){r.push(a);continue}if(a.close){if(r.at(-1)?.name!==a.name){r.length=0;continue}const t=r.pop();if(['td','th','tr','table'].includes(a.name)&&a.attrs?.trim()&&r.concat(t).some(e=>e.name==='table')&&cfg.automaticTableRepairs!==false)n.push(v222StructureEdit(e,a.start,a.end,'</'+a.name+'>','v222-html-table-closing-attributes',{matchingOpening:true}));continue}if(a.self&&a.name==='small'&&!a.attrs.trim()&&r.at(-1)?.name==='small'&&r.filter(e=>e.name==='small').length===1){const t=e.slice(a.end);if(!/<\/?small\b/i.test(t)){n.push(v222StructureEdit(e,a.start,a.end,'</small>','v222-small-close-typo',{matchingOpening:true,noLaterSmallTag:true}));r.pop()}}}return n}function v222StructureUrlValue(e){const t=e.trim(),n=/^(https?:\/\/)\1([^\s<>"{}\[\]]+)$/i.exec(t);if(!n||/https?:\/\//i.test(n[2]))return null;const r=n[1]+n[2];try{const e=new URL(r);if(!e.hostname.includes('.')||e.username||e.password||e.protocol!==n[1].slice(0,-2))return null}catch{return null}return e.slice(0,e.indexOf(t))+r+e.slice(e.indexOf(t)+t.length)}function v222StructureProtocolEdits(e,cfg={}){if(cfg.links===false||!/(https?:\/\/)\1/i.test(e))return[];const t=v222StructureContext(e),n=[];for(const r of e.matchAll(/\[(https?:\/\/https?:\/\/[^\s<>\[\]{}]+)(?:[ \t]+[^\[\]\r\n]*)?\]/gi)){if(e[r.index-1]==='['||!v222StructurePlainOwner(t,r.index,r.index+r[0].length,{link:true}))continue;const o=v222StructureUrlValue(r[1]);if(o)n.push(v222StructureEdit(e,r.index+1,r.index+1+r[1].length,o,'v222-duplicate-url-protocol',{addressSuffixPreserved:true}))}if(cfg.citations===false||cfg.references===false)return n;const r=Ve(e);for(const t of r.nodes){if(!Ue(e,t,r))continue;const o=e.slice(t.start,t.end),a=i(o),s=v222Fields(o)?.fields;if(!s||!/^citar (?:web|jornal|periódico|revista|livro)$/.test(a.name))continue;for(const r of s){if(!N(r.key).some(e=>['URL','ChapterURL'].includes(e))||N(r.key).includes('ArchiveURL'))continue;const o=v222StructureUrlValue(r.value);if(o)n.push(v222StructureEdit(e,t.start+r.valueStart,t.start+r.end,o,'v222-duplicate-url-protocol',{field:r.key}))}}return n}function v222StructureYouTubeEdits(e,cfg={}){if(cfg.auxiliaryTemplates===false)return[];const t=v222StructureContext(e),n=[];for(const r of t.nodes){if(!v222StructurePlainOwner(t,r.start,r.end,{template:true}))continue;const o=e.slice(r.start,r.end),a=i(o);if(!de(a.parts[0],'YouTube')&&!de(a.parts[0],'Youtube'))continue;const s=Ke(a);if(s.some(e=>!e.positional&&['user','usuario','u','channel','canal','c','show','programa','s','pgm','id_canal','idcanal','idc','playlist','p','title','titulo'].includes(e.key)))continue;const l=s.filter(e=>['1','id'].includes(e.key)&&e.value.trim()),c=s.filter(e=>e.key==='título');if(l.length!==1||!/^[-_A-Za-z0-9]{11}$/.test(l[0].value.trim())||c.length!==1||!c[0].value.trim())continue;const u=v(o.slice(2,-2)),f=u?.[c[0].index];if(!f)continue;const d=/^([ \t]*)título([ \t]*=)/.exec(f.text);if(!d)continue;const p=r.start+2+f.start+d[1].length;n.push(v222StructureEdit(e,p,p+6,'titulo','v222-youtube-video-title-key',{nativeRevision:68628923,ordinaryVideo:true}))}return n}function v222StructureIsbnValid(e){const t=e.replace(/[- ]/g,'');if(/^\d{13}$/.test(t))return[...t].reduce((e,t,n)=>e+Number(t)*(n%2?3:1),0)%10===0;if(/^\d{9}[\dXx]$/.test(t))return[...t.toUpperCase()].reduce((e,t,n)=>e+(t==='X'?10:Number(t))*(10-n),0)%11===0;return false}function v222StructureCopiedIsbnEdits(e,cfg={}){if(cfg.links===false)return[];const t=v222StructureContext(e),n=[];for(const r of e.matchAll(/\[\[(?:International Standard Book Number|ISBN)(?:\|ISBN)?\]\][ \t]+\[\[(?:Special:BookSources|Especial:Fontes de livros)\/([0-9Xx -]+)\|([0-9Xx -]+)\]\]/g)){if(!v222StructurePlainOwner(t,r.index,r.index+r[0].length,{link:true})||r[1].replace(/[- ]/g,'').toUpperCase()!==r[2].replace(/[- ]/g,'').toUpperCase()||!v222StructureIsbnValid(r[2]))continue;n.push(v222StructureEdit(e,r.index,r.index+r[0].length,"\u007b\u007bISBN|"+r[2]+'}}','v222-copied-isbn-links',{numberPreserved:true,checkDigit:true}))}return n}function v222StructureHtmlHeadingEdits(e,cfg={}){if(cfg.headings===false||!/<h[2-6]>/.test(e))return[];const t=v222StructureContext(e),n=new Map,r=[];const key=e=>Je(e);for(const e of t.view.matchAll(/^(={1,6})[ \t]*([^\r\n]*?)[ \t]*\1[ \t]*\r?$/gm)){const t=key(e[2]);if(t)n.set(t,(n.get(t)||0)+1)}for(const e of t.view.matchAll(/<h[1-6](?:\s[^<>]*)?>([^<>\r\n]*)<\/h[1-6]>/gi)){const t=key(e[1]);if(t)n.set(t,(n.get(t)||0)+1)}for(const t of We(e))if(t.kind==='native-heading-provider')n.set(t.key,(n.get(t.key)||0)+1);for(const o of e.matchAll(/^<h([2-6])>([^<>\r\n]+)<\/h\1>[ \t]*\r?$/gm)){const i=o[2],a=o.index,s=a+o[0].replace(/\r$/,'').length;if(i!==i.trim()||/[&{}\[\]|='"#\u0000-\u001f\u007f-\u009f\u200b\u200e\u200f\u202a-\u202e]/.test(i)||!/[\p{L}\p{N}]/u.test(i)||n.get(key(i))!==1||!v222StructurePlainOwner(t,a,s))continue;const l='='.repeat(Number(o[1]));r.push(v222StructureEdit(e,a,s,l+' '+i+' '+l,'v222-html-heading-literal',{nativePairs:hr,level:Number(o[1]),headingText:i,unique:true,anchorAndTocPreserved:true,sectionEditingMetadataChanges:true}))}return r}function v222StructurePercentTarget(e){if(!e.includes('%')||/[\s{}\[\]<>|:]/.test(e)||e.startsWith('#')||e.split('#').length>2)return null;let t=true,n=false;const r=e.replace(/(?:%[a-fA-F\d]{2})+/g,e=>{const r=[...e.matchAll(/%([a-fA-F\d]{2})/g)].map(e=>parseInt(e[1],16));if(r.some(e=>e<128)){t=false;return e}let o;try{o=decodeURIComponent(e)}catch{t=false;return e}if(!o||[...o].some(e=>e.codePointAt(0)<128||!/[\p{L}\p{M}]/u.test(e))){t=false;return e}n=true;return o});return t&&n&&!r.includes('%')?r:null}function v222StructurePercentLinkEdits(e,cfg={}){if(cfg.links===false||!/%[a-fA-F\d]{2}/.test(e))return[];const t=v222StructureContext(e),n=[];for(const r of $e(t.view)){const o=e.slice(r.start,r.end);if(!v222StructurePlainOwner(t,r.start,r.end,{link:true}))continue;const i=o.slice(2,-2),a=i.indexOf('|');if(a<1||i.indexOf('|',a+1)>=0)continue;const s=i.slice(0,a),l=i.slice(a+1);if(!l||/[{}\[\]<>\r\n]/.test(l))continue;const c=v222StructurePercentTarget(s);if(!c)continue;n.push(v222StructureEdit(e,r.start+2,r.start+2+s.length,c,'v222-non-ascii-wikilink-target',{nativePairs:hr,labelPreserved:true,sourceTarget:s,decodedTarget:c,asciiEscapes:false}))}return n}function v222StructureTemplatePrefixEdits(e,cfg={}){if(!/\{\{[ \t]*(?:Predefinição|Template)[ \t]*:/i.test(e))return[];const t=v222StructureContext(e),n=[];let r=null;for(const o of t.nodes){const a=e.slice(o.start,o.end),s=i(a),l=s.parts[0],c=/^([ \t]*)(?:Predefinição|Template)[ \t]*:/i.exec(l);if(!c||t.blocked(o.start,o.end))continue;const u=l.slice(0,c[1].length)+l.slice(c[0].length),f="\u007b\u007b"+u+a.slice(2+l.length),d=i(f),v=U[d.name],p=Ge(f),m=cfg.infoboxes!==false&&v&&ne(f,v),g=cfg.citations!==false&&cfg.references!==false&&p&&ne(f,p.profile);if(!m&&!g)continue;if(!v222StructurePlainOwner(t,o.start,o.end,{template:true})){if(!g)continue;if(!r)r=Ve(e);if(!Ue(e,o,r))continue}const h=o.start+2+c[1].length,y=o.start+2+c[0].length;n.push(v222StructureEdit(e,h,y,'','v222-local-template-namespace-prefix',{nativeTitle:m?v.title:p.profile.title,argumentsAndNameCasePreserved:true,whitespaceOutsidePrefixPreserved:true}))}return n}function v222StructureHeadingAliasEdits(e,cfg={}){if(cfg.headings===false)return[];const t=v222StructureContext(e),n=[];for(const r of e.matchAll(/^(={2,6})[ \t]*(\{\{[^{}\r\n]+\}\})[ \t]*\1[ \t]*\r?$/gm)){const o=i(r[2]);if(o.parts.length!==1)continue;const a=fe(o.parts[0]),s=de(a,'Veja também')?'Ver também':de(a,'Links externos')?'Ligações externas':null;const l=r.index,c=l+r[0].replace(/\r$/,'').length;if(!s||!v222StructurePlainOwner(t,l,c))continue;n.push(v222StructureEdit(e,l,c,r[1]+' '+s+' '+r[1],'v222-whole-heading-template-alias',{sourceTemplate:a,wholeHeading:true,noArguments:true}))}return n}function v222StructureSimpleListBlock(e,t,n){const r=e.split(/\r?\n/);let o=0,i=-1,a=-1;for(let s=0;s<r.length;s++){const l=o+r[s].length;if(o<=t&&t<=l)i=s;if(o<=n&&n<=l)a=s;o=l+(e.slice(l,l+2)==='\r\n'?2:1)}if(i<0||a<0)return false;let s=i,l=a;while(s>0&&(!r[s-1].trim()||/^[ \t]*\*/.test(r[s-1])))s--;while(l+1<r.length&&(!r[l+1].trim()||/^[ \t]*\*/.test(r[l+1])))l++;if(s>0&&/^[ \t]+\S/.test(r[s-1])||l+1<r.length&&/^[ \t]+\S/.test(r[l+1]))return false;return r.slice(s,l+1).every(e=>!e.trim()||/^\*[ \t]+[^*#:;{}\[\]<>|"'`]+$/.test(e))}function v222StructureBlankListEdits(e){const t=v222StructureContext(e),n=[];for(const r of e.matchAll(/^(\*[ \t]+[^\r\n]+)(\r?\n)((?:[ \t]*\r?\n)+)(?=\*[ \t]+\S)/gm)){const o=r.index+r[1].length+r[2].length,i=o+r[3].length,a=e.indexOf('\n',i),s=a<0?e.length:a-(e[a-1]==='\r'?1:0);if(!v222StructurePlainOwner(t,o,i)||!v222StructureSimpleListBlock(e,r.index,s))continue;n.push(v222StructureEdit(e,o,i,'','v222-simple-unordered-list-gap',{simplePeers:true,numberedLists:false,subitems:false}))}return n}function v222StructureSubplan(e,t,cfg={}){const r={source:e,sourceHash:typeof e==='string'?f(e):null,text:e,edits:[],name:t};if(!v222StructureScope(e,cfg))return r;const o={'template-prefix':v222StructureTemplatePrefixEdits,'html-closures':v222StructureHtmlCloseEdits,'html-headings':v222StructureHtmlHeadingEdits,'heading-aliases':v222StructureHeadingAliasEdits,'gallery-empty':v222StructureEmptyBulletEdits,'list-breaks':v222StructureListBreakEdits,'blank-list-gaps':v222StructureBlankListEdits,'image-digits':v222StructureFullwidthImageEdits,'url-protocol':v222StructureProtocolEdits,'percent-links':v222StructurePercentLinkEdits,'youtube':v222StructureYouTubeEdits,'isbn-links':v222StructureCopiedIsbnEdits,'categories':v222StructureCategoryEdits}[t];if(!o)return r;try{const t=o(e,cfg).filter(t=>e.slice(t.start,t.end)!==t.text).sort((e,t)=>e.start-t.start||e.end-t.end);if(!t.length||t.some((e,n)=>n&&e.start<t[n-1].end))return r;return{...r,edits:t,text:n(e,t)}}catch{return r}}function v222StructureSubproof(e,t,r,cfg,o){try{if(typeof e!=='string'||typeof t!=='string'||!r||r.name!==o||!Array.isArray(r.edits)||r.source!==e||r.sourceHash!==f(e)||r.text!==t||n(e,r.edits)!==t)return false;const i=v222StructureSubplan(e,o,cfg);return i.text===t&&JSON.stringify(i.edits)===JSON.stringify(r.edits)}catch{return false}}function v222StructureTemplatePrefixPlan(e,cfg={}){return v222StructureSubplan(e,'template-prefix',cfg)}function v222StructureTemplatePrefixProof(e,t,n,cfg={}){return v222StructureSubproof(e,t,n,cfg,'template-prefix')}function v222StructureHtmlClosuresPlan(e,cfg={}){return v222StructureSubplan(e,'html-closures',cfg)}function v222StructureHtmlClosuresProof(e,t,n,cfg={}){return v222StructureSubproof(e,t,n,cfg,'html-closures')}function v222StructureHtmlHeadingsPlan(e,cfg={}){return v222StructureSubplan(e,'html-headings',cfg)}function v222StructureHtmlHeadingsProof(e,t,n,cfg={}){return v222StructureSubproof(e,t,n,cfg,'html-headings')}function v222StructureHeadingAliasesPlan(e,cfg={}){return v222StructureSubplan(e,'heading-aliases',cfg)}function v222StructureHeadingAliasesProof(e,t,n,cfg={}){return v222StructureSubproof(e,t,n,cfg,'heading-aliases')}function v222StructureGalleryBulletPlan(e,cfg={}){return v222StructureSubplan(e,'gallery-empty',cfg)}function v222StructureGalleryBulletProof(e,t,n,cfg={}){return v222StructureSubproof(e,t,n,cfg,'gallery-empty')}function v222StructureListBreaksPlan(e,cfg={}){return v222StructureSubplan(e,'list-breaks',cfg)}function v222StructureListBreaksProof(e,t,n,cfg={}){return v222StructureSubproof(e,t,n,cfg,'list-breaks')}function v222StructureBlankListGapsPlan(e,cfg={}){return v222StructureSubplan(e,'blank-list-gaps',cfg)}function v222StructureBlankListGapsProof(e,t,n,cfg={}){return v222StructureSubproof(e,t,n,cfg,'blank-list-gaps')}function v222StructureImageDimensionsPlan(e,cfg={}){return v222StructureSubplan(e,'image-digits',cfg)}function v222StructureImageDimensionsProof(e,t,n,cfg={}){return v222StructureSubproof(e,t,n,cfg,'image-digits')}function v222StructureUrlProtocolPlan(e,cfg={}){return v222StructureSubplan(e,'url-protocol',cfg)}function v222StructureUrlProtocolProof(e,t,n,cfg={}){return v222StructureSubproof(e,t,n,cfg,'url-protocol')}function v222StructurePercentLinksPlan(e,cfg={}){return v222StructureSubplan(e,'percent-links',cfg)}function v222StructurePercentLinksProof(e,t,n,cfg={}){return v222StructureSubproof(e,t,n,cfg,'percent-links')}function v222StructureYouTubePlan(e,cfg={}){return v222StructureSubplan(e,'youtube',cfg)}function v222StructureYouTubeProof(e,t,n,cfg={}){return v222StructureSubproof(e,t,n,cfg,'youtube')}function v222StructureCopiedIsbnPlan(e,cfg={}){return v222StructureSubplan(e,'isbn-links',cfg)}function v222StructureCopiedIsbnProof(e,t,n,cfg={}){return v222StructureSubproof(e,t,n,cfg,'isbn-links')}function v222StructureCategoriesPlan(e,cfg={}){return v222StructureSubplan(e,'categories',cfg)}function v222StructureCategoriesProof(e,t,n,cfg={}){return v222StructureSubproof(e,t,n,cfg,'categories')}function v222StructurePlan(e,cfg={}){const t={source:e,sourceHash:typeof e==='string'?f(e):null,text:e,edits:[],steps:[]};if(!v222StructureScope(e,cfg))return t;for(const e of yr){const n=t.text,r=v222StructureSubplan(n,e,cfg);if(r.text!==n){t.steps.push({name:e,before:n,after:r.text,sourceHash:r.sourceHash,edits:r.edits});t.text=r.text}}if(t.text!==e)t.edits=[{start:0,end:e.length,text:t.text,count:t.steps.reduce((e,t)=>e+t.edits.reduce((e,t)=>e+(t.count??1),0),0),kind:'v222-structure-plan',proof:{sourceHash:t.sourceHash,steps:t.steps.map(e=>e.name)}}];return t}function v222StructureProof(e,t,r,cfg={}){try{if(typeof e!=='string'||typeof t!=='string'||!r||!Array.isArray(r.edits)||r.source!==e||r.sourceHash!==f(e)||r.text!==t||n(e,r.edits)!==t)return false;const o=v222StructurePlan(e,cfg);return o.text===t&&JSON.stringify(o.steps)===JSON.stringify(r.steps)&&JSON.stringify(o.edits)===JSON.stringify(r.edits)}catch{return false}}const br=Object.freeze({pd:0,projects:1,translation:2,oka:3,other:4});function v222TalkFooterScope(e,cfg={}){return typeof e==='string'&&He(e,cfg,!!cfg.discussionPage||[1,11,101].includes(cfg.namespaceNumber))}function v222TalkMetadataKind(e){const t=i(e);if(!t||!ue(t.parts[0]))return null;if(Ye(t.parts[0]))return'pd';const n=Xe(e);if(n==='marca de projeto')return'projects';if(n==='traduzido')return'translation';if(de(t.parts[0],'OKA'))return'oka';if(Qe(e)==='fusion')return'other';return null}function v222TalkUnknownQualityEdits(e){const t=[];for(const n of Ze(e,e=>Xe(e)==='marca de projeto')){const e=ve(n.raw);if(!e||e.has('qualidade')||e.has('bot'))continue;const r=e.get('1');if(r===undefined||!['x','"x"'].includes(r.trim()))continue;const o=i(n.raw),a=Ke(o).find(e=>e.key==='1'),s=v(n.raw.slice(2,-2));if(!a||!s)continue;const l=s[a.index];if(!l)continue;const c=a.positional?0:l.text.indexOf('=')+1,u=n.start+2+l.start+c,f=n.start+2+l.end,d=r.match(/^(\s*)[\s\S]*?(\s*)$/),p=d[1]+'?'+d[2];t.push({start:u,end:f,text:p,count:1,kind:'v222-project-unknown-quality',proof:{firstParameter:r,quality:'?',nativeModule:73333184,projectAndImportancePreserved:true,botAbsent:true}})}return t}function v222TalkHeaderNodes(e){const t=et(e),n=Ze(e,e=>!!v222TalkMetadataKind(e)),o=[];let i=0;for(const t of n){if(e.slice(i,t.start).trim())break;if(r(t.raw).nodes.some(e=>e.depth>0)||/<\/?(?:includeonly|noinclude|onlyinclude)\b/i.test(t.raw))break;o.push({...t,kind:v222TalkMetadataKind(t.raw)});i=t.end}return o}function v222TalkOrderEdits(e){const t=v222TalkHeaderNodes(e);if(!t.length)return[];const n=t.map((e,t)=>({...e,index:t})).sort((e,t)=>br[e.kind]-br[t.kind]||e.index-t.index),r=e.includes('\r\n')?'\r\n':'\n';const o=n.map(e=>{if(e.kind!=='pd')return e.raw;const t=i(e.raw),n=t.parts[0],r=n.match(/^(\s*)[\s\S]*?(\s*)$/);return"\u007b\u007b"+r[1]+'PD'+r[2]+e.raw.slice(2+n.length)}),a=t[0].start,s=t.at(-1).end,l=o.join(r),c=e.slice(a,s);if(l===c)return[];const u=n.filter((e,t)=>e.index!==t||e.raw!==o[t]).length,f=t.slice(1).filter((n,o)=>e.slice(t[o].end,n.start)!==r).length;return[{start:a,end:s,text:l,count:u||f||1,kind:'v222-discussion-metadata-order',proof:{order:n.map(e=>e.kind),calls:n.map(e=>e.raw),conversationUntouched:true}}]}function v222FooterAuthority(e){const t=i(e)?.parts[0]||'';if(de(t,'Taxonbar'))return'taxonbar';if(['NM','NF'].some(e=>de(t,e)))return'composite';if(['Controle de autoridade','Controlo de autoria','Controlo de autoridade','Authority control','Authority Control'].some(e=>de(t,e)))return'authority';return null}function v222FooterNodes(e,cfg={}){const t=et(e),n=[...ae(e),...se(e),...le(e,false)];return me(t).filter(r=>tt(e,r,t)&&!n.some(e=>e.start<r.end&&r.start<e.end)).map(t=>{const n=e.slice(t.start,t.end),r=v222FooterAuthority(n),o=r||ze(n,cfg.footerProfiles||{});return{...t,raw:n,role:o}})}function v222FooterAuthorityEdits(e,cfg={}){if(cfg.endMatter===false||cfg.authorityControl===false)return[];const t=[];for(const n of v222FooterNodes(e,cfg)){if(n.role!=='authority'||v2221LayoutValidPortugueseAuthority(i(n.raw).parts[0]))continue;const e=i(n.raw).parts[0],r=e.match(/^(\s*)[\s\S]*?(\s*)$/);t.push({start:n.start+2,end:n.start+2+e.length,text:r[1]+'Controle de autoridade'+r[2],count:1,kind:'v222-authority-native-alias',proof:{before:e,argumentsPreserved:true,composite:false}})}return t}function v222FooterTailSafe(e,t,cfg={}){const n=e.slice(t),r=et(n),o=me(r);let i=r;for(const e of o.slice().reverse()){const t=n.slice(e.start,e.end),r=v222FooterAuthority(t)||ze(t,cfg.footerProfiles||{});if(!['navbox','authority','taxonbar','portal','stub','sort','project'].includes(r))return false;i=i.slice(0,e.start)+i.slice(e.start,e.end).replace(/[^\r\n]/g,' ')+i.slice(e.end)}return!i.replace(/\[\[(?:Categoria|Category):[^\[\]{}<>\r\n]+\]\]/gi,'').replace(/\[\[[a-z][a-z-]{1,20}:[^\[\]{}<>\r\n]+\]\]/gi,'').trim()}function v222FooterOrderEdits(e,cfg={}){if(cfg.endMatter===false)return[];const t=v222FooterNodes(e,cfg),n=new Set(['navbox','taxonbar','portal',...cfg.authorityControl===false?[]:['authority']]),r=[],o=e.includes('\r\n')?'\r\n':'\n';for(let i=0;i<t.length;){if(!n.has(t[i].role)){i++;continue}let a=i+1;while(a<t.length&&n.has(t[a].role)&&!e.slice(t[a-1].end,t[a].start).trim())a++;const s=t.slice(i,a);i=a;if(s.length<2||!s.some(e=>e.role==='authority'||e.role==='taxonbar')||!v222FooterTailSafe(e,s[0].start,cfg))continue;if(t.some(e=>e.role==='composite'&&e.start>=s[0].start))continue;const l={navbox:0,authority:1,taxonbar:1,portal:2},c=s.map((e,t)=>({...e,index:t})).sort((e,t)=>l[e.role]-l[t.role]||e.index-t.index),u=c.map((e,t)=>(t&&e.role==='portal'&&c[t-1].role!=='portal'?o:'')+e.raw).join(o),f=s[0].start,d=s.at(-1).end;if(u===e.slice(f,d))continue;const v=c.filter((e,t)=>e.index!==t).length;r.push({start:f,end:d,text:u,count:v||1,kind:'v222-footer-native-order',proof:{order:c.map(e=>e.role),calls:c.map(e=>e.raw),taxonbarDistinct:true,compositeMoved:false}})}return r}function v222FooterDuplicateAuthorityEdits(e,cfg={}){if(cfg.endMatter===false||cfg.authorityControl===false)return[];const t=v222FooterNodes(e,cfg).filter(e=>e.role==='authority'),n=new Set,r=[];for(const o of t){if(!v222FooterTailSafe(e,o.start,cfg)||!ve(o.raw)||o.raw.slice(2,-2).includes("\u007b\u007b"))continue;const t=i(o.raw),a=JSON.stringify(t.parts.slice(1));if(!n.has(a)){n.add(a);continue}const s=nt(e,o);r.push({...s,count:1,kind:'v222-duplicate-authority-call',proof:{arguments:t.parts.slice(1),identicalArguments:true}})}return r}function v222FooterSisterEdits(e,cfg={}){if(cfg.endMatter===false)return[];const t=et(e),o=[...t.matchAll(/^==[ \t]*Ver tamb[ée]m[ \t]*==[ \t]*\r?$/gim)];if(o.length!==1)return[];const a=o[0],s=a.index+a[0].length,l=t.slice(s),c=/\r?\n={2,6}[^\n]*={2,6}[ \t]*(?:\r?\n|$)/.exec(l),u=c?s+c.index:e.length,f=v222FooterNodes(e,cfg).filter(e=>e.start>=s&&e.end<=u&&(rt(e.raw)||de(i(e.raw).parts[0],'Correlatos')));if(!f.length||f.some(e=>r(e.raw).nodes.length!==1||/[<>]|\{\{\{|__|\x7e{3}|(?:^|[\r\n])[ \t]*={1,6}(?!=)/.test(e.raw)))return[];let d=s,v=true;for(const t of f){if(e.slice(d,t.start).trim())v=false;d=t.end}if(v)return[];const p=e.slice(s,u),m=t.slice(s,u);if(/[<>]|__|\x7e{3}/.test(m)||r(m).nodes.some(e=>!f.some(t=>t.start<=s+e.start&&t.end>=s+e.end)))return[];const g=f.map(t=>({...nt(e,t),start:nt(e,t).start-s,end:nt(e,t).end-s}));if(g.some(e=>e.start<0||e.end>p.length))return[];const h=n(p,g),y=e.includes('\r\n')?'\r\n':'\n',b=y+f.map(e=>e.raw).join(y)+(h?y+h.replace(/^(?:[ \t]*\r?\n)+/,''):'');return[{start:s,end:u,text:b,count:f.length,kind:'v222-sister-project-section-start',proof:{calls:f.map(e=>e.raw),section:'Ver também',otherContentPreserved:true,noHtmlOrDynamicHeading:true}}]}function v222FooterEmptyExternalHeadingEdits(e,cfg={}){if(cfg.headings===false||cfg.endMatter===false||cfg.sectionOnly||cfg.discussionPage||!(cfg.namespaceNumber===0||d(cfg,e)))return[];const t={...cfg,namespaceNumber:0,automaticBiographyFields:true},n=ot(e,t);if(!n.edits.length||!it(e,n.text,n,t))return[];const o=[];for(const t of n.edits){if(!/^==[ \t]*Ligações externas[ \t]*==[ \t]*(?:\r?\n[ \t]*)*$/i.test(e.slice(t.start,t.end)))continue;const n=e.slice(t.end);if(/[<>]|\{\{\{|__|\x7e{3}|(?:^|\n)[ \t]*=/.test(n))continue;let a=n;const s=et(n),l=me(s);let c=true;for(const e of l.slice().reverse()){const t=n.slice(e.start,e.end),o=i(t).parts[0],l=v222FooterAuthority(t),u=de(o,'Portal3')||['authority','taxonbar'].includes(l)||ze(t,{})==='sort';if(!u||r(t).nodes.length!==1||!tt(n,e,s)){c=false;break}a=a.slice(0,e.start)+a.slice(e.start,e.end).replace(/[^\r\n]/g,' ')+a.slice(e.end)}if(!c||a.replace(/^[ \t]*\[\[(?:Categoria|Category):[^\[\]{}<>\r\n]+\]\][ \t]*(?:\r?\n|$)/gim,'').trim())continue;const u=/[ \t\r\n]*$/.exec(e.slice(0,t.start))[0],d=/^[ \t\r\n]*/.exec(e.slice(t.end))[0];let v=Math.max(0,(u.match(/\r?\n/g)||[]).length+(d.match(/\r?\n/g)||[]).length-2),p=t.end;while(v>0){const t=/^[ \t]*\r?\n/.exec(e.slice(p));if(!t)break;p+=t[0].length;v--}o.push({...t,end:p,count:1,kind:'v222-final-empty-external-heading',proof:{sourceHash:f(e),oldHeadingProof:t.proof,finalPass:true,onlyNativeFooterMetadata:true}})}return at(e,o,t)}function v222TalkFooterPlan(e,cfg={}){const t={source:e,sourceHash:typeof e==='string'?f(e):null,text:e,edits:[],steps:[]};if(!v222TalkFooterScope(e,cfg))return t;let r=e;const o=[],i=!!cfg.discussionPage||[1,11,101].includes(cfg.namespaceNumber);const stage=(e,t)=>{const i=r,a=t(i).filter(e=>i.slice(e.start,e.end)!==e.text).sort((e,t)=>e.start-t.start||e.end-t.end);if(!a.length||a.some((e,t)=>t&&e.start<a[t-1].end))return;const s=n(i,a);if(s!==i){o.push({kind:e,sourceHash:f(i),edits:a});r=s}};if(i&&cfg.auxiliaryTemplates!==false){stage('unknown-quality',v222TalkUnknownQualityEdits);stage('discussion-order',v222TalkOrderEdits)}if(!i){stage('authority-duplicates',e=>v222FooterDuplicateAuthorityEdits(e,cfg));stage('authority-alias',e=>v222FooterAuthorityEdits(e,cfg));stage('footer-order',e=>v222FooterOrderEdits(e,cfg));stage('sister-projects',e=>v222FooterSisterEdits(e,cfg));stage('final-empty-external-heading',e=>v222FooterEmptyExternalHeadingEdits(e,cfg))}if(r===e)return t;return{...t,text:r,steps:o,edits:[{start:0,end:e.length,text:r,count:o.reduce((e,t)=>e+t.edits.reduce((e,t)=>e+(t.count??1),0),0),kind:'v222-talk-footer-plan',proof:{sourceHash:t.sourceHash,steps:o.map(e=>e.kind)}}]}}function v222TalkFooterProof(e,t,r,cfg={}){try{if(typeof e!=='string'||typeof t!=='string'||!r||!Array.isArray(r.edits)||r.source!==e||r.sourceHash!==f(e)||r.text!==t||n(e,r.edits)!==t)return false;const o=v222TalkFooterPlan(e,cfg);return o.text===t&&JSON.stringify(o.edits)===JSON.stringify(r.edits)&&JSON.stringify(o.steps)===JSON.stringify(r.steps)}catch{return false}}function v2222PreviousOwnerCitationEditsPlan(e,t,cfg={}){if(!t.length)return v222EditsPlan(e,t);const o=[];for(const i of r(pe(e)).nodes){const r=t.filter(e=>i.start<=e.start&&e.end<=i.end);if(!r.length)continue;const a=e.slice(i.start,i.end);if(!j(a))continue;const s=n(a,r.map(e=>({...e,start:e.start-i.start,end:e.end-i.start}))),l=st(s);if(l&&!lt(l))o.push(i)}return v222EditsPlan(e,t.filter(e=>!o.some(t=>t.start<=e.start&&e.end<=t.end)))}function v2221CitationEditsPlan(e,t,cfg={}){return v2222PreviousOwnerCitationEditsPlan(e,_(e,v2222CitationOwnerEdits(e,t,cfg),cfg),cfg)}function v2221CitationPreferredKey(e,t){
 const v22221PeriodicalRoles=v222CitationRoles(e,t);
 if(v22221PeriodicalRoles.length===1&&v22221PeriodicalRoles[0]==='Periodical'){
  if(['jornal','periódico','revista'].includes(e))return e;
  if(e==='journal')return 'periódico';
  if(e==='newspaper')return 'jornal';
  if(e==='magazine')return 'revista';
 }
const n={Title:'título',URL:'url',Periodical:'obra',PublisherName:'publicado',AccessDate:'acessodata',ArchiveDate:'arquivodata',ArchiveURL:'arquivourl',Date:'data',Year:'ano',Language:'língua',Pages:'páginas',Page:'página',Volume:'volume',Issue:'número',Edition:'edição',Location:'local',Format:'formato',TitleType:'tipo'};const r=v222CitationRoles(e,t);if(r.length!==1)return null;const matches=(e,t)=>{if(!e.includes('#'))return e===t;const[n,r]=e.split('#');return t.startsWith(n)&&t.endsWith(r)&&/^[1-9]\d*$/.test(t.slice(n.length,t.length-r.length||undefined))};for(const[n,r,o]of Zn.syntax.citationModel){if(o!==t.oldid)continue;if(matches(r,e))return e;if(matches(n,e))return v222CitationKeyTarget(e,t)}const o=m(e);if(o)return o;if(!['ordinary','periodical'].includes(t.kind))return null;if(/^(?:entrevistado|entrevistada)(?:[1-9]\d*)?$/.test(e))return e;if(/^(?:língua|idioma|language)[2-9]\d*$/.test(e))return e;if(/^(?:autor|autora|último|ultimo|primeiro|editor-sobrenome|editor-nome|editor-link|tradutor-sobrenome|tradutor-nome|tradutor-link|autorlink)(?:[1-9]\d*)?$/.test(e))return e;const i=r[0],a=/^(AuthorList|EditorList|TranslatorList)-(First|Last|Link):([1-9]\d*)$/.exec(i);if(a){const t={AuthorList:{First:'primeiro',Last:'ultimo',Link:'autorlink'},EditorList:{First:'editor-nome',Last:'editor-sobrenome',Link:'editor-link'},TranslatorList:{First:'tradutor-nome',Last:'tradutor-sobrenome',Link:'tradutor-link'}},n=t[a[1]][a[2]];return n+(a[3]==='1'&&!/[1-9]\d*$/.test(e)?'':a[3])}return n[i]||v222CitationKeyTarget(e,t)}function v2221CitationRepairKey(e,t){const n=e.replace(/[\u200B\u200C\u200D\u2060\uFEFF]/g,'').trim(),r=n.toLowerCase();const o={fechaacceso:'acessodata','fecha-acceso':'acessodata',fechaarchivo:'arquivodata','urlarchivo':'arquivourl',sitioweb:'obra','sitio-web':'obra',editorial:'publicado','año':'ano','année':'ano',langue:'língua',sprache:'língua',lingua:'língua',lingue:'língua',linguaggio:'língua',titel:'título',titolo:'título',titre:'título','páginas':'páginas','página':'página'};if(Object.hasOwn(o,r))return o[r];if(n!==e||r!==e){const e=v2221CitationPreferredKey(r,t)||v222CitationRepairTarget(r,t);if(e)return e}return null}function v2221CitationFieldsPlan(e,cfg={}){const t=[];if(!v222Scope(e,cfg)||cfg.citations===false||cfg.automaticParameterNames===false)return v2221CitationEditsPlan(e,t,cfg);const n=v222Protected(e),r=b(n.view).nodes;for(const o of r){if(o.size!==2)continue;const r=e.slice(o.start,o.end),i=v222Fields(r),a=j(r),s=a&&q(a);if(!i||!s)continue;const l=i.fields;for(const e of l){if(n.view.slice(o.start+e.keyStart,o.start+e.keyEnd)!==e.key)continue;if(v222CitationStateIntent(e.key))continue;const r=v222CitationRoles(e.key,s);if(/^[ \t]+$/.test(e.value)&&r.length&&v222CitationTargetAccepted(a,e.key,s)&&v222CitationUnique(e,r,l,s)&&!l.some(t=>t!==e&&[v2221CitationPreferredKey(t.key,s),v2221CitationRepairKey(t.key,s)].some(e=>e&&JSON.stringify(v222CitationRoles(e,s))===JSON.stringify(r)))){t.push({start:o.start+e.valueStart,end:o.start+e.end,text:'',kind:'citation-empty-horizontal-margin',count:1,proof:{reader:s.module,oldid:s.oldid,key:e.key,roles:r,emptyOnly:true,parameterRetained:true}})}const i=v2221CitationPreferredKey(e.key,s),c=i?null:v2221CitationRepairKey(e.key,s),u=i||c;if(!u||u===e.key||!v222CitationTargetAccepted(a,u,s))continue;const f=v222CitationRoles(u,s);if(!f.length||!v222CitationUnique(e,f,l,s))continue;if(i&&JSON.stringify(v222CitationRoles(e.key,s))!==JSON.stringify(f))continue;if(l.some(t=>t!==e&&(v2221CitationRepairKey(t.key,s)===u||v2221CitationPreferredKey(t.key,s)===u)))continue;t.push({start:o.start+e.keyStart,end:o.start+e.keyEnd,text:u,kind:'citation-reader-key',count:1,proof:{reader:s.module,oldid:s.oldid,from:e.key,to:u,roles:f}})}}return v2221CitationEditsPlan(e,t,cfg)}function v2221CitationFieldsProof(e,t,n,cfg={}){return v222PlanProof(e,t,n,cfg,v2221CitationFieldsPlan)}function v2221ISBNValid(e){const t=e.replace(/[ -]/g,'').toUpperCase();if(/^97[89]\d{10}$/.test(t))return[...t].reduce((e,t,n)=>e+ +t*(n%2?3:1),0)%10===0;if(/^\d{9}[\dX]$/.test(t))return[...t].reduce((e,t,n)=>e+(t==='X'?10:+t)*(10-n),0)%11===0;return false}function v2221ISSNValid(e){if(!/^\d{4}-\d{3}[\dX]$/.test(e))return false;return[...e.replace('-','')].reduce((e,t,n)=>e+(t==='X'?10:+t)*(8-n),0)%11===0}function v2221CitationAccessReader(e){return e.module==='Módulo:Citar web'&&e.oldid===48965255||e.module==='Módulo:Citar periódico'&&e.oldid===49463910}function v2221CitationLanguageList(e){const t={english:'en','inglês':'en',ingles:'en',french:'fr','français':'fr','francês':'fr',german:'de',deutsch:'de','alemão':'de',spanish:'es','español':'es',espanhol:'es',portuguese:'pt','português':'pt',italian:'it',italiano:'it',catalan:'ca','català':'ca','catalão':'ca',russian:'ru','русский':'ru',ukrainian:'uk',ukranian:'uk',japanese:'ja',japones:'ja','japonês':'ja',korean:'ko',coreano:'ko',chinese:'zh','chinês':'zh'};const n=e.trim().split(/\s*(?:\/|;|,)\s*/),r=n.map(e=>t[e.toLowerCase()]||(/^(?:en|fr|de|es|pt|it|ca|ru|uk|ja|ko|zh|ar|nl|sv|da|no|fi|tr|he|vi|th)(?:-(?:[A-Z]{2}|[A-Z][a-z]{3}))?$/.test(e)?e:null));return r.length&&r.every(Boolean)&&new Set(r).size===r.length?r:null}function v2221CitationURLUnwrap(e){const t=e.trim(),n={'“':'”','«':'»','`':'`','"':'"','\'':'\''};let r=null;if(Object.hasOwn(n,t[0])&&t.endsWith(n[t[0]]))r=t.slice(1,-1);else if(t.startsWith("\u007b\u007b")&&t.endsWith('}}')){const e=v(t.slice(2,-2));if(e&&e.length===2&&(de(e[0].text.trim(),'URL')||de(e[0].text.trim(),'Url'))){const t=e[1].text.trim(),n=/^1[ \t]*=[ \t]*([\s\S]+)$/.exec(t);if(n)r=n[1].trim();else if(!t.includes('='))r=t}}if(r===null||!v222CitationURLLiteral(r)||/[?#]$/.test(r))return null;try{const e=new URL(r);if(!['http:','https:'].includes(e.protocol)||!e.hostname||e.username||e.password)return null}catch(e){return null}const o=e.indexOf(t);return e.slice(0,o)+r+e.slice(o+t.length)}function v2221CitationLiteralValue(e,t,n,r,cfg={}){const o=e.value.trim();let i=null;if(t.some(e=>['URL','ArchiveURL','ChapterURL'].includes(e))){const t=v2221CitationURLUnwrap(e.value);if(t!==null)return t}if(t.includes('Identifier:ISBN')){const e=/^(?:ISBN(?:-1[03])?:?[ \t]+)+([\dXx -]+)$/.exec(o);if(e&&v2221ISBNValid(e[1]))i=e[1]}if(t.includes('Identifier:DOI')){const e=/^(?:doi\s*:\s*|https?:\/\/(?:dx\.)?doi\.org\/)(10\.\d{4,9}\/[^\s<>"{}|?#]+)$/i.exec(o);if(e)i=e[1]}if(t.includes('Identifier:ISSN')){const e=/^ISSN:?\s+(\d{4}-\d{3}[\dX])$/.exec(o);if(e){const t=e[1].replace('-','');if([...t].reduce((e,t,n)=>e+(t==='X'?10:+t)*(8-n),0)%11===0)i=e[1]}}if(t.includes('Language')){const e=v2221CitationLanguageList(o);if(e)i=e.join(', ')}if(t.includes('UrlAccess')&&v2221CitationAccessReader(r)){const e={assinatura:'subscrição',subscription:'subscrição',registration:'registro',limited:'limitada',limitado:'limitada'};if(Object.hasOwn(e,o))i=e[o]}if(t.some(e=>/^AuthorList-Link:|^EditorList-Link:/.test(e))){const e=/^\[\[([^\[\]{}|#\r\n]+)\]\]$/.exec(o);if(e)i=e[1]}if(t.some(e=>['URL','ArchiveURL','ChapterURL'].includes(e))&&/[\r\n]/.test(o)&&!/[{}<>\[\]|]/.test(o)){const e=/^(https?:\/\/[^\s]+[^\s])\r?\n([^\s][^\s]*)$/.exec(o);if(e&&!/^(?:[a-z][a-z\d+.-]*:|\/\/|www\.)/i.test(e[2])){const t=e[1]+e[2];try{const e=new URL(t);if(['https:','http:'].includes(e.protocol)&&e.hostname.includes('.')&&!e.username&&!e.password)i=t}catch(e){}}}if(i===null||i===o)return null;const a=e.value.indexOf(o);return e.value.slice(0,a)+i+e.value.slice(a+o.length)}function v23EncyclopediaHasEntry(fields, reader) {
    if (reader.module !== 'Módulo:Citar enciclopédia' || reader.oldid !== 49700072) return false;
    const has = role => fields.some(field => field.value.trim() && v222CitationRoles(field.key, reader).includes(role));
    return has('Chapter') && has('Encyclopedia');
}
function v2221CitationValuesPlan(e,cfg={}){const t=[];if(!v222Scope(e,cfg)||cfg.citations===false)return v2221CitationEditsPlan(e,t,cfg);const n=v222Protected(e);for(const r of b(n.view).nodes){if(r.size!==2)continue;const o=e.slice(r.start,r.end),i=v222Fields(o),a=j(o),s=a&&q(a);if(!i||!s)continue;const l=i.fields,c=new Map,add=(e,n,o)=>t.push({start:r.start+e.valueStart,end:r.start+e.end,text:n,count:1,kind:o,proof:{reader:s.module,oldid:s.oldid,key:e.key}});for(const e of l){const t=v222CitationRoles(e.key,s);if(!t.length||!v222CitationUnique(e,t,l,s))continue;const o=v2221CitationLiteralValue(e,t,l,s,cfg);if(n.view.slice(r.start+e.valueStart,r.start+e.end)!==e.value){const i=t.some(e=>['URL','ArchiveURL','ChapterURL'].includes(e))&&v2221CitationURLUnwrap(e.value);if(!i||o!==i||n.ranges.some(t=>t.start<r.start+e.end&&r.start+e.valueStart<t.end&&(t.kind!=='quotation'||t.start<r.start+e.valueStart||t.end>r.start+e.end)))continue}if(o!==null){add(e,o,'citation-typed-literal');c.set(e,o)}}const u=l.filter(e=>v222CitationRoles(e.key,s).includes('Title')),f=l.filter(e=>v222CitationRoles(e.key,s).includes('URL'));if(!v23EncyclopediaHasEntry(l,s)&&u.length<=1&&(!u.length||!u[0].value.trim())&&f.length===1&&v222CitationURLLiteral(c.get(f[0])??f[0].value)&&v222CitationTargetAccepted(a,'título',s)){try{const e=new URL((c.get(f[0])??f[0].value).trim()),host=e.hostname;if(!e.username&&!e.password&&host.includes('.')&&/^[a-z0-9.-]+$/i.test(host)&&!/^\d+(?:\.\d+){3}$/.test(host)){if(u.length)add(u[0],host,'citation-host-label');else t.push({start:r.end-2,end:r.end-2,text:'|título='+host,count:1,kind:'citation-host-label',proof:{reader:s.module,oldid:s.oldid,host:host}})}}catch(e){}}}return v2221CitationEditsPlan(e,t,cfg)}function v2221CitationValuesProof(e,t,n,cfg={}){return v222PlanProof(e,t,n,cfg,v2221CitationValuesPlan)}function v2221CitationLanguagesPlan(e,cfg={}){const t=[];if(!v222Scope(e,cfg)||cfg.citations===false||cfg.automaticParameterNames===false)return v2221CitationEditsPlan(e,t,cfg);const n=v222Protected(e);for(const r of b(n.view).nodes){if(r.size!==2)continue;const o=e.slice(r.start,r.end),i=v222Fields(o),a=j(o),s=a&&q(a);if(!i||!s||!v2221CitationAccessReader(s))continue;const l=i.fields.filter(e=>e.key==='língua2'),c=i.fields.filter(e=>e.key!=='língua2'&&v222CitationRoles(e.key,s).includes('Language'));if(l.length!==1||c.length!==1||i.fields.some(e=>/^(?:language|língua|idioma)[3-9]\d*$/.test(e.key)))continue;const u=c[0],f=l[0],d=v2221CitationLanguageList(u.value),v=v2221CitationLanguageList(f.value);if(!d||!v||v.length!==1||!v222CitationTargetAccepted(a,u.key,s)||[u,f].some(e=>n.view.slice(r.start+e.valueStart,r.start+e.end)!==e.value))continue;const p=[...new Set([...d,...v])].join(', ');if(u.value.trim()!==p)t.push({start:r.start+u.valueStart,end:r.start+u.end,text:p,count:1,kind:'citation-language-list',proof:{reader:s.module,oldid:s.oldid,values:[u.value,f.value]}});t.push({start:r.start+f.start-1,end:r.start+f.end,text:'',count:1,kind:'citation-language-extra-slot',proof:{reader:s.module,oldid:s.oldid,target:u.key,allCodesRetained:p}})}return v2221CitationEditsPlan(e,t,cfg)}function v2221CitationLanguagesProof(e,t,n,cfg={}){return v222PlanProof(e,t,n,cfg,v2221CitationLanguagesPlan)}function v2221CitationRoleAt(e,t,n){return e.filter(e=>v222CitationRoles(e.key,t).includes(n))}function v2221CitationStructuredFieldsPlan(e,cfg={}){const t=[];if(!v222Scope(e,cfg)||cfg.citations===false)return v2221CitationEditsPlan(e,t,cfg);const n=v222Protected(e);for(const r of b(n.view).nodes){if(r.size!==2)continue;const n=e.slice(r.start,r.end),o=v222Fields(n),i=j(n),a=i&&q(i);if(!o||!a)continue;const s=o.fields;for(const e of s){const n=v222CitationRoles(e.key,a),l=n.length===1&&/^AuthorList-First:([1-9]\d*)$/.exec(n[0]);const c=s.some(t=>t!==e&&(/^(?:vauthors|authors|autores|coauthors|coautores|lastauthoramp|author-mask|máscaraautor)(?:[1-9]\d*)?$/i.test(t.key)||v222CitationRoles(t.key,a).some(e=>/^AuthorList-/.test(e)&&e!=='AuthorList-Link:'+l?.[1]&&!/^AuthorList-First:/.test(e))));if(l&&!c&&cfg.automaticParameterNames!==false&&!v2221CitationRoleAt(s,a,'AuthorList-Last:'+l[1]).length&&v222CitationUnique(e,n,s,a)&&/^[\p{L}\p{M} .,'’()-]+$/u.test(e.value.trim())&&e.value.trim()){const n='autor'+(l[1]==='1'&&!/1$/.test(e.key)?'':l[1]);if(v222CitationTargetAccepted(i,n,a))t.push({start:r.start+e.keyStart,end:r.start+e.keyEnd,text:n,count:1,kind:'citation-unsplit-author',proof:{reader:a.module,oldid:a.oldid,from:e.key,to:n}})}if(n.includes('Volume')&&v222CitationUnique(e,n,s,a)&&!v2221CitationRoleAt(s,a,'Issue').length&&!v2221CitationRoleAt(s,a,'Pages').length&&!v2221CitationRoleAt(s,a,'Page').length){const n=/^\s*(?:Vol\.?|volume)\s*([1-9]\d*)\s*,\s*(?:n\.?[ºo°]?\.?|número|no\.)\s*([1-9]\d*)\s*,\s*pp?\.\s*([1-9]\d*(?:[–-][1-9]\d*)?)\s*$/i.exec(e.value);if(n&&v222CitationTargetAccepted(i,'número',a)&&v222CitationTargetAccepted(i,'páginas',a))t.push({start:r.start+e.valueStart,end:r.start+e.end,text:n[1]+'|número='+n[2]+'|páginas='+n[3],count:3,kind:'citation-explicit-locators',proof:{reader:a.module,oldid:a.oldid,labels:true}})}if(/^Citar livro$/i.test(o.header.trim())&&n.includes('Title')&&v222CitationUnique(e,n,s,a)){const n=/^([ \t]*)''([^'\r\n]+)''([ \t]*)$/.exec(e.value);if(n)t.push({start:r.start+e.valueStart,end:r.start+e.end,text:n[1]+n[2]+n[3],count:1,kind:'citation-native-book-italics',proof:{reader:a.module,oldid:a.oldid}})}const u=n.length===1&&/^Identifier:(DOI|ISBN|ISSN|PMID|PMC)$/.exec(n[0]);if(u&&v222CitationUnique(e,n,s,a)&&new RegExp('^'+u[1]+':?$','i').test(e.value.trim()))t.push({start:r.start+e.valueStart,end:r.start+e.end,text:'',count:1,kind:'citation-empty-identifier-label',proof:{reader:a.module,oldid:a.oldid,identifier:u[1],noIdentifierValue:true}})}}return v2221CitationEditsPlan(e,t,cfg)}function v2221CitationStructuredFieldsProof(e,t,n,cfg={}){return v222PlanProof(e,t,n,cfg,v2221CitationStructuredFieldsPlan)}function v2221CitationHeaderEquivalent(e,t){const n=j(e),r=n&&q(n),o=v222Fields(e);if(!o||!r||o.parts.length!==o.fields.length+1)return null;const i="\u007b\u007b"+t+e.slice(2+o.header.length),a=j(i),s=a&&q(a);if(!a||!s)return null;for(const e of o.fields){const t=v222CitationRoles(e.key,r),n=v222CitationRoles(e.key,s);if(!t.length||JSON.stringify(t)!==JSON.stringify(n)||!v222CitationUnique(e,t,o.fields,r)||!v222CitationTargetAccepted(a,e.key,s))return null}return{text:i,sourceReader:r.module,sourceOldid:r.oldid,targetReader:s.module,targetOldid:s.oldid}}function v2221CitationHeadersPlan(e,cfg={}){const t=[];if(!v222Scope(e,cfg)||cfg.citations===false||cfg.multilingual===false)return v2221CitationEditsPlan(e,t,cfg);const n=v222Protected(e),r=b(n.view).nodes;for(const n of r){if(n.size!==2)continue;const r=e.slice(n.start,n.end),o=v222Fields(r),i=j(r),a=i&&q(i);if(!o||!a)continue;const s=o.header.trim(),l=o.fields,one=e=>{const t=v2221CitationRoleAt(l,a,e);return t.length===1?t[0].value.trim():''};let c=null,u=null;if(/^(?:citar web|cite web)$/i.test(s)&&one('Title')&&!one('URL')&&!one('ArchiveURL')&&one('Periodical')&&/^[1-9]\d*$/.test(one('Volume'))&&/^[1-9]\d*$/.test(one('Issue'))&&v222CitationPageLocator(one('Pages')||one('Page'))&&(!one('Identifier:ISSN')||v2221ISSNValid(one('Identifier:ISSN'))))c='Citar periódico';if(/^(?:citar web|cite web)$/i.test(s)&&/^(?:Associação Brasileira de Normas Técnicas|ABNT)$/.test(one('AuthorList-Last:1'))&&/^NBR[ \t]+\d{3,6}(?:[-:]\d+)?\b/.test(one('Title'))&&one('Year'))c='Citar relatório técnico';if(c){u=v2221CitationHeaderEquivalent(r,c);if(!u)continue}else if(!/^(?:Citar\b|Citação\b|Citation$)/i.test(s)){const e=x(r,cfg);if(!e||e.blocked||e.text===r||!/^\{\{[ \t]*[Cc]itar\b/.test(e.text)||!ct(r,e.text,cfg))continue;const o=v222Fields(e.text);if(!o||o.fields.length!==l.length)continue;t.push({start:n.start,end:n.end,text:e.text,count:Math.max(1,l.filter((e,t)=>o.fields[t]?.key!==e.key).length+1),kind:'citation-source-bound-import',proof:{sourceHash:f(r),candidateHash:f(e.text)}});continue}if(u)t.push({start:n.start+2,end:n.start+2+o.header.length,text:c,count:1,kind:'citation-explicit-source-type',proof:u})}return v2221CitationEditsPlan(e,t,cfg)}function v2221CitationHeadersProof(e,t,n,cfg={}){return v222PlanProof(e,t,n,cfg,v2221CitationHeadersPlan)}function v2221CitationEmptyCallsPlan(e,cfg={}){const t=[];if(!v222Scope(e,cfg)||cfg.citations===false)return v2221CitationEditsPlan(e,t,cfg);const n=v222Protected(e),r=b(n.view).nodes,o=O(e).refs;for(const n of r){if(n.size!==2)continue;const i=e.slice(n.start,n.end),a=v222Fields(i),s=j(i);if(!a||!s||a.parts.length!==a.fields.length+1||a.fields.some(e=>e.value.trim()))continue;const l=o.find(e=>e.valid&&e.body!==null&&e.close&&e.start<n.start&&n.end<=e.close.start);if(l&&!e.slice(l.start+l.raw.length,n.start).trim()){const r=e.slice(n.end,l.close.start),o=/^[ \t\r\n]*\[(https?:\/\/[^\s<>{}\[\]|]+)[ \t]+([^\[\]{}<>\r\n|]+)\](?:[ \t]*[,.;]?[ \t]*(?:\(?[12]\d{3}\)?)\.?)?[ \t\r\n]*$/.exec(r);if(o&&o[2].trim()&&v222CitationURLLiteral(o[1])){t.push({start:n.start,end:n.end,text:'',count:1,kind:'citation-empty-before-complete-free-source',proof:{emptyHash:f(i),sourceTextHash:f(r),referenceName:l.attrs?.name||null}});continue}}const c=r.filter(e=>e.size===2&&e.start>=n.end&&e.depth===n.depth).sort((e,t)=>e.start-t.start)[0];if(!c||e.slice(n.end,c.start).trim())continue;const u=q(s),d=e.slice(c.start,c.end),v=j(d),p=v&&q(v),m=v222Fields(d);if(!u||!p||!m||u.module!==p.module)continue;const g=v2221CitationRoleAt(m.fields,p,'Title'),h=v2221CitationRoleAt(m.fields,p,'URL');if(g.length!==1||!g[0].value.trim()||h.length!==1||!v222CitationURLLiteral(h[0].value))continue;const y=o.find(e=>e.body!==null&&e.start<n.start&&c.end<=e.end);if(!y||!y.valid)continue;t.push({start:n.start,end:c.start,text:'',count:1,kind:'citation-empty-adjacent-call',proof:{sourceHash:f(i),completeSourceHash:f(d)}})}return v2221CitationEditsPlan(e,t,cfg)}function v2221CitationEmptyCallsProof(e,t,n,cfg={}){return v222PlanProof(e,t,n,cfg,v2221CitationEmptyCallsPlan)}function v2221NativeTagIntent(e,t){const n=/^<\s+([a-z][a-z0-9-]*)(?=[\s/>])/i.exec(e.slice(t,t+128));if(!n)return true;return/^(?:ref|references|nowiki|pre|source|syntaxhighlight|math|chem|ce|gallery|score|timeline|poem|templatestyles|includeonly|noinclude|onlyinclude|div|span|small|big|sup|sub|br|hr|p|b|i|u|s|del|ins|blockquote|q|code|kbd|samp|var|abbr|table|tr|td|th|caption|thead|tbody|tfoot|ul|ol|li|dl|dt|dd|center|font|ruby|rb|rt|rp|h[1-6])$/i.test(n[1])}function v2221FileNameQuoteEnd(e,t){if(e.slice(t,t+2)!=='[[')return null;const n=/^\[\[[ \t]*(?:Ficheiro|Imagem|Arquivo|File|Image)[ \t]*:/i.exec(e.slice(t,t+80));if(!n)return null;let r=1;for(let n=t+2;n<e.length;n++){const t=e.slice(n,n+2);if(t==='[['){r++;n++;continue}if(t===']]'){if(--r===0)return n+2;n++;continue}if(r===1&&e[n]==='|')return n;if(e[n]==='\n'||e[n]==="\u007b"||e[n]==='<')return null}return null}function v2221ClosingProseQuote(e,t){if(e[t]!=='"')return false;const n=e[t-1]||'',r=e[t+1]||'';return/[\p{L}\p{N}\])!?.,]/u.test(n)&&(!r||/[\s.,;:!?\])]/.test(r))}const Cr=Zn.focusedInfoboxes||{schema:1,keyRules:[],genericLabelOwners:[],websiteOwners:{},occupationKeys:[],topicBoxes:{},stubs:[],preserveFilledObsolete:{}};function v2221FocusedScope(e,cfg={}){return v222Scope(e,cfg)&&(cfg.namespaceNumber===0||d(cfg,e))&&!cfg.pageRedirect&&!cfg.pageDisambiguation}function v2221FocusedOwner(e){const t=v2221InfoboxRead(e);if(!t)return null;const n=U[a(t.title)],r=Cr.nativePins?.['Predefinição:'+t.title];if(n&&v2221InfoboxTitle(n.title)===t.title||r&&v2221InfoboxPin(r)||Object.hasOwn(v23NativeFieldPins,t.title)||t.title==='Info/Cientista'||v23ForeignBoxRows.has(t.title)||V24_NATIVE_FIELD_MAP.has(t.title)||V24_DUPLICATES.has(t.title)||V24_BIO_NATIVE.has(t.title))return{title:t.title,parsed:t,profile:n};return null}function v2221FocusedNodes(e,cfg={}){if(!v2221FocusedScope(e,cfg))return[];const t=v222Protected(e),n=O(e).refs;return b(t.view).nodes.filter(e=>e.size===2&&!n.some(t=>t.start<=e.start&&e.end<=t.end)).sort((e,t)=>e.start-t.start||t.end-e.end)}function v2221FocusedInfoboxSpacingValue(e){const t=v2221InfoboxTrim(e);if(!t)return'';return/^[ \t]*\r?\n/.test(e)?e.replace(/[ \t\r\n]+$/,''):' '+t}function v2221FocusedValueView(e,t=false){const n=/^[ \t\r\n]*/.exec(e)[0].length;const r=' '.repeat(n)+v222Protected(e.slice(n)).view;return t?s(r,z(r)):r}function v2221FocusedInfoboxFormat(e,cfg={}){if(cfg.infoboxes===false||cfg.infoboxAlignment===false||cfg.alignInfoboxParameters===false||cfg.automaticFieldSyntax===false)return null;const t=v2221FocusedOwner(e);if(!t)return null;const n=t.parsed.fields;if(!n.length||n.some(e=>e.positional)||new Set(n.map(e=>e.key)).size!==n.length)return null;const r=Math.max(22,...n.map(e=>Array.from(e.key).length+1));if(r>80)return null;const o=e.includes('\r\n')?'\r\n':'\n';let i=0;const a=n.map(t=>{const n='|'+t.key+' '.repeat(r-Array.from(t.key).length)+'='+v2221FocusedInfoboxSpacingValue(t.value)+o;if(e.slice(t.start-1,t.end).replace(/\r?\n[ \t]*$/,'')!==n.replace(/\r?\n$/,''))i++;return n});const s="\u007b\u007b"+t.parsed.literal+o+a.join('')+'}}';if(s===e)return null;if(!/\r?\n[ \t]*\}\}$/.test(e))i++;return{text:s,count:Math.max(1,i)}}function v2221FocusedBiographyConflict(e,cfg={}){if(cfg.v2221KnownNonhumanSubject===true)return true;if(typeof e!=='string')return false;const t=v222InferenceOpening(e);return/^(?:é|foi|era|são|foram)[ \t]+(?:um|uma|uns|umas|o|a)?[ \t]*(?:(?:modelo|tipo|família|familia|sistema)[ \t]+de[ \t]+)?(?:radar(?:es)?|equipamento(?:s)?|dispositivo(?:s)?|satélite(?:s)?|míssil|mísseis|foguete(?:s)?|sonda espacial|helicóptero(?:s)?|aeronave(?:s)?|navio(?:s)?|software|programa de computador|linguagem de programação|empresa|organização|banda|grupo étnico|povo|etnia|personagem fictíci[oa]|cavalo|cão|animal|planta)(?=[ \t.,;:!?]|$)/iu.test(t)}function v2221FocusedAlbumConflict(e){const t=v222InferenceOpening(e);return/^(?:é|foi|era|são|foram)[ \t]+(?:(?:um|uma|o|a)[ \t]+)?(?:álbum|album)[ \t]+(?:fotográfic[oa]|de[ \t]+(?:fotografias|fotos|figurinhas|cromos|banda desenhada|histórias em quadrinhos))(?=[ \t.,;:!?]|$)/iu.test(t)}function v2221FocusedPersonOwner(e){if(!e||typeof e.raw!=='string')return false;const t=v2221FocusedOwner(e.raw);return!!t&&(Cr.personOwners||[]).some(e=>e.owner===t.title&&v2221InfoboxPin(e.native))}function v2221FocusedOccupation(e){const t=v2221FocusedValueView(e),r=[],o=O(e).refs;for(const e of t.matchAll(/\[\[([^\[\]|{}\r\n]+)\|([^\[\]{}\r\n]+)\]\]/g)){if(o.some(t=>t.start<=e.index&&e.index<t.end))continue;const t=e[2],n=t[0]?.toLocaleLowerCase('pt')+t.slice(1);if(!t||n===t||!ut.has(Le(t)))continue;const i=e.index+2+e[1].length+1;r.push({start:i,end:i+t.length,text:n,count:1})}return{text:n(e,r),count:r.length}}function v2221FocusedImdbRetained(e,t){const n=v2221InfoboxTrim(e),r=/^(?:tt)?(\d{7,9})$/.exec(n);if(!r)return null;const o='tt'+r[1],i=v222InferenceView(t);for(const e of i.matchAll(/\[https?:\/\/(?:www\.)?imdb\.com\/title\/(tt\d{7,9})(?:\/|(?=[ ?#\]]))[^\]\r\n]*\]/g))if(e[1]===o&&v222InferenceTop(t,e.index))return{start:e.index,end:e.index+e[0].length,text:t.slice(e.index,e.index+e[0].length),identifier:o};return null}function v2221FocusedInfoboxTransform(e,t,cfg={},r=0){if(r>12)return null;const additional=v24BioNativeBox(e,t,cfg);if(additional)return additional;const migrated=v23ForeignBoxRead(e,cfg);if(migrated)return migrated;const o=v2221FocusedOwner(e);if(!o)return null;if(cfg.automaticParameterNames!==false&&cfg.multilingual!==false)for(const i of Cr.literalNameRedirects||[]){if(o.title!==i.owner||!v2221InfoboxPin(i.nativeAlias)||!v2221InfoboxPin(i.targetNative)||o.parsed.fields.length!==1)continue;const a=o.parsed.fields[0],s=v2221InfoboxTrim(a.value);if(a.positional||a.key!==i.sourceKey||a.value.length>1024||!v2221InfoboxLiteralNonempty(a.value)||/[\u0000-\u001f\u007f-\u009f\u00a0\u1680\u2000-\u200f\u2028-\u202f\u205f-\u206f\u3000\ufeff\uE000-\uF8FF]/u.test(s))continue;const l=n(e,[{start:o.parsed.headerStart,end:o.parsed.headerEnd,text:i.targetOwner},{start:a.keyStart,end:a.keyEnd,text:i.targetKey}]),c=v2221FocusedInfoboxTransform(l,t,cfg,r+1);return{text:c?.text||l,count:2+(c?.count||0)}}const i=o.parsed.fields,s=[];let l=0;const add=(t,n,r,o,i,a=1)=>{if(e.slice(t,n)!==r){s.push({start:t,end:n,text:r,kind:o,proof:i});l+=a}};if(cfg.automaticParameterNames!==false&&cfg.multilingual!==false){for(const e of v2239FocusedKeyRules(o.title,i,Cr.keyRules||[])){if(o.title!==e.owner||!v2221InfoboxPin(e.native))continue;const n=i.filter(t=>!t.positional&&t.key===e.source);if(n.length!==1||i.some(t=>t!==n[0]&&e.conflicts.includes(t.key)))continue;if(e.literalNonempty&&!v2221InfoboxLiteralNonempty(n[0].value))continue;const r=n[0];if(!v2222InfoboxLegacyMapAllowed(t,{name:o.title,fields:i},{from:r.key,to:e.target},cfg))continue;add(r.keyStart,r.keyEnd,e.target,'typed-native-field',{owner:o.title,sourceKey:r.key,targetKey:e.target,native:e.native})}if((Cr.genericLabelOwners||[]).includes(o.title))for(const e of i){const t=/^rotulo([1-9]\d*)$/.exec(e.key);if(!t||Number(t[1])>Cr.genericLabelMaxIndex||i.filter(t=>t.key===e.key).length!==1)continue;const n='rótulo'+t[1];if(i.some(e=>e.key===n))continue;add(e.keyStart,e.keyEnd,n,'typed-generic-label',{owner:o.title,sourceKey:e.key,targetKey:n})}}const u=Cr.preserveFilledObsolete?.[o.title]||[];for(const s of i){if(s.positional||i.filter(e=>e.key===s.key).length!==1)continue;if(u.includes(s.key)){const e=!v2221InfoboxTrim(s.value),n=!e&&o.title==='Info/Filme'?v2221FocusedImdbRetained(s.value,t):null;if(e||n)add(s.start-1,s.end,'','obsolete-native-field-with-preservation',{owner:o.title,sourceKey:s.key,retained:n});continue}let l=s.value,f=0;if(cfg.automaticBiographyFields!==false&&(Cr.occupationKeys||[]).includes(s.key)&&o.profile?.accepted.includes(s.key)&&!(o.profile.ignored||[]).includes(s.key)&&c({name:a(o.title),raw:e})){const e=v2221FocusedOccupation(l);l=e.text;f+=e.count}if(cfg.automaticInfoboxValues!==false&&(Cr.websiteOwners?.[o.title]||[]).includes(s.key)){const e=ft(l);if(e){l=l.slice(0,e.start)+e.text+l.slice(e.end);f++}}const d=b(v2221FocusedValueView(l)).nodes.filter(e=>e.size===2&&!O(l).refs.some(t=>t.start<=e.start&&e.end<=t.end)),v=[];for(const e of d){if(d.some(t=>t!==e&&t.start<e.start&&e.end<t.end))continue;const n=v2221FocusedInfoboxTransform(l.slice(e.start,e.end),t,cfg,r+1);if(n){v.push({start:e.start,end:e.end,text:n.text});f+=n.count}}if(v.length)l=n(l,v);if(l!==s.value)add(s.valueStart,s.valueEnd,l,'typed-native-value',{owner:o.title,key:s.key},f||1)}let f=n(e,s);const d=v2221FocusedInfoboxFormat(f,cfg);if(d){f=d.text;l+=d.count}return f===e?null:{text:f,count:Math.max(1,l)}}function v2221FocusedInfoboxPlan(e,cfg={}){const t=[];if(!v2221FocusedScope(e,cfg)||cfg.infoboxes===false)return v222EditsPlan(e,t);const n=v2221FocusedNodes(e,cfg),r=n.filter(t=>v2221FocusedOwner(e.slice(t.start,t.end)));for(const n of r){if(t.some(e=>e.start<=n.start&&n.end<=e.end))continue;if(r.some(e=>e.start<n.start&&n.end<e.end))continue;const o=e.slice(n.start,n.end),i=v2221FocusedInfoboxTransform(o,e,cfg);const split=v24InfoboxFollowingLead(e,n,cfg);if(i||split)t.push({start:n.start,end:split?.end??n.end,text:(i?.text??o)+(split?.separator??''),count:(i?.count??0)+Number(!!split),kind:'focused-native-infobox',proof:{owner:v2221InfoboxRead(o)?.title,sourceHash:f(o)}})}return v222EditsPlan(e,t)}function v2221FocusedInfoboxProof(e,t,n,cfg={}){return v222PlanProof(e,t,n,cfg,v2221FocusedInfoboxPlan)}function v2221FocusedPortalCandidates(e,cfg={}){if((!v222InferenceScope(e,cfg)&&!v23DraftPortalScope(e,cfg))||cfg.portals===false||cfg.endMatter===false||cfg.automaticTopicPortals===false)return[];const t=v2221FocusedNodes(e,cfg),n=e.search(/^==/m),r=t.filter(r=>!t.some(e=>e.start<r.start&&r.end<e.end)&&v222InferenceTop(e,r.start)&&(n<0||r.start<n)),o=r.map(t=>({node:t,raw:e.slice(t.start,t.end),owner:v2221FocusedOwner(e.slice(t.start,t.end))})).filter(e=>e.owner&&dt(e.raw));const i=v2238PortalEvidence(e,cfg,r).concat(v24PortalCandidates(e,cfg));if(o.length===1){const t=o[0],n=t.owner.title;if(!v2221FocusedBiographyConflict(e,cfg)&&!(n==='Info/Álbum'&&v2221FocusedAlbumConflict(e)))for(const e of Cr.topicBoxes?.[n]||[])i.push({portal:e,kind:'native-box-theme',owner:n});if(n==='Info/Filme')for(const e of t.owner.parsed.fields.filter(e=>(Cr.filmCountryKeys||[]).includes(e.key)&&e.value.trim())){if(t.owner.parsed.fields.filter(t=>t.key===e.key).length!==1)continue;for(const t of vt(e.value,true))i.push({portal:t,kind:'native-film-production-country',owner:n,field:e.key})}}const a=t.filter(n=>!t.some(e=>e.start<n.start&&n.end<e.end)&&v222InferenceTop(e,n.start)),s=a.map(t=>({node:t,parsed:v2221InfoboxRead(e.slice(t.start,t.end))})).filter(e=>e.parsed&&/^Esboço(?:-|$)/.test(e.parsed.title));if(s.length===1&&!s[0].parsed.fields.length){const e=v2222FocusedStubRows().find(e=>e.owner===s[0].parsed.title);if(e)i.push({portal:e.portal,kind:'verified-existing-stub-theme',owner:e.owner,native:{revision:e.revision,sha256:e.sha256}})}const l=new Set;return i.filter(t=>{const n=v222InferencePortalIdentity(t.portal);if(n.startsWith('unverified:')||l.has(n)||!v222InferencePortalAvailable(e,cfg,n))return false;l.add(n);return true})}function v2221FocusedPortalRequests(e,cfg={}){return v2221FocusedPortalCandidates(e,{...cfg,v2212PortalProofRequired:false}).map(e=>e.portal)}function v2221FocusedPortalsPlan(e,cfg={}){const t=[],n=v2221FocusedPortalCandidates(e,cfg);if(!n.length)return v222EditsPlan(e,t);const r=v222InferenceView(e),o=b(r).nodes.filter(t=>t.size===2&&v222InferenceTop(e,t.start)),i=o.map(t=>({node:t,raw:e.slice(t.start,t.end)})).filter(e=>['Portal','Portal2','Portal3'].includes(v2221InfoboxRead(e.raw)?.title));const a=new Set;let s=null;for(const t of i){const n=J(t.raw);if(n.unsafe)return v222EditsPlan(e,[]);const r=[...n.slots].sort((e,t)=>e[0]-t[0]).map(([,e])=>e.value.trim());if(r.some(e=>!e||/[{}<>\r\n]/.test(e)))return v222EditsPlan(e,[]);for(const e of r)a.add(v222InferencePortalIdentity(e));if(!s)s={...t,args:r}}const l=i.flatMap(e=>[...J(e.raw).slots.values()].map(e=>e.value.trim()));const c=n.filter(e=>!a.has(v222InferencePortalIdentity(e.portal))&&!v222InferenceCountryCovered(e.portal,l.concat(n.map(e=>e.portal)),l));if(!c.length)return v222EditsPlan(e,[]);if(s){const e=c.slice(0,Math.max(0,10-s.args.length));if(e.length)t.push({start:s.node.start,end:s.node.end,text:"\u007b\u007bPortal3|"+s.args.concat(e.map(e=>e.portal)).join('|')+'}}',count:e.length,kind:'focused-verified-portals',proof:e})}else{const n=v222InferenceFooterPoint(e,v222InferenceCategories(e));if(n===null||!v222InferenceTop(e,n))return v222EditsPlan(e,[]);const r=e.slice(0,n),o=e.slice(n),i=!o.trim(),a=!r?'':/\r?\n[ \t]*\r?\n$/.test(r)?'':/\r?\n$/.test(r)?'\n':'\n\n',s=i?'\n':/^\r?\n[ \t]*\r?\n/.test(o)?'':/^\r?\n/.test(o)?'\n':'\n\n';t.push({start:n,end:i?e.length:n,text:a+"\u007b\u007bPortal3|"+c.map(e=>e.portal).join('|')+'}}'+s,count:c.length,kind:'focused-verified-portals',proof:c})}return v222EditsPlan(e,t)}function v2221FocusedPortalsProof(e,t,n,cfg={}){return v222PlanProof(e,t,n,cfg,v2221FocusedPortalsPlan)}function v2221FocusedReferenceRedirect(e,t,n,r=Cr.nativeReferenceRedirects||[]){if(!['Info/Cientista','Info/Escritor'].includes(e)||t?.title!=='Predefinição:Info/Biografia'||!Array.isArray(r)||!(Cr.nativeReferenceConsumers||[]).some(e=>e.owner==='Info/Biografia'&&e.key===n&&v2221InfoboxSamePin(e.native,t)))return null;const o=r.filter(t=>t?.source?.title==='Predefinição:'+e);if(o.length!==1)return null;const i=o[0],a=Cr.nativeReferenceRedirectPins?.[i.source.title],s=Cr.nativePins?.[t.title];if(i.status!=='verified'||i.sourceText!=='#REDIRECIONAMENTO [[Predefinição:Info/Biografia]]'||i.target?.title!==t.title||!v2221InfoboxSamePin(i.source,a)||!v2221InfoboxSamePin(i.target,s)||!v2221InfoboxSamePin(i.target,t)||!Array.isArray(i.keys)||new Set(i.keys).size!==i.keys.length||!i.keys.includes(n)||!i.keys.every(e=>(Cr.nativeReferenceConsumers||[]).some(n=>n.owner==='Info/Biografia'&&n.key===e&&v2221InfoboxSamePin(n.native,t)))||!Array.isArray(i.chain)||i.chain.length!==1||i.chain[0]!==t.title)return null;return JSON.parse(JSON.stringify(i))}function v2221FocusedBranchTruth(e){const t={state:'unknown',literal:null};if(typeof e!=='string'||/[\u0000-\u0008\u000e-\u001f\u007f]/.test(e))return t;const n=[];let r=0;for(let o=e.indexOf('\x3c!--');o>=0;o=e.indexOf('\x3c!--',r)){const i=e.indexOf('--\x3e',o+4);if(i<0)return t;n.push(e.slice(r,o));r=i+3}n.push(e.slice(r));const o=n.join('');const i=[];let a=false,l=false;for(let e=0;e<o.length;){if(o.startsWith('--\x3e',e))return t;const n=v2221InfoboxTagAt(o,e);if(n){if(n.invalid||n.close)return t;const r=n.self?n.end:v2221InfoboxExtensionEnd(o,n);if(r===null)return t;if(o.slice(e,r)==='<nowiki/>')l=true;else a=true;i.push({start:e,end:r});e=r;continue}if(o[e]==='<'&&/^<\s*\/?[A-Za-z!]/.test(o.slice(e)))return t;e++}let c=s(o,i);const u=b(c);if(u.unclosed.length)return t;const f=u.nodes.filter(e=>e.depth===0);if(f.length)a=true;c=s(c,f);const d=[...c.matchAll(/__[\p{L}_]+__/gu)].map(e=>({start:e.index,end:e.index+e[0].length}));if(d.length)a=true;c=s(c,d);const v=v2221InfoboxTrim(c),p=v.replace(/[\s\u200b-\u200f\u2060-\u206f\ufeff]/gu,'');if(l||p)return{state:'true',literal:a||l?null:v};if(v||a)return t;return{state:'false',literal:''}}function v2221FocusedReferenceKeyParity(e,t,n=null){const r=n||v2221InfoboxRead(t.raw);if(!r||r.title!==t.name||r.fields.length!==t.fields.length)return false;if(!Array.isArray(e.sourceKeys)||e.aliases&&!Array.isArray(e.aliases)||e.forbiddenNonemptyKeys&&!Array.isArray(e.forbiddenNonemptyKeys))return false;const o=e.reader.conditions||{};if(o.absentKeys&&!Array.isArray(o.absentKeys)||o.emptyOrAbsentKeys&&!Array.isArray(o.emptyOrAbsentKeys))return false;const i=new Set([e.key,...e.sourceKeys,...e.aliases||[],...e.forbiddenNonemptyKeys||[],...o.absentKeys||[],...o.emptyOrAbsentKeys||[]]);for(const e of['anyNonempty','selectedNonempty','firstNonempty']){if(o[e]&&!Array.isArray(o[e]))return false;for(const t of o[e]||[])if(Array.isArray(t))for(const e of t)i.add(e)}if(o.literalEqualsOrAbsent&&!Array.isArray(o.literalEqualsOrAbsent))return false;for(const e of o.literalEqualsOrAbsent||[])if(e&&typeof e.key==='string')i.add(e.key);return r.fields.every((e,n)=>e.key===t.fields[n].key||!i.has(e.key)&&!i.has(t.fields[n].key))}function v2221FocusedReferenceConsumer(e,t,n=null,r=null){const o=['direct-visible-infobox-data-text','direct-visible-table-cell-text','direct-visible-native-text','conditional-visible-native-text','nested-visible-native-text','native-caption-reference-registration','native-number-reference-text','native-selector-reference-text'];if(!e||!o.includes(e.role)||e.reader?.literalDefaultRefs!==true||!['first','first-present','first-nonempty','independent'].includes(e.reader.priority)||!v2221InfoboxPin(e.native)||e.native.title!=='Predefinição:'+e.owner)return false;if(e.sourceOwners&&(!Array.isArray(e.sourceOwners)||!e.sourceOwners.length||!e.sourceOwners.includes(t.name)||e.sourceOwners.some(t=>typeof t!=='string'||t!==e.owner&&!v2221FocusedReferenceRedirect(t,e.native,e.key))))return false;const i=e.reader.conditions||{},keys=e=>Array.isArray(i[e])&&i[e].every(e=>typeof e==='string'&&e.length),values=e=>t.fields.filter(t=>t.key===e),truth=e=>{const t=values(e);return t.length===1?v2221FocusedBranchTruth(t[0].value).state:t.length?'unknown':'false'};if(Object.keys(i).some(e=>!['absentKeys','emptyOrAbsentKeys','anyNonempty','selectedNonempty','firstNonempty','literalEqualsOrAbsent'].includes(e))||!v2221FocusedReferenceKeyParity(e,t,r))return false;if(i.absentKeys&&(!keys('absentKeys')||i.absentKeys.some(e=>values(e).length)))return false;if(i.emptyOrAbsentKeys&&(!keys('emptyOrAbsentKeys')||i.emptyOrAbsentKeys.some(e=>truth(e)!=='false')))return false;if(i.anyNonempty&&(!Array.isArray(i.anyNonempty)||i.anyNonempty.some(e=>!Array.isArray(e)||!e.length||e.some(e=>typeof e!=='string')||!e.some(e=>truth(e)==='true'))))return false;if(i.selectedNonempty&&(!Array.isArray(i.selectedNonempty)||i.selectedNonempty.some(e=>{if(!Array.isArray(e)||!e.length||e.some(e=>typeof e!=='string'))return true;const t=e.find(e=>values(e).length);return t===undefined||truth(t)!=='true'})))return false;if(i.firstNonempty&&(!Array.isArray(i.firstNonempty)||i.firstNonempty.some(e=>{if(!Array.isArray(e)||!e.length||e.some(e=>typeof e!=='string'))return true;for(const t of e){const e=truth(t);if(e==='unknown')return true;if(e==='true')return false}return true})))return false;if(i.literalEqualsOrAbsent&&(!Array.isArray(i.literalEqualsOrAbsent)||i.literalEqualsOrAbsent.some(e=>!e||typeof e.key!=='string'||!Array.isArray(e.values)||e.values.some(e=>typeof e!=='string')||values(e.key).some(t=>{const n=v2221FocusedBranchTruth(t.value).literal;return n===null||!e.values.includes(n)}))))return false;if(e.role==='native-caption-reference-registration'){const t=e.reader.registrationProof,n=Cr.nativeReferenceDependencyPins||{};if(!t||t.kind!=='native-caption-argument-expansion'||!/^[a-f0-9]{64}$/.test(t.nativePairSha256)||!Array.isArray(t.dependencies)||!t.dependencies.length||t.dependencies.some(e=>!v2221InfoboxPin({title:e,...n[e]})))return false}if(['native-number-reference-text','native-selector-reference-text'].includes(e.role)){const t=e.reader.valueProof,n=Cr.nativeReferenceDependencyPins||{},r=e.role==='native-number-reference-text'?'native-integer-reference-format':'native-selector-literal-fallback';if(!t||t.kind!==r||!/^[a-f0-9]{64}$/.test(t.nativePairSha256)||!Array.isArray(t.dependencies)||!t.dependencies.length||t.dependencies.some(e=>!v2221InfoboxPin({title:e,...n[e]})))return false}if(e.reader.branchProof){const t=e.reader.branchProof,n=Cr.nativeReferenceDependencyPins||{};if(t.kind!=='native-explicit-version-branches'||!/^[a-f0-9]{64}$/.test(t.nativePairSha256)||!Array.isArray(t.dependencies)||!t.dependencies.length||t.dependencies.some(e=>!v2221InfoboxPin({title:e,...n[e]})))return false}if(n){const r=O(n.value),o=s(v2221FocusedValueView(n.value),r.refs).replace(/<br[ \t]*\/?[ \t]*>/gi,'');if(!o.trim()||t.fields.some(t=>t.key===e.key&&t.key!==n.key&&!/^[ \t\r\n]*$/.test(t.value)))return false}if(n&&e.role==='native-number-reference-text'){const e=O(n.value),t=s(n.value,e.refs).trim();if(!/^\d+$/.test(t))return false}return true}function v2221FocusedCaptionKeyRepair(e,cfg,n,r,o){if(!v2221FocusedScope(e,cfg)||cfg.namespaceNumber!==0||!pt(n)||!o?.value||!/<ref\b/i.test(o.value))return false;const i=(Cr.nativeReferenceConsumers||[]).filter(e=>e.role==='native-caption-reference-registration'&&e.owner===n.name&&e.key===r.to&&e.sourceKeys.includes(r.from));if(i.length!==1||!v2221FocusedReferenceConsumer(i[0],n,o)||(i[0].aliases||[]).some(e=>e!==o.key&&e!==r.to&&n.fields.some(t=>t.key===e&&t.value.trim())))return false;const a=O(o.value);if(!a.refs.length||a.unclosed.length||a.empties.length||a.helpers.length||a.refs.some(e=>!e.valid||!e.attrs||e.typo||e.container||e.group!==''))return false;const l=t(o.value);for(const e of a.refs)if(e.body!==null&&(!e.close||!mt(o.value,e.end-e.close.raw.length-e.body.length,e.close.start,l)))return false;const c=s(v2221FocusedValueView(o.value),a.refs).replace(/<br[ \t]*\/?[ \t]*>/gi,'');if(/[{}<>]/.test(c)||!c.trim())return false;for(const e of n.fields)if(e!==o&&/\{\{|<ref\b|<references\b/i.test(e.value))return false;return true}function v2221FocusedNativeMapping(e,cfg,t,n){if(t.name!=='Info/Futebolista'||!['nascimentocidade','cidade_morte'].includes(n.from)||!['nascimento_cidade','morte_cidade'].includes(n.to)||!v2221FocusedScope(e,cfg)||cfg.namespaceNumber!==0)return n;const r=(Cr.nativeReferenceConsumers||[]).filter(e=>e.owner===t.name&&e.key===n.to&&e.sourceKeys.includes(n.from)),o=t.fields.find(e=>e.key===n.from);if(r.length!==1||!o||!/<ref\b/i.test(o.value)||!v2221FocusedReferenceConsumer(r[0],t,o))return n;return{...n,aliases:r[0].aliases}}function v2221FocusedReferenceActivation(e,cfg={}){if(!v2221FocusedScope(e,cfg)||e.length>524288||cfg.namespaceNumber!==0||cfg.infoboxes===false||cfg.references===false||cfg.automaticReferenceRepairs===false||cfg.automaticBiographyFields===false||cfg.automaticParameterNames===false||cfg.endMatter!==true||!/<ref\b/i.test(e))return null;const o=Cr.nativeReferenceConsumers||[];if(!o.some(t=>t.sourceKeys.some(t=>e.includes(t))))return null;const i=gt(e);if(!i||!pt(i))return null;const a=v2221InfoboxRead(i.raw);if(!a||a.title!==i.name)return null;const l=o.filter(e=>(e.owner===i.name||v2221FocusedReferenceRedirect(i.name,e.native,e.key))&&v2221FocusedReferenceConsumer(e,i,null,a));if(!l.length)return null;const c=ht(e,cfg),u=c.stages?.findIndex(e=>e.name==='native-field-mappings')??-1,d=c.stages?.[u];if(!d||!yt(e,c.text,c,cfg))return null;const v=c.stages.slice(0,u),p=[];if(v.length){if(v.length!==1||v[0].name!=='infobox-prose-boundary'||v[0].source!==e||v[0].edits.length!==1)return null;const t=v[0].edits[0];if(t.ruleId!=='v221InfoboxProseBoundary'||t.proof.owner!==i.name||t.start!==i.node.end||t.end!==t.start||t.text!=='\n')return null;p.push(t)}if(d.source!==n(e,p))return null;const m=[],g=[];for(const e of d.edits){if(e.ruleId!=='v221InfoboxField')continue;const t=l.find(t=>t.key===e.proof.to&&t.sourceKeys.includes(e.proof.from));if(!t)continue;const n=i.fields.find(t=>t.key===e.proof.from);if(!n||n.value!==e.proof.value||!/<ref\b/i.test(n.value))continue;if(!v2221FocusedReferenceConsumer(t,i,n,a))continue;if((t.forbiddenNonemptyKeys||[]).some(e=>i.fields.some(t=>t.key===e&&t.value.trim())))continue;if((t.aliases||[]).some(t=>t!==e.proof.to&&t!==n.key&&i.fields.some(e=>e.key===t&&e.value.trim())))continue;const r=O(n.value);if(!r.refs.length||r.unclosed.length||r.empties.length||r.helpers.length||r.refs.some(e=>!e.valid||!e.attrs||e.typo||e.container||e.group!==''))continue;const o=s(v2221FocusedValueView(n.value),r.refs).replace(/<br[ \t]*\/?[ \t]*>/gi,'');if(/[{}<>]/.test(o))continue;const c=t.owner===i.name?null:v2221FocusedReferenceRedirect(i.name,t.native,t.key);if(t.owner!==i.name&&!c)continue;m.push(e);g.push({from:n.key,to:t.key,valueHash:f(n.value),native:{title:t.native.title,revision:t.native.revision,sha256:t.native.sha256},reader:t.reader.path,consumption:{role:t.role,conditions:t.reader.conditions||{}},...c?{redirect:c}:{}})}if(!m.length)return null;for(const e of d.edits){if(e.ruleId!=='v221InfoboxEmptyDestination'||!m.some(t=>t.proof.owner===e.proof.owner&&t.proof.to===e.proof.destination))continue;if(typeof e.proof.value!=='string'||!/^[ \t\r\n]*$/.test(e.proof.value))return null;m.push(e)}if(m.some(e=>e.start<i.node.start+2||e.end>i.node.end-2))return null;m.push(...p);m.sort((e,t)=>e.start-t.start||e.end-t.end);if(m.some((e,t)=>t&&e.start<m[t-1].end))return null;const h=n(e,m),y=gt(h);if(!y||y.name!==i.name||!pt(y))return null;const b=O(h),C=O(e);if(!b.refs.length||b.unclosed.length||b.empties.length||b.helpers.length||xe(b.view).length)return null;if(!b.refs.some(e=>e.body!==null&&e.body.trim()))return null;for(const e of g){const t=y.fields.filter(t=>t.key===e.to);if(t.length!==1||f(t[0].value)!==e.valueHash)return null}for(const e of b.refs){if(!e.attrs||e.typo||e.container||e.group!=='')return null;const t=ce(b.view,e.start);if(!t||[t.html,t.tables,t.links,t.external].some(e=>e.length))return null;const n=y.fields.filter(t=>y.node.start+t.start<=e.start&&e.end<=y.node.start+t.end);if(n.length!==1||!g.some(e=>e.to===n[0].key))return null}const x=t(h),P=[];for(const e of b.refs)if(e.body!==null&&(!e.close||!mt(h,e.end-e.close.raw.length-e.body.length,e.close.start,x)))return null;for(const e of r(b.view).nodes){if(e.start<=y.node.start||e.end>=y.node.end)continue;const t=h.slice(e.start,e.end);if(b.refs.some(t=>t.body!==null&&t.start<e.start&&e.end<t.end))continue;if(!he(t)&&!ye(t))return null;P.push({start:e.start,end:e.end,hash:f(t)})}const inventory=(e,t)=>t.refs.map(t=>e.slice(t.start,t.end));if(JSON.stringify(inventory(e,C))!==JSON.stringify(inventory(h,b)))return null;const k=g[0].native;if(g.some(e=>!v2221InfoboxSamePin(e.native,k)))return null;const w={schema:1,originalSource:e,sourceHash:f(e),mappedHash:f(h),owner:{name:i.name,start:y.node.start,end:y.node.end,native:k},fields:g,ownerInventoryHash:f(JSON.stringify({fields:y.fields.map(e=>[e.key,f(e.value)]),programs:P})),referenceInventoryHash:f(JSON.stringify(inventory(h,b)))};return{source:e,mapped:h,edits:JSON.parse(JSON.stringify(m)),packet:w}}function v2222PreviousFocusedActivatedReferenceAllows(e,cfg={},t=null,n=null){if(typeof e!=='string'||!t||t.schema!==1||typeof t.originalSource!=='string'||t.sourceHash!==f(t.originalSource)||t.mappedHash!==f(e))return false;const r=v2221FocusedReferenceActivation(t.originalSource,cfg);if(!r||r.mapped!==e||JSON.stringify(r.packet)!==JSON.stringify(t))return false;if(n!==null&&(!Number.isSafeInteger(n.start)||!Number.isSafeInteger(n.end)||n.start!==r.packet.owner.start||n.end!==r.packet.owner.end))return false;return true}function v2221FocusedActivatedReferenceAllows(e,cfg={},t=null,n=null){return t?.schema===2?v2222ReferenceInfoboxAllows(e,cfg,t,n):v2222PreviousFocusedActivatedReferenceAllows(e,cfg,t,n)}function v2221FocusedReferencePrerequisitePlan(e,cfg={}){const t=v222EditsPlan(e,[]),n=v2221FocusedReferenceActivation(e,cfg);if(!n)return t;const r=bt(n.mapped,cfg,n.packet);if(!r.edits?.length||!Ct(n.mapped,r.text,r,cfg,n.packet))return t;let o=0,i=e.length,a=r.text.length;while(o<i&&o<a&&e[o]===r.text[o])o++;while(i>o&&a>o&&e[i-1]===r.text[a-1]){i--;a--}const s={start:o,end:i,text:r.text.slice(o,a),count:n.edits.length+r.edits.length,kind:'native-field-reference-prerequisite',proof:{sourceHash:f(e),activation:n.packet,fieldEdits:n.edits,collector:r.edits}};return v222EditsPlan(e,[s])}function v2221FocusedReferencePrerequisiteProof(e,t,n,cfg={}){return v222PlanProof(e,t,n,cfg,v2221FocusedReferencePrerequisitePlan)}function v2221FocusedBiographyInventorySource(e,cfg={}){if(!v2221FocusedScope(e,cfg)||cfg.infoboxes===false||cfg.automaticBiographyFields===false||v2221FocusedBiographyConflict(e,cfg))return e;const t=gt(e);if(!t||!c({name:a(t.name),raw:t.raw}))return e;let r=e;const o=ht(r,cfg),i=o.stages?.find(e=>e.name==='native-field-mappings'&&e.source===r);if(i&&yt(r,o.text,o,cfg)){const e=i.edits.filter(e=>e.ruleId==='v221InfoboxEmptyUnknown'&&e.proof.owner===t.name&&typeof e.proof.value==='string'&&/^[ \t\r\n]*$/.test(e.proof.value));if(e.length)r=n(r,e)}const s=xt(r,cfg);if(s.text!==r&&Pt(r,s.text,s,cfg))r=s.text;return r}function v2221DescriptionPrefixPlan(e,cfg={}){const n=v222EditsPlan(e,[]);if(!v222Scope(e,cfg)||cfg.namespaceNumber!==0||cfg.shortDescriptions!==true||cfg.pageRedirect)return n;const r=kt(e,cfg),o=!!r.unresolved?.length;if(!Number.isSafeInteger(r.end)||r.end<=0||r.end>e.length||o&&r.end>=e.length||!o&&r.end!==e.length)return n;const a=/^(?:[ \t]*\r?\n)*/.exec(e)[0].length;const s=t(e),l=b(s.view).nodes.find(e=>e.start===a&&e.size===2);if(!l||l.end>r.end)return n;const c=e.slice(l.start,l.end),u=i(c),d=ce(s.view,l.start);if(!['descrição curta','descricao curta','short description','shortdescription'].includes(u.name)||u.parts.length!==2||!u.parts[1].trim()||u.parts[1].includes('=')&&!/^[ \t\r\n]*1[ \t]*=/.test(u.parts[1])||/[{}<>]/.test(u.parts[1])||!wt(c)||['templates','html','tables','links','external'].some(e=>d[e]?.length)||se(e).some(e=>e.start<l.end&&l.start<e.end))return n;const v=e.indexOf('\n',l.end),p=v<0?e.length:v;if(e.slice(l.end,p).trim())return n;const m=v<0?p:v+1;if(m>r.end)return n;return v222EditsPlan(e,[{start:l.start,end:m,text:'',count:1,kind:o?'verified-literal-description-before-incomplete-tail':'verified-literal-description-at-start',proof:{ownerHash:f(c),safePrefixEnd:r.end,sourceHash:f(e)}}])}function v2221DescriptionPrefixProof(e,t,n,cfg={}){return v222PlanProof(e,t,n,cfg,v2221DescriptionPrefixPlan)}function v2221ApprovedObsoleteRemovalPlan(e,cfg={}){const n=v222EditsPlan(e,[]);if(!v222Scope(e,cfg)||cfg.pageRedirect||cfg.namespaceNumber!==0&&!d(cfg,e)||!cfg.shortDescriptions&&!cfg.obsoleteTemplates)return n;const r=kt(e,cfg);if(r.unresolved?.length||r.end!==e.length)return n;const o=t(e);if(o.unclosed.length)return n;const i=St(o.view),a=[];for(const t of me(o.view)){const n=e.slice(t.start,t.end);if(v2221ExistingObsoleteOwnerResult(n,cfg)!==''||!wt(n)||Rt(t.start,i,t.start,t.end))continue;const r=e.lastIndexOf('\n',t.start-1)+1,o=e.indexOf('\n',t.end),s=o<0?e.length:o,l=!e.slice(r,t.start).trim()&&!e.slice(t.end,s).trim();a.push({start:l?r:t.start,end:l&&o>=0?s+1:l?s:t.end,text:'',count:1,kind:'existing-approved-obsolete-owner-removal',proof:{sourceHash:f(e),ownerHash:f(n)}})}if(!a.length)return n;const s=v222EditsPlan(e,a);const l=It(e).filter(e=>!a.some(t=>t.start<=e.start&&e.end<=t.end)).map(({kind:e,signature:t})=>({kind:e,signature:t})),c=It(s.text).map(({kind:e,signature:t})=>({kind:e,signature:t}));return JSON.stringify(l)===JSON.stringify(c)?s:n}function v2221ApprovedObsoleteRemovalProof(e,t,n,cfg={}){return v222PlanProof(e,t,n,cfg,v2221ApprovedObsoleteRemovalPlan)}function v2221FocusedPortalMaskCoherent(e,r,o,i){if(typeof e!=='string'||typeof r!=='string'||!Array.isArray(o)||typeof i!=='string')return false;const a=[];let s=0;for(let t=0;t<o.length;t++){const n=o[t];if(!Number.isSafeInteger(n.start)||!Number.isSafeInteger(n.end)||n.start<s||n.start<0||n.end<=n.start||n.end>e.length)return false;a.push({start:n.start,end:n.end,text:i+t+''});s=n.end}if(n(e,a)!==r)return false;const l=b(t(e).view).unclosed,c=b(t(r).view).unclosed;for(const e of c){if(e.size!==2)continue;let t=0;for(const n of a){const r=n.start-t;if(e.start<r)break;if(e.start<r+n.text.length)return false;t+=n.end-n.start-n.text.length}if(!l.some(n=>n.size===2&&n.start===e.start+t))return false}return true}const xr=new Map;const Pr={map:new Map,bytes:0,active:0,waiting:[]};const kr=root.RevisaWikiRulesV222?.infoboxManifest?.sha256;const wr=new Set(Object.keys(root.RevisaWikiRulesV222?.infoboxManifest?.data?.headers||{}));const Sr=new WeakMap;function v2221InfoboxPipelineCatalog(cfg={}){const e=cfg.v2221InfoboxCatalogJson;if(typeof e!=='string'||e.length>1048576)return null;if(xr.has(e))return xr.get(e);let t;try{t=JSON.parse(e);const n=v2221InfoboxCatalogValidate(t);if(!n.valid||n.recordErrors.length||n.nativeAliasErrors.length)return null;const r=new Set(n.records.flatMap(e=>[e.source.title,...e.source.aliases]).map(v2221InfoboxTitle).filter(Boolean));t=v2221InfoboxRegistryPrepare(t);Sr.set(t,r)}catch{return null}xr.set(e,t);while(xr.size>4)xr.delete(xr.keys().next().value);return t}function v2221InfoboxPipelineNodes(e,cfg={}){if(!v222Scope(e,cfg)||cfg.infoboxes===false||cfg.multilingual===false||cfg.automaticParameterNames===false)return[];if(cfg.namespaceNumber!==0&&!d(cfg,e))return[];const t=v222Protected(e),n=O(e).refs;return b(t.view).nodes.filter(e=>e.size===2&&!n.some(t=>t.start<=e.start&&e.end<=t.end)).map(t=>({...t,raw:e.slice(t.start,t.end)})).sort((e,t)=>e.start-t.start||t.end-e.end)}function v2221InfoboxPipelineHeaders(e,cfg={}){return[...new Set(v2221InfoboxPipelineNodes(e,cfg).map(e=>v2221InfoboxRead(e.raw)?.title).filter(Boolean))]}function v2221InfoboxPipelineContext(cfg={},e=false){const t={embedded:e},n=v2221InfoboxOwn(cfg,'v2221InfoboxSourceWiki');if(n!==undefined)t.sourceWiki=n;return t}function v2221InfoboxGoverned(e,cfg={}){const t=v2221InfoboxRead(e);if(!t)return false;const n=v2221InfoboxPipelineCatalog(cfg);return wr.has(t.title)||!!n&&!!Sr.get(n)?.has(t.title)}function v2221InfoboxPipelinePlan(e,cfg={}){const t=[],n=v2221InfoboxPipelineCatalog(cfg);if(!n)return v222EditsPlan(e,t);const r=v2221InfoboxPipelineNodes(e,cfg),o=Sr.get(n),i=v222Protected(e).view;for(const a of r){if(t.some(e=>e.start<=a.start&&a.end<=e.end))continue;if(!v2222InfoboxForeignReferenceGuard(a.raw,e)||!v2222InfoboxForeignStructuralGuard(a.raw,e,cfg))continue;const s=v2221InfoboxRead(a.raw);if(!s||!o?.has(s.title))continue;const l=ce(i,a.start),c=r.some(e=>e!==a&&e.start<a.start&&a.end<e.end)||[l.templates,l.html,l.tables,l.links,l.external].some(e=>e.length>0);let u;const f=v2221InfoboxPipelineContext(cfg,c);try{u=v2221InfoboxMigrate(a.raw,n,f)}catch{continue}if(u.status!=='converted'||!v2221InfoboxProof(a.raw,u.text,u,n,f))continue;t.push({start:a.start,end:a.end,text:u.text,count:u.count,kind:'verified-foreign-infobox',proof:u.proof})}return v222EditsPlan(e,t)}function v2221InfoboxPipelineProof(e,t,n,cfg={}){return v222PlanProof(e,t,n,cfg,v2221InfoboxPipelinePlan)}function v2221InfoboxNetworkDeadline(e,t,n=8e3){let r;const o=new Promise((e,o)=>{r=root.setTimeout(()=>{t?.abort();o(new Error('infobox-catalogue-network-timeout'))},n)});return Promise.race([e,o]).finally(()=>root.clearTimeout(r))}async function v2221InfoboxDigest(e){const t=await root.crypto.subtle.digest('SHA-256',(new TextEncoder).encode(e));return Array.from(new Uint8Array(t),e=>e.toString(16).padStart(2,'0')).join('')}async function v2221InfoboxReadData(e,t,n){if(typeof t!=='string'||!t||typeof n!=='string'||!/^[0-9a-f]{64}$/.test(n))throw new Error('infobox-data-address');const r=v2221InfoboxCanonical([t,n]);e.guard();const o=Pr.map.get(r);if(o){Pr.map.delete(r);Pr.map.set(r,o);return o.data}const i=new root.AbortController;const a={abort:()=>i.abort()};e.preflightRequests||=[];e.preflightRequests.push(a);if(Pr.active>=2)await new Promise(e=>Pr.waiting.push(e));else Pr.active++;try{e.guard();const o='/w/index.php?title='+encodeURIComponent(t)+'&action=raw&ctype=application/json&v='+n;const a=await v2221InfoboxNetworkDeadline(root.fetch(o,{credentials:'omit',signal:i.signal}),i);if(!a.ok)throw new Error('infobox-data-unavailable');const s=a.headers?.get('content-length');if(s&&Number(s)>2097152)throw new Error('infobox-data-size');const l=await v2221InfoboxNetworkDeadline(a.text(),i);if((new TextEncoder).encode(l).length>2097152)throw new Error('infobox-data-size');const c=JSON.parse(l);if(await v2221InfoboxDigest(v2221InfoboxCanonical(c))!==n)throw new Error('infobox-data-digest');e.guard();const u=v2221InfoboxFreeze(c),f=l.length*2;if(f<=8388608){const e=Pr.map.get(r);if(e)Pr.bytes-=e.bytes;Pr.map.set(r,{data:u,bytes:f});Pr.bytes+=f;while(Pr.bytes>8388608||Pr.map.size>16){const e=Pr.map.keys().next().value,t=Pr.map.get(e);Pr.map.delete(e);Pr.bytes-=t.bytes}}return u}finally{e.preflightRequests=e.preflightRequests.filter(e=>e!==a);const t=Pr.waiting.shift();if(t)t();else Pr.active--}}async function v2221PrepareInfoboxEvidence(e,t={}){const cfg={...t};delete cfg.v2221InfoboxCatalogJson;const n=v2221InfoboxPipelineHeaders(e.source,cfg);if(!n.length)return cfg;const r=root.RevisaWikiRulesV222?.infoboxManifest;if(!r||typeof kr!=='string'||typeof root.fetch!=='function'||!root.crypto?.subtle||typeof root.AbortController!=='function')return cfg;const o=root.RevisaWikiConfig||{},i=(o.dataPage||'Usuário:Daniel G Rego/RevisaWiki/Dados.js').replace(/\/Dados\.js$/,'');const a={fetchShard:t=>{if(!/^[A-Za-z0-9_-]+$/.test(t.id))throw new Error('infobox-shard-id');return v2221InfoboxReadData(e,i+'/Infocaixas/'+t.id+'.json',t.sha256)},verifySha256:async(e,t)=>await v2221InfoboxDigest(e)===t};try{const t=await v2221InfoboxPreflight(n,v2221InfoboxOwn(r,'data'),a,{expectedManifestSha256:kr});e.guard();const o=v2221InfoboxCanonical(t.catalog);if(o.length<=1048576)cfg.v2221InfoboxCatalogJson=o}catch{e.guard()}return cfg}const Rr=new WeakMap;function v2221InfoboxManifestValidate(e){const t=[],n=new Map;if(!e||e.schema!==1||typeof e.snapshotId!=='string'||!e.snapshotId||!Array.isArray(e.shards)||!e.headers||typeof e.headers!=='object'||Array.isArray(e.headers)||!Array.isArray(e.nativeAliases))return{valid:false,errors:['manifest-envelope'],byId:n};for(const r of e.shards){if(!r||typeof r.id!=='string'||!r.id||/[\u0000-\u001f\u007f]/.test(r.id)||typeof r.sha256!=='string'||!/^[0-9a-f]{64}$/i.test(r.sha256)){t.push('shard-descriptor');continue}if(n.has(r.id))t.push('duplicate-shard-id');else n.set(r.id,r);if(r.bytes!==undefined&&(!Number.isSafeInteger(r.bytes)||r.bytes<1))t.push('shard-bytes')}for(const[r,o]of Object.entries(e.headers)){if(v2221InfoboxTitle(r)!==r||!Array.isArray(o)||!o.length||new Set(o).size!==o.length||o.some(e=>typeof e!=='string'||!n.has(e)))t.push('header-index')}const r=v2221InfoboxCatalogValidate({schema:1,snapshotId:e.snapshotId,records:[],nativeAliases:e.nativeAliases});if(!r.valid||r.nativeAliasErrors.length)t.push('manifest-native-aliases');return{valid:t.length===0,errors:t,byId:n}}function v2221InfoboxPreflightShard(e,t,n){let r;try{r=v2221InfoboxClone(typeof e==='string'?JSON.parse(e):e)}catch{return{valid:false,reason:'shard-json'}}if(!r||r.schema!==1||r.snapshotId!==n.snapshotId||r.id!==undefined&&r.id!==t.id||!Array.isArray(r.records)||r.nativeAliases!==undefined&&!Array.isArray(r.nativeAliases))return{valid:false,reason:'shard-envelope'};const o=v2221InfoboxCatalogValidate({...r,nativeAliases:r.nativeAliases||[]});if(!o.valid||o.recordErrors.length||o.nativeAliasErrors.length)return{valid:false,reason:'shard-contract'};for(const e of o.records)for(const r of[e.source.title,...e.source.aliases]){const e=v2221InfoboxTitle(r),o=v2221InfoboxOwn(n.headers,e);if(!Array.isArray(o)||!o.includes(t.id))return{valid:false,reason:'shard-index-coverage'}}return{valid:true,data:r,canonical:v2221InfoboxCanonical(r)}}async function v2221InfoboxPreflightFetch(e,t,n,r){let o=Rr.get(n);if(!o){o=new Map;Rr.set(n,o)}const i=v2221InfoboxCanonical([t.snapshotId,e.id,e.sha256]);if(o.has(i)){const n=o.get(i);o.delete(i);o.set(i,n);const r=await n,a=v2221InfoboxPreflightShard(r,e,t);if(!a.valid)throw Error(a.reason);return{data:r,cached:true}}const a=v2221InfoboxOwn(n,'fetchShard'),s=v2221InfoboxOwn(n,'verifySha256');const l=Promise.resolve().then(()=>a(v2221InfoboxFreeze(v2221InfoboxClone(e)))).then(async n=>{const r=v2221InfoboxPreflightShard(n,e,t);if(!r.valid)throw Error(r.reason);if(await s(r.canonical,e.sha256)!==true)throw Error('shard-digest');return v2221InfoboxFreeze(r.data)});o.set(i,l);while(o.size>r)o.delete(o.keys().next().value);try{return{data:await l,cached:false}}catch(e){if(o.get(i)===l)o.delete(i);throw e}}async function v2221InfoboxPreflight(e,t,n,r={}){const o={schema:1,snapshotId:'unavailable',nativeAliases:[],records:[],eligibleTitles:[]},i={status:'unavailable',catalog:o,selectedShards:[],loadedShards:[],cachedShards:[],blockedTitles:[],failures:[]};const a=v2221InfoboxOwn(n,'fetchShard'),s=v2221InfoboxOwn(n,'verifySha256'),l=v2221InfoboxOwn(r,'expectedManifestSha256');if(typeof a!=='function'||typeof s!=='function'||typeof l!=='string'||!/^[0-9a-f]{64}$/i.test(l))return{...i,failures:[{reason:'preflight-adapter-contract'}]};let c;try{c=v2221InfoboxClone(t)}catch{return{...i,failures:[{reason:'manifest-json'}]}}let u=false;try{u=await s(v2221InfoboxCanonical(c),l)===true}catch{}if(!u)return{...i,failures:[{reason:'manifest-digest'}]};const f=v2221InfoboxManifestValidate(c);if(!f.valid)return{...i,failures:f.errors.map(e=>({reason:e}))};if(!Array.isArray(e)||e.some(e=>typeof e!=='string'))return{...i,failures:[{reason:'preflight-headers'}]};const d=[...new Set(e.map(v2221InfoboxTitle).filter(Boolean))],v=[...new Set(d.flatMap(e=>v2221InfoboxOwn(c.headers,e)||[]))];const p=v2221InfoboxOwn(r,'maxCacheEntries'),m=Number.isSafeInteger(p)&&p>=1&&p<=256?p:32;const g=await Promise.all(v.map(async e=>{try{return{id:e,...await v2221InfoboxPreflightFetch(f.byId.get(e),c,n,m)}}catch(t){return{id:e,reason:['shard-json','shard-envelope','shard-contract','shard-index-coverage','shard-digest'].includes(t?.message)?t.message:'shard-unavailable'}}}));const h=new Set(g.filter(e=>e.reason).map(e=>e.id)),y=new Set(d.filter(e=>(v2221InfoboxOwn(c.headers,e)||[]).some(e=>h.has(e))));const b=[],C=c.nativeAliases.slice(),x=new Map,P=new Set;for(const e of g)if(e.data){C.push(...e.data.nativeAliases||[]);for(const t of e.data.records){const e=x.get(t.id),n=v2221InfoboxCanonical(t);if(e===n)continue;if(e!==undefined)P.add(t.id);x.set(t.id,n);b.push(t)}}for(const e of b)if(P.has(e.id))for(const t of[e.source.title,...e.source.aliases]){const e=v2221InfoboxTitle(t);if(d.includes(e))y.add(e)}const k=[...y],w=new Set(b.map(e=>e.id));for(let e=0;e<k.length;e++)for(const t of[...Ir,'pt']){let n='preflight-unavailable:'+e+':'+t;while(w.has(n))n+=':';w.add(n);b.push({id:n,state:'unresolved',...t==='pt'?{mode:'native-repair'}:{},source:{wiki:t,title:k[e],aliases:[]},discovery:{kind:'unavailable-authenticated-shard'}})}const S={schema:1,snapshotId:c.snapshotId,nativeAliases:C,records:b,eligibleTitles:d};return{status:h.size||P.size?'partial':'ready',catalog:S,selectedShards:v,loadedShards:g.filter(e=>e.data).map(e=>e.id),cachedShards:g.filter(e=>e.cached).map(e=>e.id),blockedTitles:k,failures:[...g.filter(e=>e.reason).map(e=>({shardId:e.id,reason:e.reason})),...Array.from(P,e=>({recordId:e,reason:'conflicting-record-id'}))]}}const Ir=new Set(['en','es','fr','de','ca','it']);const Lr=new Set(['template','plantilla','modèle','vorlage','modello','predefinição']);const Ar=new Set('a abbr b bdi bdo big blockquote br caption center cite code col colgroup dd del div dl dt em font h1 h2 h3 h4 h5 h6 hr i ins kbd li mark ol p q rb rp rt ruby s samp small span strike strong sub sup table tbody td th thead tr tt u ul var wbr'.split(' '));const Or=new Set('ref references nowiki pre source syntaxhighlight math chem ce gallery score timeline graph poem imagemap inputbox hiero templatestyles'.split(' '));const Er=new Set('nowiki pre source syntaxhighlight math chem ce gallery score timeline graph imagemap inputbox hiero templatestyles'.split(' '));const Nr=new Set(['child','embed','embedded','embutido','subcaixa','nested']);const Tr=new WeakMap;function v2221InfoboxTrim(e){return e.replace(/^[ \t\r\n]+|[ \t\r\n]+$/g,'')}function v2221InfoboxOwn(e,t){const n=e&&typeof e==='object'?Object.getOwnPropertyDescriptor(e,t):null;return n&&Object.hasOwn(n,'value')?n.value:undefined}function v2221InfoboxClone(e,t=new Set,n=0){if(e===null||typeof e==='string'||typeof e==='boolean')return e;if(typeof e==='number'){if(!Number.isSafeInteger(e))throw Error('non-integer-data');return e}if(!e||typeof e!=='object'||n>64||t.has(e)||Object.getOwnPropertySymbols(e).length)throw Error('non-json-data');const r=Array.isArray(e);if(!r&&Object.prototype.toString.call(e)!=='[object Object]')throw Error('non-json-object');const o=Object.getOwnPropertyDescriptors(e),i=r?[]:Object.create(null);t.add(e);if(r&&(Object.keys(o).length!==e.length+1||Array.from({length:e.length},(e,t)=>String(t)).some(e=>!Object.hasOwn(o,e))))throw Error('non-json-array');for(const e of Object.keys(o)){if(r&&e==='length')continue;const a=o[e];if(!a.enumerable||!Object.hasOwn(a,'value'))throw Error('non-json-property');Object.defineProperty(i,e,{value:v2221InfoboxClone(a.value,t,n+1),enumerable:true,writable:true,configurable:true})}t.delete(e);return i}function v2221InfoboxCanonical(e){if(e===null||typeof e!=='object')return JSON.stringify(e);if(Array.isArray(e))return'['+e.map(v2221InfoboxCanonical).join(',')+']';return"\u007b"+Object.keys(e).sort().map(t=>JSON.stringify(t)+':'+v2221InfoboxCanonical(e[t])).join(',')+'}'}function v2221InfoboxTitle(e){if(typeof e!=='string'||!e||/[{}<>|\u0000-\u001f\u007f]/.test(e))return null;let t=e.normalize('NFC').replace(/_/g,' ').replace(/[ \t\r\n]+/g,' ').replace(/^ +| +$/g,'');const n=t.indexOf(':');if(n>=0&&Lr.has(t.slice(0,n).toLocaleLowerCase('pt')))t=t.slice(n+1).replace(/^ +| +$/g,'');if(!t||t[0]===':'||/^(?:#|subst\s*:|safesubst\s*:)/i.test(t))return null;const r=Array.from(t)[0],o=r.toUpperCase();return Array.from(o).length===1?o+t.slice(r.length):t}function v2221InfoboxTagAt(e,t){if(e[t]!=='<')return null;const n=/^<(\/)?([A-Za-z][A-Za-z0-9:-]*)(?=[\s/>])/.exec(e.slice(t));if(!n)return null;const r=n[2].toLowerCase();if(!Ar.has(r)&&!Or.has(r))return null;let o=null;for(let i=t+n[0].length;i<e.length;i++){const a=e[i];if(o){if(a===o)o=null;continue}if(a==='"'||a==='\''){o=a;continue}if(a==='>')return{name:r,start:t,end:i+1,close:!!n[1],self:/\/\s*>$/.test(e.slice(t,i+1))||['br','hr','wbr','col'].includes(r)}}return{name:r,start:t,end:e.length,invalid:true}}function v2221InfoboxExtensionEnd(e,t,n=0){if(n>64||t.invalid)return null;if(t.self)return t.end;if(Er.has(t.name)){const n=new RegExp('<\\/'+t.name+'[ \\t\\r\\n]*>','gi');n.lastIndex=t.end;const r=n.exec(e);return r?n.lastIndex:null}for(let r=t.end;r<e.length;){if(e.startsWith('\x3c!--',r)){const t=e.indexOf('--\x3e',r+4);if(t<0)return null;r=t+3;continue}const o=v2221InfoboxTagAt(e,r);if(!o){r++;continue}if(o.invalid)return null;if(o.close&&o.name===t.name)return o.end;if(!o.close&&!o.self&&Or.has(o.name)){if(o.name===t.name)return null;const i=v2221InfoboxExtensionEnd(e,o,n+1);if(i===null)return null;r=i;continue}r=o.end}return null}function v2221InfoboxRead(e){if(typeof e!=='string'||!e.startsWith("\u007b\u007b")||e.startsWith("\u007b\u007b\u007b")||!e.endsWith('}}')||e.length>4194304)return null;const t=e.length-2,n=[],r=[];let o=2,i=null,a=0,s=0;for(let l=2;l<t;){if(e.startsWith('\x3c!--',l)){const n=e.indexOf('--\x3e',l+4);if(n<0||n+3>t)return null;l=n+3;continue}const c=v2221InfoboxTagAt(e,l);if(c){if(c.invalid||c.end>t)return null;if(!c.close&&Or.has(c.name)){const n=v2221InfoboxExtensionEnd(e,c);if(n===null||n>t)return null;l=n;continue}l=c.end;continue}const u=r.at(-1),f=e.slice(l,l+2);if(u&&e.slice(l,l+u)==='}'.repeat(u)){r.pop();l+=u;continue}if(e.slice(l,l+3)==="\u007b\u007b\u007b"){r.push(3);l+=3;continue}if(f==="\u007b\u007b"){r.push(2);l+=2;continue}if(f==='}}')return null;if(f==='[['){a++;l+=2;continue}if(f===']]'){if(!a)return null;a--;l+=2;continue}if(e[l]==='['&&!a&&/^(?:https?:\/\/|ftp:\/\/|mailto:|\/\/)/i.test(e.slice(l+1))){s++;l++;continue}if(e[l]===']'&&!a&&s){s--;l++;continue}if(!r.length&&!a&&e[l]==='|'&&s)return null;if(!r.length&&!a&&!s&&e[l]==='|'){n.push({start:o,end:l,equal:i});o=l+1;i=null;l++;continue}if(!r.length&&!a&&e[l]==='='&&i===null){if(s)return null;i=l}l++}if(r.length||a||s)return null;n.push({start:o,end:t,equal:i});const l=n.shift(),c=e.slice(l.start,l.end),u=v2221InfoboxTrim(c),f=v2221InfoboxTitle(u);if(!f||/<!--|[{}\r\n]/.test(u))return null;const d=l.start+c.indexOf(u),v=[];let p=1;for(const t of n){if(t.equal===null){v.push({...t,key:String(p++),positional:true,value:e.slice(t.start,t.end),valueStart:t.start,valueEnd:t.end,keyStart:t.start,keyEnd:t.start});continue}const n=e.slice(t.start,t.equal),r=v2221InfoboxTrim(n);if(!r||/[{}<>|\[\]\r\n\u0000-\u001f\u007f]/.test(r))return null;const o=t.start+n.indexOf(r);v.push({...t,key:r,positional:false,keyStart:o,keyEnd:o+r.length,valueStart:t.equal+1,valueEnd:t.end,value:e.slice(t.equal+1,t.end)})}return{title:f,literal:u,headerStart:d,headerEnd:d+u.length,fields:v}}function v2221InfoboxPin(e){return!!e&&Number.isSafeInteger(e.revision)&&e.revision>0&&typeof e.sha256==='string'&&/^[0-9a-f]{64}$/i.test(e.sha256)}function v2221InfoboxSamePin(e,t){return v2221InfoboxPin(e)&&v2221InfoboxPin(t)&&e.revision===t.revision&&e.sha256.toLowerCase()===t.sha256.toLowerCase()}function v2221InfoboxReaderComplete(e,t){return!!e&&e.status==='verified'&&e.coverage==='complete'&&e.forwarding==='resolved'&&['absent','resolved'].includes(e.lua)&&v2221InfoboxSamePin(e,t)}function v2221InfoboxRole(e){return typeof e==='string'&&/^[^.\s]+(?:\.[^.\s]+)+$/.test(e)}function v2221InfoboxForeignEvidence(e,t){return Array.isArray(e)&&e.length>0&&e.every(e=>e&&Ir.has(e.wiki)&&v2221InfoboxTitle(e.title)&&v2221InfoboxPin(e)&&typeof e.key==='string'&&e.key&&e.role===t&&e.consumed===true&&e.semantics==='equivalent')}function v2221InfoboxInputEvidence(e,t,n,r){if(!e||e.status!=='verified'||!v2221InfoboxRole(e.role)||e.semantics!=='equivalent')return false;if(e.sourceConsumed===true)return true;const o=t.mode==='native-repair'?t.proof?.nativeRepair:t.mode==='native-wrapper'?t.proof?.nativeWrapper:null;return!!o&&e.sourceConsumed===false&&Array.isArray(o.unconsumedKeys)&&o.unconsumedKeys.includes(n)&&v2221InfoboxForeignEvidence(r,e.role)}function v2221InfoboxRecordErrors(e){if(!e||typeof e!=='object'||Array.isArray(e))return['record-object'];const t=[],bad=e=>t.push(e),n=e.source,r=e.target;if(typeof e.id!=='string'||!e.id)bad('record-id');if(e.mode!==undefined&&!['migration','native-repair','native-wrapper'].includes(e.mode))bad('record-mode');if(!n||!(Ir.has(n.wiki)||n.wiki==='pt'&&['native-repair','native-wrapper'].includes(e.mode))||!v2221InfoboxTitle(n.title)||!Array.isArray(n.aliases)||n.aliases.some(e=>!v2221InfoboxTitle(e)))bad('source-identity');if(['native-repair','native-wrapper'].includes(e.mode)&&n?.wiki!=='pt')bad('native-source');if(!['active','unresolved','unsupported','ambiguous'].includes(e.state))bad('record-state');if(e.state!=='active')return t;if(!v2221InfoboxPin(n))bad('source-pin');if(!r||r.wiki!=='pt'||!v2221InfoboxPin(r)||!v2221InfoboxTitle(r.title)||!Array.isArray(r.accepted)||r.accepted.some(e=>typeof e!=='string'||!e||/[{}<>|=\r\n\u0000-\u001f]/.test(e)))bad('target-contract');const o=e.proof;if(!o||o.kind!=='native-contract'||o.defaults!=='equivalent'||o.suppressions!=='equivalent'||o.aliasPrecedence!=='equivalent'||!['absent','equivalent'].includes(o.dynamic)||!['standalone','equivalent'].includes(o.embedding))bad('record-equivalence');if(e.mode==='native-repair'){const e=o?.nativeRepair,t=e?.nativeReader;if(!v2221InfoboxSamePin(n,r)||v2221InfoboxTitle(n?.title)!==v2221InfoboxTitle(r?.title)||!e||e.status!=='verified'||e.originIndependent!==true||!Array.isArray(e.unconsumedKeys)||!e.unconsumedKeys.length||e.unconsumedKeys.some(e=>typeof e!=='string'||!e)||new Set(e.unconsumedKeys).size!==e.unconsumedKeys.length||!v2221InfoboxReaderComplete(t,n))bad('native-repair-reader')}if(e.mode==='native-wrapper'){const e=o?.nativeWrapper;if(!e||e.status!=='verified'||e.originIndependent!==true||!Array.isArray(e.unconsumedKeys)||e.unconsumedKeys.some(e=>typeof e!=='string'||!e)||new Set(e.unconsumedKeys).size!==e.unconsumedKeys.length||!v2221InfoboxReaderComplete(e.sourceReader,n)||!v2221InfoboxReaderComplete(e.targetReader,r)||v2221InfoboxTitle(n?.title)===v2221InfoboxTitle(r?.title))bad('native-wrapper-readers')}const i=new Set;if(!e.fields||Array.isArray(e.fields)||typeof e.fields!=='object')bad('field-map');else for(const[t,n]of Object.entries(e.fields)){i.add(t);if(!t||/[{}<>|=\r\n\u0000-\u001f]/.test(t)||!n||typeof n!=='object'||Array.isArray(n)||!Array.isArray(r?.accepted)||!r.accepted.includes(n.target))bad('field-target:'+t);const o=n?.evidence;if(!v2221InfoboxInputEvidence(o,e,t,n?.foreignEvidence)||o.targetConsumed!==true)bad('field-evidence:'+t);if(e.mode==='native-repair'&&o?.sourceConsumed===true&&(n.target!==t||n.transform!=='identity'))bad('native-consumed-field:'+t);if(!['identity','literal-map','date-ymd-to-dmy'].includes(n?.transform))bad('field-transform:'+t);if(n?.transform==='literal-map'&&(!n.values||typeof n.values!=='object'||Array.isArray(n.values)||Object.values(n.values).some(e=>typeof e!=='string'||/[{}<>]/.test(e))))bad('literal-map:'+t);if(n?.transform==='date-ymd-to-dmy'){const e=n.transformEvidence;if(!e||e.source!=='gregorian-iso-date'||e.target!=='gregorian-pt-long-date'||e.age!==false||e.categorySideEffects!==false)bad('date-transform-evidence:'+t)}}if(e.compounds!==undefined){if(!Array.isArray(e.compounds))bad('compound-list');else{const t=new Set;for(const n of e.compounds){if(!n||typeof n!=='object'||typeof n.id!=='string'||!n.id||t.has(n.id)){bad('compound-id');continue}t.add(n.id);const o=n.evidence;if(!Array.isArray(r?.accepted)||!r.accepted.includes(n.target)||!o||o.status!=='verified'||!v2221InfoboxRole(o.role)||o.targetConsumed!==true||o.semantics!=='equivalent')bad('compound-target:'+n.id);if(!Array.isArray(n.sources)||n.sources.length<2){bad('compound-sources:'+n.id);continue}const a=new Set;for(const t of n.sources){const r=t?.key;if(typeof r!=='string'||!r||/[{}<>|=\r\n\u0000-\u001f]/.test(r)||i.has(r))bad('compound-source-key:'+n.id);else i.add(r);if(!v2221InfoboxInputEvidence(t?.evidence,e,r,t?.foreignEvidence)||a.has(t?.evidence?.role)||e.mode==='native-repair'&&t?.evidence?.sourceConsumed!==false)bad('compound-source-evidence:'+n.id);a.add(t?.evidence?.role)}if(n.transform==='date-parts-to-dmy'){const e=n.sources.map(e=>e?.component),t=n.transformEvidence;if(e.length!==3||new Set(e).size!==3||!['year','month','day'].every(t=>e.includes(t))||!t||t.calendar!=='gregorian'||t.target!=='gregorian-pt-long-date'||t.partial!=='reject'||t.age!==false||t.categorySideEffects!==false)bad('compound-date-evidence:'+n.id)}else if(n.transform==='join-exact'){const e=n.transformEvidence;if(!e||![' – ',', ',' / ','<br />'].includes(e.separator)||!['preserve','named-margin'].includes(e.whitespace)||e.partial!=='reject'||e.whitespace==='named-margin'&&n.sources.some(e=>e?.evidence?.whitespace!=='trim-equivalent'))bad('compound-join-evidence:'+n.id)}else bad('compound-transform:'+n.id)}}}if(['native-repair','native-wrapper'].includes(e.mode)){const t=[...Object.entries(e.fields||{}).filter(([,e])=>e?.evidence?.sourceConsumed===false).map(([e])=>e),...Array.isArray(e.compounds)?e.compounds.flatMap(e=>Array.isArray(e?.sources)?e.sources.filter(e=>e?.evidence?.sourceConsumed===false).map(e=>e.key):[]):[]],n=(e.mode==='native-repair'?e.proof?.nativeRepair:e.proof?.nativeWrapper)?.unconsumedKeys;if(!Array.isArray(n)||t.length!==n.length||t.some(e=>!n.includes(e)))bad('native-unconsumed-contract')}const a=e.preconditions;if(a!==undefined){if(!a||typeof a!=='object'||Array.isArray(a))bad('preconditions');else{for(const e of['requiredKeys','forbiddenKeys','literalNonemptyKeys','bareFileKeys','literalNonemptyWhenPresentKeys'])if(a[e]!==undefined&&(!Array.isArray(a[e])||a[e].some(e=>typeof e!=='string'||!e)))bad('precondition-'+e);if(a.requiresNonemptyWhenPresent!==undefined&&(!a.requiresNonemptyWhenPresent||typeof a.requiresNonemptyWhenPresent!=='object'||Array.isArray(a.requiresNonemptyWhenPresent)||Object.entries(a.requiresNonemptyWhenPresent).some(([e,t])=>!e||!Array.isArray(t)||!t.length||t.some(e=>typeof e!=='string'||!e))))bad('precondition-requires-nonempty');if(a.mutuallyExclusiveNonempty!==undefined&&(!Array.isArray(a.mutuallyExclusiveNonempty)||a.mutuallyExclusiveNonempty.some(e=>!Array.isArray(e)||e.length<2||new Set(e).size!==e.length||e.some(e=>typeof e!=='string'||!e))))bad('precondition-mutually-exclusive-nonempty');for(const e of['sourceValues','inactiveEmbedValues'])if(a[e]!==undefined&&(!a[e]||typeof a[e]!=='object'||Array.isArray(a[e])||Object.values(a[e]).some(e=>!Array.isArray(e)||e.some(e=>typeof e!=='string'))))bad('precondition-'+e);if(a.positional!==undefined&&!['reject','mapped'].includes(a.positional))bad('precondition-positional')}}return t}function v2221InfoboxCatalogValidate(e){const t={valid:false,errors:[],recordErrors:[],nativeAliasErrors:[],records:[],nativeAliases:[]};if(!e||typeof e!=='object'||v2221InfoboxOwn(e,'schema')!==1||typeof v2221InfoboxOwn(e,'snapshotId')!=='string'||!v2221InfoboxOwn(e,'snapshotId')||!Array.isArray(v2221InfoboxOwn(e,'records'))){t.errors.push('catalog-envelope');return t}const n=v2221InfoboxOwn(e,'eligibleTitles');if(n!==undefined){try{t.eligibleTitles=v2221InfoboxClone(n);if(!Array.isArray(t.eligibleTitles)||t.eligibleTitles.some(e=>typeof e!=='string'||v2221InfoboxTitle(e)!==e))t.errors.push('catalog-title-scope')}catch{t.errors.push('catalog-title-scope')}}t.snapshotId=e.snapshotId;const r=new Set;for(let n=0;n<e.records.length;n++){let o;try{o=v2221InfoboxClone(v2221InfoboxOwn(e.records,String(n)))}catch{t.recordErrors.push({index:n,errors:['non-json-record']});continue}const i=v2221InfoboxRecordErrors(o),a=o?.id;if(r.has(a))i.push('duplicate-record-id');else if(a)r.add(a);if(i.length)t.recordErrors.push({index:n,id:a||null,errors:i,source:o?.source||null});else t.records.push(o)}const o=v2221InfoboxOwn(e,'nativeAliases')||[];if(!Array.isArray(o)){t.errors.push('native-alias-list');return t}for(let e=0;e<o.length;e++){let n;try{n=v2221InfoboxClone(v2221InfoboxOwn(o,String(e)))}catch{t.nativeAliasErrors.push({index:e,errors:['non-json-native-alias']});continue}if(!v2221InfoboxPin(n)||!v2221InfoboxTitle(n?.title)||!Array.isArray(n?.aliases)||n.aliases.some(e=>!v2221InfoboxTitle(e)))t.nativeAliasErrors.push({index:e,errors:['unproved-native-alias'],source:n||null});else t.nativeAliases.push(n)}t.valid=t.errors.length===0;t.activeRecords=t.records.filter(e=>e.state==='active').length;return t}function v2221InfoboxFreeze(e){if(e&&typeof e==='object'&&!Object.isFrozen(e)){for(const t of Object.keys(e))v2221InfoboxFreeze(e[t]);Object.freeze(e)}return e}function v2221InfoboxRegistryPrepare(e){if(e&&typeof e==='object'&&Tr.has(e))return e;const t=v2221InfoboxCatalogValidate(e),n=new Map,r=new Map,o=new Map,i=new Set;const add=(e,t,n)=>{const r=v2221InfoboxTitle(t);if(r){if(!e.has(r))e.set(r,[]);if(!e.get(r).includes(n))e.get(r).push(n)}};for(const e of t.records)for(const t of[e.source.title,...e.source.aliases])add(n,t,e);for(const e of t.recordErrors)if(e.source)for(const t of[e.source.title,...Array.isArray(e.source.aliases)?e.source.aliases:[]])add(r,t,e);for(const e of t.nativeAliases)for(const t of[e.title,...e.aliases])add(o,t,e);for(const e of t.nativeAliasErrors){const t=e.source;if(t)for(const e of[t.title,...Array.isArray(t.aliases)?t.aliases:[]]){const t=v2221InfoboxTitle(e);if(t)i.add(t)}}v2221InfoboxFreeze(t);const a=Object.freeze({schema:1,kind:'prepared-infobox-registry',snapshotId:t.snapshotId||null,valid:t.valid,activeRecords:t.activeRecords||0});Tr.set(a,{validated:t,index:n,invalid:r,native:o,invalidNative:i});return a}function v2221InfoboxResolveNative(e,t,n){const r=t.validated,o=t.native.get(e.title)||[],i=o[0],a={status:'already-native',reason:'verified-native-identity',candidates:[],parsed:e,native:i};if(o.some(e=>v2221InfoboxTitle(e.title)!==v2221InfoboxTitle(i.title)||!v2221InfoboxSamePin(e,i)))return{status:'invalid-contract',reason:'conflicting-native-owners',candidates:[],parsed:e};if(r.eligibleTitles&&!r.eligibleTitles.includes(e.title))return a;if(t.invalidNative.has(e.title))return{status:'invalid-contract',reason:'unproved-native-identity',candidates:[],parsed:e};const s=t.index.get(e.title)||[],l=s.filter(e=>e.source.wiki==='pt'),c=l.filter(e=>e.state==='active'&&e.mode==='native-wrapper'),u=(t.invalid.get(e.title)||[]).filter(e=>e.source.wiki==='pt');if(c.length){if(u.length||c.some(e=>!v2221InfoboxSamePin(e.source,i)||v2221InfoboxTitle(e.source.title)!==v2221InfoboxTitle(i.title)))return{status:'invalid-contract',reason:'native-wrapper-source-pin',candidates:u.map(e=>e.id),parsed:e};if(l.some(e=>e.state!=='active'))return{status:'unresolved',reason:'native-wrapper-unverified',candidates:l.map(e=>e.id),parsed:e};if(l.some(e=>e.mode==='native-repair'))return{status:'ambiguous',reason:'conflicting-native-strategies',candidates:l.map(e=>e.id),parsed:e};for(const n of c){const r=t.native.get(v2221InfoboxTitle(n.target.title))||[];if(!r.length||r.some(e=>v2221InfoboxTitle(e.title)!==v2221InfoboxTitle(n.target.title)||!v2221InfoboxSamePin(e,n.target)))return{status:'invalid-contract',reason:'native-wrapper-target-pin',candidates:c.map(e=>e.id),parsed:e}}const o=c[0];if(c.some(e=>v2221InfoboxTitle(e.target.title)!==v2221InfoboxTitle(o.target.title)||!v2221InfoboxSamePin(e.target,o.target)))return{status:'ambiguous',reason:'native-wrapper-targets-disagree',candidates:c.map(e=>e.id),parsed:e};const f=n==='pt'?[]:s.filter(e=>Ir.has(e.source.wiki)&&(n===undefined||e.source.wiki===n)),d=(t.invalid.get(e.title)||[]).filter(e=>Ir.has(e.source.wiki)&&(n===undefined||e.source.wiki===n));if(d.length)return{status:'invalid-contract',reason:'matching-invalid-record',candidates:d.map(e=>e.id),parsed:e};if(f.some(e=>e.state!=='active'))return{status:'unresolved',reason:'native-wrapper-foreign-origin-unverified',candidates:f.map(e=>e.id),parsed:e};if(n!==undefined&&n!=='pt'&&!f.length)return a;if(f.some(e=>v2221InfoboxTitle(e.target.title)!==v2221InfoboxTitle(o.target.title)||!v2221InfoboxSamePin(e.target,o.target)))return{status:'ambiguous',reason:'native-wrapper-origin-target-disagreement',candidates:[...c,...f].map(e=>e.id),parsed:e};const v=n===undefined?[...c,...f]:n==='pt'?c:f;return{status:'ready',reason:'verified-native-wrapper-canonicalization',candidates:v.map(e=>e.id),records:v,authorizers:c,parsed:e,snapshotId:r.snapshotId}}const f=l.filter(e=>e.mode==='native-repair'),d=new Set(e.fields.map(e=>e.key));if(!f.some(e=>e.state==='active'&&e.proof.nativeRepair.unconsumedKeys.some(e=>d.has(e))))return a;if(u.length||f.some(e=>e.state==='active'&&(!v2221InfoboxSamePin(e.source,i)||!v2221InfoboxSamePin(e.target,i)||v2221InfoboxTitle(e.target.title)!==v2221InfoboxTitle(i.title))))return{status:'invalid-contract',reason:'native-repair-pin',candidates:u.map(e=>e.id),parsed:e};if(l.some(e=>e.state!=='active'))return{status:'unresolved',reason:'native-repair-unverified',candidates:l.map(e=>e.id),parsed:e};return{status:'ready',reason:'native-unconsumed-key-contract',candidates:f.map(e=>e.id),records:f,parsed:e,snapshotId:r.snapshotId}}function v2221InfoboxResolve(e,t,n={}){const r=v2221InfoboxRead(e);if(!r)return{status:'invalid-input',reason:'not-one-complete-literal-template',candidates:[]};const o=v2221InfoboxRegistryPrepare(t),i=Tr.get(o),a=i.validated;if(!a.valid)return{status:'invalid-catalog',reason:a.errors.join(','),candidates:[]};const s=v2221InfoboxOwn(n,'sourceWiki');if(s!==undefined&&!Ir.has(s)&&s!=='pt')return{status:'invalid-context',reason:'source-wiki',candidates:[]};if(i.native.has(r.title))return v2221InfoboxResolveNative(r,i,s);if(s==='pt')return{status:'invalid-context',reason:'source-wiki',candidates:[],parsed:r};if(a.eligibleTitles&&!a.eligibleTitles.includes(r.title))return{status:'unmapped',reason:'outside-prefetched-title-scope',candidates:[],parsed:r};if(i.invalidNative.has(r.title))return{status:'invalid-contract',reason:'unproved-native-identity',candidates:[],parsed:r};const l=(i.index.get(r.title)||[]).filter(e=>Ir.has(e.source.wiki)&&(s===undefined||e.source.wiki===s));const c=(i.invalid.get(r.title)||[]).filter(e=>e.source.wiki!=='pt'&&(s===undefined||e.source.wiki===s));if(c.length)return{status:'invalid-contract',reason:'matching-invalid-record',candidates:c.map(e=>e.id),parsed:r};if(!l.length)return{status:'unmapped',reason:'no-exact-source-contract',candidates:[],parsed:r};if(l.some(e=>e.state!=='active'))return{status:'unresolved',reason:'matching-unverified-source',candidates:l.map(e=>e.id),parsed:r};return{status:'ready',reason:'source-contracts-found',candidates:l.map(e=>e.id),parsed:r,records:l,snapshotId:a.snapshotId}}function v2221InfoboxValue(e,t,n){if(e.transform==='identity')return{valid:true,value:t};const r=n?'':t.match(/^[ \t\r\n]*/)[0],o=n||r.length===t.length?'':t.match(/[ \t\r\n]*$/)[0],i=n?t:t.slice(r.length,t.length-o.length);if(e.transform==='literal-map')return Object.hasOwn(e.values,i)?{valid:true,value:r+e.values[i]+o}:{valid:false,reason:'unmapped-literal-value'};const a=/^(\d{4})-(\d{2})-(\d{2})$/.exec(i);if(!a)return{valid:false,reason:'non-iso-date'};const s=Number(a[1]),l=Number(a[2]),c=Number(a[3]),u=s%4===0&&(s%100!==0||s%400===0),f=[31,u?29:28,31,30,31,30,31,31,30,31,30,31];if(s<1||l<1||l>12||c<1||c>f[l-1])return{valid:false,reason:'invalid-calendar-date'};const d=['janeiro','fevereiro','março','abril','maio','junho','julho','agosto','setembro','outubro','novembro','dezembro'];return{valid:true,value:r+c+' de '+d[l-1]+' de '+s+o}}function v2221InfoboxCompoundValue(e,t){if(t.some(e=>e.positional))return{valid:false,reason:'compound-positional-input'};if(t.some(e=>!v2221InfoboxTrim(e.value)))return{valid:false,reason:'compound-empty-input'};if(e.transform==='join-exact')return{valid:true,value:t.map(t=>e.transformEvidence.whitespace==='named-margin'?v2221InfoboxTrim(t.value):t.value).join(e.transformEvidence.separator)};const n=Object.create(null);for(let r=0;r<t.length;r++)n[e.sources[r].component]=v2221InfoboxTrim(t[r].value);if(!/^\d{1,4}$/.test(n.year)||!/^\d{1,2}$/.test(n.month)||!/^\d{1,2}$/.test(n.day))return{valid:false,reason:'compound-numeric-date'};const r=v2221InfoboxValue({transform:'date-ymd-to-dmy'},n.year.padStart(4,'0')+'-'+n.month.padStart(2,'0')+'-'+n.day.padStart(2,'0'),false);if(!r.valid)return r;const o=t[0].value,i=o.match(/^[ \t\r\n]*/)[0],a=o.match(/[ \t\r\n]*$/)[0];return{valid:true,value:i+r.value+a}}function v2221InfoboxLiteralNonempty(e){const t=v2221InfoboxTrim(e);return!!t&&!/[{}\[\]<>|\r\n]/.test(t)&&!t.includes('\'\'')&&!/&(?:#(?:x[0-9a-f]+|\d+)|[a-z][a-z0-9]+);/i.test(t)}function v2221InfoboxPreconditions(e,t){const n=t.preconditions||{},r=new Set(e.fields.map(e=>e.key));if((n.requiredKeys||[]).some(e=>!r.has(e)))return{valid:false,reason:'required-source-key'};if((n.forbiddenKeys||[]).some(e=>r.has(e)))return{valid:false,reason:'forbidden-source-key'};for(const t of n.literalNonemptyKeys||[]){const n=e.fields.find(e=>e.key===t);if(!n||!v2221InfoboxLiteralNonempty(n.value))return{valid:false,reason:'literal-nonempty-source-key',key:t}}for(const t of n.literalNonemptyWhenPresentKeys||[]){const n=e.fields.find(e=>e.key===t);if(n&&!v2221InfoboxLiteralNonempty(n.value))return{valid:false,reason:'literal-nonempty-source-key',key:t}}for(const t of n.bareFileKeys||[]){const n=e.fields.find(e=>e.key===t),r=n&&v2221InfoboxTrim(n.value);if(r&&(!v2221InfoboxLiteralNonempty(r)||/[:]/.test(r)||!/\.(?:jpe?g|png|svg|gif|webp|tiff?|pdf|djvu)$/i.test(r)))return{valid:false,reason:'bare-file-source-key',key:t}}for(const[t,r]of Object.entries(n.requiresNonemptyWhenPresent||{})){const n=e.fields.find(e=>e.key===t);if(n&&v2221InfoboxTrim(n.value)&&r.some(t=>!e.fields.some(e=>e.key===t&&v2221InfoboxTrim(e.value))))return{valid:false,reason:'conditionally-required-source-key',key:t}}for(const t of n.mutuallyExclusiveNonempty||[])if(e.fields.filter(e=>t.includes(e.key)&&v2221InfoboxTrim(e.value)).length>1)return{valid:false,reason:'mutually-exclusive-nonempty-source-keys',key:t.join(',')};for(const t of e.fields)if(n.sourceValues?.[t.key]&&!n.sourceValues[t.key].includes(t.positional?t.value:v2221InfoboxTrim(t.value)))return{valid:false,reason:'source-value-precondition',key:t.key};return{valid:true}}function v2221InfoboxCandidate(e,t,n){const r=n.preconditions||{},o=new Set,i=new Set,a=new Set,s=[],l=new Set((n.compounds||[]).flatMap(e=>e.sources.map(e=>e.key)));let c=0;for(const e of t.fields){if(o.has(e.key))return{valid:false,reason:'duplicate-source-key'};o.add(e.key)}const u=v2221InfoboxPreconditions(t,n);if(!u.valid)return u;for(const o of t.fields){const t=o.positional?o.value:v2221InfoboxTrim(o.value);if(r.sourceValues?.[o.key]&&!r.sourceValues[o.key].includes(t))return{valid:false,reason:'source-value-precondition',key:o.key};const c=n.fields[o.key];if(!c){if(l.has(o.key))continue;return{valid:false,reason:'unmapped-source-key',key:o.key}}if(i.has(c.target))return{valid:false,reason:'target-key-collision',key:o.key};i.add(c.target);if(a.has(c.evidence.role))return{valid:false,reason:'target-role-collision',key:o.key};a.add(c.evidence.role);if(o.positional&&r.positional!=='mapped')return{valid:false,reason:'unproved-positional-field',key:o.key};if(Nr.has(o.key)||Nr.has(c.target)){const e=r.inactiveEmbedValues?.[o.key]||[''];if(!e.includes(t)&&n.proof.embedding!=='equivalent')return{valid:false,reason:'unproved-embedding-mode',key:o.key}}if(o.positional&&c.target!==o.key&&c.evidence.positionalWhitespace!=='trim-equivalent')return{valid:false,reason:'positional-whitespace-contract',key:o.key};const u=v2221InfoboxValue(c,o.value,o.positional);if(!u.valid)return{valid:false,reason:u.reason,key:o.key};if(o.positional&&c.target!==o.key)s.push({start:o.keyStart,end:o.keyEnd,before:'',text:c.target+'=',kind:'parameter',sourceKey:o.key,targetKey:c.target,count:1});else if(!o.positional&&o.key!==c.target)s.push({start:o.keyStart,end:o.keyEnd,before:e.slice(o.keyStart,o.keyEnd),text:c.target,kind:'parameter',sourceKey:o.key,targetKey:c.target,count:1});if(u.value!==o.value)s.push({start:o.valueStart,end:o.valueEnd,before:o.value,text:u.value,kind:'value',sourceKey:o.key,targetKey:c.target,transform:c.transform,count:1})}for(const o of n.compounds||[]){const l=o.sources.map(e=>t.fields.find(t=>t.key===e.key)),u=l.filter(Boolean).length;if(!u)continue;if(u!==l.length)return{valid:false,reason:'compound-partial-input',key:o.id};if(i.has(o.target))return{valid:false,reason:'target-key-collision',key:o.id};i.add(o.target);if(a.has(o.evidence.role))return{valid:false,reason:'target-role-collision',key:o.id};a.add(o.evidence.role);for(const e of l)if(Nr.has(e.key)&&!['',...r.inactiveEmbedValues?.[e.key]||[]].includes(v2221InfoboxTrim(e.value))&&n.proof.embedding!=='equivalent')return{valid:false,reason:'unproved-embedding-mode',key:e.key};const f=v2221InfoboxCompoundValue(o,l);if(!f.valid)return{valid:false,reason:f.reason,key:o.id};if(Nr.has(o.target)&&v2221InfoboxTrim(f.value)&&n.proof.embedding!=='equivalent')return{valid:false,reason:'unproved-embedding-mode',key:o.id};const d=l[0],v={compoundId:o.id,sourceKeys:o.sources.map(e=>e.key),targetKey:o.target,consumedRawSpans:l.map(e=>({key:e.key,start:e.valueStart,end:e.valueEnd,before:e.value}))};if(d.key!==o.target)s.push({start:d.keyStart,end:d.keyEnd,before:e.slice(d.keyStart,d.keyEnd),text:o.target,kind:'parameter',sourceKey:d.key,count:1,...v});if(d.value!==f.value)s.push({start:d.valueStart,end:d.valueEnd,before:d.value,text:f.value,kind:'value',sourceKey:d.key,transform:o.transform,count:1,...v});for(const t of l.slice(1)){s.push({start:t.start-1,end:t.end,before:e.slice(t.start-1,t.end),text:'',kind:'compound-parameter',sourceKey:t.key,count:1,...v});c++}}const f=v2221InfoboxTitle(n.target.title);if(n.mode!=='native-repair'&&e.slice(t.headerStart,t.headerEnd)!==f)s.push({start:t.headerStart,end:t.headerEnd,before:e.slice(t.headerStart,t.headerEnd),text:f,kind:'owner',count:1});s.sort((e,t)=>e.start-t.start||e.end-t.end);let d=-1;for(const t of s){if(t.start<d||e.slice(t.start,t.end)!==t.before)return{valid:false,reason:'overlapping-edits'};d=t.end}let v=e;for(const e of s.slice().reverse())v=v.slice(0,e.start)+e.text+v.slice(e.end);const p=v2221InfoboxRead(v);if(!p||p.fields.length!==t.fields.length-c)return{valid:false,reason:'output-interface'};const m=t.fields.map(e=>{const t=n.fields[e.key];if(t)return{key:e.key,sourceRole:t.evidence.role,target:t.target,targetRole:t.evidence.role,transform:t.transform};const r=(n.compounds||[]).find(t=>t.sources.some(t=>t.key===e.key)),o=r.sources.find(t=>t.key===e.key);return{key:e.key,sourceRole:o.evidence.role,target:r.target,targetRole:r.evidence.role,transform:r.transform,component:o.component||null}});return{valid:true,text:v,edits:s,count:s.reduce((e,t)=>e+t.count,0),recordId:n.id,semanticProjection:m,evidence:v2221InfoboxCanonical(n)}}function v2221InfoboxMigrate(e,t,n={}){const r={source:e,text:e,edits:[],count:0,offsetUnits:'utf16',status:'unchanged'};for(const e of['multilingual','infoboxes','automaticParameterNames'])if(v2221InfoboxOwn(n,e)===false)return{...r,status:'disabled',reason:e};const o=v2221InfoboxResolve(e,t,n);if(o.status!=='ready')return{...r,status:o.status,reason:o.reason,candidates:o.candidates};if(v2221InfoboxOwn(n,'embedded')===true&&[...o.records,...o.authorizers||[]].some(e=>e.proof.embedding!=='equivalent'))return{...r,status:'preserved',reason:'unproved-embedded-context',candidates:o.candidates};if((o.authorizers||[]).some(e=>!v2221InfoboxPreconditions(o.parsed,e).valid))return{...r,status:'preserved',reason:'native-wrapper-authorizer-precondition',candidates:o.candidates};const i=o.records.map(t=>v2221InfoboxCandidate(e,o.parsed,t));if(i.some(e=>!e.valid))return{...r,status:'preserved',reason:'source-precondition',candidates:o.candidates,refusals:i.filter(e=>!e.valid).map(e=>({reason:e.reason,key:e.key||null}))};const a=i[0];if(i.some(e=>e.text!==a.text||v2221InfoboxCanonical(e.edits)!==v2221InfoboxCanonical(a.edits)||v2221InfoboxCanonical(e.semanticProjection)!==v2221InfoboxCanonical(a.semanticProjection)))return{...r,status:'ambiguous',reason:'source-contracts-disagree',candidates:o.candidates};return{...r,text:a.text,edits:a.edits,count:a.count,status:a.text===e?'unchanged':'converted',proof:{snapshotId:o.snapshotId,sourceWiki:v2221InfoboxOwn(n,'sourceWiki')||null,placement:v2221InfoboxOwn(n,'embedded')===true?'embedded':'standalone',recordIds:o.candidates,contracts:i.map(e=>e.evidence),authorizers:(o.authorizers||[]).map(v2221InfoboxCanonical),semanticProjection:a.semanticProjection,source:e,output:a.text}}}function v2221InfoboxProof(e,t,n,r,o={}){if(!n||n.source!==e||n.text!==t)return false;const i=v2221InfoboxMigrate(e,r,o);return i.text===t&&i.status===n.status&&i.count===n.count&&v2221InfoboxCanonical(i.edits)===v2221InfoboxCanonical(n.edits)&&v2221InfoboxCanonical(i.proof||null)===v2221InfoboxCanonical(n.proof||null)}const Fr=Object.freeze(['columns','bibliography-boundary','sisters','portals','authority','stubs','footer','whitespace','finite24','talk']);const jr={entries:new Map,bytes:0,maximumBytes:16777216,maximumEntries:8};function v2221LayoutScope(e,cfg={},t=false){return typeof e==='string'&&He(e,cfg,t)&&(t||cfg.markup!==false)}function v2221LayoutNewline(e){return e.includes('\r\n')?'\r\n':'\n'}function v2221LayoutCloneContextState(e){return Object.fromEntries(['templates','html','tables','links','external'].map(t=>[t,e[t].map(e=>e&&typeof e==='object'?{...e}:e)]))}function v2221LayoutTrimReadCache(){const e=jr;while(e.entries.size>e.maximumEntries||e.bytes>e.maximumBytes){const t=e.entries.keys().next().value,n=e.entries.get(t);e.entries.delete(t);e.bytes-=n.weight}}function v2221LayoutContext(e){const n=jr;let r=n.entries.get(e);if(r){n.entries.delete(e);n.entries.set(e,r)}else{const o=et(e),i=t(e).ranges.filter(e=>!['quotation','quotation-markup','quotation-template'].includes(e.kind)),a=[...i,...ae(e),...se(e),...le(e,false)],s=me(o),l=e.length*4+s.length*112+a.length*112+256;r={view:o,hard:a,nodes:s,states:new Map,weight:l};if(l<=n.maximumBytes){n.entries.set(e,r);n.bytes+=l;v2221LayoutTrimReadCache()}}const stateAt=t=>{const o=r.states.get(t);if(o)return v2221LayoutCloneContextState(o);const i=ce(r.view,t),a=JSON.stringify(i).length*2+112;if(n.entries.get(e)===r&&r.states.size<2048&&r.weight+a<=n.maximumBytes){r.states.set(t,v2221LayoutCloneContextState(i));r.weight+=a;n.bytes+=a;v2221LayoutTrimReadCache()}return i};return{view:r.view,nodes:r.nodes.map(e=>({...e})),stateAt:stateAt,blocked:(e,t)=>r.hard.some(n=>n.start<t&&e<n.end)}}function v2221LayoutOutside(e,t,n){if(e.blocked(t,n))return false;const r=e.stateAt(t);return!r.templates.length&&!r.html.length&&!r.tables.length&&!r.links.length&&!r.external.length}function v2221LayoutReadCacheStatus(){const e=jr;return{entries:e.entries.size,bytes:e.bytes,maximumEntries:e.maximumEntries,maximumBytes:e.maximumBytes,cachedStates:[...e.entries.values()].reduce((e,t)=>e+t.states.size,0)}}function v2221LayoutHeader(e){const t=i(e);return t&&ue(t.parts[0])?t.parts[0]:null}function v2221LayoutNamed(e,t){const n=v2221LayoutHeader(e);return n!==null&&t.some(e=>de(n,e))}function v2221LayoutFields(e){const t=v(e.slice(2,-2));if(!t||v2221LayoutHeader(e)===null)return null;const n=[],o=new Set;let i=1;for(let e=1;e<t.length;e++){const a=t[e],s=r(et(a.text)).nodes;let l=-1;for(let e=0;e<a.text.length;e++)if(a.text[e]==='='&&!s.some(t=>t.start<=e&&e<t.end)){l=e;break}const c=l<0?String(i++):a.text.slice(0,l).trim(),u=l<0?a.text:a.text.slice(l+1);if(!c||/[{}\[\]<>|\r\n]/.test(c)||o.has(c))return null;o.add(c);n.push({key:c,value:u,positional:l<0,index:e,part:a,equals:l})}return{parts:t,fields:n,slots:new Map(n.map(e=>[e.key,e.value]))}}function v2221LayoutEdit(e,t,n,r,o=1,i={}){return{start:e,end:t,text:n,kind:r,count:o,proof:i}}function v2221LayoutWholeLine(e,t){const n=e.lastIndexOf('\n',Math.max(0,t.start-1))+1,r=e.indexOf('\n',t.end),o=r<0?e.length:r;return{start:n,end:o,next:r}}function v2221LayoutLoose(e,t,n){if(!v2221LayoutOutside(n,t.start,t.end))return false;const r=v2221LayoutWholeLine(e,t);let o=n.view.slice(r.start,r.end);for(const e of n.nodes.filter(e=>e.start>=r.start&&e.end<=r.end).slice().reverse())o=o.slice(0,e.start-r.start)+o.slice(e.end-r.start);o=o.replace(/\[\[(?:Categoria|Category):[^\[\]{}<>\r\n]+\]\]/gi,'');return!o.trim()}function v2221LayoutRemove(e,t){return{start:t.start,end:t.end,text:''}}function v2221LayoutSections(e,t){const n=[...t.view.matchAll(/^(={2,6})[ \t]*([^\r\n]*?)[ \t]*\1[ \t]*\r?$/gm)].filter(e=>v2221LayoutOutside(t,e.index,e.index+e[0].length)),r=new Set(['ver também','ligações externas','bibliografia','leitura adicional','leituras adicionais','obras citadas']);return n.map((t,o)=>{let i=r.has(t[2].trim().toLocaleLowerCase('pt'));if(!i){let e=t[1].length;for(let t=o-1;t>=0;t--)if(n[t][1].length<e){e=n[t][1].length;if(r.has(n[t][2].trim().toLocaleLowerCase('pt'))){i=true;break}}}return{title:t[2].trim(),level:t[1].length,start:t.index,bodyStart:t.index+t[0].length,end:n[o+1]?.index??e.length,eligible:i}})}function v2221LayoutList(e){const t=Lt(e);if(!t)return null;const n=v2221LayoutContext(e);if(n.blocked(0,e.length)||/^(?:[ \t]*={1,6}|[ \t]*[#;:!|])/m.test(n.view))return null;if(n.nodes.some(t=>v2221LayoutLoose(e,t,n)))return null;return t}function v2221LayoutHeadingList(e){const t=et(e),n=[...t.matchAll(/^(={2,6})[ \t]*[^\r\n{}<>]+?[ \t]*\1[ \t]*\r?$/gm)];if(!n.length)return false;let r=0;for(const t of n){const n=e.slice(r,t.index);if(n.trim()&&!v2221LayoutList(n))return false;r=t.index+t[0].length}return!e.slice(r).trim()||!!v2221LayoutList(e.slice(r))}function v2221LayoutSeeAlsoGaps(e,t=v2221LayoutContext(e)){const n=[...e.matchAll(/^\*(?!\*)[^\r\n]+/gm)],r=[];for(let o=1;o<n.length;o++){const i=n[o-1].index+n[o-1][0].length,a=n[o].index,s=e.slice(i,a);if(/^(?:\r?\n[ \t]*){2,}$/.test(s)&&v2221LayoutOutside(t,i,a))r.push(v2221LayoutEdit(i,a,v2221LayoutNewline(e),'v2221-continuous-see-also-list'))}return r}function v2221LayoutResourceColumn(e){const t=v2221LayoutList(e);if(!t)return false;const n=[...t.body.matchAll(/^\*(?!\*)[ \t]*([^\r\n]*)/gm)];return n.length>0&&n.every(e=>{const t=e[1];if(/^(?:\[\[[^\[\]{}<>\r\n]+\]\]|\[https?:\/\/[^\]\r\n<>]+\])/.test(t))return true;const n=me(et(t))[0];if(!n||n.start!==0)return false;return v2221LayoutNamed(t.slice(n.start,n.end),['Citar livro','Citar web','Citar periódico','Citar jornal','Citar relatório','Citar relatório técnico','Citation','Cite book','Cite web','Cite journal','Cite news'])})}function v2221LayoutColumnsBody(e,cfg={}){const t=v(e.slice(2,-2));if(!t)return null;if(v2221LayoutNamed(e,['Colunas-lista'])){if(t.length===3&&/^\s*[1-5]\s*$/.test(t[1].text)&&/^\s*(?:\*(?!\*)|={2,6})/.test(t[2].text))return{body:t[2].text,anonymous:true};const n=v2221LayoutFields(e);if(!n||n.fields.some(e=>!['1','2','colunas'].includes(e.key)))return null;const r=(n.slots.get('colunas')??n.slots.get('1')??'2').trim();if(!/^[1-5]$/.test(r))return null;const o=n.slots.get('2');return o===undefined?null:{body:o,anonymous:false}}if(v2221LayoutNamed(e,['Colunas'])){const t=v2221LayoutFields(e);if(!t||!t.fields.length||t.fields.some(e=>!/^col[1-9]\d*$/.test(e.key)))return null;const n=t.fields.map(e=>({n:Number(e.key.slice(3)),body:e.value})).sort((e,t)=>e.n-t.n);if(n.some((e,t)=>e.n!==t+1||!v2221LayoutResourceColumn(v2221LayoutListPartition(e.body,cfg).body)))return null;return{body:n.map(e=>e.body.trim()).join('\n'),continuous:true}}return null}function v2221LayoutProseColumns(e){if(!v2221LayoutNamed(e,['Colunas-lista']))return null;const t=v2221LayoutFields(e);if(!t||t.fields.some(e=>!['1','2','colunas'].includes(e.key)))return null;const n=(t.slots.get('colunas')??t.slots.get('1')??'2').trim();if(!/^[1-5]$/.test(n)||!t.slots.has('2'))return null;return t.slots.get('2')}function v23OrdinaryEndCollector(raw) {
    return /^\{\{(?:[Rr]eferências|[Nn]otas(?: e referências)?)\}\}$/u.test(raw);
}
function v2221LayoutColumnsEdits(e,cfg={}){if(cfg.endMatter===false||cfg.endMatterColumns===false)return[];const t=v2221LayoutContext(e),r=v2221LayoutSections(e,t),o=[],i=v2221LayoutNewline(e);for(const a of r){if(!a.eligible||cfg.externalLinkColumns===false&&/^ligações externas$/i.test(a.title))continue;const r=t.nodes.filter(e=>e.start>=a.bodyStart&&e.end<=a.end);for(const s of r){const r=e.slice(s.start,s.end);if(!v2221LayoutNamed(r,['Colunas-lista','Colunas'])||!v2221LayoutLoose(e,s,t))continue;const l=v2221LayoutColumnsBody(r,cfg);if(!l)continue;const c=v2221LayoutListPartition(l.body,cfg);const u=v2221LayoutList(c.body),f=!u&&v2221LayoutHeadingList(c.body);if(!u&&!f)continue;const d=f?v2221LayoutHeadingColumns(c.body,cfg,a.title):null,v=u&&/^ver também$/i.test(a.title)?v2221LayoutSeeAlsoGaps(u.body):[],p=u?n(u.body,v):null,m=f?d.body:u.count<8?p:"\u007b\u007bColunas-lista|2|2="+i+p+i+'}}',g=m+(c.blocks.length?i+i+c.blocks.join(i):'');if(g!==r)o.push(v2221LayoutEdit(s.start,s.end,g,f?'v2221-columns-outside-subheadings':u.count<8?'v2221-short-list-no-columns':'v2221-continuous-two-columns',1+v.length+c.blocks.length+(d?.count||0),{listCount:u?.count??null,threshold:8,bodyPreserved:true,anonymousBodyNamed:!!l.anonymous,rawMetadataExtracted:c.blocks}))}if(r.some(t=>v2221LayoutNamed(e.slice(t.start,t.end),['Colunas-lista','Colunas','Div col','Divcol','InícioRef','Início ref'])))continue;const s=e.slice(a.bodyStart,a.end),l=s.split(/\r?\n/);let c=0,u=-1,f=-1;for(const e of l){if(/^\*(?!\*)\s*\S/.test(e)){if(u<0)u=c;f=c+e.length}c+=e.length+i.length}if(u<0)continue;const d=v2221LayoutList(s.slice(u,f));if(!d||d.count<8)continue;const harmless=e=>{const t=v2221LayoutContext(e);let n=t.view;for(const r of t.nodes.slice().reverse()){const t=e.slice(r.start,r.end);if(!v2221LayoutSister(t)&&!v23OrdinaryEndCollector(t)&&!['navbox','authority','portal','stub','sort','coord','taxonbar'].includes(v2221LayoutFooterKind(t,cfg)))return false;n=n.slice(0,r.start)+n.slice(r.start,r.end).replace(/[^\r\n]/g,' ')+n.slice(r.end)}return!n.replace(/\[\[(?:Categoria|Category):[^\[\]\r\n]+\]\]/g,'').trim()};if(!harmless(s.slice(0,u))||!harmless(s.slice(f)))continue;const v=/^ver também$/i.test(a.title)?v2221LayoutSeeAlsoGaps(d.body):[];o.push(v2221LayoutEdit(a.bodyStart+u,a.bodyStart+f,"\u007b\u007bColunas-lista|2|2="+i+n(d.body,v)+i+'}}','v2221-long-list-two-columns',1+v.length,{listCount:d.count,threshold:8}))}return o}function v2221LayoutHeadingColumns(e,cfg,t){const r='== '+t+' =='+v2221LayoutNewline(e),o=r+e,i=v2221LayoutColumnsEdits(o,cfg);return{body:n(o,i).slice(r.length),count:i.reduce((e,t)=>e+(t.count??1),0)}}function v2221LayoutSister(e){return v2222LayoutSister(...arguments)}function v2221LayoutMovableSister(e){return v2222LayoutMovableSister(...arguments)}function v2221LayoutSisterCrossingKnown(e,t,n,r,cfg={}){return v2222LayoutSisterCrossingKnown(...arguments)}function v2221LayoutValidPortugueseAuthority(e){return typeof e==='string'&&['Controle de autoridade','Controlo de autoridade'].some(t=>de(e,t))}function v2221LayoutAuthorityCall(e){const t=v2221LayoutHeader(e);if(t===null||v2221LayoutValidPortugueseAuthority(t))return e;const n=t.match(/^(\s*)[\s\S]*?(\s*)$/);return"\u007b\u007b"+n[1]+'Controle de autoridade'+n[2]+e.slice(2+t.length)}function v23PinnedFooterStub(raw) {
    if (!/^\{\{[ \t]*(?:[Pp]redefinição:[ \t]*)?[Ee]sboço[- _]/u.test(raw)) return false;
    const title = v2221LayoutHeader(raw);
    return title !== null && v2222FocusedStubRows().some(row => de(title, row.owner)) &&
        v2221LayoutFields(raw)?.fields.length === 0;
}
function v2221LayoutFooterKind(e,cfg={}){if(v2221LayoutNamed(e,['NM','NF']))return'composite';if(v2221LayoutNamed(e,['Controle de autoridade','Controlo de autoridade','Controlo de autoria','Authority control','Authority Control','Controle de autoriade']))return'authority';if(v2221LayoutNamed(e,['Taxonbar']))return'taxonbar';if(v2221LayoutNamed(e,['Portal3']))return'portal';if(v2221LayoutNamed(e,['Coord','Coordenadas']))return'coord';if(/^\{\{[ \t]*(?:DEFAULTSORT|DEFAULTSORTKEY|DEFAULTCATEGORYSORT|ORDENAÇÃOPADRÃO|ORDENAÇÃO|ORDENACAO|ORDENACAOPADRAO)[ \t]*:/i.test(e))return'sort';if(v23PinnedFooterStub(e))return 'stub';return v2221LayoutProfile(e,cfg)?.role||ze(e,cfg.footerProfiles||{})}function v2221LayoutPortalPresence(e){const t=pe(e),o=At(t),a=z(t);const s=n(t,a.map(e=>({start:e.start,end:e.end,text:t.slice(e.start,e.end).replace(/[^\r\n]/g,' ')})));const isPortal=e=>['portal','portal2','portal3','barra de portal','portal bar'].includes(i(e).name.replace(/^(?:predefinição|template)\s*:\s*/,'')),l=r(s),c=l.nodes.filter(t=>t.depth===0&&isPortal(e.slice(t.start,t.end))),u=a.flatMap(e=>r(t.slice(e.start,e.end)).nodes.filter(n=>isPortal(t.slice(e.start+n.start,e.start+n.end))).map(t=>({...t,start:e.start+t.start,end:e.start+t.end}))),f=[...c,...u],d=c.filter(e=>{const t=ce(s,e.start);return!['templates','html','tables','links','external'].some(e=>t[e].length)});return{view:s,any:f,loose:d,uncertain:o||l.unclosed.length>0}}function v2221LayoutPortalFooter(e,t,n=v2221LayoutPortalPresence(e)){const r=Ot(n.view,t);return{...r,tokens:r.tokens.map(t=>({...t,raw:e.slice(t.start,t.end)}))}}function v2221LayoutBibliographyEdits(e,cfg={}){if(cfg.endMatter===false||cfg.endMatterColumns===false)return[];const t=v2221LayoutContext(e),n=v2221LayoutSections(e,t),r=[],o=v2221LayoutNewline(e),kind=e=>v2221LayoutNamed(e,['InícioRef','Início ref','RefFim','Refend','FimRef'])?'references':'columns',opening=e=>v2221LayoutNamed(e,['InícioRef','Início ref','Div col','Divcol']),closing=e=>v2221LayoutNamed(e,['RefFim','Refend','FimRef','Div col fim','Div col end','Divcol end']),presentation=e=>{const t=v2221LayoutFields(e);return t&&t.fields.every(e=>['1','colwidth','colunas','cols','indent'].includes(e.key))&&!e.includes("\u007b\u007b\u007b")&&!t.fields.some(e=>e.key==='indent'&&!/^(?:no|não|nao)?$/.test(e.value.trim()))},listText=e=>e.count<8?e.body:"\u007b\u007bColunas-lista|2|2="+o+e.body+o+'}}';for(const i of n){if(!i.eligible)continue;const n=t.nodes.filter(e=>e.start>=i.bodyStart&&e.start<i.end),a=[];for(const s of n){const n=e.slice(s.start,s.end);if(!v2221LayoutLoose(e,s,t))continue;if(opening(n)){a.push({...s,raw:n});continue}if(closing(n)){const t=v2221LayoutFields(n);if(a.length!==1||kind(a[0].raw)!==kind(n)||!t||t.fields.some(e=>e.value.trim())){a.length=0;continue}const i=a.pop(),l=v2221LayoutListPartition(e.slice(i.end,s.start),cfg),c=v2221LayoutList(l.body);if(!c||!presentation(i.raw))continue;if(kind(i.raw)==='references'&&c.count<8&&!l.blocks.length){const explicit=/^\{\{([Ii]nício[ ]?[Rr]ef)\|[ \t]*(?:1[ \t]*=[ \t]*)?2[ \t]*\}\}$/u.exec(i.raw);if(explicit)r.push(v2221LayoutEdit(i.start,i.end,'{{'+explicit[1]+'}}','v24-short-bibliography-reference-style'));if(explicit||v2221LayoutFields(i.raw)?.fields.length===0)continue}r.push(v2221LayoutEdit(i.start,s.end,listText(c)+(l.blocks.length?o+o+l.blocks.join(o):''),'v2221-bibliography-continuous-list',1+l.blocks.length,{listCount:c.count,pairedClosures:true,threshold:8,rawMetadataExtracted:l.blocks}));continue}if(a.length===1&&['navbox','authority','taxonbar','portal','stub','sort','coord'].includes(v2221LayoutFooterKind(n,cfg))){const l=a[0],c=e.slice(l.end,s.start),u=v2221LayoutListPartition(c,cfg),f=v2221LayoutList(u.body);if(!f||t.nodes.some(t=>t.start>s.start&&t.start<i.end&&closing(e.slice(t.start,t.end))))continue;const d=v2221LayoutFields(l.raw);if(!d||d.fields.some(e=>!['1','colwidth','colunas','cols','indent'].includes(e.key))||l.raw.includes("\u007b\u007b\u007b"))continue;if(presentation(l.raw))r.push(v2221LayoutEdit(l.start,s.start,listText(f)+(u.blocks.length?o+o+u.blocks.join(o):'')+o+o,'v2221-bibliography-footer-boundary',1+u.blocks.length,{openingStart:l.start,completeList:true,footerKind:v2221LayoutFooterKind(n,cfg),listCount:f.count,rawMetadataExtracted:u.blocks}));else{const e=kind(l.raw)==='references'?"\u007b\u007bRefFim}}":"\u007b\u007bDiv col fim}}";r.push(v2221LayoutEdit(s.start,s.start,e+o+o,'v2221-bibliography-footer-boundary',1,{openingStart:l.start,completeList:true,typographyPreserved:true,footerKind:v2221LayoutFooterKind(n,cfg)}))}a.pop()}}}return r}function v2221LayoutUnprovedCategory(e){let t=null;for(const n of e.matchAll(/\[\[[ \t]*(?:Categoria|Category)[ \t]*:/gi)){const r=n.index+n[0].length,o=e.indexOf(']]',r),i=e.indexOf('\n',r),a=o<0?e.length:o,s=e.slice(r,a);if(o>=0&&(i<0||i>o)&&s.split('|',1)[0].trim()&&!/[\[\]{}<>\r]/.test(s))continue;t??=v2221LayoutContext(e);if(!v2221LayoutOutside(t,n.index,n.index+n[0].length))continue;return true}return false}function v2221LayoutAuthorityTaxonGap(e,t,n){if(t.end>=n.start)return false;const o=e.slice(t.end,n.start),i=me(et(o));if(!i.length)return false;let a=o;for(const e of[...i].sort((e,t)=>t.start-e.start)){const t=o.slice(e.start,e.end);if(!v2221LayoutNamed(t,['Taxonbar'])||!v2221LayoutFields(t)||/[<>]|\{\{\{|<!--/.test(t)||r(t).nodes.length!==1)return false;a=a.slice(0,e.start)+a.slice(e.end)}return/^[ \t\r\n]*$/.test(a)}function v2221LayoutPortalEdits(e,cfg={}){return v2222LayoutPortalEdits(...arguments)}function v2221LayoutAuthorityEdits(e,cfg={}){if(cfg.endMatter===false||cfg.authorityControl===false)return[];const t=v2221LayoutContext(e),n=t.nodes.filter(n=>v2221LayoutFooterKind(e.slice(n.start,n.end),cfg)==='authority'&&v2221LayoutLoose(e,n,t)),r=new Set,o=[];for(const t of n){const n=e.slice(t.start,t.end),i=v2221LayoutFields(n);if(!i||n.includes('\x3c!--')||n.includes("\u007b\u007b\u007b"))continue;const a=JSON.stringify(i.fields.map(e=>[e.key,e.positional?e.value:e.value.trim()]).sort((e,t)=>e[0]<t[0]?-1:e[0]>t[0]?1:0));if(r.has(a)){o.push(v2221LayoutEdit(t.start,t.end,'','v2221-equivalent-authority-duplicate',1,{sameArguments:true,compositesUntouched:true}));continue}r.add(a);const s=v2221LayoutAuthorityCall(n);if(s!==n)o.push(v2221LayoutEdit(t.start,t.end,s,'v2221-authority-confirmed-alias',1,{PortugueseVariantsPreserved:true,argumentsPreserved:true}))}return o}function v2221LayoutStubEdits(e,cfg={}){return v2222LayoutStubEdits(...arguments)}function v2221LayoutProfile(e,cfg={}){const t=v2221LayoutHeader(e);if(t===null)return null;for(const[e,n]of Object.entries(cfg.footerProfiles||{})){const r=typeof n==='object'&&n?n.title||e:e;if(!de(t,r))continue;return typeof n==='string'?{role:n}:n&&typeof n==='object'?n:null}return null}function v2221LayoutCategoryItems(e,t){const n=[];for(const r of t.view.matchAll(/\[\[(?:Categoria|Category):[^\[\]{}<>\r\n]+\]\]/gi)){const o={start:r.index,end:r.index+r[0].length};if(v2221LayoutLoose(e,o,t))n.push({...o,raw:e.slice(o.start,o.end),role:'category'})}return n}function v2221LayoutSort(e){const t=/^\{\{[ \t]*(?:DEFAULTSORT|DEFAULTSORTKEY|DEFAULTCATEGORYSORT|ORDENAÇÃOPADRÃO|ORDENAÇÃO|ORDENACAO|ORDENACAOPADRAO)[ \t]*:([^{}|<>\r\n]+)\}\}$/i.exec(e);return t?{key:t[1],text:"\u007b\u007bORDENAÇÃOPADRÃO:"+t[1]+'}}'}:null}function v2221LayoutGeneralCoord(e){if(!v2221LayoutNamed(e,['Coord','Coordenadas']))return false;const t=v2221LayoutFields(e);if(!t)return false;const n=t.slots.get('display')?.trim().toLowerCase();return n==='title'||n==='inline,title'||n==='title,inline'}function v2221LayoutCategoryGapEdits(e,t){const n=t.filter(e=>e.role==='category'),r=[];for(let t=1;t<n.length;t++){const o=n[t-1].end,i=n[t].start;if(/^(?:\r?\n[ \t]*){2,}$/.test(e.slice(o,i)))r.push(v2221LayoutEdit(o,i,v2221LayoutNewline(e),'v2221-category-gap-preserving-sort-owners'))}return r}function v2221LayoutFooterEdits(e,cfg={}){if(cfg.endMatter===false||cfg.endTemplateOrder===false)return[];const t=v2221LayoutContext(e),o=t.nodes.filter(n=>v2221LayoutLoose(e,n,t)).map(t=>({...t,raw:e.slice(t.start,t.end),role:v2221LayoutFooterKind(e.slice(t.start,t.end),cfg)})),i=new Set(['navbox','authority','taxonbar','portal','stub','sort','coord']),a=o.filter(e=>i.has(e.role)&&e.role!=='sort'&&e.role!=='coord'||e.role==='sort'&&v2221LayoutSort(e.raw)||e.role==='coord'&&v2221LayoutGeneralCoord(e.raw));a.push(...v2221LayoutCategoryItems(e,t));if(!a.length)return[];if(cfg.categories===false&&a.some(e=>e.role==='category'||e.role==='sort')||cfg.portals===false&&a.some(e=>e.role==='portal')||cfg.authorityControl===false&&a.some(e=>['authority','taxonbar'].includes(e.role)))return[];const s=a.filter(e=>e.role==='sort'),l=new Set(s.map(e=>v2221LayoutSort(e.raw).key)),c=o.some(e=>e.role==='composite');if(l.size>1||c)return v2221LayoutCategoryGapEdits(e,a);let u=a.filter(e=>e.role!=='sort');if(l.size===1&&!c){const n=s[0]?.start??e.length,r=t.nodes.some(t=>t.start>=n&&!s.some(e=>e.start===t.start)&&!Et(e.slice(t.start,t.end)));if(!r)u.push(...s);else return v2221LayoutCategoryGapEdits(e,a)}if(!u.length)return[];if(u.some(e=>e.raw.includes('\x3c!--')||e.raw.includes("\u007b\u007b\u007b")||t.blocked(e.start,e.end)))return[];const f=v2221LayoutNewline(e),d={navbox:[],authority:[],taxonbar:[],portal:[],stub:[],coord:[],sort:[],category:[]};for(const e of u.sort((e,t)=>e.start-t.start))d[e.role].push(e);if(d.sort.length>1)d.sort=d.sort.slice(0,1);const sortText=e=>v2221LayoutSort(e.raw)?.text||e.raw;let v=d.navbox.map(e=>e.raw),p=d.authority.map(e=>e.raw);const m=d.navbox.filter(e=>v2221LayoutProfile(e.raw,cfg)?.role==='navbox'&&!v2221LayoutNamed(e.raw,['Navboxes','Bloco de navegação'])&&r(e.raw).nodes.length===1),g=String(cfg.pageTitle||'');const h=cfg.namespaceNumber===0&&m.length===d.navbox.length&&m.length>=4&&p.length<=1&&g&&!/[{}|<>\r\n]/.test(g);if(h){v=["\u007b\u007bNavboxes|título="+g+'|lista='+f+v.concat(p).join(f)+f+'}}'];p=[]}const y=[v.concat(p,d.taxonbar.map(e=>e.raw)).join(f),d.portal.map(e=>e.raw).join(f),d.stub.map(e=>e.raw).join(f),d.coord.map(e=>e.raw).join(f),d.sort.map(sortText).concat(d.category.map(e=>e.raw)).join(f)].filter(Boolean);const b=u.map(e=>({start:e.start,end:e.end,text:''})).sort((e,t)=>e.start-t.start),C=n(e,b),x=/(?:\r?\n)?((?:[ \t]*\[\[[a-z][a-z-]{1,20}:[^\[\]{}<>\r\n]+\]\][ \t]*(?:\r?\n|$))+)[ \t\r\n]*$/i.exec(C),P=x?x.index:C.length,k=C.slice(0,P).replace(/[ \t\r\n]+$/,''),w=x?C.slice(P).replace(/^[ \t\r\n]+/,''):'',S=(k?k+f+f:'')+y.join(f+f)+(w?f+w:f);if(S===e)return[];const R=['navbox','authority','taxonbar','portal','stub','coord','sort','category'].flatMap(e=>d[e]),I=u.filter(e=>R.includes(e)),L=R.filter((e,t)=>I[t]!==e).length,A=d.sort.filter(e=>e.raw!==sortText(e)).length,O=u.filter(e=>e.role==='sort').length-d.sort.length,E=R.slice(1).filter((t,n)=>{const r=R[n];if(r.end>t.start)return false;const o=r.role===t.role||r.role==='navbox'&&['authority','taxonbar'].includes(t.role)||r.role==='authority'&&t.role==='taxonbar'||r.role==='sort'&&t.role==='category'?f:f+f;return e.slice(r.end,t.start)!==o}).length;return[v2221LayoutEdit(0,e.length,S,'v2221-existing-footer-order',Math.max(1,L+A+Math.max(0,O)+E+(h?1:0)),{existingOnly:true,portalInference:false,authorityPortugueseVariantsRetained:true,compositesMoved:false,navboxGrouping:h,navboxesNativeRevision:h?56437452:null,sortConflictPreserved:l.size>1||c,categoryContentsPreserved:true,counts:{reordered:L,aliases:A,duplicates:Math.max(0,O),gaps:E,grouped:h?1:0}})]}function v2221LayoutWhitespaceEdits(e,cfg={}){if(cfg.automaticProseGaps===false)return[];const n=v2221LayoutContext(e),r=t(e).ranges.filter(e=>['quotation','quotation-markup','quotation-template'].includes(e.kind)),o=[],add=e=>{if(!o.some(t=>t.start<e.end&&e.start<t.end))o.push(e)},outside=(e,t)=>v2221LayoutOutside(n,e,t)&&!r.some(n=>n.start<t&&e<n.end);if(!cfg.discussionPage&&cfg.namespaceNumber===0){const t=/^(?:[ \t]*\r?\n)+/.exec(e);if(t)add(v2221LayoutEdit(0,t[0].length,'','v2221-no-leading-empty-lines'))}for(const t of v2221LayoutSections(e,n).filter(e=>/^ver também$/i.test(e.title)))for(const n of v2221LayoutSeeAlsoGaps(e.slice(t.bodyStart,t.end))){const e={...n,start:n.start+t.bodyStart,end:n.end+t.bodyStart};if(outside(e.start,e.end))add(e)}for(const t of e.matchAll(/(?:\r?\n[ \t]*){3,}/g))if(outside(t.index,t.index+t[0].length))add(v2221LayoutEdit(t.index,t.index+t[0].length,v2221LayoutNewline(e).repeat(2),'v2221-extra-empty-lines'));for(const t of e.matchAll(/([\p{L}\]\)'”»])[ \t]+([.,!?])/gu)){const n=t.index+t[1].length,r=t.index+t[0].length-t[2].length;if(!outside(n,r)||/[0-9]/.test(e[n-1])||/https?:\/\/\S+$/.test(e.slice(Math.max(0,n-200),n)))continue;add(v2221LayoutEdit(n,r,'','v2221-prose-space-before-punctuation'))}for(const t of e.matchAll(/[ \t]+(?=\r?$)/gm))if(outside(t.index,t.index+t[0].length))add(v2221LayoutEdit(t.index,t.index+t[0].length,'','v2221-prose-trailing-horizontal-space'));return o}function v2221LayoutTalkKind(e){const t=i(e);if(!t||v2221LayoutHeader(e)===null)return null;if(Ye(t.parts[0]))return'pd';if(v2221LayoutNamed(e,['Marca de projeto','Marca de projecto']))return'projects';if(v2221LayoutNamed(e,['Traduzido','Tradução']))return'translation';if(v2221LayoutNamed(e,['OKA']))return'oka';if(v2221LayoutNamed(e,['AvançarDiscussão']))return'advance';return Qe(e)==='fusion'?'other':null}function v2221LayoutTalkProject(e){const t=v2222TalkProjectPrerequisite(e);e=t.raw;if(t.blocked)return{mergeable:false,raw:e,slots:null,changes:0,opaque:true};const n=v2221LayoutFields(e);if(!n)return{mergeable:false,raw:e,slots:null,changes:0,opaque:true};const r=new Map(n.slots),o=r.has('bot'),i=r.get('1'),a=r.get('qualidade'),s=i!==undefined&&a!==undefined&&i.trim()!==a.trim();let l=(i??a??'?').trim(),c=t.count;const placeholder=e=>['qualidade','x','"x"','X','"X"'].includes(e);if(s)return{mergeable:false,raw:e,slots:r,changes:0,quality:l,bot:o};if(o){r.delete('bot');c++;if(!s){if(r.has('rev')){r.delete('rev');c++}if(l!=='?'){l='?';c++}r.delete('qualidade');r.set('1','?')}}if(!s&&placeholder(l)){l='?';r.delete('qualidade');r.set('1','?');c++}const u=[...r.keys()].filter(e=>/^\d+$/.test(e)).map(Number),f=[];if(u.some(e=>e<1)||s)return{mergeable:false,raw:e,slots:r,changes:c,quality:l,bot:o};for(let t=2;t<=Math.max(1,...u);t+=2){const n=r.get(String(t)),i=r.get(String(t+1))??'?';if(typeof n!=='string'||!v22391ProjectName(n.trim())||!/^[?1-4]?$/.test(i.trim()))return{mergeable:false,raw:e,slots:r,changes:c,quality:l,bot:o};f.push({name:n.trim(),rating:i.trim()||'?'})}if(!o&&['','?'].includes(l)&&!f.some(e=>/^[1-4]$/.test(e.rating))&&r.has('rev')){r.delete('rev');c++}const d=new Map([...r].filter(([e])=>!/^\d+$/.test(e)&&e!=='qualidade'));return{mergeable:true,raw:e,slots:r,changes:c,quality:l||'?',projects:f,named:d,bot:o}}function v2221LayoutTalkProjectText(e){if(!e.mergeable){let t="\u007b\u007b"+v2222TalkProjectDisplayName(e);for(const[n,r]of e.slots)t+='|'+n+'='+r;return t+'}}'}return"\u007b\u007b"+v2222TalkProjectDisplayName(e)+'|'+e.quality+e.projects.map(e=>'|'+e.name+'|'+e.rating).join('')+[...e.named].map(([e,t])=>'|'+e+'='+t).join('')+'}}'}function v2221LayoutTalkTranslation(e){return v2222TalkTranslation(...arguments)}function v2221LayoutTalkEdits(e,cfg={}){if(!v2221LayoutScope(e,cfg,true)||cfg.auxiliaryTemplates===false)return[];const t=v2221LayoutContext(e),r=t.nodes.filter(t=>v2222TalkLoose(e,t)&&v2221LayoutTalkKind(e.slice(t.start,t.end))).map(t=>({...t,raw:e.slice(t.start,t.end),kind:v2221LayoutTalkKind(e.slice(t.start,t.end))})),o=[],i=[],a=[];let s=0,l=new Map,c=false;for(const t of r){if(t.kind==='advance'){if(!/[<>]|\{\{\{|\x7e{3}/.test(t.raw)){i.push(v2221LayoutRemove(e,t));s++}continue}if(t.kind==='pd'){const e=v2221LayoutFields(t.raw);if(!e){c=true;continue}for(const[t,n]of e.slots){if(l.has(t)&&l.get(t)!==n)c=true;else l.set(t,n)}continue}if(t.kind==='projects'){const e=v2221LayoutTalkProject(t.raw);if(e)a.push({node:t,record:e});continue}o.push({kind:t.kind,raw:t.kind==='translation'?v2221LayoutTalkTranslation(t.raw):t.raw,node:t})}const u=r.filter(e=>e.kind==='pd');if(!c&&(u.length||[1,11,101].includes(cfg.namespaceNumber))){o.push({kind:'pd',raw:"\u007b\u007bPD"+[...l].map(([e,t])=>'|'+e+'='+t).join('')+'}}'});for(const t of u)i.push(v2221LayoutRemove(e,t));s+=Math.max(0,u.length-1)}let f=null;if(a.length&&a.every(e=>e.record.mergeable)){let e='?',t=true;const n=new Map,r=new Map;for(const{record:o}of a){if(o.quality!=='?'&&o.quality!==''){if(e!=='?'&&e!==o.quality)t=false;e=o.quality}for(const e of o.projects){if(!v22391ProjectPut(n,e))t=false}for(const[e,n]of o.named){if(r.has(e)&&r.get(e)!==n)t=false;else r.set(e,n)}}if(t)f=v2221LayoutTalkProjectText({mergeable:true,raw:a[0].node.raw,quality:e,projects:[...n.values()],named:r})}if(f){o.push({kind:'projects',raw:f});for(const{node:t,record:n}of a){i.push(v2221LayoutRemove(e,t));s+=n.changes}s+=Math.max(0,a.length-1)}else for(const{node:t,record:n}of a){o.push({kind:'projects',raw:n.changes?v2221LayoutTalkProjectText(n):t.raw,node:t});i.push(v2221LayoutRemove(e,t));s+=n.changes}for(const t of o)if(t.node&&!i.some(e=>e.start===t.node.start))i.push(v2221LayoutRemove(e,t.node));if(!o.length&&!i.length)return[];const d={pd:0,projects:1,translation:2,oka:3,other:4},v=v2221LayoutNewline(e),p=o.map((e,t)=>({...e,i:t})).sort((e,t)=>d[e.kind]-d[t.kind]||e.i-t.i),m=n(e,i.sort((e,t)=>e.start-t.start)).replace(/^(?:[ \t]*\r?\n)+/,''),g=p.map(e=>e.raw).join(v),h=g+(g&&m?v:'')+m;if(h===e||g&&e.startsWith(g)&&e.slice(g.length).replace(/^(?:[ \t]*\r?\n)+/,'')===m)return[];s+=p.filter(e=>e.node&&e.node.raw!==e.raw).length;s+=p.filter((e,t)=>e.node&&e.node.start!==p.slice(0,t).reduce((e,t)=>e+t.raw.length+v.length,0)).length;return[v2221LayoutEdit(0,e.length,h,'v2221-discussion-local-metadata',Math.max(1,s),{order:p.map(e=>e.kind),conversationProjectionPreserved:true,botRemovalDoesNotDisableNativeModuleEstimate:true,noInventedSuppressionParameter:true,articleProjectAcquisition:false})]}function v24FencedArticleBody(source, context, cfg) {
    if (cfg.namespaceNumber !== 0 || cfg.automaticProseGaps === false || cfg.markdownCleanup === false ||
        !/[\x60]{3}/.test(source)) return [];
    const fences = [...source.matchAll(/^[\x60]{3}(?:wikitext|wiki|mediawiki)?[ \t]*(?:\r?\n|$)/gmi)];
    if (fences.length !== 2) return [];
    const [open, close] = fences, closeEnd = close.index + close[0].length;
    if (!open.index || !/^[\x60]{3}[ \t]*(?:\r?\n|$)/.test(close[0]) || source.slice(closeEnd).trim()) return [];
    const start = open.index + open[0].length;
    const body = source.slice(start, close.index);
    if (!/^\s*'''[^{}\r\n]+'''[^\r\n]*\p{L}/u.test(body) ||
        (body.match(/^==[^=\r\n]+==[ \t]*\r?$/gm) || []).length < 2 ||
        !/^==[ \t]*Referências[ \t]*==[ \t]*\r?$/mi.test(body) ||
        !/(?:<references\b|\{\{Referências\b)/i.test(body)) return [];
    const prefix = context.nodes.filter(node => node.end <= open.index);
    const info = prefix.filter(node => /^\{\{\s*(?:info(?:\/[^{}|\r\n]+)?|infocaixa)\s*(?=[|}])/i.test(source.slice(node.start, node.end)));
    if (info.length !== 1 || prefix.some(node => node !== info[0] &&
        !/^\{\{\s*(?:ver desambig|descrição curta|em construção)\s*(?=[|}])/i.test(source.slice(node.start, node.end)))) return [];
    let at = 0;
    for (const node of prefix) {
        if (source.slice(at, node.start).trim()) return [];
        at = node.end;
    }
    if (source.slice(at, open.index).trim()) return [];
    return [
        v2221LayoutEdit(open.index, start, '', 'v24-outer-wikitext-fence'),
        v2221LayoutEdit(close.index, closeEnd, '', 'v24-outer-wikitext-fence'),
    ];
}
function v24FiniteStructure(source, cfg = {}) {
    if (cfg.sectionOnly || cfg.pageRedirect || cfg.pageDisambiguation ||
        !/(?:<gallery\b|^[\x60]{3}|^\*[ \t]*\r?$|^={4,6}[^=\r\n]|\{\{[ \t]*(?:columns-list|colunas-lista|commonscat|commons category|esboço-compositor)\b)/im.test(source)) return [];
    const context = v2221LayoutContext(source);
    const fences = v24FencedArticleBody(source, context, cfg);
    if (fences.length) return fences;
    const edits = v24MoveComposerStub(source, context, cfg);
    const isolated = node => {
        const line = v2221LayoutWholeLine(source, node);
        return !source.slice(line.start, node.start).trim() && !source.slice(node.end, line.end).trim();
    };

    if (cfg.automaticProseGaps !== false) {
        // Leave empty items inside existing, nested or interrupted lists alone.
        for (const item of source.matchAll(/^(\*[ \t]*\r?\n)(?=(?:[ \t]*\r?\n)*={2,6}[^=\r\n])/gm)) {
            const start = item.index, end = start + item[1].length;
            if (/(?:\r?\n)[ \t]*(?:\r?\n)$/.test(source.slice(Math.max(0, start - 140), start)) &&
                v2221LayoutOutside(context, start, end)) {
                edits.push(v2221LayoutEdit(start, end, '', 'v24-empty-standalone-bullet'));
            }
        }
    }

    if (cfg.images !== false && /<gallery\b/i.test(source)) {
        for (const owner of e.v24SyntaxProtected(source, true).ranges) {
            if (owner.kind !== 'gallery') continue;
            const raw = source.slice(owner.start, owner.end);
            if (!isolated(owner) || !/^<gallery(?:[ \t][^{}<>\r\n]*)?>\r?\n[\s\S]*?\r?\n<\/gallery[ \t]*>$/i.test(raw)) continue;
            const at = context.stateAt(owner.start);
            if (['templates','html','tables','links','external'].some(kind => at[kind]?.length)) continue;
            const body = raw.slice(raw.indexOf('\n') + 1, raw.lastIndexOf('\n'));
            if (/<\s*\/?\s*gallery\b/i.test(body)) continue;
            for (const line of raw.matchAll(/^(?:File|Image)(?=:[^\s|<>\[\]{}\r\n][^|<>\[\]{}\r\n]*(?:\||\r?$))/gim)) {
                const start = owner.start + line.index;
                edits.push(v2221LayoutEdit(start, start + line[0].length, 'Ficheiro', 'v24-gallery-file-namespace'));
            }
        }
    }

    if (cfg.endMatter === false) return edits;
    const sisters = new Set();
    const sections = v2221LayoutSections(source, context);
    if (cfg.headings !== false) {
        for (let index = 0; index < sections.length - 1; index++) {
            const parent = sections[index];
            if (parent.level !== 2 || !/^(?:bibliografia|leitura adicional|obras citadas)$/i.test(parent.title)) continue;
            let next = index + 1;
            while (next < sections.length && sections[next].level > 2) next++;
            const children = sections.slice(index + 1, next);
            if (!children.length || children[0].level === 3 ||
                !children.every(child => child.level === children[0].level)) continue;
            for (const child of children) {
                const heading = source.slice(child.start, child.bodyStart);
                if (!/^(={4,6})[^=\r\n]+\1[ \t]*\r?$/.test(heading) || /[{}<>\[\]]/.test(heading)) continue;
                const revised = heading.replace(/^={4,6}/, '===').replace(/={4,6}(?=[ \t]*\r?$)/, '===');
                edits.push(v2221LayoutEdit(child.start, child.bodyStart, revised, 'v24-flat-bibliography-subheadings'));
            }
        }
    }
    for (const node of context.nodes) {
        const raw = source.slice(node.start, node.end);
        if (!v2221LayoutNamed(raw, ['Colunas-lista','Columns-list','Commonscat','Commons category'])) continue;
        const section = sections.find(row => row.eligible && node.start >= row.bodyStart && node.end <= row.end);
        if (!section || !isolated(node) || !v2221LayoutOutside(context, node.start, node.end)) continue;
        if (v2221LayoutNamed(raw, ['Commonscat','Commons category'])) {
            const parsed = v2221LayoutFields(raw);
            if (!parsed || !parsed.fields.every(f => ['1','2'].includes(f.key) &&
                !/[<>\[\]{}\r\n]/.test(f.value))) continue;
            // A default Wikidata target and an explicit target may differ.
            const key = JSON.stringify([...parsed.slots].sort().map(([k,v]) => [k,v.trim()]));
            if (sisters.has(key)) {
                const line = v2221LayoutWholeLine(source, node);
                edits.push(v2221LayoutEdit(line.start, line.next < 0 ? line.end : line.end + 1, '', 'v24-duplicate-commons-box'));
            }
            sisters.add(key);
            continue;
        }
        if (cfg.endMatterColumns === false || cfg.externalLinkColumns === false && /^ligações externas$/i.test(section.title)) continue;
        const header = v2221LayoutHeader(raw);
        const parsed = v2221LayoutFields(raw);
        if (!parsed || !header) continue;
        if (v2221LayoutNamed(raw, ['Columns-list']) &&
            /^[ \t]*[Cc]olumns-list[ \t]*$/.test(header) &&
            v2221LayoutColumnsBody('{{Colunas-lista' + raw.slice(2 + header.length), cfg)) {
            const name = /[Cc]olumns-list/.exec(header);
            edits.push(v2221LayoutEdit(node.start + 2 + name.index, node.start + 2 + name.index + name[0].length,
                'Colunas-lista', 'v24-columns-list-alias'));
            continue;
        }
        const width = parsed.slots.get('colwidth')?.trim();
        const body = parsed.slots.get('1');
        if (parsed.fields.length !== 2 || !parsed.fields.every(field => !field.positional) ||
            !/^[1-9]\d?(?:\.\d+)?em$/.test(width || '') || !body) continue;
        const list = v2221LayoutList(body);
        if (list && list.count < 8) edits.push(v2221LayoutEdit(node.start, node.end, list.body, 'v24-short-width-column-list'));
    }
    return edits;
}
function v24InlineProjectRevision(source, cfg = {}) {
    if (cfg.sectionOnly || cfg.auxiliaryTemplates === false || !/\|[ \t]*rev\s*=/i.test(source)) return [];
    const context = v2221LayoutContext(source);
    for (const node of context.nodes) {
        if (!/^\s*(?:\{\{[Pp][Dd]\}\}[ \t]*\r?\n\s*)?$/.test(source.slice(0,node.start))) break;
        const raw = source.slice(node.start,node.end);
        if (!v2221LayoutNamed(raw, ['Marca de projeto']) || !v2221LayoutOutside(context,node.start,node.end)) continue;
        if (!/^[ \t]+[\p{L}\p{N}]/u.test(source.slice(node.end))) continue;
        const field = v2221LayoutFields(raw)?.fields.find(row => row.key === 'rev');
        const date = /^(20(?:0\d|1\d|20))(\d\d)(\d\d)$/.exec(field?.value.trim() || '');
        if (!date) continue;
        const [, year, month, day] = date.map(Number);
        const valid = new Date(Date.UTC(year, month - 1, day));
        if (valid.getUTCFullYear() !== year || valid.getUTCMonth() !== month - 1 || valid.getUTCDate() !== day) continue;
        return [v2221LayoutEdit(node.start + 1 + field.part.start, node.start + 2 + field.part.end,
            '', 'v24-inline-legacy-project-date')];
    }
    return [];
}
function v24MoveComposerStub(source, context, cfg) {
    if (cfg.endMatter === false || cfg.endTemplateOrder === false || cfg.portals === false) return [];
    const stubs = context.nodes.filter(node => /^\{\{[ \t]*esboço(?:[- _]|[|}])/i.test(source.slice(node.start, node.end)));
    if (stubs.length !== 1) return [];
    const [stub] = stubs;
    const raw = source.slice(stub.start, stub.end);
    if (!/^\{\{[ \t]*esboço-compositor[ \t]*\}\}$/i.test(raw) ||
        !v2221LayoutOutside(context, stub.start, stub.end)) return [];
    const start = v2221LayoutWholeLine(source, stub);
    if (start.next < 0 || source.slice(start.start, start.end).trim() !== raw) return [];
    const portals = context.nodes.filter(node => v2221LayoutNamed(source.slice(node.start, node.end), ['Portal3']));
    if (portals.length !== 1) return [];
    const [portal] = portals;
    if (portal.start <= stub.end || !v2221LayoutOutside(context, portal.start, portal.end)) return [];
    const boundary = v2221LayoutWholeLine(source, portal);
    if (source.slice(boundary.start, boundary.end).trim() !== source.slice(portal.start, portal.end)) return [];
    const between = source.slice(start.next + 1, boundary.start).split(/\r?\n/);
    const allowedBetween = /^\{\{(?:NF|Commonscat)(?:\|[^{}<>\[\]\r\n]*)?\}\}$/i;
    if (between.some(line => line.trim() && !allowedBetween.test(line.trim()))) return [];
    const suffix = source.slice(boundary.end).split(/\r?\n/);
    const allowedAfter = /^(?:\[\[Categoria:[^\]{}<>\r\n]+\]\]|\{\{ORDENAÇÃOPADRÃO:[^{}<>\r\n]+\}\})$/i;
    if (suffix.some(line => line.trim() && !allowedAfter.test(line.trim()))) return [];
    const newline = v2221LayoutNewline(source);
    return [v2221LayoutEdit(start.start, boundary.end,
        source.slice(start.next + 1, boundary.end).replace(/\r$/, '') + newline + newline + raw +
            (source[boundary.end - 1] === '\r' ? '\r' : ''), 'v24-composer-stub-after-portal')];
}
function v24FiniteStage(cfg){return cfg?.namespaceNumber===1?'inline-project24':'finite24'}
function v24FiniteStructurePlan(source,cfg){return v2221LayoutSubplan(source,v24FiniteStage(cfg),cfg)}
function v24FiniteStructureProof(before,after,plan,cfg){return v2221LayoutSubproof(before,after,plan,cfg,v24FiniteStage(cfg))}
function v2221LayoutSubplan(e,t,cfg={}){const r={source:e,sourceHash:typeof e==='string'?f(e):null,text:e,edits:[],name:t};const o=!!cfg.discussionPage||Number.isInteger(cfg.namespaceNumber)&&cfg.namespaceNumber>0&&cfg.namespaceNumber%2===1;if((t==='talk'||t==='inline-project24')?!v2221LayoutScope(e,cfg,true):o||!v2221LayoutScope(e,cfg,false))return r;const i={columns:v2221LayoutColumnsEdits,'bibliography-boundary':v2221LayoutBibliographyEdits,sisters:v2221LayoutSisterEdits,portals:v2221LayoutPortalEdits,authority:v2221LayoutAuthorityEdits,stubs:v2221LayoutStubEdits,footer:v2221LayoutFooterEdits,whitespace:v2221LayoutWhitespaceEdits,finite24:v24FiniteStructure,'inline-project24':v24InlineProjectRevision,talk:v2221LayoutTalkEdits}[t];if(!i)return r;try{const t=i(e,cfg).filter(t=>e.slice(t.start,t.end)!==t.text).sort((e,t)=>e.start-t.start||e.end-t.end);if(!t.length||t.some((e,n)=>n&&e.start<t[n-1].end))return r;return{...r,edits:t,text:n(e,t)}}catch{return r}}function v2221LayoutSubproof(e,t,r,cfg={},o=r?.name){try{if(!r||r.name!==o||r.source!==e||r.sourceHash!==f(e)||r.text!==t||n(e,r.edits)!==t)return false;const i=v2221LayoutSubplan(e,o,cfg);return i.text===t&&JSON.stringify(i.edits)===JSON.stringify(r.edits)}catch{return false}}function v2221LayoutPlan(e,cfg={}){const t={source:e,sourceHash:typeof e==='string'?f(e):null,text:e,edits:[],steps:[]};for(const e of Fr){const n=t.text,r=v2221LayoutSubplan(n,e,cfg);if(r.text===n||!v2221LayoutSubproof(n,r.text,r,cfg,e))continue;t.text=r.text;t.steps.push({name:e,sourceHash:r.sourceHash,edits:r.edits})}if(t.text!==e)t.edits=[v2221LayoutEdit(0,e.length,t.text,'v2221-layout-local-components',t.steps.reduce((e,t)=>e+t.edits.reduce((e,t)=>e+(t.count??1),0),0),{steps:t.steps.map(e=>e.name),sourceHash:t.sourceHash})];return t}function v2221LayoutProof(e,t,r,cfg={}){try{if(!r||r.source!==e||r.sourceHash!==f(e)||r.text!==t||n(e,r.edits)!==t)return false;const o=v2221LayoutPlan(e,cfg);return o.text===t&&JSON.stringify(o.steps)===JSON.stringify(r.steps)}catch{return false}}function v2221LayoutColumnsPlan(e,cfg={}){return v2221LayoutSubplan(e,'columns',cfg)}function v2221LayoutColumnsProof(e,t,n,cfg={}){return v2221LayoutSubproof(e,t,n,cfg,'columns')}function v2221LayoutBibliographyPlan(e,cfg={}){return v2221LayoutSubplan(e,'bibliography-boundary',cfg)}function v2221LayoutBibliographyProof(e,t,n,cfg={}){return v2221LayoutSubproof(e,t,n,cfg,'bibliography-boundary')}function v2221LayoutSistersPlan(e,cfg={}){return v2221LayoutSubplan(e,'sisters',cfg)}function v2221LayoutSistersProof(e,t,n,cfg={}){return v2221LayoutSubproof(e,t,n,cfg,'sisters')}function v2221LayoutPortalsPlan(e,cfg={}){return v2221LayoutSubplan(e,'portals',cfg)}function v2221LayoutPortalsProof(e,t,n,cfg={}){return v2221LayoutSubproof(e,t,n,cfg,'portals')}function v2221LayoutAuthorityPlan(e,cfg={}){return v2221LayoutSubplan(e,'authority',cfg)}function v2221LayoutAuthorityProof(e,t,n,cfg={}){return v2221LayoutSubproof(e,t,n,cfg,'authority')}function v2221LayoutStubsPlan(e,cfg={}){return v2221LayoutSubplan(e,'stubs',cfg)}function v2221LayoutStubsProof(e,t,n,cfg={}){return v2221LayoutSubproof(e,t,n,cfg,'stubs')}function v2221LayoutFooterPlan(e,cfg={}){return v2221LayoutSubplan(e,'footer',cfg)}function v2221LayoutFooterProof(e,t,n,cfg={}){return v2221LayoutSubproof(e,t,n,cfg,'footer')}function v2221LayoutWhitespacePlan(e,cfg={}){return v2221LayoutSubplan(e,'whitespace',cfg)}function v2221LayoutWhitespaceProof(e,t,n,cfg={}){return v2221LayoutSubproof(e,t,n,cfg,'whitespace')}function v2221LayoutTalkPlan(e,cfg={}){return v2221LayoutSubplan(e,'talk',cfg)}function v2221LayoutTalkProof(e,t,n,cfg={}){return v2221LayoutSubproof(e,t,n,cfg,'talk')}function v2221CitationEmptyPartsPrerequisitePlan(e,cfg={}){if(!v222Scope(e,cfg)||cfg.citations===false)return v222EditsPlan(e,[]);const t=Nt(e,cfg);if(!Tt(e,t.text,t,cfg))return v222EditsPlan(e,[]);const n=t.edits.filter(e=>e.ruleId==='v219CitationEmptyParts').map(e=>({...e,count:1,kind:'source-proved-empty-anonymous-citation-part'}));return v2221CitationEditsPlan(e,n,cfg)}function v2221CitationEmptyPartsPrerequisiteProof(e,t,n,cfg={}){return v222PlanProof(e,t,n,cfg,v2221CitationEmptyPartsPrerequisitePlan)}function v2221CitationMonthYearPrerequisitePlan(e,cfg={}){const t=[];if(!v222Scope(e,cfg)||cfg.citations===false||cfg.dates===false||cfg.automaticParameterNames===false||cfg.automaticCitationDateValues===false)return v222EditsPlan(e,t);const n=Ft(e,cfg);for(const e of n.edits||[]){if(!['typed-native-month-year-pair','typed-year-month-scalar'].includes(e.proof?.kind))continue;t.push({...e,count:1,kind:'source-proved-native-citation-month-year'})}return v2221CitationEditsPlan(e,t,cfg)}function v2221CitationMonthYearPrerequisiteProof(e,t,n,cfg={}){return v222PlanProof(e,t,n,cfg,v2221CitationMonthYearPrerequisitePlan)}function v2221CitationTypedTargetAllowed(e,t){const n=v222Fields(e);return!!t&&!!n&&!n.fields.some(e=>/[{}]/.test(e.value))&&!!v2221CitationHeaderEquivalent(e,t.target)&&v2221CitationTypedAnchorBinding(t.text)!==null}function v2221CitationLiteralBankContext(e){if(!v2221ReferenceWellFormedOwners(e))return null;const t=O(e);if(t.unclosed.length||t.empties.length||t.shield.unclosed.length)return null;const n=v2221ReferenceRows(e).filter(e=>e.native&&e.descriptor?.safe&&e.descriptor.bank);return{observed:t,rows:n}}function v2221CitationLiteralBankCall(e,t,n,r){if(!r||t.size&&t.size!==2||t.end-t.start>131072||n.protected.some(e=>e.start<t.end&&t.start<e.end)||n.nodes.some(e=>e.start<t.start&&t.end<=e.end))return null;const o=e.slice(t.start,t.end),a=r.observed.refs.find(e=>e.container&&e.valid&&e.close&&e.body?.trim()===o&&e.start<t.start&&t.end<e.end&&e.attrs?.name&&Object.keys(e.attrs).every(e=>e==='name'||e==='group')&&Y(e.attrs));if(!a)return null;const s=r.rows.find(e=>e.start===a.container.start&&a.end<e.end&&e.descriptor.group===a.group);if(!s)return null;const l=r.observed.refs.filter(e=>e.body!==null&&e.attrs?.name===a.attrs.name&&(e.group||'')===(a.group||''));if(l.length!==1)return null;const c=i(o);if(!ue(c.parts[0]))return null;return{raw:o,p:c,ownerWitness:{kind:'complete-native-literal-html-reference-bank',bankHash:f(s.raw),referenceName:a.attrs.name,referenceGroup:a.group||'',bodyHash:f(a.body)}}}function v2221CitationTypedPlan(source, cfg = {}) {
    const edits = [];
    if (!v222Scope(source, cfg) || cfg.citations === false || cfg.automaticParameterNames === false) {
        return v222EditsPlan(source, edits);
    }
    const context = e.v2217ReferenceOwnerContext(source);
    const hasLiteralBank = /<references\b/i.test(source);
    let banks;
    for (const node of context.nodes) {
        let call = e.v2217ReferenceLiteralCall(source, node, context);
        if (!call && hasLiteralBank) {
            if (banks === undefined) banks = v2221CitationLiteralBankContext(source);
            call = v2221CitationLiteralBankCall(source, node, context, banks);
        }
        if (!call) continue;
        const target = e.v2217CitationTarget(call.raw);
        if (!target) continue;
        edits.push({
            start: node.start, end: node.end, text: target.text, count: target.count,
            kind: 'source-proved-generic-citation-type',
            proof: {
                sourceHash: e.v24SyntaxHash(call.raw), candidateHash: e.v24SyntaxHash(target.text),
                nativeContract: target.witness, ...(call.ownerWitness ? { owner: call.ownerWitness } : {})
            }
        });
    }
    return v222EditsPlan(source, edits.filter(edit => !edits.some(
        other => other !== edit && other.start < edit.end && edit.start < other.end)));
}function v2221CitationTypedProof(e,t,n,cfg={}){return v222PlanProof(e,t,n,cfg,v2221CitationTypedPlan)}function v2221CitationTypedAnchorBinding(e){const t=Ge(e),n=t&&q(t),r=v222Fields(e);if(!t||!n||!r||r.parts.length!==r.fields.length+1)return null;const o=[];for(const e of['Ref','Mode']){const i=r.fields.filter(t=>v222CitationRoles(t.key,n).includes(e));if(i.length>1)return null;if(i.length){const r=i[0];if(!v222CitationTargetAccepted(t,r.key,n)||!r.value.trim()||/[{}<>\r\n]/.test(r.value.trim()))return null;o.push([e,r.value.trim()])}}return JSON.stringify(o)}function v2221CitationTypedRetentionAlternatives(e,t,cfg={}){const n=new Set;if(!v222Scope(e,cfg)||cfg.citations===false||cfg.automaticParameterNames===false)return n;const o=[];for(const e of r(pe(t)).nodes){const n=t.slice(e.start,e.end),r=v2221CitationTypedAnchorBinding(n);if(r===null)continue;const i=Bt(n,cfg);if(i!==null)o.push({raw:n,key:i,binding:r})}for(const t of r(pe(e)).nodes){const r=e.slice(t.start,t.end),a=v222Fields(r);if(!a||!de(a.header,'Citation')||a.fields.some(e=>/[{}]/.test(e.value)))continue;const s=_t(r);if(!s||!v2221CitationHeaderEquivalent(r,s.target))continue;const l=v2221CitationTypedAnchorBinding(s.text),c=Bt(s.text,cfg),u=Bt(r,cfg);if(l===null||c===null||u===null)continue;if(o.some(e=>e.key===c&&e.binding===l&&de(i(e.raw).parts[0],s.target)))n.add(u)}for(const r of v2222CitationRetentionContext(e,t,cfg).alternatives)n.add(r);return n}const qr=Object.freeze(['owner-closure','syntax','attributes','bank-alias','isolation','groups','definitions','orphans','punctuation','legacy-notes','collectors','numeric-names','names','spacing']);const _r=Object.freeze(['nota','lower-alpha','Nota','nt']);const Br=Object.freeze(['upper-alpha','upper-roman','lower-roman','lower-greek']);function v2221ReferenceScope(e,cfg={}){return typeof e==='string'&&v222ReferenceScope(e,cfg)&&cfg.references!==false}function v2221ReferenceIdentity(e){return we(String(e??'')).normalize('NFC')}function v2221ReferenceKey(e,t){return JSON.stringify([v2221ReferenceIdentity(e),v2221ReferenceIdentity(t)])}let v23LastReferenceSource=null,v23LastReferenceShield=null;
function v23ReferenceShield(source){if(source!==v23LastReferenceSource){const shield=e.v24SyntaxProtected(source,true);if(source.length>524288)return shield;v23LastReferenceSource=source;v23LastReferenceShield=shield}return v23LastReferenceShield}
function v2221ReferenceOutside(source, start, end, view = null) {
    // This check only reads the cached shield. Other readers still receive
    // their own copies for editing and indexing.
    const shield = v23ReferenceShield(source);
    if (v2239ReferenceOverlaps(shield.ranges, start, end)) return false;
    const context = e.v24SyntaxContext(view || shield.view, start);
    return !['templates', 'tables', 'links', 'external', 'html'].some(key => context[key]?.length);
}function v2221ReferenceAttrs(e){const t=[],n=/\s+([\p{L}][\p{L}\d-]*)\s*(==|=|:)\s*(?:"([^"<>]*)"|'([^'<>]*)'|“([^”<>]*)”|‘([^’<>]*)’|([^\s"'=<>`]+))/gu;let r,o=0;while(r=n.exec(e)){if(e.slice(o,r.index).trim())return null;const i={nome:'name',nom:'name',nombre:'name',grupo:'group',groupe:'group',gruppo:'group',gruppe:'group'}[r[1].toLowerCase()]||r[1].toLowerCase(),a=r[3]??r[4]??r[5]??r[6]??r[7];if(!['name','group'].includes(i)||!a||a!==a.trim()||/[{}\[\]<>|&"'\r\n]/.test(a))return null;t.push({key:i,value:a,raw:r[0]});o=n.lastIndex}if(e.slice(o).trim())return null;const i=new Map;for(const e of t){if(i.has(e.key)&&i.get(e.key)!==e.value)return null;i.set(e.key,e.value)}return{fields:t,values:i}}function v2221ReferenceAttributeEdits(e){const r=t(e).view,o=[];for(let t=r.indexOf('<');t>=0;){const n=W(r,t);t=r.indexOf('<',n?n.end:t+1);if(!n||n.name!=='ref'||n.close||n.typo)continue;const i=v2221ReferenceAttrs(n.attrs);if(!i)continue;const a=[...i.values],s=a.map(([e,t])=>' '+e+'="'+t+'"').join('');const l='<ref'+s+(n.self?' />':'>');const c=G(n.attrs),u=!c||Object.keys(c).some(e=>!['name','group'].includes(e));if(!u&&i.fields.length===a.length&&!i.fields.some(e=>/[“”‘’]|\s(?:name|group)\s*(?:==|:)/u.test(e.raw)||!/^\s+(?:name|group)\s*=/.test(e.raw)))continue;if(l===n.raw||!v2221ReferenceOutside(e,n.start,n.end,r))continue;o.push({start:n.start,end:n.end,text:l,count:Math.max(1,i.fields.length-a.length+a.filter(([e])=>!c||!Object.hasOwn(c,e)).length),kind:'v2221-ref-attributes',proof:{name:i.values.get('name')||'',group:i.values.get('group')||'',self:n.self,fields:a}})}if(!o.length)return o;const i=n(e,o),a=O(i),s=new Map;for(const e of a.refs){if(!e.attrs?.name||e.body===null)continue;const t=v2221ReferenceKey(e.group,e.attrs.name);if(!s.has(t))s.set(t,new Set);s.get(t).add(e.body)}for(const e of a.helpers||[])for(const t of e.calls||[]){if(!t.value||t.body===null)continue;const e=v2221ReferenceKey(t.group,t.value);if(!s.has(e))s.set(e,new Set);s.get(e).add(t.body)}return o.filter(e=>{const t=v2221ReferenceKey(e.proof.group,e.proof.name);return!e.proof.name||s.get(t)?.size===1})}function v2221ReferenceBank(e,t=''){if(!e.trim())return true;const n=O(e);if(n.unclosed.length||n.empties.length||n.helpers.length)return false;let r=0;for(const o of n.refs){const n=e.slice(r,o.start).replace(/<!--[\s\S]*?-->/g,'');if(n.trim()||!o.valid||!o.attrs?.name||o.body===null||!Y(o.attrs)||o.group&&o.group!==t)return false;r=o.end}return n.refs.length>0&&!e.slice(r).replace(/<!--[\s\S]*?-->/g,'').trim()}function v2221ReferenceDescriptor(e){const t=i(e),n=fe(t.parts[0]),r=Mt(n),o=ve(e);if(/^#tag\s*:\s*references$/i.test(n)){const t=v(e.slice(2,-2));if(!t)return null;const r=t[1]?.text||'',o=t.slice(2).map(e=>/^\s*(group|responsive)\s*=([\s\S]*)$/.exec(e.text));if(o.some(e=>!e)||new Set(o.map(e=>e[1])).size!==o.length)return{recognized:true,safe:false,raw:e,head:n};const i=o.find(e=>e[1]==='group')?.[2].trim()||'',a=o.find(e=>e[1]==='responsive')?.[2].trim();if(/[{}<>\[\]|&\r\n]/.test(i)||a!==undefined&&!['0','1'].includes(a)||!v2221ReferenceBank(r,i))return{recognized:true,safe:false,raw:e,head:n};return{recognized:true,safe:true,raw:e,head:n,nativeFunction:true,group:i,groups:[i],note:!!i,default:!i,bank:r,noteBank:!!i&&!!r,presentationFields:a===undefined?0:1}}const a=r==='notas',s=r==='notas e referências',l=['notelist','listanota','notefoot','rodapénota','rodapenota'].includes(r),c=r==='reflist',u=!!Re(n)||r==='references:'&&t.parts.length===1||['referências','referencias','referência','refereencias','referncias','referênicas','refrências','referênçias','referéncias'].includes(r);if(!a&&!s&&!l&&!c&&!u||!ue(t.parts[0]))return null;const f={recognized:true,head:n,key:r,note:a,combined:s,notelist:l,reflist:c,refs:u,raw:e};if(!o)return{...f,safe:false};const d=[...o],p=c||l?['group','grupo']:['grupo'],m=d.filter(([e])=>p.includes(e));if(m.length>1)return{...f,safe:false};const g=m.length?m[0][1].trim():l?'lower-alpha':a?'nota':'';if(/[{}<>\[\]|&\r\n]/.test(g))return{...f,safe:false};const h=new Set(['col','colwidth','largcol','larguracol','col_notas','notas_col','col_ref','ref_col']);if(c||l)h.add('1');const y=new Set([...h,...p,'refs',...a?['notas']:[]]);if(d.some(([e,t])=>!y.has(e)||h.has(e)&&t.trim()&&!/^(?:[1-9]\d?(?:\.\d+)?(?:em|px)?|auto)$/.test(t.trim())))return{...f,safe:false};const b=d.filter(([e])=>['refs','notas'].includes(e));if(b.length>1||b.length&&!v2221ReferenceBank(b[0][1],g))return{...f,safe:false};const C=b[0]?.[1]||'',x=s?['nota','lower-alpha',m.length?g:'Nota','nt','']:a?[g,'lower-alpha']:[g];return{...f,safe:true,group:g,groupExplicit:m.length>0,groups:[...new Set(x)],bank:C,bankKey:b[0]?.[0]||'',presentationFields:d.filter(([e])=>h.has(e)).length,noteBank:!!C&&(a||l||!!g),default:s||!a&&!l&&!g}}function v2221ReferenceNativeRow(e,t){const n=G(t.attrs);if(!n||Object.keys(n).some(e=>!['group','responsive'].includes(e))||n.responsive!==undefined&&!['0','1'].includes(n.responsive)||/[{}<>\[\]|&\r\n]/.test(n.group||''))return null;let r=t.end,o='';if(!t.self){const t=/<\s*\/\s*references\s*>/gi;t.lastIndex=r;const i=t.exec(e);if(!i)return null;o=e.slice(r,i.index);r=t.lastIndex;if(!v2221ReferenceBank(o,n.group||''))return null}const i=n.group||'';return{start:t.start,end:r,raw:e.slice(t.start,r),native:true,descriptor:{safe:true,native:true,group:i,groups:[i],note:!!i,default:!i,bank:o,noteBank:!!i&&!!o,presentationFields:n.responsive===undefined?0:1}}}function v2221ReferenceInnerCollector(e){const t=e.trim();if(!t)return null;if(t.startsWith("\u007b\u007b")){const e=b(t);if(e.unclosed.length||!e.nodes.some(e=>e.start===0&&e.end===t.length&&e.size===2))return null;const n=v2221ReferenceDescriptor(t);return n?.safe?n:null}const n=W(t,0);if(!n||n.name!=='references'||n.close||n.typo)return null;const r=v2221ReferenceNativeRow(t,n);return r?.end===t.length?r.descriptor:null}function v2221ReferenceRows(e){const n=t(e).view,r=[],o=b(n).nodes;for(const t of o){if(t.size!==2||!v2221ReferenceOutside(e,t.start,t.end,n))continue;const o=e.slice(t.start,t.end),a=v2221ReferenceDescriptor(o);if(a){r.push({...t,raw:o,head:a.head,descriptor:a});continue}const s=fe(i(o).parts[0]),l=ve(o);if(de(s,'Colunas-lista')&&l&&l.has('1')&&/^[1-9]$/.test(l.get('1').trim())&&l.has('2')&&[...l.keys()].every(e=>e==='1'||e==='2')){const e=v2221ReferenceInnerCollector(l.get('2'));if(e)r.push({...t,raw:o,head:e.head,descriptor:e,wrapper:true})}}for(let t=n.indexOf('<');t>=0;){const o=W(n,t);t=n.indexOf('<',o?o.end:t+1);if(!o||o.close||o.typo)continue;if(o.name==='references'&&v2221ReferenceOutside(e,o.start,o.end,n)){const t=v2221ReferenceNativeRow(e,o);if(t)r.push(t)}if(o.name==='div'&&!o.self&&v2221ReferenceOutside(e,o.start,o.end,n)){const t=G(o.attrs);if(!t||Object.keys(t).length!==1||!(t.class==='references'||typeof t.style==='string'&&/^\s*column-count\s*:\s*[1-9]\s*;?\s*$/i.test(t.style)))continue;const n=/<\/div\s*>/gi;n.lastIndex=o.end;const i=n.exec(e);if(!i)continue;const a=v2221ReferenceInnerCollector(e.slice(o.end,i.index));if(!a)continue;r.push({start:o.start,end:n.lastIndex,raw:e.slice(o.start,n.lastIndex),head:a.head,descriptor:a,wrapper:true})}}return r.sort((e,t)=>e.start-t.start||t.end-e.end).filter((e,t,n)=>!n.some((n,r)=>r<t&&n.start<=e.start&&n.end>=e.end))}function v2221ReferenceBankAliasEdits(e){const t=v2221ReferenceRows(e),r=O(e),o=[];for(const i of t){const t=i.descriptor;if(!t?.recognized||t.safe||i.wrapper||!de(t.head,'Referências'))continue;const a=ve(i.raw);if(!a||a.size!==1)continue;const bankKey=[...a.keys()][0];if(!['referências','referencias','ref'].includes(bankKey))continue;const s=a.get(bankKey);if(!s.trim()||!v2221ReferenceBank(s))continue;const l=O(s).refs,c=new Set;let u=true;for(const e of l){const t=v2221ReferenceKey(e.group,e.attrs.name);if(c.has(t)||e.group||!e.body?.trim()){u=false;break}c.add(t);const n=r.refs.some(e=>(e.start<i.start||e.start>=i.end)&&e.attrs?.name&&v2221ReferenceKey(e.group,e.attrs.name)===t)||r.helpers.some(e=>e.eligible&&(e.calls||[]).some(e=>e.value&&v2221ReferenceKey(e.group,e.value)===t));if(!n){u=false;break}}if(!u)continue;const f=v(i.raw.slice(2,-2));if(f?.length!==2)continue;const d=f[1];if(d.text.trimStart().split(/[\s=]/,1)[0]!==bankKey)continue;const p=i.start+2+d.start+d.text.indexOf(bankKey),m={start:p,end:p+bankKey.length,text:'refs',count:1,kind:'v2221-native-reference-bank-key',proof:{collector:t.head,bankPreserved:s,identities:[...c]}};const g=n(e,[m]),h=v2221ReferenceRows(g),y=O(g),b=new Map;if(!v2221ReferenceClosed(g,h))continue;for(const e of y.refs)if(e.attrs?.name&&e.body!==null){const t=v2221ReferenceKey(e.group,e.attrs.name);if(!b.has(t))b.set(t,new Set);b.get(t).add(e.body)}for(const e of y.helpers)for(const t of e.calls||[])if(t.value&&t.body!==null){const e=v2221ReferenceKey(t.group,t.value);if(!b.has(e))b.set(e,new Set);b.get(e).add(t.body)}if([...c].some(e=>b.get(e)?.size!==1))continue;o.push(m)}return v222ReferenceEdits(e,o)}function v2221ReferenceHeadingChain(e,t){const n=[];let r=t;while(true){const t=/(?:^|\n)(={2,6})[ \t]*(Referência|Referências|Referencias|References|Reference|Notas|Notes|Notas e referências|Notes and references|References and notes|Footnotes|Notas de rodapé|Referencias y notas|Notas y referencias|Citações|Citations)[ \t]*\1[ \t]*\r?\n[ \t\r\n]*$/i.exec(e.slice(0,r));if(!t)break;const o=t.index+(t[0][0]==='\n'?1:0);n.unshift({start:o,end:r,name:t[2],level:t[1].length});r=o}return n}function v2221ReferenceHeadingTargeted(e,t){return t.some(t=>{const n=t.name.replace(/_/g,' ').normalize('NFC').toLowerCase();return[...e.matchAll(/\[\[\s*#([^|\]]+)/g)].some(e=>e[1].replace(/_/g,' ').trim().normalize('NFC').toLowerCase()===n)})}function v2221ReferenceIsolationEdits(e){const t=new Set;for(const n of v2221ReferenceRows(e)){const r=e.lastIndexOf('\n',n.start-1)+1,o=e.indexOf('\n',n.end),i=o<0?e.length:o;if(e.slice(r,n.start).trim())t.add(n.start);if(e.slice(n.end,i).trim())t.add(n.end)}return[...t].map(e=>({start:e,end:e,text:'\n\n',count:1,kind:'v2221-reference-isolation'}))}function v2221ReferenceClosed(e,t,n=null){if(O(e,true).helpers.some(e=>e.helperKind==='r'&&!e.eligible))return false;const r=t.filter(e=>e.descriptor?.safe&&e.descriptor.nativeFunction&&!e.descriptor.bank);const o=r.length?s(e,r):e;return v222ReferenceKnownProducers(o,t,n)}function v2221ReferenceOpaqueConsumers(e,t,n=null){const r=n||O(e);return xe(r.view).filter(e=>!t.some(t=>t.descriptor?.safe&&t.start<=e.start&&e.end<=t.end))}function v2221ReferenceGroupEdits(e){const t=v2221ReferenceRows(e),n=O(e),r=new Set(n.refs.map(e=>e.group||'').filter(Boolean));for(const e of n.helpers||[])for(const t of e.calls||[])if(t.group)r.add(t.group);if(r.size!==1||v2221ReferenceOpaqueConsumers(e,t,n).length||t.some(e=>e.descriptor?.recognized&&!e.descriptor.safe))return[];const o=[...r][0];if(_r.includes(o)||Br.includes(o)||!o||/[&"'{}<>\[\]|\r\n]/.test(o)||!v2221ReferenceClosed(e,t,o))return[];const i=t.filter(e=>e.descriptor?.safe&&e.descriptor.group===o);if(i.length!==1||i[0].descriptor.bank||t.some(e=>e.descriptor?.groups?.some(e=>e&&e!==o)))return[];const a=[];for(const t of n.refs){if(t.group!==o)continue;if(!t.valid||t.container||!t.attrs||!Y(t.attrs))return[];const n=W(e,t.start);if(!n||t.attrs.group!==o)return[];const r=n.raw.replace(/(\bgroup\s*=\s*)(?:"[^"]*"|'[^']*'|[^\s>]+)/i,'$1"nota"');if(r===n.raw)return[];a.push({start:n.start,end:n.end,text:r,count:1,kind:'v2221-single-note-group'})}for(const e of n.helpers||[]){if(!e.eligible||e.helperKind!=='note')return[];if(!(e.calls||[]).some(e=>e.group===o))continue;const t=v(e.raw.slice(2,-2));if(!t)return[];let n=0;for(const r of t.slice(1)){const t=/^\s*(group|grupo)\s*=([\s\S]*)$/.exec(r.text);if(!t||t[2].trim()!==o)continue;const i=e.start+2+r.start+r.text.indexOf('=')+1;a.push({start:i,end:e.start+2+r.end,text:t[2].replace(o,'nota'),count:1,kind:'v2221-helper-note-group'});n++}if(n!==1)return[]}const s=i[0];a.push({start:s.start,end:s.end,text:"\u007b\u007bNotas}}",count:1,kind:'v2221-single-note-group-collector'});return a}function v2221ReferenceCustomOwner(e,n,r=null){const o=t(e).view,i=ge(e,n,o);if(i?.syntax==='html')return true;if(['native-provider','prior-unheaded-renderer'].includes(i?.syntax))return!r||r.native||r.nativeFunction||r.reflist||r.notelist||!r.note&&!r.combined&&!Re(r.head||'');if(i?.syntax==='wiki'&&r?.safe&&r.refs&&!r.reflist&&v2221ReferenceRows(e).some(e=>e.start>=i.end&&e.end<=n&&(e.raw==="\u007b\u007bNotas|nível=0}}"||e.descriptor?.safe&&(e.descriptor.note||e.descriptor.notelist||e.descriptor.combined||!!e.descriptor.group))))return false;if(i?.syntax==='unknown-provider'&&de(i.provider||'','Correlatos')&&!v222ReferenceHeadingFreeCorrelatos(e.slice(i.start,i.end)))return true;const a=[...o.slice(0,n).matchAll(/(?:^|\n)(={1,6})[ \t]*([^\r\n]+?)[ \t]*\1[ \t]*\r?\n/g)];const s=a.at(-1);if(!s)return false;const l=Mt(s[2]),c=s.index+s[0].length;return!v2221ReferenceHeadingChain(e,n).length&&(!e.slice(c,n).trim()||['referências','referência','referencias','references','reference','notas','notes','fontes','sources','fuentes','quellen','出典','المراجع','источники','obras consultadas','fontes consultadas','fontes e notas','notas explicativas','referências bibliográficas','bibliografia'].includes(l))}function v2221ReferenceLegacyManualOwner(e,n){const r=ge(e,n,pe(e));if(r?.syntax!=='unknown-provider')return r;if(!v2221ReferenceCustomOwner(e,n))return null;const o=t(e).view,i=[...o.slice(0,n).matchAll(/(?:^|\n)(={2,6})[ \t]*([^\r\n]+?)[ \t]*\1[ \t]*\r?\n/g)].at(-1);return i?{start:i.index+(i[0][0]==='\n'?1:0),end:i.index+i[0].length,name:Mt(i[2]),level:i[1].length,syntax:'wiki'}:null}function v2221ReferenceCollectorText(e,t=false){if(!e?.safe||e.noteBank)return null;if(e.combined&&e.groupExplicit&&!['Nota'].includes(e.group))return null;if(e.note&&(!['nota','lower-alpha'].includes(e.group)||e.groupExplicit&&e.group===''))return null;if(e.notelist&&!['nota','lower-alpha'].includes(e.group))return null;if(e.group&&!['nota','lower-alpha'].includes(e.group))return null;const n=e.combined?'Notas e referências':e.note||e.notelist||!!e.group?'Notas':'Referências';return"\u007b\u007b"+n+(e.bank?'|refs='+e.bank:'')+(t&&!e.combined?'|nível=0':'')+'}}'}function v2221ReferenceCombinable(e){return!!e?.safe&&!e.noteBank&&e.groups.every(e=>e===''||_r.includes(e))&&!(e.note&&e.group==='')&&!(e.combined&&e.groupExplicit&&e.group!=='Nota')}function v2221ReferenceCollectorOperationCount(e,t){if(t==='')return 1;const n=e.descriptor,r=n.raw??(e.wrapper?null:e.raw);if(r===t)return 0;if(r?.startsWith("\u007b\u007b")&&t.startsWith("\u007b\u007b")){const e=ve(r),n=ve(t);if(e&&n){const o=i(r).parts[0].trim(),a=i(t).parts[0].trim();let s=o===a?0:1;for(const t of new Set([...e.keys(),...n.keys()]))if(e.has(t)!==n.has(t)||e.get(t)!==n.get(t))s++;return s||1}}return 1+(n.presentationFields||0)}function v22222PriorReferenceCollectorEdits(e,cfg={}){if(cfg.headings===false||cfg.automaticReferenceCollectorHeadings===false)return[];const t=v2221ReferenceRows(e),n=O(e),r=[],o=new Set;const i=v2221ReferenceOpaqueConsumers(e,t,n);const a=n.refs.some(e=>_r.includes(e.group))||(n.helpers||[]).some(e=>_r.includes(e.nativeGroup)||(e.calls||[]).some(e=>_r.includes(e.group)));const s=n.refs.some(e=>e.valid&&!e.group)||(n.helpers||[]).some(e=>e.helperKind==='generated-note'&&!e.nativeGroup||e.helperKind==='note'&&e.eligible&&(e.calls||[]).some(e=>!e.group&&e.body!==null));for(let l=0;l<t.length;l++){const c=t[l];if(o.has(c))continue;const u=[c];let f=l+1;while(f<t.length){const n=t[f],r=v2221ReferenceHeadingChain(e,n.start),o=r[0]?.start??n.start,i=e.slice(u.at(-1).end,o);if(i.replace(/<!--[\s\S]*?-->/g,'').trim())break;u.push(n);f++}const d=v2221ReferenceHeadingChain(e,c.start),v=d[0]?.start??c.start;const p=u.every(t=>{const n=v2221ReferenceHeadingChain(e,t.start);return v2221ReferenceCombinable(t.descriptor)&&!v2221ReferenceHeadingTargeted(e,n)&&!(n.length&&(n[0].level!==2||n.some((e,t)=>t&&e.level<=n[t-1].level)))}),m=u.some(e=>e.descriptor?.default),g=u.some(e=>e.descriptor?.note||e.descriptor?.notelist||e.descriptor?.combined||!!e.descriptor?.group),h=u.filter(e=>e.descriptor?.bank);const y=n.refs.some(e=>!e.container&&e.start>=u.at(-1).end)||n.helpers.some(e=>e.start>=u.at(-1).end);if(cfg.unifiedNotesReferences!==false&&p&&u.length>1&&m&&!y&&!v2221ReferenceCustomOwner(e,c.start,c.descriptor)&&h.length<=1){const n=v2221ReferenceClosed(e,t),l=g&&(a||!n)||a&&s&&n&&!i.length&&!t.some(e=>e.descriptor?.recognized&&!e.descriptor.safe)?'Notas e referências':'Referências',f=h[0]?.descriptor.bank||'',d=(e.slice(v,u.at(-1).end).match(/<!--[\s\S]*?-->/g)||[]).join('\n'),p=(d?d+'\n':'')+"\u007b\u007b"+l+(f?'|refs='+f:'')+'}}';const m=[...new Set(u.flatMap(e=>e.descriptor.groups))].sort(),y=(l==='Notas e referências'?['','Nota','lower-alpha','nota','nt']:['']).sort(),b=JSON.stringify(m)===JSON.stringify(y);if(n||!f&&b){const t=u.reduce((t,n)=>t+v2221ReferenceHeadingChain(e,n.start).filter(e=>e.start>=v).length,0),i="\u007b\u007b"+l+(f?'|refs='+f:'')+'}}',a=u.length-1+v2221ReferenceCollectorOperationCount(c,i)+t+u.filter(e=>e.wrapper).length;if(e.slice(v,u.at(-1).end)!==p)r.push({start:v,end:u.at(-1).end,text:p,count:a,kind:'v2221-reference-collector-convergence',proof:{groups:u.map(e=>e.descriptor.groups),bankPreserved:f,closedProducerGraph:n,sameConsumerCoverage:b,sourceGroups:m,targetGroups:y}});u.forEach(e=>o.add(e));continue}}for(const n of u){o.add(n);const l=n.descriptor,c=v2221ReferenceHeadingChain(e,n.start),u=c.length&&(c[0].level!==2||c.some((e,t)=>t&&e.level<=c[t-1].level)),f=v2221ReferenceHeadingTargeted(e,c)||!!u,d=f||!c.length&&v2221ReferenceCustomOwner(e,n.start,l);const v=t.some(e=>e!==n&&e.descriptor?.recognized&&!e.descriptor.safe)||i.some(e=>e.start<n.start||e.end>n.end);const p=l.note&&!l.native&&!l.nativeFunction&&!l.notelist||l.refs&&!l.reflist&&!!Re(l.head||''),m=d&&p&&(!c.length||c[0].level===6);let g=v2221ReferenceCollectorText(l,d&&!m);if(g===null)continue;let h=c.length&&!f?c[0].start:n.start;if(cfg.unifiedNotesReferences!==false&&l.default&&!l.combined&&!d&&a&&s&&!v&&!t.some(e=>e!==n&&e.descriptor?.groups?.some(e=>_r.includes(e)))&&v2221ReferenceClosed(e,t)&&!y)g="\u007b\u007bNotas e referências"+(l.bank?'|refs='+l.bank:'')+'}}';if(cfg.unifiedNotesReferences!==false&&(l.note||l.notelist)&&!l.noteBank&&!d&&a&&s&&!v&&v2221ReferenceCombinable(l)&&!t.some(e=>e!==n&&e.descriptor?.default)&&v2221ReferenceClosed(e,t)&&!y)g="\u007b\u007bNotas e referências}}";if(cfg.unifiedNotesReferences!==false&&(l.note||l.notelist)&&!a&&!l.bank&&v2221ReferenceClosed(e,t)&&!y){const e=s;if(!e||!v)g=e&&!t.some(e=>e!==n&&e.descriptor?.default)?"\u007b\u007bReferências"+(d?'|nível=0':'')+'}}':''}if(e.slice(h,n.end)!==g)r.push({start:h,end:n.end,text:g,count:v2221ReferenceCollectorOperationCount(n,g)+(h<n.start?c.length:0)+(n.wrapper?1:0),kind:'v2221-reference-collector',proof:{original:n.raw,groups:l.groups,bankPreserved:l.bank,retainedCustomHeading:d}})}}return r}
const v215TemplateTitle = fe;
const parsedTemplate = i;
const v2216LayoutSlots = ve;
const v219NativeCitationStateInterface = he;
const v2111ReferenceFreeTemplate = ye;
const v219NativeReferenceObserver = O;
const v24SyntaxTemplates = b;
// The note producer and collector contracts are read from ptwiki.
// Nota de rodapé 60322761, Notas 59102402, Referências 63785697,
// Notas e referências 73553667. This file never rewrites note bodies.
const V22222_NOTE_GROUPS = new Set(['nota', 'lower-alpha', 'Nota', 'nt']);

// Audited display templates forward supplied wikitext without adding a note
// or reference list of their own. Nested calls and literal ref tags are still
// inspected. Keep unreviewed templates opaque, especially for empty notes.
const V22222_NOTE_NEUTRAL = new Set([
    '50 cidades mais populosas dos Estados Unidos', 'Capitais dos Estados Unidos',
    'Carece de fontes', 'Cidades globais', 'City-data', 'Colunas-lista', 'Commons',
    'Commonscat', 'Condado de Broward', 'Condado de Duval (Flórida)',
    'Condado de Hillsborough (Flórida)', 'Condado de Leon (Flórida)',
    'Condado de Miami-Dade', 'Condado de Orange (Flórida)', 'Condado de Palm Beach',
    'Condado de Pinellas', 'Condados mais populosos dos Estados Unidos',
    'Controle de autoridade', 'Convert', 'DataExt', 'En', 'Flórida', 'Harvid',
    'Imagem horizontal', 'Info/Assentamento', 'Ligação inativa',
    'Listas de parques estaduais dos EUA', 'Montagem fotográfica', 'Oficial',
    'Portal3', 'Pt', 'Sedes de condados da Flórida', 'SfnRef', 'URL',
    'Ver desambig', 'Webarchive', 'Wikivoyage',
]);

function v22222NoteTitle(raw) {
    const title = v215TemplateTitle(parsedTemplate(raw).parts[0]);
    return title.slice(0, 1).toUpperCase() + title.slice(1);
}

function v22222Footnote(raw) {
    const slots = v2216LayoutSlots(raw);
    if (!slots || [...slots.keys()].some(key => !['1', 'nota', 'nome', 'name', 'grupo'].includes(key))) return null;
    if (slots.has('1') && slots.has('nota') || slots.has('nome') && slots.has('name')) return null;
    const group = slots.has('grupo') ? slots.get('grupo').trim() : 'nota';
    const body = slots.get('nota') ?? slots.get('1');
    const name = (slots.get('name') ?? slots.get('nome') ?? '').trim();
    if (!body?.trim() || !/^[\p{L}\p{N}_ -]*$/u.test(group) || /[{}<>\[\]|&]/.test(name)) return null;
    return { group };
}

function v22222NeutralNoteTemplate(raw, title) {if(v24NoteNeutralDisplay(raw,title))return true;if(v2236ReferenceLayoutNeutral(raw,title))return true;
    if (v219NativeCitationStateInterface(raw) || v2111ReferenceFreeTemplate(raw)) return true;
    if (title === '!' || title === '=') return parsedTemplate(raw).parts.length === 1;
    if (/^(?:DEFAULTSORT|ORDENAÇÃOPADRÃO|EXIBETÍTULO|DISPLAYTITLE):[^{}<>\r\n]+$/iu.test(title)) {
        return parsedTemplate(raw).parts.length === 1;
    }
    return V22222_NOTE_NEUTRAL.has(title);
}

function v22222CollectorEvidence(source, rows) {
    const native = v219NativeReferenceObserver(source);
    const tree = v24SyntaxTemplates(native.view);
    const unknown = [];
    const notes = [];
    const references = [];
    let uncertain = native.unclosed.length > 0 || native.empties.length > 0 || tree.unclosed.length > 0;

    for (const ref of native.refs) {
        if (!ref.attrs || ref.typo || /[{}<>\[\]|&]/.test(ref.group)) uncertain = true;
        if (rows.some(row => row.start <= ref.start && ref.end <= row.end)) continue;
        references.push({ start: ref.start, group: ref.group, hasBody: !!ref.body?.trim() });
    }
    for (const helper of native.helpers) {
        if (!helper.eligible) unknown.push(helper.start);
        for (const call of helper.calls || []) {
            references.push({ start: helper.start, group: call.group, hasBody: helper.eligible && !!call.body?.trim() });
        }
    }
    for (const node of tree.nodes) {
        if (rows.some(row => row.start === node.start && node.end === row.end)) continue;
        if (native.helpers.some(helper => helper.start === node.start && helper.end === node.end)) continue;
        const raw = source.slice(node.start, node.end);
        const title = v22222NoteTitle(raw);
        if (node.size === 2 && title === 'Nota de rodapé') {
            const note = v22222Footnote(raw) || v24NestedOrdinaryFootnote(raw);
            if (!note) unknown.push(node.start);
            else notes.push({ start: node.start, group: note.group, hasBody: node.depth === 0 || v2237ReferenceVisibleWeatherNote(source, tree.nodes, node) });
        } else if (node.size !== 2 || !v22222NeutralNoteTemplate(raw, title)) {
            unknown.push(node.start);
        }
    }
    if (/<[A-Za-z][^<>]*\{\{/.test(native.view)) uncertain = true;
    return { uncertain, unknown, calls: [...references, ...notes] };
}

function v22222EligibleCollector(source, row) {
    const d = row.descriptor;
    if (!v2221ReferenceCombinable(d) || row.wrapper || d.noteBank) return false;
    if (!d.native && !d.nativeFunction && !d.note && !d.combined && !d.refs && !d.reflist) return false;
    const lineStart = source.lastIndexOf('\n', row.start - 1) + 1;
    const nextLine = source.indexOf('\n', row.end);
    const lineEnd = nextLine < 0 ? source.length : nextLine;
    return !source.slice(lineStart, row.start).trim() && !source.slice(row.end, lineEnd).trim();
}

function v23DisjointReferenceCollector(row, groups) {
    if (row.descriptor?.safe) return row.descriptor.groups.every(group => !groups.has(group));
    const collector = /^\{\{[Rr]eferências\|grupo=([\p{L}\p{N}_ -]+)\|nível=0\}\}$/u.exec(row.raw);
    return !!collector && !!collector[1].trim() && !groups.has(collector[1].trim());
}
function v22222CombinedCollectorEdits(source, cfg) {
    if (!v2221ReferenceScope(source, cfg) || cfg.headings === false ||
        cfg.automaticReferenceCollectorHeadings === false || cfg.unifiedNotesReferences === false ||
        !/\bNotas|Notelist|Listanota|NoteFoot|<references\s+group/i.test(source)) return [];
    const rows = v2221ReferenceRows(source);
    if (!rows.some(row => row.descriptor?.note || row.descriptor?.combined)) return [];
    const evidence = v22222CollectorEvidence(source, rows);
    if (evidence.uncertain) return [];
    const ordinaryGroups = new Set(["", ...V22222_NOTE_GROUPS]);
    if (v2221ReferenceOpaqueConsumers(source, rows).some(owner => !rows.some(row =>
        row.start === owner.start && row.end === owner.end && v23DisjointReferenceCollector(row, ordinaryGroups)))) return [];
    const hasAnyGrouped = evidence.calls.some(call => !!call.group);
    const emptyNotes = !hasAnyGrouped && evidence.unknown.length === 0;
    const targetNoteGroups = new Set(['', ...V22222_NOTE_GROUPS]);
    const edits = [];
    for (let index = 0; index < rows.length; index++) {
        const first = rows[index];
        if (!v22222EligibleCollector(source, first)) continue;
        const startHeadings = v2221ReferenceHeadingChain(source, first.start);
        if (startHeadings.length > 1 || v2221ReferenceHeadingTargeted(source, startHeadings) ||
            startHeadings.some(h => h.level !== 2) ||
            v2221ReferenceCustomOwner(source, first.start, first.descriptor)) continue;
        const start = startHeadings[0]?.start ?? first.start;
        const next = rows[index + 1];
        const nextHeadings = next ? v2221ReferenceHeadingChain(source, next.start) : [];
        const gap = next ? source.slice(first.end, nextHeadings[0]?.start ?? next.start) : '';
        const d = first.descriptor;
        const paired = next && !d.combined && !next.descriptor?.combined &&
            Boolean(d.default) !== Boolean(next.descriptor?.default) &&
            v22222EligibleCollector(source, next) &&
            nextHeadings.length <= 1 && nextHeadings.every(h => h.level === 2) &&
            !v2221ReferenceHeadingTargeted(source, nextHeadings) &&
            !gap.replace(/<!--[\s\S]*?-->/g, '').trim();
        if (!d.combined && !paired) continue;
        const members = paired ? [first, next] : [first];
        const end = members.at(-1).end;
        const banks = members.filter(row => row.descriptor.bank);
        if (banks.length > 1) continue;
        const bank = banks[0]?.descriptor.bank || '';
        const groups = new Set(members.flatMap(row => row.descriptor.groups));
        const competing = rows.some(row => !members.includes(row) &&
            !v23DisjointReferenceCollector(row, targetNoteGroups));
        if (competing) continue;

        let collector;
        if (emptyNotes) {
            if (!evidence.calls.some(call => !call.group && call.start < start && (call.hasBody || bank)) ||
                /#\s*notas(?:[^\p{L}\p{N}]|$)/u.test(v24NoteAnchorView(source)) ||
                d.combined && !v24CombinedCollectorOptions(first.raw, v2216LayoutSlots(first.raw))) continue;
            collector = 'Referências';
        } else if (paired && evidence.unknown.every(at => at < start) &&
            evidence.calls.every(call => !targetNoteGroups.has(call.group) || call.start < start) &&
            evidence.calls.every(call => !V22222_NOTE_GROUPS.has(call.group) || groups.has(call.group)) &&
            evidence.calls.some(call => V22222_NOTE_GROUPS.has(call.group) && call.hasBody) &&
            (bank || evidence.calls.some(call => !call.group && call.hasBody))) {
            // At this boundary both original lists cover the same pending note
            // and citation calls. The combined template's extra aliases cannot
            // take entries from a later or competing reader.
            collector = 'Notas e referências';
        } else {
            continue;
        }

        const target = "\u007b\u007b" + collector + (bank ? '|refs=' + bank : '') + '}}';
        const comments = (gap.match(/<!--[\s\S]*?-->/g) || []).join('\n');
        const text = comments ? comments + '\n' + target : target;
        if (source.slice(start, end) === text) continue;
        const referenceRow = members.find(row => row.descriptor.default);
        const count = members.length - 1 + startHeadings.length + (paired ? nextHeadings.length : 0) +
            v2221ReferenceCollectorOperationCount(referenceRow, target);
        edits.push({
            start, end, text, count, kind: 'reference-note-collector-hotfix',
            proof: { groups: [...groups], bankPreserved: bank, emptyNotes, currentContract: 73553667 },
        });
        if (paired) index++;
    }
    return edits;
}

function v23WrappedNotesReferencesEdits(source, cfg) {
    if (!/\{\{[Cc]olunas-lista\s*\|/.test(source) || !v2221ReferenceScope(source, cfg)) return [];
    const view = e.v24SyntaxProtected(source, true).view;
    const edits = [];
    for (const node of b(view).nodes) {
        if (node.depth || node.size !== 2) continue;
        const raw = source.slice(node.start, node.end);
        if (!/^\{\{[Cc]olunas-lista\s*\|/.test(raw) || !v2221ReferenceOutside(source, node.start, node.end, view)) continue;
        const parts = v(raw.slice(2, -2));
        const slots = ve(raw);
        if (parts?.length !== 3 || !slots || slots.size !== 2 || !/^[1-9]$/.test(slots.get('1')?.trim() ?? '')) continue;
        const inner = slots.get('2');
        if (!inner || !/^\s*(?:\{\{[Nn]otas\}\}\s+\{\{[Rr]eferências\}\}|\{\{[Rr]eferências\}\}\s+\{\{[Nn]otas\}\})\s*$/.test(inner)) continue;
        const lineStart = source.lastIndexOf('\n', node.start - 1) + 1;
        const endOfLine = source.indexOf('\n', node.end);
        if (source.slice(lineStart, node.start).trim() || source.slice(node.end, endOfLine < 0 ? source.length : endOfLine).trim()) continue;
        const projected = source.slice(0, node.start) + inner.trim() + source.slice(node.end);
        const edit = v22222CombinedCollectorEdits(projected, cfg).find(entry =>
            entry.start === node.start && entry.end === node.start + inner.trim().length);
        if (edit) edits.push({ ...edit, end: node.end, count: edit.count + 1,
            proof: { ...edit.proof, layoutOwner: 'Colunas-lista', columnArgument: '2' } });
    }
    return edits;
}
function v2221ReferenceCollectorEdits(source, cfg = {}) {
    const edits = v22222CombinedCollectorEdits(source, cfg).concat(v23WrappedNotesReferencesEdits(source, cfg));
    const legacy = v22222PriorReferenceCollectorEdits(source, cfg).filter(edit => {
        if (edits.some(next => next.start < edit.end && edit.start < next.end)) return false;
        // An opaque producer is not evidence of actual notes. Keep valid
        // collector normalization and independent repairs in the legacy plan.
        if (edit.kind !== 'v2221-reference-collector-convergence' || edit.proof.closedProducerGraph ||
            !edit.text.includes("\u007b\u007bNotas e referências")) return true;
        return /\{\{\s*[Nn]otas e referências(?=[|}])/.test(source.slice(edit.start, edit.end));
    });
    const previous = [...edits, ...legacy];
    return v222EditsPlan(source, [...previous, ...v2239ReferenceDefaultTitleEdits(source, cfg, previous)]).edits;
}
function v2221ReferenceSpacingEdits(e){const t=v2221ReferenceRows(e),n=[],r=e.includes('\r\n')?'\r\n':'\n';for(const o of t){if(!o.descriptor?.safe||!o.raw.startsWith("\u007b\u007b"))continue;const t=/[ \t\r\n]*$/.exec(e.slice(0,o.start))[0],i=/^[ \t\r\n]*/.exec(e.slice(o.end))[0],a=o.start-t.length,s=o.end+i.length;const l=(a?r+r:'')+o.raw+(s<e.length?r+r:i?r:'');if(e.slice(a,s)!==l)n.push({start:a,end:s,text:l,count:1,kind:'v2221-reference-spacing'})}return v222ReferenceEdits(e,n)}function v2221ReferenceBodyKey(e,cfg={}){const t=e.trim();if(!t)return null;if(!t.includes("\u007b\u007b"))return!/[<>\r\n]/.test(t)?JSON.stringify(['literal',t]):null;const n=Ge(t),r=n&&q(n),o=v(t.slice(2,-2));if(!r||!o||!t.startsWith("\u007b\u007b")||!t.endsWith('}}')||me(pe(t)).length!==1)return null;const i=v222Fields(t);if(!i||i.fields.length!==o.length-1)return null;const a=new Set,s=new Set,l=[];for(const e of i.fields){const t=p(e.key,r);if(a.has(e.key)||!g(n.native,e.key)||/\{\{|<|[\r\n]/.test(e.value)||t.some(e=>s.has(e)))return null;a.add(e.key);t.forEach(e=>s.add(e));l.push([e.key,e.value.trim()])}l.sort((e,t)=>e[0]<t[0]?-1:e[0]>t[0]?1:0);return JSON.stringify(['native-citation',n.profile.title,n.profile.oldid,l])}function v2221ReferenceLegacyColumnValue(e){return typeof e==='string'&&/^[ \t]*(?:(?:[1-9]\d?(?:\.\d+)?)(?:em|px)?|auto)?[ \t]*$/.test(e)}function v2221ReferenceLegacyColumnsAllowed(e){if(!Array.isArray(e))return false;const t=new Set,n=new Map;for(const r of e){const e=Le(r.key);if(t.has(e)||!v2221ReferenceLegacyColumnValue(r.value))return false;t.add(e);const o=['col','cols','colunas'].includes(e)?'count':['colwidth','largcol','larguracol'].includes(e)?'width':null;if(!o)return false;const i=r.value.trim();if(n.has(o)&&n.get(o)!==i)return false;n.set(o,i)}return true}function v2221ReferenceOffsiteURLCall(e){if(typeof e!=='string'||e.length>4096||!e.startsWith("\u007b\u007b")||!e.endsWith('}}')||/[{}<>\[\]\r\n\p{C}]|\x7e{3}|__/u.test(e.slice(2,-2)))return false;const t=i(e);if(!t||!ue(t.parts[0])||!de(t.parts[0],'URL'))return false;const n=ve(e),r=t.parts.slice(1);if(!n||r.length<1||r.length>2||!n.has('1')||[...n.keys()].some(e=>!['1','2'].includes(e))||r.some(e=>{const t=e.indexOf('=');return t>=0&&!/^[ \t]*[12][ \t]*$/.test(e.slice(0,t))}))return false;const trim=e=>e.replace(/^[ \t]+|[ \t]+$/g,''),o=trim(n.get('1')),a=n.has('2')?trim(n.get('2')):'';if(!o||o.length>2048||/[^\x21-\x7e]|[&%\\{}<>\[\]|"`]/.test(o)||o.includes('__')||/\x7e{3}/.test(o))return false;if(a.length>240||a&&!/^[\p{L}\p{M}\p{N} .,:;!?()'-]+$/u.test(a)||a.includes('\'\''))return false;let s;if(/^https?:\/\//i.test(o))s=o;else if(o.startsWith('//'))s='https:'+o;else if(/^[A-Za-z\d.-]+(?::\d{1,5})?(?:[/?#]|$)/.test(o))s='http://'+o;else return false;let l;try{l=new URL(s)}catch{return false}if(!['http:','https:'].includes(l.protocol)||l.username||l.password)return false;const c=/^https?:\/\/([^/?#]+)/i.exec(s)?.[1];if(!c||!/^[-A-Za-z\d.]+(?::\d{1,5})?$/.test(c))return false;const host=l.hostname.toLowerCase().replace(/\.$/,'');return/^(?=.{1,253}$)(?:[a-z\d](?:[a-z\d-]{0,61}[a-z\d])?\.)+[a-z]{2,63}$/.test(host)&&!(host.endsWith('.wikipedia.org')&&host.split('.').slice(0,-2).includes('pt'))}function v2221ReferenceRekeyGraphView(e){const r=t(e).view,o=[];for(const t of me(r)){if(!v2221ReferenceOutside(e,t.start,t.end,r))continue;const n=e.slice(t.start,t.end);if(v2221ReferenceOffsiteURLCall(n))o.push({start:t.start,end:t.end,text:n.replace(/[^\r\n]/g,' ')})}const i=n(e,o),refs=e=>O(e,true).refs.map(e=>[e.start,e.end,e.raw,e.attrs,e.body,e.group]);return i.length===e.length&&JSON.stringify(refs(i))===JSON.stringify(refs(e))?i:e}function v2221ReferenceRekeyClosed(e){if(typeof e!=='string')return false;const t=v2221ReferenceRows(e);return!t.some(e=>!e.descriptor?.safe||e.descriptor.bank?.trim())&&!v2221ReferenceOpaqueConsumers(e,t).length&&v2221ReferenceWellFormedOwners(e)&&v2221ReferenceClosed(v2221ReferenceRekeyGraphView(e),t)}function v2221ReferenceAliasProofAllows(e,t,cfg={}){if(!t||!Array.isArray(t.names)||t.names.length<2||new Set(t.names).size!==t.names.length||!Array.isArray(t.bodies)||t.bodies.length!==t.names.length||t.bodies.some(e=>typeof e!=='string'||e!==t.bodies[0])||!v2221ReferenceRekeyClosed(e))return false;const n=O(e),r=new Set(t.names),o=t.group||'';const i=n.refs.filter(e=>e.attrs?.name).map(e=>e.attrs.name);for(const e of r){if(typeof e!=='string'||i.some(t=>t!==e&&t.normalize('NFC')===e.normalize('NFC')))return false;const r=n.refs.filter(t=>t.group===o&&t.attrs?.name===e&&t.body!==null);if(r.length!==1||r[0].container||r[0].body!==t.bodies[0])return false}return r.has(t.name)}function v2221ReferenceDefinitionEdits(e,cfg={}){const t=O(e),r=new Map(Ce(e).refs.filter(e=>e.eligible).map(e=>[e.start,e])),o=new Map,i=[];for(const e of t.refs){if(!e.attrs?.name)continue;const t=JSON.stringify([e.group,e.attrs.name]);if(!o.has(t))o.set(t,[]);o.get(t).push(e)}for(const t of o.values()){const n=t.filter(e=>e.body!==null);if(n.length<2||t.some(e=>!e.valid||!e.attrs||!Y(e.attrs)))continue;const o=n.map(e=>v2221ReferenceBodyKey(e.body,cfg));if(o.some(e=>e===null)||new Set(o).size!==1)continue;for(const t of n.slice(1)){if(t.container||!r.has(t.start))continue;const a=W(e,t.start);if(!a)continue;i.push({start:t.start,end:t.end,text:a.raw.slice(0,-1).trimEnd()+' />',count:1,kind:'v2221-equivalent-reference-definition',proof:{name:t.attrs.name,group:t.group,retainedDefinitionStart:n[0].start,bodyKey:o[0]}})}}const a=Ht(e,cfg,'references').filter(t=>v2221ReferenceAliasProofAllows(e,t.proof,cfg)).map(e=>({...e,count:1,kind:'v2221-closed-identical-reference-alias'})),s=v222ReferenceEdits(e,[...i,...a]),l=n(e,s),c=O(l),u=Dt(l).map(e=>({...e,count:1,kind:'v2221-adjacent-reference-duplicate'}));for(const e of $t(l,cfg)){if(e.ruleId!=='v29AnchorReferences'||e.text!==''||u.some(t=>t.start===e.start&&t.end===e.end))continue;const t=c.refs.find(t=>t.start===e.start&&t.end===e.end&&t.body===null),n=t&&c.refs.filter(e=>e.group===t.group&&e.attrs?.name===t.attrs?.name&&e.body!==null);if(!t||t.container||t.attrs?.name!==e.proof.name||t.group!==(e.proof.group||'')||!n.length||n.some(t=>t.body!==e.proof.body))continue;u.push({...e,count:1,kind:'v2221-reference-duplicate-in-uninterrupted-cluster'})}if(!u.length)return s;if(!s.length)return u;const d=n(l,u);let v=0,p=e.length,m=d.length;while(v<p&&v<m&&e[v]===d[v])v++;while(p>v&&m>v&&e[p-1]===d[m-1]){p--;m--}return[{start:v,end:p,text:d.slice(v,m),count:s.reduce((e,t)=>e+t.count,0)+u.length,kind:'v2221-identical-reference-definitions-and-adjacent-reuses',proof:{sourceHash:f(e),intermediateHash:f(l),initial:s,adjacent:u}}]}function v2221ReferenceWellFormedOwners(e){const n=t(e).view;let r=false;for(let e=n.indexOf('<');e>=0;){const t=W(n,e);if(!t){if(/^<\s*\/?\s*r\s*e\s*f(?=[\s/>]|$)/i.test(n.slice(e)))return false;e=n.indexOf('<',e+1);continue}e=n.indexOf('<',t.end);if(t.name!=='ref')continue;if(t.typo||!/^<\/?ref(?=[\s/>])/i.test(t.raw))return false;if(t.close){if(!r||t.self||t.attrs.trim())return false;r=false}else{if(r)return false;if(!t.self)r=true}}return!r}function v2221ReferenceOwnerClosureEdits(e,cfg={}){if(cfg.syntaxRepairs===false)return[];return v222ReferenceEdits(e,zt(e,cfg).filter(e=>e.ruleId==='syntaxReferenceClosers').map(e=>({...e,count:1,kind:'v2221-verified-reference-owner-closure'})))}function v23CitePossibleDefinition(group, name) {
    // Cite normalizes horizontal ASCII space in a quoted name. Use this form
    // only to prove that a reuse cannot safely be declared an orphan.
    return v2221ReferenceKey(group, String(name).replace(/[ \t]+/g, ' ').replace(/^ | $/g, ''));
}
function v2221ReferenceOrphanEdits(e){const t=O(e),n=v2221ReferenceRows(e),r=new Set,o=[];if(!v2221ReferenceWellFormedOwners(e))return o;for(const e of t.refs)if(e.attrs?.name&&e.body!==null)r.add(v23CitePossibleDefinition(e.group,e.attrs.name));for(const e of t.helpers||[])for(const t of e.calls||[])if(t.value&&t.body!==null)r.add(v23CitePossibleDefinition(t.group,t.value));const i=new Map;for(const t of Ce(e).refs){if(!t.eligible||!t.name||t.body!==null||!Y(t.attrs,true)||r.has(v23CitePossibleDefinition(t.group,t.name)))continue;if(!i.has(t.group))i.set(t.group,v2221ReferenceClosed(e,n,t.group));if(!i.get(t.group))continue;o.push({start:t.start,end:t.end,text:'',count:1,kind:'v2221-proved-orphan-reuse',proof:{name:t.name,group:t.group,nativeNfcComparison:true,closedProducerGraph:true}})}return o}function v2221ReferenceNamesEdits(e,cfg={}){if(cfg.neutralReferenceNames===false)return[];const t=I(e,cfg);return L(e,t.text,t,cfg)?t.edits.map(e=>({...e,count:1,kind:'v2221-descriptive-reference-name'})):[]}function v2221ReferenceNumericNamesEdits(e,cfg={}){if(cfg.neutralReferenceNames===false)return[];const n=O(e),r=v2221ReferenceRows(e),o=t(e),i=new Map,a=[];if(n.unclosed.length||n.empties.length||!v2221ReferenceClosed(e,r)||n.helpers.some(e=>e.helperKind!=='r'||!e.eligible))return[];const s=Vt(e,cfg);for(const e of n.refs){if(!e.attrs?.name||!/^\d+$/.test(e.attrs.name))continue;const t=e.attrs.name;if(!i.has(t))i.set(t,{refs:[],helpers:[]});i.get(t).refs.push(e)}for(const e of n.helpers)for(const t of e.calls){if(!/^\d+$/.test(t.value))continue;if(!i.has(t.value))i.set(t.value,{refs:[],helpers:[]});i.get(t.value).helpers.push(t)}for(const[t,n]of i){const r='ref-'+t;if(s.has(r)||o.ranges.some(e=>n.refs.some(t=>e.start<t.end&&t.start<e.end)||n.helpers.some(t=>e.start<t.end&&t.start<e.end)))continue;const i=new Map;let l=true;for(const e of n.refs){if(!e.valid||!e.attrs||!Y(e.attrs)||e.attrs.name!==t){l=false;break}if(e.body!==null){const t=v2221ReferenceIdentity(e.group);if(!i.has(t))i.set(t,new Set);i.get(t).add(e.body)}}if(!l||[...i.values()].some(e=>e.size!==1)||n.refs.some(e=>!i.has(v2221ReferenceIdentity(e.group)))||n.helpers.some(e=>!i.has(v2221ReferenceIdentity(e.group))))continue;const c=[];for(const o of n.refs){const n=W(e,o.start),i=n&&/\sname\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'=<>`]+))/i.exec(n.raw);if(!i||(i[1]??i[2]??i[3])!==t){l=false;break}const a=i.index+i[0].lastIndexOf(t),s=n.start+a;c.push({start:s,end:s+t.length,text:r,count:1,kind:'v2221-numeric-reference-name',proof:{name:t,target:r,group:o.group,bodyPreserved:o.body,closedProducerGraph:true}})}if(!l)continue;for(const o of n.helpers){if(e.slice(o.start,o.end)!==t){l=false;break}c.push({start:o.start,end:o.end,text:r,count:1,kind:'v2221-numeric-helper-reference-name',proof:{name:t,target:r,group:o.group,helperOwnerStart:o.ownerStart,closedProducerGraph:true}})}if(l){a.push(...c);s.add(r)}}return v222ReferenceEdits(e,a)}function v2221ReferenceSyntaxEdits(e){const n=t(e).view,r=[],o=O(e);for(let t=n.indexOf('<');t>=0;){const o=W(n,t);t=n.indexOf('<',o?o.end:t+1);if(!o||o.name!=='references'||o.close||!o.self||!v2221ReferenceOutside(e,o.start,o.end,n)||!v2221ReferenceNativeRow(e,o))continue;const i=/^[ \t\r\n]*(<\/references\s*>)/i.exec(e.slice(o.end));if(i){const e=o.end+i[0].length-i[1].length;r.push({start:e,end:e+i[1].length,text:'',count:1,kind:'v2221-surplus-collector-close'})}}for(const t of o.refs){if(!t.valid||t.body===null||t.container||o.unclosed.some(e=>e.start<t.end&&e.start>=t.start))continue;const i=W(e,t.start);if(!i||!v2221ReferenceOutside(e,t.start,i.end,n))continue;if(/^<\s+ref\b/i.test(i.raw))r.push({start:i.start,end:i.end,text:i.raw.replace(/^<\s+ref\b/i,'<ref'),count:1,kind:'v2221-split-ref-opening'});const a=/^[ \t]*(<\/ref\s*>)/i.exec(e.slice(t.end));if(a){const o=t.end+a[0].length-a[1].length;if(v2221ReferenceOutside(e,o,o+a[1].length,n))r.push({start:o,end:o+a[1].length,text:'',count:1,kind:'v2221-adjacent-surplus-ref-close'})}const s=me(pe(t.body));if(s.length>1&&!t.body.slice(0,s[0].start).trim()&&!t.body.slice(s.at(-1).end).trim()&&s.every(e=>v2221ReferenceBodyKey(t.body.slice(e.start,e.end)))&&s.slice(1).every((e,n)=>!t.body.slice(s[n].end,e.start).trim())){for(let e=1;e<s.length;e++){if(s[e-1].end!==s[e].start)continue;const n=i.end+s[e].start;r.push({start:n,end:n,text:'<br />',count:1,kind:'v2221-adjacent-citation-separator',proof:{left:t.body.slice(s[e-1].start,s[e-1].end),right:t.body.slice(s[e].start,s[e].end),referenceBodyPreserved:true}})}}}if(v2221ReferenceRows(e).length)for(const t of n.matchAll(/<(reference|referência)(\s[^<>]*?)?>([\s\S]*?)<\/\1\s*>/giu)){const i=t.index,a=i+t[0].length,s=v2221ReferenceAttrs(t[2]||''),l=e.slice(i+t[0].indexOf('>')+1,a-t[0].slice(t[0].lastIndexOf('</')).length);if(!s||!l.trim().startsWith("\u007b\u007b")||!v2221ReferenceBodyKey(l)||!v2221ReferenceOutside(e,i,i+t[0].indexOf('>')+1,n))continue;const c='<ref'+[...s.values].map(([e,t])=>' '+e+'="'+t+'"').join('')+'>';const u=s.values.get('name')||'',f=s.values.get('group')||'';if(u&&o.refs.some(e=>e.attrs?.name&&v2221ReferenceKey(e.group,e.attrs.name)===v2221ReferenceKey(f,u)&&e.body!==null&&e.body!==l))continue;r.push({start:i,end:a,text:c+l+'</ref>',count:2,kind:'v2221-bibliographic-ref-tag-typo',proof:{originalTag:t[1],name:u,group:f,body:l}})}return v222ReferenceEdits(e,r)}function v2221ReferencePunctuationEdits(e,cfg={}){if(cfg.refPunctuation===false)return[];const t=Ut(e).map(e=>({...e,count:1,kind:'v2221-reference-punctuation'})),r=n(e,t),o=Kt(r,cfg);if(!Jt(r,o.text,o,cfg))return t;const i=o.edits.filter(e=>e.ruleId==='referencePunctuation'&&e.text===''&&/^[ \t]+$/.test(r.slice(e.start,e.end))).map(e=>({...e,count:1,kind:'v2221-reference-preceding-horizontal-space'}));if(!i.length)return t;if(!t.length)return i;const a=n(r,i);let s=0,l=e.length,c=a.length;while(s<l&&s<c&&e[s]===a[s])s++;while(l>s&&c>s&&e[l-1]===a[c-1]){l--;c--}return[{start:s,end:l,text:a.slice(s,c),count:t.length+i.length,kind:'v2221-reference-punctuation-and-horizontal-space',proof:{sourceHash:f(e),intermediateHash:f(r),ordinary:t,gaps:i}}]}function v24NoteAnchorView(source) {
    // Old MediaWiki .XX anchors, percent escapes and literal HTML entities.
    if (!/[#%&]/.test(source)) return '';
    const decode = text => text.replace(/(?:%[\da-f]{2})+/gi, part => {
        try { return decodeURIComponent(part); } catch { return part; }
    });
    const hex = decode(decode(source)).replace(/(?:\.[\da-f]{2})+/gi, part => decode(part.replaceAll('.', '%')));
    return hex.replace(/&#(?:x([\da-f]{1,6})|(\d{1,7}));|&num;/gi, (all, base16, base10) => {
        const point = base16 ? parseInt(base16, 16) : base10 ? Number(base10) : 35;
        return point <= 0x10ffff ? String.fromCodePoint(point) : all;
    }).normalize('NFC').replace(/_/g, ' ').toLowerCase();
}
function v24CombinedCollectorOptions(raw, slots) {
    return /^\{\{[ \t]*[Nn]otas[ _]+e[ _]+referências[ \t]*(?=\||\}\})/.test(raw) &&
        slots && (slots.size === 0 || slots.size === 1 && slots.has('refs'));
}
function v24NoteNeutralDisplay(raw, title) {
    // Info/Software 73457420, Info/Formato de ficheiro 71220457 and
    // Navegadores web 69328385 were verified for these display-only fields.
    // The outer evidence reader still examines every nested producer.
    // No-argument navigation, links and stub calls. Native proofs also cover
    // their visible output after a merged references heading, not just source.
    const fixed = ['Navegadores web', 'Lista de mares', 'Oceanos e mares da Terra',
        'Mares marginais do oceano Atlântico', 'Microsoft Office', 'Exploração polar', 'Ártico',
        'Regiões polares', 'Natal', 'Esboço-aeronáutica', 'UFPE', 'Universidades do Brasil',
        'Rede de Universidades do BRICS', 'Serviços Microsoft', 'Microsoft', 'Serviços do MSN'];
    if (fixed.includes(title)) return /^\{\{[^{}|<>]+\}\}$/u.test(raw);
    if (title === 'Coord') {
        const slots = v2216LayoutSlots(raw);
        return !!slots && slots.has('1') && slots.has('2') &&
            [...slots].every(([key, value]) => /^(?:[1-9]|display|type|region)$/.test(key) &&
                /^[ A-Za-z0-9_.,:+-]{0,96}$/.test(value));
    }
    const keys = title === 'Info/Software' ?
        ['nome', 'desenvolvedor', 'lançamento', 'motor', 'sistema_operacional', 'gênero', 'licença', 'website', 'qid'] :
        title === 'Info/Formato de ficheiro' ?
            ['nome', 'ícone', 'legenda_ícone', 'extensão', 'mime', 'mágico', 'desenvolvedor', 'lançamento',
                'versão_mais_recente', 'tipo', 'contêiner_para', 'estendido_de', 'aberto'] : null;
    if (!keys) return false;
    const slots = v2216LayoutSlots(raw);
    if (!slots || [...slots.keys()].some(key => !keys.includes(key))) return false;
    return !slots.has('qid') || /^Q[1-9][0-9]*$/.test(slots.get('qid').trim());
}
function v24NestedOrdinaryFootnote(raw) {
    // Nota de rodapé 60322761 forwards its first text field as a note. A
    // literal ref tag can contain '=' in its own attribute, not the outer
    // field name. Recognize that precise nested default-group definition.
    const parts = v24SyntaxParts(raw.slice(2, -2));
    if (parts?.length !== 2 || !/^[ \t]*[Nn]ota[ _]de[ _]rodapé[ \t]*$/.test(parts[0].text)) return null;
    const value = parts[1].text;
    const reading = v219NativeReferenceObserver(value);
    if (!reading.refs.length || reading.unclosed.length || reading.empties.length || reading.helpers.length) return null;
    let remainder = value;
    for (const ref of reading.refs.slice().reverse()) {
        if (!ref.valid || ref.group || !ref.body?.trim() || ref.container || !ref.attrs ||
            Object.keys(ref.attrs).some(key => key !== 'name')) return null;
        remainder = remainder.slice(0, ref.start) + remainder.slice(ref.end);
    }
    if (!remainder.trim() || /[={}<>\[\]|\r\n]/.test(remainder)) return null;
    return { group:'nota' };
}
function v24CitationEquivalentDates(node, parsed, ctx, reader, shield, cfg) {
    if (cfg.automaticParameterDuplicates === false ||
        !['Módulo:Citar periódico', 'Módulo:Citar web', 'Módulo:Citar livro'].includes(reader.module)) return [];
    const fields = parsed.fields;
    const names = new Set();
    for (const field of fields) {
        if (names.has(field.key)) return [];
        names.add(field.key);
    }
    if (!names.has('data') || !names.has('date') || !v222CitationTargetAccepted(ctx,'data',reader)) return [];
    const matches = fields.filter(field => v222CitationRoles(field.key,reader).some(role => role === 'Date' || role === 'Year'));
    const local = fields.find(field => field.key === 'data');
    const alias = fields.find(field => field.key === 'date');
    if (matches.length !== 2 || !matches.includes(local) || !matches.includes(alias) ||
        [local, alias].some(field => shield.slice(node.start + field.keyStart, node.start + field.keyEnd) !== field.key)) return [];
    const one = local.value.trim(), two = alias.value.trim();
    const value = one || two;
    if (!value || one && two && one !== two || /[{}<>\[\]|&\r\n]/.test(value) ||
        !(/^[1-9]\d{3}$/.test(value) || v2222CitationDateIdentity(value))) return [];
    const drop = one ? alias : local;
    const proof = { reader:reader.oldid, retainedDate:value, sourceFields:[local.key,alias.key] };
    const edits = [{start:node.start+drop.start-1,end:node.start+drop.end,text:'',count:1,
        kind:'citation-redundant-date-alias',proof}];
    if (!one) edits.push({start:node.start+alias.keyStart,end:node.start+alias.keyEnd,text:'data',count:1,
        kind:'citation-native-date-key',proof});
    return edits;
}
function v24NoteQuotedPrefix(text) {
    const pairs = {'„':'“','“':'”','«':'»','"':'"'};
    const ends = [];
    let emphasis = 0;
    for (const match of text.matchAll(/[„“”«»"]|'{2,}/g)) {
        const token = match[0];
        if (token.startsWith("'")) {
            if (![2,3,5].includes(token.length)) return true;
            emphasis ^= token.length === 5 ? 3 : token.length - 1;
        } else if (ends.at(-1) === token) ends.pop();
        else if (pairs[token]) ends.push(pairs[token]);
    }
    return ends.length > 0 || emphasis !== 0;
}
function v24LegacyNoteEdits(source, cfg) {
    if (cfg.unifiedNotesReferences === false || !/\{\{[ \t]*[Nn]ota[ \t]*\|/.test(source)) return [];
    const anchors = v24NoteAnchorView(source);
    if (/#\s*(?:ref |endnote |cite (?:ref|note)(?:-| ))/.test(anchors) ||
        /\{\{\s*(?:(?:predefinição|template)\s*:\s*)?ref\s*[|}]/iu.test(source)) return [];

    const rows = v2221ReferenceRows(source);
    const native = v219NativeReferenceObserver(source);
    const tree = v24SyntaxTemplates(native.view);
    if (tree.unclosed.length || native.unclosed.length || native.empties.length ||
        rows.some(row => !row.descriptor?.safe) || v2221ReferenceOpaqueConsumers(source, rows, native).length) return [];
    const collectors = rows.filter(row => row.descriptor.groups.includes('lower-alpha'));
    if (collectors.length !== 1) return [];
    const collector = collectors[0];
    if (collector.wrapper || collector.descriptor.combined &&
        !v24CombinedCollectorOptions(collector.raw, v2216LayoutSlots(collector.raw))) return [];
    const edits = [];
    for (const node of tree.nodes) {
        if (node.depth || node.size !== 2 || node.end > collector.start) continue;
        const call = source.slice(node.start, node.end);
        const note = /^(\{\{[ \t]*)[Nn]ota([ \t]*\|([^{}<>\[\]|=&\r\n]+))\}\}$/u.exec(call);
        if (!note) continue;
        const body = note[3].trim();
        // One explanation in running prose, as opposed to a historical key,
        // literal example, standalone title, or richer parameter expression.
        if (body.length < 32 || body.length > 1024 || !/^[\p{Lu}\p{Lt}]/u.test(body) ||
            !/[.!?](?:''|”|»|\))?$/.test(body) || (body.match(/[\p{L}\p{M}]+/gu) || []).length < 6 ||
            /(?:https?:|__|\x7e{3}|\p{Cc})/u.test(body)) continue;
        const line = source.slice(source.lastIndexOf('\n', node.start - 1) + 1, node.start).trimEnd();
        const paragraph = source.lastIndexOf('\n\n', node.start - 1);
        if (!/\p{L}/u.test(line) || !/[.!?]$/.test(line) || native.view.slice(node.start, node.end) !== call ||
            v24NoteQuotedPrefix(native.view.slice(paragraph < 0 ? 0 : paragraph + 2, node.start)) ||
            !v222ReferenceOutside(source, node.start, node.end, native.view)) continue;
        const replacement = note[1] + 'Nre' + note[2] + '}}';
        const proof = v219NativeReferenceObserver(replacement).helpers;
        if (proof.length !== 1 || !proof[0].eligible || proof[0].calls?.length !== 1 ||
            proof[0].calls[0].group !== 'lower-alpha' || proof[0].calls[0].body !== note[3]) continue;
        edits.push({start:node.start,end:node.end,text:replacement,count:1,kind:'legacy-note-display',
            proof:{sourceTemplate:62110897, targetTemplate:68628864, body:note[3], collector:collector.descriptor.head}});
    }
    return edits;
}
function v2221ReferenceSubplan(e,t,cfg={}){if(typeof e!=='string')return{sourceHash:null,text:e,edits:[],kind:t};if(!v2221ReferenceScope(e,cfg))return{...v222EditsPlan(e,[]),kind:t};let n=[];if(t==='owner-closure')n=v2221ReferenceOwnerClosureEdits(e,cfg);else if(t==='syntax')n=v2221ReferenceSyntaxEdits(e);else if(t==='attributes')n=v2221ReferenceAttributeEdits(e);else if(t==='bank-alias')n=v2221ReferenceBankAliasEdits(e);else if(t==='isolation')n=v2221ReferenceIsolationEdits(e);else if(t==='groups'&&cfg.unifiedNotesReferences!==false)n=v2221ReferenceGroupEdits(e);else if(t==='definitions'&&cfg.automaticIdenticalReferences!==false)n=v2221ReferenceDefinitionEdits(e,cfg);else if(t==='orphans')n=v2221ReferenceOrphanEdits(e);else if(t==='numeric-names')n=v2221ReferenceNumericNamesEdits(e,cfg);else if(t==='names')n=v2221ReferenceNamesEdits(e,cfg);else if(t==='punctuation')n=v2221ReferencePunctuationEdits(e,cfg);else if(t==='legacy-notes')n=v24LegacyNoteEdits(e,cfg);else if(t==='collectors')n=v2221ReferenceCollectorEdits(e,cfg);else if(t==='spacing')n=v2221ReferenceSpacingEdits(e);return{...v222EditsPlan(e,n),kind:t}}function v2221ReferenceSubproof(e,t,n,cfg,r){return n?.kind===r&&v222PlanProof(e,t,n,cfg,(e,t)=>v2221ReferenceSubplan(e,r,t))}function v2221ReferenceAttributesPlan(e,t={}){return v2221ReferenceSubplan(e,'attributes',t)}function v2221ReferenceAttributesProof(e,t,n,r={}){return v2221ReferenceSubproof(e,t,n,r,'attributes')}function v2221ReferenceBankAliasPlan(e,t={}){return v2221ReferenceSubplan(e,'bank-alias',t)}function v2221ReferenceBankAliasProof(e,t,n,r={}){return v2221ReferenceSubproof(e,t,n,r,'bank-alias')}function v2221ReferenceSyntaxPlan(e,t={}){return v2221ReferenceSubplan(e,'syntax',t)}function v2221ReferenceSyntaxProof(e,t,n,r={}){return v2221ReferenceSubproof(e,t,n,r,'syntax')}function v2221ReferenceIsolationPlan(e,t={}){return v2221ReferenceSubplan(e,'isolation',t)}function v2221ReferenceIsolationProof(e,t,n,r={}){return v2221ReferenceSubproof(e,t,n,r,'isolation')}function v2221ReferenceGroupsPlan(e,t={}){return v2221ReferenceSubplan(e,'groups',t)}function v2221ReferenceGroupsProof(e,t,n,r={}){return v2221ReferenceSubproof(e,t,n,r,'groups')}function v2221ReferenceCollectorsPlan(e,t={}){return v2221ReferenceSubplan(e,'collectors',t)}function v2221ReferenceCollectorsProof(e,t,n,r={}){return v2221ReferenceSubproof(e,t,n,r,'collectors')}function v2221ReferenceDefinitionsPlan(e,t={}){return v2221ReferenceSubplan(e,'definitions',t)}function v2221ReferenceDefinitionsProof(e,t,n,r={}){return v2221ReferenceSubproof(e,t,n,r,'definitions')}function v2221ReferenceOrphansPlan(e,t={}){return v2221ReferenceSubplan(e,'orphans',t)}function v2221ReferenceOrphansProof(e,t,n,r={}){return v2221ReferenceSubproof(e,t,n,r,'orphans')}function v2221ReferenceOwnerClosurePlan(e,t={}){return v2221ReferenceSubplan(e,'owner-closure',t)}function v2221ReferenceOwnerClosureProof(e,t,n,r={}){return v2221ReferenceSubproof(e,t,n,r,'owner-closure')}function v2221ReferenceNamesPlan(e,t={}){return v2221ReferenceSubplan(e,'names',t)}function v2221ReferenceNamesProof(e,t,n,r={}){return v2221ReferenceSubproof(e,t,n,r,'names')}function v2221ReferenceNumericNamesPlan(e,t={}){return v2221ReferenceSubplan(e,'numeric-names',t)}function v2221ReferenceNumericNamesProof(e,t,n,r={}){return v2221ReferenceSubproof(e,t,n,r,'numeric-names')}function v2221ReferencePunctuationPlan(e,t={}){return v2221ReferenceSubplan(e,'punctuation',t)}function v2221ReferencePunctuationProof(e,t,n,r={}){return v2221ReferenceSubproof(e,t,n,r,'punctuation')}function v2221ReferenceSpacingPlan(e,t={}){return v2221ReferenceSubplan(e,'spacing',t)}function v2221ReferenceSpacingProof(e,t,n,r={}){return v2221ReferenceSubproof(e,t,n,r,'spacing')}function v2221ReferencePlan(e,cfg={}){const t={source:e,sourceHash:typeof e==='string'?f(e):null,text:e,edits:[],steps:[]};if(!v2221ReferenceScope(e,cfg))return t;let n=e;const r=[];for(const e of qr){const t=v2221ReferenceSubplan(n,e,cfg);if(t.text===n||!v2221ReferenceSubproof(n,t.text,t,cfg,e))continue;r.push({kind:e,before:n,text:t.text,edits:t.edits});n=t.text}if(n===e)return t;const o=r.reduce((e,t)=>e+t.edits.reduce((e,t)=>e+t.count,0),0);return{...t,text:n,steps:r,edits:[{start:0,end:e.length,text:n,count:o,kind:'v2221-source-bound-reference-plan'}]}}function v2221ReferenceProof(e,t,r,cfg={}){if(!r||r.source!==e||r.sourceHash!==f(e)||r.text!==t||n(e,r.edits)!==t)return false;const o=v2221ReferencePlan(e,cfg);return o.text===t&&JSON.stringify(o.steps)===JSON.stringify(r.steps)&&JSON.stringify(o.edits)===JSON.stringify(r.edits)}async function v2221PrepareTalkEvidence(task, options = {}) {
    const cfg = { ...options };
    if (cfg.namespaceNumber !== 1 || cfg.auxiliaryTemplates === false || cfg.sectionOnly ||
        cfg.contentModel && cfg.contentModel !== 'wikitext' || !root.mw?.Api && !root.fetch) return cfg;
    const title = String(root.mw?.config?.get('wgTitle') || cfg.pageTitle?.replace(/^[^:]+:/, '') || '');
    if (!title) return cfg;

    async function request(params) {
        task.guard();
        const values = { ...params, format: 'json', formatversion: 2 };
        const controller = typeof root.AbortController === 'function' ? new root.AbortController() : null;
        let apiRequest, rejectInterrupted;
        const interrupted = new Promise((resolve, reject) => { rejectInterrupted = reject; });
        const pending = { abort() {
            rejectInterrupted(new Error('Consulta encerrada.'));
            controller?.abort();
            apiRequest?.abort?.();
        } };
        task.preflightRequests ||= [];
        task.preflightRequests.push(pending);
        const timer = root.setTimeout(pending.abort, 5000);
        async function read() {
            if (root.mw?.Api) {
                apiRequest = new root.mw.Api({ ajax: { timeout: 5000 } }).get(values);
                return apiRequest;
            }
            const query = new URLSearchParams(values);
            const response = await root.fetch('/w/api.php?' + query,
                { method: 'GET', credentials: 'omit', signal: controller?.signal });
            if (!response.ok) throw new Error('Consulta indisponível.');
            return response.json();
        }
        try {
            const response = await Promise.race([read(), interrupted]);
            task.guard();
            return response;
        } finally {
            root.clearTimeout(timer);
            task.preflightRequests = task.preflightRequests.filter(item => item !== pending);
        }
    }
    try {
        const result = await request({ action: 'query', titles: title, prop: 'revisions', rvprop: 'ids|content',
            rvslots: 'main', rvlimit: 1 });
        const page = result.query?.pages?.[0];
        if (!page || page.ns !== 0 || page.missing || page.invalid || typeof page.title !== 'string' ||
            page.title.replace(/_/g, ' ').trim() !== title.replace(/_/g, ' ').trim()) return cfg;
        const article = page.revisions?.[0]?.slots?.main?.content;
        if (typeof article !== 'string' || article.length > 4194304) return cfg;
        const proofs = await e.v261QueryTalkProjectProofs(task.source, article, request);
        task.guard();
        cfg.v2221TalkArticleSource = article;
        cfg.talkProjectProofs = proofs;
    } catch {
        task.guard();
    }
    return cfg;
}function v2221TalkLeadingPortals(e){const t=Math.min(e.length,65536),n=v222Protected(e).view,r=new Map(b(n.slice(0,t)).nodes.filter(e=>e.size===2&&e.depth===0).map(e=>[e.start,e]));const o=[];let a=0;while(a<t){const t=/^[ \t\r\n]+/.exec(e.slice(a));if(t){a+=t[0].length;continue}if(e.startsWith('\x3c!--',a)){const t=e.indexOf('--\x3e',a+4);if(t<0)break;a=t+3;continue}const s=r.get(a);if(s){const t=e.slice(s.start,s.end);if(!/^[ \t]*(?:\r?\n|$)/.test(e.slice(s.end)))break;const n=i(t);if(n&&['portal','portal2','portal3'].includes(n.name))o.push({...s,raw:t});a=s.end;continue}const l=e.indexOf('\n',a),c=l<0?e.length:l,u=e.slice(a,c);if(!/^Portal\s+(?:do|da|dos|das|de)\s+[^\r\n]+$/iu.test(u)||n.slice(a,c)!==u)break;o.push({start:a,end:c,raw:u});a=l<0?e.length:l+1}return o}function v2221TalkMarkerTopics(e){const t=ve(e);if(!t)return null;const n=[];for(const[e,r]of t)if(/^[1-9]\d*$/.test(e)&&Number(e)%2===0){const e=r.trim();if(!e||/[{}<>\[\]]/.test(e))return null;n.push(e)}return n}function v2221TalkAdditionsPlan(e,cfg={}){const t=[];if(typeof e!=='string'||cfg.namespaceNumber!==1||cfg.auxiliaryTemplates===false||cfg.sectionOnly||cfg.contentModel&&cfg.contentModel!=='wikitext'||cfg.pageRedirect)return v222EditsPlan(e,t);const n=typeof cfg.v2221TalkArticleSource==='string'?cfg.v2221TalkArticleSource:'';const r=v2221TalkLeadingPortals(e),o=r.map(e=>e.raw).join('\n');let a;try{a=Gt(o,n,cfg)}catch(n){return v222EditsPlan(e,t)}if(!a||typeof a.text!=='string')return v222EditsPlan(e,t);const s=r.length>0&&a.removedPortals===r.length;if(r.length&&!s){try{a=Gt('',n,cfg)}catch(n){return v222EditsPlan(e,t)}}const l=Ze(e,()=>true),c=l.some(t=>{const n=i(e.slice(t.start,t.end));return n&&Ye(n.parts[0])}),u=l.filter(t=>v2221LayoutNamed(e.slice(t.start,t.end),['Marca de projeto','Marca de projecto']));const d=Ze(a.text,e=>Xe(e)==='marca de projeto');let v=null,p=0;if(d.length===1&&!v2222TalkUncollectedProjectOwner(e,u)){const t=a.text.slice(d[0].start,d[0].end),n=u.map(t=>e.slice(t.start,t.end)),r=n.concat(t).join('\n'),o=v2221LayoutTalkPlan(r,cfg);if(v2221LayoutTalkProof(r,o.text,o,cfg)){const e=Ze(o.text,e=>v2221LayoutNamed(e,['Marca de projeto','Marca de projecto']));if(e.length===1){v=o.text.slice(e[0].start,e[0].end);const t=v2221TalkMarkerTopics(v),r=n.flatMap(e=>v2221TalkMarkerTopics(e)||[]),identity=v22391ProjectKey;if(t)p=t.filter(e=>!r.some(t=>identity(t)===identity(e))).length;else v=null}}}const m=v!==null&&s,tail=m?v2238TalkPortalTail(e,r):-1;const g=[];if(!c)g.push("\u007b\u007bPD}}");if(v!==null){if(u.length){if(u[0].raw!==v)t.push({start:u[0].start,end:u[0].end,text:v,count:Math.max(1,p),kind:'talk-proved-project-union'});for(const e of u.slice(1))t.push({start:e.start,end:e.end,text:'',count:1,kind:'talk-equivalent-project-copy'})}else g.push(v);if(tail>=0)t.push({start:tail,end:r.at(-1).end,text:'',count:r.length,kind:'talk-converted-portal-token'});else if(m)for(const e of r)t.push({start:e.start,end:e.end,text:'',count:1,kind:'talk-converted-portal-token'})}if(g.length)t.push({start:0,end:0,text:g.join('\n')+(tail===0?'':'\n'),count:(c?0:1)+(v!==null&&!u.length?Math.max(1,p):0),kind:'talk-proved-header-additions',proof:{articleHash:n?f(n):null,projectsProofs:cfg.talkProjectProofs||[],conversationUnchanged:true}});return v222EditsPlan(e,t)}function v2221TalkAdditionsProof(e,t,n,cfg={}){return v222PlanProof(e,t,n,cfg,v2221TalkAdditionsPlan)}function v2221ExistingObsoleteOwnerResult(e,cfg={}){if(!wt(e))return e;const t=i(e),n=['descrição curta','descricao curta','short description','shortdescription'].includes(t.name),r=cfg.shortDescriptions&&n||cfg.obsoleteTemplates&&['sem interwiki','seminterwiki','sem interwikis'].includes(t.name);return r?'':e}function v2222CitationEndpointPair(e,t){const n=v222Fields(e),r=v222Fields(t);if(!n||!r||n.parts.length!==n.fields.length+1||r.parts.length!==r.fields.length+1||!/^citar web$/i.test(r.header.trim()))return null;const o=n.header.trim().toLowerCase();if(!['cite apod','cite instagram'].includes(o))return null;const i=new Map,a=new Map;for(const e of n.fields){if(i.has(e.key))return null;i.set(e.key,e)}for(const e of r.fields){if(a.has(e.key))return null;a.set(e.key,e)}const s=j(t),l=s&&q(s);if(!l)return null;const c=new Map;for(const e of r.fields){const t=v222CitationRoles(e.key,l);if(t.length!==1||c.has(t[0]))return null;c.set(t[0],e)}const u=[],f=new Set,bind=(e,t,n='literal')=>{const r=i.get(e);if(!r)return true;const o=c.get(t);if(!o||f.has(o))return false;let a=r.value.trim()===o.value.trim();if(!a&&n==='date'){const e=v2222CitationAPODDate(r.value),t=v2222CitationAPODDate(o.value);a=!!e&&!!t&&e.year===t.year&&e.month===t.month&&e.day===t.day}if(!a&&n==='language'){const e=v2221CitationLanguageList(r.value),t=v2221CitationLanguageList(o.value);a=!!e&&!!t&&JSON.stringify(e)===JSON.stringify(t)}if(!a)return false;f.add(o);u.push({from:r,to:o});return true};const d={title:'Title',date:'Date','access-date':'AccessDate',accessdate:'AccessDate',language:'Language','trans-title':'TransTitle'};const v=new Set([...Object.keys(d),...o==='cite apod'?['apod']:['author','user','postid','link']]);if([...i.keys()].some(e=>!v.has(e))||i.has('access-date')&&i.has('accessdate'))return null;for(const[e,t]of Object.entries(d))if(!bind(e,t,['Date','AccessDate'].includes(t)?'date':t==='Language'?'language':'literal'))return null;const p=new Map;if(o==='cite apod'){const e=i.get('date')&&v2222CitationAPODDate(i.get('date').value);if(!e||!i.get('title'))return null;const t=String(e.year).slice(-2)+String(e.month).padStart(2,'0')+String(e.day).padStart(2,'0');if(i.has('apod')&&i.get('apod').value.trim()!==t)return null;p.set('URL','https://apod.nasa.gov/apod/ap'+t+'.html');p.set('Periodical','[[Astronomy Picture of the Day]]');p.set('PublisherName','[[NASA]]');p.set('EditorList-Last:1','Nemiroff');p.set('EditorList-First:1','R.');p.set('EditorList-Last:2','Bonnell');p.set('EditorList-First:2','J.')}else{const e=i.get('author'),t=i.get('user'),n=i.get('postid');if(!e||!t||!n||!/^[-\w.]{1,30}$/.test(t.value.trim())||!/^[-\w]+$/.test(n.value.trim()))return null;const r=c.get('AuthorList-Last:1');if(!r||r.value.trim()!==e.value.trim()+' [@'+t.value.trim()+']')return null;f.add(r);u.push({from:e,to:r});p.set('URL','https://www.instagram.com/p/'+n.value.trim()+'/');p.set('Via',i.get('link')?.value.trim()==='no'?'Instagram':'[[Instagram]]')}for(const[e,t]of p){const n=c.get(e);if(!n||f.has(n)||n.value.trim()!==t)return null;f.add(n)}if(f.size!==r.fields.length)return null;const m=[];if(n.header!==r.header)m.push({kind:'template-header',count:1});const g=new Set,h=new Set;for(const{from:e,to:t}of u){g.add(e);h.add(t);if(e.key!==t.key)m.push({kind:'parameter-name',key:e.key,target:t.key,count:1});if(e.value!==t.value)m.push({kind:'parameter-value',key:e.key,target:t.key,count:1})}for(const e of n.fields)if(!g.has(e))m.push({kind:'parameter-remove',key:e.key,count:1});for(const e of r.fields)if(!h.has(e))m.push({kind:'parameter-add',key:e.key,count:1});return{count:m.length,events:m,sourceHeader:n.header,targetHeader:r.header}}function v2222CitationEndpointCount(e,t,cfg={}){if(typeof e!=='string'||typeof t!=='string'||e===t||!v2222CitationScope(e,cfg)||cfg.citations===false)return null;const r=b(v222Protected(e).view).nodes.filter(t=>t.size===2&&/^\{\{\s*(?:cite apod|cite instagram)\s*[|}]/i.test(e.slice(t.start,t.end)));if(!r.length||r.length>32||r.some((e,t)=>r.some((n,r)=>t!==r&&n.start<e.start&&e.end<n.end)))return null;const o=b(v222Protected(t).view).nodes.filter(e=>e.size===2),i=new Set,a=[];for(const n of r){const r=e.slice(n.start,n.end),s=[];for(const e of o){if(i.has(e))continue;const n=v2222CitationEndpointPair(r,t.slice(e.start,e.end));if(n)s.push({node:e,pair:n})}if(!s.length)return null;const l=s[0];i.add(l.node);a.push({source:n,target:l.node,proof:l.pair})}const mask=(e,t,r)=>n(e,t.map((e,t)=>({start:e[r].start,end:e[r].end,text:'citation-'+t+''})));if(mask(e,a,'source')!==mask(t,a,'target'))return null;const s=a.flatMap((t,n)=>t.proof.events.map((r,o)=>({...r,id:f(e)+':citation-endpoint:'+n+':'+o,sourceStart:t.source.start,targetStart:t.target.start})));return{schema:1,sourceHash:f(e),outputHash:f(t),count:s.reduce((e,t)=>e+t.count,0),exact:true,unit:'retained-syntax-component',events:s}}function v2222CitationScope(e,cfg={}){if(v222Scope(e,cfg))return true;return typeof e==='string'&&e.length<=4194304&&[12,14].includes(cfg.namespaceNumber)&&!cfg.discussionPage&&!cfg.sectionOnly&&!cfg.pageDisambiguation&&(!cfg.contentModel||cfg.contentModel==='wikitext')&&(!cfg.model||cfg.model==='wikitext')}function v2222CitationUnpairedRootQuote(e,t,r,o){const i=[];for(let t=e.indexOf('"',o+1);t>=0;t=e.indexOf('"',t+1))i.push(t);if(!i.length)return true;const a=[],s=[];for(const t of r.ranges){if(/^(?:<!--|<\s*(?:nowiki|pre|source|syntaxhighlight|math|chem|ce|score|timeline|graph|code|kbd|samp)\b)/i.test(e.slice(t.start,t.start+80)))s.push(t);else if(t.kind==='quotation'&&!r.unclosed.some(e=>e.start===t.start&&e.end===t.end)&&e[t.start]==='"'&&e[t.end-1]==='"')a.push(t)}if(i.some(e=>![...s,...a].some(t=>t.start<=e&&e<t.end)))return false;const l=jt(n(e,[{start:o,end:o+1,text:' '}])),c=[];for(const t of l.nodes){const n=e.slice(t.start,t.end),r=v2222CitationContext(n),o=r&&q(r),i=o&&v222Fields(n);if(!i||!qt(e,t,l))continue;for(const e of i.fields)if(!/[{}<>\r\n]/.test(e.value)&&!v2222CitationOpaqueField(e,r,o))for(const n of a)if(t.start+e.valueStart<=n.start&&n.end<=t.start+e.end)c.push(n)}return i.every(e=>[...s,...c].some(t=>t.start<=e&&e<t.end))}function v2222CitationOpaqueQuoteView(e,t){const r=Yt(t.ranges.filter(t=>e[t.start]==='<'));return n(e,r.map(t=>({...t,text:e.slice(t.start,t.end).replace(/[^\r\n]/g,' ')})))}function v2222CitationReferenceQuoteContext(e,t,n,r){const o=Xt(t),same=(e,t)=>e.start===t.start&&e.end===t.end;if(!o.length||n.protected.length<o.length||n.strict.literals.length<o.length)return null;const i=n.protected.slice(-o.length),a=n.strict.literals.slice(-o.length);if(!o.every((e,t)=>same(e,i[t])&&same(e,a[t])))return null;const s=n.protected.slice(0,-o.length),l=n.strict.literals.slice(0,-o.length),c=O(e,true),u=[];if(c.unclosed.length||c.empties.length||c.shield.unclosed.length||c.refs.length>256)return null;for(const t of c.refs){if(!t.valid||!t.renderer?.valid||t.container||t.body===null||!Y(t.attrs)||s.some(e=>e.start<=t.start&&t.start<e.end))continue;const n=t.body.trim(),r=v2222CitationContext(n),o=r&&q(r),i=o&&v222Fields(n);if(!i||i.parts.length!==i.fields.length+1)continue;const a=V(e,t.start);if(!a||['templates','html','tables','links','external'].some(e=>a[e].length))continue;u.push(t)}if(!u.some(e=>o.some(t=>t.start<e.end&&e.start<t.end)))return null;const f=[];for(const e of o){let t=e.start;for(const n of u){if(n.end<=t||n.start>=e.end)continue;if(n.start>t)f.push({...e,start:t,end:n.start});t=Math.max(t,n.end);if(t>=e.end)break}if(t<e.end)f.push({...e,start:t,end:e.end})}return{protected:[...s,...f,...r],literals:[...l,...f,...r]}}function v2222CitationOwnerContext(e){const t=v222Protected(e),r=t.view,o=[],i=$e(r),a=[];for(let e=0;e<r.length;){const t=W(r,e);if(t){a.push({start:t.start,end:t.end});e=t.end}else e++}const rootAt=e=>{if(a.some(t=>t.start<=e&&e<t.end))return false;const t=ce(r,e);return!['templates','html','tables','links','external'].some(e=>t[e]?.length)};for(let n=0;n<r.length;){const a=v2221FileNameQuoteEnd(r,n);if(a!==null&&rootAt(n)&&i.some(e=>e.start===n&&e.end>=a)){for(let e=n;e<a;e++)if(r[e]==='"')o.push({start:e,end:e+1,text:' '});n=a;continue}if(r[n]==='"'){if(v2221ClosingProseQuote(r,n)&&rootAt(n)&&v2222CitationUnpairedRootQuote(e,r,t,n)){o.push({start:n,end:n+1,text:' '});n++;continue}const i=r.indexOf('"',n+1);if(i<0)break;n=i+1;continue}n++}const s=o.length?n(e,o):e,l=jt(s),c=v222Protected(s),u=v2222CitationOpaqueQuoteView(s,c);const f=jt(u),d=c.ranges.filter(e=>s[e.start]==='<'),v=v2222CitationReferenceQuoteContext(s,u,f,d);if(v){l.protected=v.protected;l.strict={...l.strict,literals:v.literals}}else if(u!==s){l.protected=[...f.protected,...d];l.strict={...l.strict,literals:[...f.strict.literals,...d]}}return l}function v2222CitationCoupledStateEdits(e,t,r){const o=new Set,i=new Set(t.eligible.map(e=>e.node.start+':'+e.node.end));for(const e of t.calls){const t=Qt[e.reader.module];if(!i.has(e.node.start+':'+e.node.end)||!t||t[0]!==e.reader.oldid||!v222CitationTargetAccepted(e.native,'urlmorta',e.reader)||JSON.stringify(v222CitationRoles('urlmorta',e.reader))!==JSON.stringify(['DeadURL']))continue;const a=v222Fields(e.raw),s=a?.fields.filter(t=>v222CitationStateIntent(t.key)||v222CitationRoles(t.key,e.reader).some(e=>e==='DeadURL'||e==='UrlStatus'));if(s?.length!==1)continue;const l=s[0];if(l.key!=='status-url'||l.value.trim()!=='dead')continue;const c=e.node.start,u=c+l.valueStart+l.value.indexOf('dead'),f=r.filter(e=>e.kind==='citation-dead-key'&&e.start===c+l.keyStart&&e.end===c+l.keyEnd&&e.text==='urlmorta'),d=r.filter(e=>e.kind==='citation-dead-state'&&e.start===u&&e.end===u+4&&e.text==='sim');if(f.length!==1||d.length!==1||r.some(e=>e!==f[0]&&e!==d[0]&&(e.start<f[0].end&&f[0].start<e.end||e.start<d[0].end&&d[0].start<e.end)))continue;const v=n(e.raw,[f[0],d[0]].map(e=>({...e,start:e.start-c,end:e.end-c}))),p=v222Fields(v),m=p?.fields.filter(t=>v222CitationStateIntent(t.key)||v222CitationRoles(t.key,e.reader).some(e=>e==='DeadURL'||e==='UrlStatus'));if(m?.length!==1||m[0].key!=='urlmorta'||m[0].value.trim()!=='sim')continue;o.add(f[0]);o.add(d[0])}return o}function v2222CitationContext(e, archiveRead=false){const t=j(e, archiveRead);if(t)return t;const n=v222Fields(e);return n&&/^citar noticia$/i.test(n.header.trim())?j("\u007b\u007bCitar jornal"+e.slice(2+n.header.length)):null}function v2222CitationKey(e,t){const n={'tradtítulo':'títulotrad',dataarquivo:'arquivodata','data-arquivo':'arquivodata','conferencia-url':'conferência-url','urlconferência':'conferência-url'};if(Object.hasOwn(n,e))return n[e];if(/^(?:autor|autora|ultimo|último|primeiro|autorlink)(?:[1-9]\d*)?$/.test(e))return e;const r=/^author([1-9]\d*)?$/.exec(e);if(r)return'autor'+(r[1]||'');let o=/^editor([1-9]\d*)-(sobrenome|nome|link)$/.exec(e);if(o)return'editor-'+o[2]+o[1];o=/^tradutor-(sobrenome|nome)([1-9]\d*)?$/.exec(e);if(o)return'tradutor-'+(o[1]==='sobrenome'?'ultimo':'primeiro')+(o[2]||'');const i=v2221CitationPreferredKey(e,t);if(i)return i;if(!['ordinary','periodical'].includes(t.kind))return null;const a=v222CitationRoles(e,t);if(a.length!==1)return null;const s={Title:'título',TransTitle:'títulotrad',BookTitle:'títulolivro',Chapter:'capítulo',ChapterURL:'capítulourl',Conference:'conferência',ConferenceURL:'conferência-url',URL:'url',Periodical:'obra',PublisherName:'publicado',AccessDate:'acessodata',ArchiveDate:'arquivodata',ArchiveURL:'arquivourl',Date:'data',Year:'ano',Language:'língua',Pages:'páginas',Page:'página',Volume:'volume',Issue:'número',Edition:'edição',Location:'local',Format:'formato',TitleType:'tipo',Mode:'modo',Class:'classe',ScriptTitle:'título-translit',ScriptChapter:'capitulo-translit',DisplayAuthors:'numero-autores'};const l=/^(AuthorList|EditorList|TranslatorList)-(First|Last|Link):([1-9]\d*)$/.exec(a[0]);if(l){const t={AuthorList:{First:'primeiro',Last:'ultimo',Link:'autorlink'},EditorList:{First:'editor-nome',Last:'editor-sobrenome',Link:'editor-link'},TranslatorList:{First:'tradutor-primeiro',Last:'tradutor-ultimo',Link:'tradutor-link'}}[l[1]][l[2]];return t+(l[3]==='1'&&!/[1-9]\d*$/.test(e)?'':l[3])}return s[a[0]]||null}function v2222CitationRolesForRepair(e,t){const n=v2222CitationKey(e,t);return v222CitationRoles(e,t).length?v222CitationRoles(e,t):n?v222CitationRoles(n,t):[]}function v2222CitationDateIdentity(e){const t=h(e.trim(),'archive')||y(e.trim(),'archive');if(t?.precision==='day'&&t.identity&&T(t.identity.day,t.identity.month,t.identity.year))return t.identity;return null}function v2222CitationFieldsPlan(e,cfg={}){const t=[];if(!v2222CitationScope(e,cfg)||cfg.citations===false||cfg.automaticParameterNames===false)return v2221CitationEditsPlan(e,t,cfg);const n=v222Protected(e);for(const r of b(n.view).nodes){if(r.size!==2)continue;const o=e.slice(r.start,r.end),i=v222Fields(o),a=v2222CitationContext(o),s=a&&q(a);if(!i||!s)continue;t.push(...v24CitationEquivalentDates(r,i,a,s,n.view,cfg));const l=i.fields,c=l.filter(e=>v222CitationStateIntent(e.key)||v222CitationRoles(e.key,s).some(e=>['DeadURL','UrlStatus'].includes(e)));for(const e of l){if(c.length>1&&c.includes(e))continue;if(n.view.slice(r.start+e.keyStart,r.start+e.keyEnd)!==e.key)continue;if(/^citation$/i.test(i.header.trim())&&v222CitationRoles(e.key,s).includes('Periodical'))continue;const o=v2222CitationKey(e.key,s);if(!o||o===e.key||!v222CitationTargetAccepted(a,o,s))continue;const u=v222CitationRoles(o,s),f=v222CitationRoles(e.key,s);if(!u.length||f.length&&JSON.stringify(u)!==JSON.stringify(f))continue;const d=l.filter(t=>t!==e&&v2222CitationRolesForRepair(t.key,s).some(e=>u.includes(e)));if(d.length){if(['dataarquivo','data-arquivo'].includes(e.key)&&d.length===1&&v222CitationRoles(d[0].key,s).includes('ArchiveDate')){const n=v2222CitationDateIdentity(e.value),o=v2222CitationDateIdentity(d[0].value),i=l.filter(e=>v222CitationRoles(e.key,s).includes('ArchiveURL'));if(n&&o&&JSON.stringify(n)===JSON.stringify(o)&&i.length===1&&v222CitationURLLiteral(i[0].value))t.push({start:r.start+e.start-1,end:r.start+e.end,text:'',count:1,kind:'citation-redundant-archive-date',proof:{reader:s.oldid,date:n,retainedKey:d[0].key}})}continue}if(['dataarquivo','data-arquivo'].includes(e.key)&&(!v2222CitationDateIdentity(e.value)||l.filter(e=>v222CitationRoles(e.key,s).includes('ArchiveURL')&&v222CitationURLLiteral(e.value)).length!==1))continue;t.push({start:r.start+e.keyStart,end:r.start+e.keyEnd,text:o,count:1,kind:'citation-native-role-key',proof:{reader:s.oldid,from:e.key,to:o,roles:u}})}}return v2221CitationEditsPlan(e,t,cfg)}function v2222CitationFieldsProof(e,t,n,cfg={}){return v222PlanProof(e,t,n,cfg,v2222CitationFieldsPlan)}function v2222CitationStatePlan(e,cfg={}){const t=[];if(!v2222CitationScope(e,cfg)||cfg.citations===false||cfg.automaticParameterNames===false||!/(?:url-status|url-estado|statusurl|urlmorto|dead-url|deadurl)[ \t\r\n]*=/.test(e))return v2221CitationEditsPlan(e,t,cfg);const n=v222Protected(e);for(const{node:r,raw:o}of v2222CitationStateOwners(e,cfg)){const e=v222Fields(o),i=e&&v2222CitationContext(o),a=i&&q(i);if(!e||!a||!v2222CitationStateAdmission(o,cfg)||![[48965255,'Módulo:Citar web'],[49448102,'Módulo:Citar livro'],[49463910,'Módulo:Citar periódico']].some(([e,t])=>a.oldid===e&&a.module===t))continue;const s=e.fields.filter(e=>v222CitationStateIntent(e.key));if(s.length!==1)continue;const l=s[0],c=l.value.replace(/^[ \t\r\n]+|[ \t\r\n]+$/g,'');if(c!==l.value.trim())continue;const u={dead:'sim',live:'não',morto:'sim',ativo:'não','ao vivo':'não'}[c];if(!u||!['url-status','url-estado','statusurl','urlmorto','dead-url','deadurl'].includes(l.key)||!v222CitationTargetAccepted(i,'urlmorta',a))continue;const f=e.fields.filter(e=>v222CitationRoles(e.key,a).includes('URL')),d=e.fields.filter(e=>v222CitationRoles(e.key,a).includes('ArchiveURL')),v=e.fields.filter(e=>v222CitationRoles(e.key,a).includes('ArchiveDate')),p=e.fields.filter(e=>v222CitationRoles(e.key,a).includes('ChapterURL')&&e.value.trim());if(p.length>1||p.length&&a.module!=='Módulo:Citar livro'&&a.module!=='Módulo:Citar web')continue;const m=p.length&&a.module==='Módulo:Citar livro'?p[0]:f[0];if(!m||!v2222CitationLiteralURL(m.value.trim()))continue;if(f.length!==1||d.length!==1||v.length!==1||!v2222CitationLiteralURL(f[0].value.trim())||!v2222CitationLiteralURL(d[0].value.trim()))continue;const g=v2222CitationDateIdentity(v[0].value),h=/^https?:\/\/web\.archive\.org\/web\/(\d{8}|\d{14})(?:[a-z_]+)?\/(https?:\/\/[\s\S]+)$/.exec(d[0].value.trim());if(!g||!h||h[2]!==m.value.trim()||Number(h[1].slice(0,4))!==g.year||Number(h[1].slice(4,6))!==g.month||Number(h[1].slice(6,8))!==g.day||h[1].length===14&&(Number(h[1].slice(8,10))>=24||Number(h[1].slice(10,12))>=60||Number(h[1].slice(12,14))>=60))continue;if(n.view.slice(r.start+l.keyStart,r.start+l.keyEnd)!==l.key||n.view.slice(r.start+l.valueStart,r.start+l.end)!==l.value)continue;const y='urlmorta'+o.slice(l.keyEnd,l.valueStart)+l.value.replace(l.value.trim(),u),b=o.slice(0,l.keyStart)+y+o.slice(l.end);if(!ct(o,b))continue;t.push({start:r.start+l.keyStart,end:r.start+l.end,text:y,count:2,kind:'source-proved-native-archive-state',proof:{reader:a.module,oldid:a.oldid,from:l.key,sourceValue:l.value.trim(),target:'urlmorta',targetValue:u,originalURL:f[0].value,effectiveArchivedOriginal:m.value,archiveURL:d[0].value,archiveDate:v[0].value,nativeCOinS:'unchanged',intent:'explicit-state'}})}return v2221CitationEditsPlan(e,t,cfg)}function v2222CitationStateProof(e,t,n,cfg={}){return v222PlanProof(e,t,n,cfg,v2222CitationStatePlan)}function v2222CitationISSN(e){const t=e.replace(/[ -]/g,'').toUpperCase();if(!/^\d{7}[\dX]$/.test(t))return null;const n=t.slice(0,4)+'-'+t.slice(4);return v2221ISSNValid(n)?n:null}function v2222CitationIdentifierTypography(e){return e.replace(/[０-９]/g,e=>String.fromCharCode(e.charCodeAt(0)-65248)).replace(/[Ｘｘ]/g,'X').replace(/[‐‑‒–—−﹣－]/g,'-').replace(/[\u00a0\u2007\u202f]/g,' ')}function v2222CitationArxiv(e){const t="(?:\\d\u007b4}\\.\\d\u007b4,5}|[a-z][a-z.-]+/\\d\u007b7})(?:v[1-9]\\d*)?";let n=new RegExp('^https?://arxiv\\.org/pdf/('+t+')(?:\\.pdf)?$','i').exec(e);if(n)return n[1];n=new RegExp('^(?:arXiv:)?('+t+')$','i').exec(e);return n?n[1]:null}function v2222CitationLiteralURL(e){if(!v222CitationURLLiteral(e))return false;try{const t=new URL(e);return['http:','https:'].includes(t.protocol)&&!t.username&&!t.password&&/^(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)+[a-z]{2,63}$/i.test(t.hostname)}catch(e){return false}}function v2222CitationPageList(e){const t='(?:[A-Z]?[1-9]\\d*|[ivxlcdmIVXLCDM]+)',n=t+'(?:[ \\t]*[–-][ \\t]*'+t+')?';return new RegExp('^'+n+'(?:[ \\t]*,[ \\t]*'+n+')*$').test(e)}function v2222CitationGoogleBooks(e){const t=e.startsWith("\u007b\u007b")&&e.endsWith('}}')&&v222Fields(e);if(!t||!/^google books$/i.test(t.header.trim())||t.parts.length!==t.fields.length+1)return null;const n=new Map;for(const e of t.fields){if(n.has(e.key)||!['id','page','pg','text','keywords','plainurl','plain-url'].includes(e.key))return null;n.set(e.key,e.value.trim())}if(!/^(?:yes|true|1)$/i.test(n.get('plainurl')||n.get('plain-url')||'')||n.has('plainurl')&&n.has('plain-url')||!/^[-A-Za-z0-9_]+$/.test(n.get('id')||'')||n.has('page')&&n.has('pg'))return null;const encode=e=>encodeURIComponent(e).replace(/[!'()*]/g,e=>'%'+e.charCodeAt(0).toString(16).toUpperCase()).replace(/%20/g,'+');let r='https://books.google.com/books?id='+n.get('id');if(n.has('page')){if(!/^[1-9]\d*$/.test(n.get('page')))return null;r+='&pg=PA'+n.get('page')}if(n.has('pg')){if(!/^(?:PA|PR)[1-9]\d*$/.test(n.get('pg')))return null;r+='&pg='+n.get('pg')}if(n.has('text')){if(/[{}<>|\r\n]/.test(n.get('text')))return null;r+='&dq='+encode('"'+n.get('text')+'"')}if(n.has('keywords')){if(/[{}<>|\r\n]/.test(n.get('keywords')))return null;r+='&q='+encode(n.get('keywords'))}return r}function v23CitationTrailingAccess(field, roles, fields, reader) {
    if (!roles.includes('UrlAccess') || !v2221CitationAccessReader(reader)) return null;
    const format = /^([ \t]*)(subscription)[.;]([ \t]*)$/.exec(field.value);
    if (!format) return null;
    const urls = fields.filter(item => v222CitationRoles(item.key, reader).includes('URL'));
    const incompatible = ['ArchiveURL', 'ChapterURL', 'DeadURL', 'UrlStatus', 'SubscriptionRequired', 'RegistrationRequired'];
    if (urls.length !== 1 || !v2222CitationLiteralURL(urls[0].value.trim()) || fields.some(item =>
        item.value.trim() && v222CitationRoles(item.key, reader).some(role => incompatible.includes(role)))) return null;
    return format[1] + 'subscrição' + format[3];
}
function v2222CitationValue(e,t,n,r){const access=v23CitationTrailingAccess(e,t,n,r);if(access!==null)return access;const o=e.value.trim();let i=null;if(t.some(e=>['URL','ChapterURL','ArchiveURL'].includes(e))){const e=/^\[(https?:\/\/[^\s\[\]{}<>|]+)[ \t]+([^\[\]{}<>|\r\n]+)\]$/.exec(o),a=t.includes('ChapterURL')?'Chapter':'Title',s=n.filter(e=>v222CitationRoles(e.key,r).includes(a));if(e&&s.length===1&&s[0].value.trim()===e[2].trim()&&v2222CitationLiteralURL(e[1]))i=e[1];const l=/^(https?):\/([^/\s\\][^\s\\]*)$/i.exec(o);if(l&&v2222CitationLiteralURL(l[1]+'://'+l[2]))i=l[1]+'://'+l[2];if(t.includes('URL'))i=v2222CitationGoogleBooks(o)||i}const a=t.find(e=>/^Identifier:(ISBN|ISSN|eISSN)$/.test(e));if(a){const e=v2222CitationIdentifierTypography(o);if(a==='Identifier:ISBN'&&v2221ISBNValid(e))i=e;if(/ISSN/.test(a)){const t=v2222CitationISSN(e);if(t)i=t}}if(t.some(e=>/^Identifier:(ISBN|ISSN|DOI|PMID|PMC)$/.test(e))){const e=/^([^;\s]+);[ \t]+\1$/.exec(o);if(e){const n=e[1],r=t.includes('Identifier:ISBN')&&v2221ISBNValid(n)||t.includes('Identifier:ISSN')&&!!v2222CitationISSN(n)||t.includes('Identifier:DOI')&&/^10\.\d{4,9}\/[^\s;<>"{}|]+$/.test(n)||t.some(e=>['Identifier:PMID','Identifier:PMC'].includes(e))&&/^[1-9]\d*$/.test(n);if(r)i=n}}if(t.includes('Identifier:JSTOR')){const e=/^https?:\/\/(?:www\.)?jstor\.org\/stable\/([1-9]\d*)\/?$/.exec(o);if(e)i=e[1]}if(t.includes('Identifier:ARXIV')){const e=v2222CitationArxiv(o);if(e)i=e}if(t.some(e=>['Pages','Page'].includes(e))){const e=/^(?:pp?\.|págs?\.)[ \t]+(.+)$/.exec(o);if(e&&v2222CitationPageList(e[1]))i=e[1]}if(t.includes('Mode')&&/^(?:CS1|CS2|MLA)$/.test(o))i=o.toLowerCase();if(t.some(e=>['NoPP','RegistrationRequired','SubscriptionRequired','LastAuthorAmp','NoTracking'].includes(e))&&/^(?:verdadeiro|vrai|verdadero|wahr)$/i.test(o))i='sim';if(t.includes('Edition')){const e={first:1,second:2,third:3,fourth:4,fifth:5,sixth:6,seventh:7,eighth:8,ninth:9,tenth:10};if(Object.hasOwn(e,o.toLowerCase()))i=e[o.toLowerCase()]+'.ª'}if(t.some(e=>['Format','ChapterFormat','ArchiveFormat'].includes(e))){const e=/^\((PDF|EPUB|HTML|DOCX?|RTF|TXT)\)$/i.exec(o);if(e)i=e[1]}if(t.some(e=>['ScriptTitle','ScriptChapter'].includes(e))){const e=/^(ja|zh|ko|ru|ar|he|el)=([^\r\n]+)$/.exec(o);if(e)i=e[1]+':'+e[2]}if(i===null||i===o)return null;const s=e.value.indexOf(o);return e.value.slice(0,s)+i+e.value.slice(s+o.length)}function v2222CitationValuesPlan(e,cfg={}){const t=[];if(!v2222CitationScope(e,cfg)||cfg.citations===false)return v2221CitationEditsPlan(e,t,cfg);const n=v222Protected(e);for(const r of b(n.view).nodes){if(r.size!==2)continue;const o=e.slice(r.start,r.end),i=v222Fields(o),a=v2222CitationContext(o),s=a&&q(a);if(!i||!s)continue;const l=i.fields,role=e=>l.filter(t=>v222CitationRoles(t.key,s).includes(e)),add=(e,n,o,i=1)=>t.push({start:r.start+e.valueStart,end:r.start+e.end,text:n,kind:o,count:i,proof:{reader:s.oldid,key:e.key}});const c=role('Identifier:ISBN'),u=role('Identifier:ISSN');let f=false;if(c.length===1&&u.length===1&&v2222CitationISSN(c[0].value.trim())&&v2221ISBNValid(u[0].value.trim())&&!v2221ISBNValid(c[0].value.trim())&&!v2222CitationISSN(u[0].value.trim())){add(c[0],u[0].value,'citation-id-role-swap');add(u[0],c[0].value,'citation-id-role-swap');f=true}for(const e of l){const t=v222CitationRoles(e.key,s);if(!t.length||!v222CitationUnique(e,t,l,s)||f&&[...c,...u].includes(e))continue;const o=v2222CitationValue(e,t,l,s);if(o!==null&&n.view.slice(r.start+e.valueStart,r.start+e.end)===e.value)add(e,o,'citation-native-literal')}const d=role('URL'),v=role('ArchiveURL'),p=role('ArchiveDate');if(d.length<=1&&(!d.length||!d[0].value.trim())&&v.length===1&&p.length===1&&(!role('ChapterURL').some(e=>e.value.trim())||s.module==='Módulo:Citar web'&&s.oldid===48965255)){const e=/^https:\/\/web\.archive\.org\/web\/(\d{14})\/(https?:\/\/[^\s{}<>\[\]|]+)$/.exec(v[0].value.trim()),n=v2222CitationDateIdentity(p[0].value);if(e&&n&&Number(e[1].slice(0,4))===n.year&&Number(e[1].slice(4,6))===n.month&&Number(e[1].slice(6,8))===n.day&&Number(e[1].slice(8,10))<24&&Number(e[1].slice(10,12))<60&&Number(e[1].slice(12,14))<60&&v2222CitationLiteralURL(e[2])&&v222CitationTargetAccepted(a,'url',s)){if(d.length)add(d[0],e[2],'citation-explicit-archive-original');else t.push({start:r.end-2,end:r.end-2,text:'|url='+e[2],count:1,kind:'citation-explicit-archive-original',proof:{reader:s.oldid,capture:e[1]}})}}const m=role('ID'),g=role('Identifier:DOI');if(m.length===1&&g.length<=1){const e=/^DOI\s*:\s*(10\.\d{4,9}\/[^\s<>"{}|]+)$/i.exec(m[0].value.trim());if(e&&(!g.length||g[0].value.trim()===e[1])&&v222CitationTargetAccepted(a,'doi',s)){t.push({start:r.start+m[0].start-1,end:r.start+m[0].end,text:g.length?'':'|doi='+e[1],kind:'citation-explicit-doi-role',count:1,proof:{reader:s.oldid,doi:e[1]}})}}const h=role('Identifier:ARXIV'),y=role('Class');if(h.length===1&&y.length<=1){const e=/^arXiv:([\w./-]+)[ \t]+\[([A-Za-z.-]+)\]$/.exec(h[0].value.trim()),t=new Set('hep-th hep-ph hep-ex hep-lat gr-qc quant-ph math-ph astro-ph astro-ph.CO astro-ph.EP astro-ph.GA astro-ph.HE astro-ph.IM astro-ph.SR cond-mat.dis-nn cond-mat.mes-hall cond-mat.mtrl-sci cond-mat.other cond-mat.quant-gas cond-mat.soft cond-mat.stat-mech cond-mat.str-el cond-mat.supr-con math.AC math.AG math.AP math.AT math.CA math.CO math.CT math.CV math.DG math.DS math.FA math.GM math.GN math.GR math.GT math.HO math.IT math.KT math.LO math.MG math.MP math.NA math.NT math.OA math.OC math.PR math.QA math.RA math.RT math.SG math.SP math.ST cs.AI cs.AR cs.CC cs.CE cs.CG cs.CL cs.CR cs.CV cs.CY cs.DB cs.DC cs.DL cs.DM cs.DS cs.ET cs.FL cs.GL cs.GR cs.GT cs.HC cs.IR cs.IT cs.LG cs.LO cs.MA cs.MM cs.MS cs.NA cs.NE cs.NI cs.OH cs.OS cs.PF cs.PL cs.RO cs.SC cs.SD cs.SE cs.SI cs.SY stat.AP stat.CO stat.ME stat.ML stat.OT stat.TH physics.acc-ph physics.ao-ph physics.app-ph physics.atm-clus physics.atom-ph physics.bio-ph physics.chem-ph physics.class-ph physics.comp-ph physics.data-an physics.ed-ph physics.flu-dyn physics.gen-ph physics.geo-ph physics.hist-ph physics.ins-det physics.med-ph physics.optics physics.plasm-ph physics.pop-ph physics.soc-ph physics.space-ph nucl-ex nucl-th q-bio.BM q-bio.CB q-bio.GN q-bio.MN q-bio.NC q-bio.OT q-bio.PE q-bio.QM q-bio.SC q-bio.TO q-fin.CP q-fin.EC q-fin.GN q-fin.MF q-fin.PM q-fin.PR q-fin.RM q-fin.ST q-fin.TR econ.EM econ.GN econ.TH eess.AS eess.IV eess.SP eess.SY'.split(' '));if(e&&v2222CitationArxiv(e[1])&&t.has(e[2])&&(!y.length||y[0].value.trim()===e[2])&&v222CitationTargetAccepted(a,'classe',s)){add(h[0],e[1]+(!y.length?'|classe='+e[2]:''),'citation-explicit-arxiv-class',y.length?1:2)}}}return v2221CitationEditsPlan(e,t,cfg)}function v2222CitationValuesProof(e,t,n,cfg={}){return v222PlanProof(e,t,n,cfg,v2222CitationValuesPlan)}function v2222CitationLanguagesPlan(e,cfg={}){const t=[];if(!v2222CitationScope(e,cfg)||cfg.citations===false)return v2221CitationEditsPlan(e,t,cfg);const n=v222Protected(e);for(const r of b(n.view).nodes){if(r.size!==2)continue;const o=e.slice(r.start,r.end),i=v222Fields(o),a=v2222CitationContext(o),s=a&&q(a);if(!i||!s)continue;const l=i.fields.filter(e=>v222CitationRoles(e.key,s).includes('Language')&&!/\d$/.test(e.key)),c=i.fields.filter(e=>/^(?:língua|lingua|idioma|language)([2-9]|1\d|20)$/.test(e.key));if(l.length!==1||!c.length||i.fields.some(e=>/^(?:língua|lingua|idioma|language)\d+$/.test(e.key)&&!c.includes(e))||new Set(c.map(e=>/\d+$/.exec(e.key)[0])).size!==c.length)continue;const u=[l[0],...c.slice().sort((e,t)=>Number(/\d+$/.exec(e.key)[0])-Number(/\d+$/.exec(t.key)[0]))],f=u.map(e=>v2221CitationLanguageList(e.value));if(f.some(e=>!e)||c.some((e,t)=>f[t+1].length!==1))continue;if(u.some(e=>n.view.slice(r.start+e.valueStart,r.start+e.end)!==e.value))continue;const d=[...new Set(f.flat())].join(', ');t.push({start:r.start+l[0].valueStart,end:r.start+l[0].end,text:d,count:1,kind:'citation-language-list',proof:{reader:s.oldid}});for(const e of c)t.push({start:r.start+e.start-1,end:r.start+e.end,text:'',count:1,kind:'citation-language-extra',proof:{reader:s.oldid,language:e.value}})}return v2221CitationEditsPlan(e,t,cfg)}function v2222CitationLanguagesProof(e,t,n,cfg={}){return v222PlanProof(e,t,n,cfg,v2222CitationLanguagesPlan)}function v2222CitationSingleRef(e,t,r){const n=r.filter(e=>e.valid&&e.body!==null&&e.close&&e.start<t.start&&t.end<=e.close.start);if(n.length!==1)return null;const a=n[0];return!e.slice(a.start+a.raw.length,t.start).trim()&&!e.slice(t.end,a.close.start).trim()?a:null}function v2222CitationStructuredPlan(e,cfg={}){const t=[];if(!v2222CitationScope(e,cfg)||cfg.citations===false)return v2221CitationEditsPlan(e,t,cfg);const n=v222Protected(e);let refs;for(const r of b(n.view).nodes){if(r.size!==2)continue;const n=e.slice(r.start,r.end),o=v222Fields(n),i=v2222CitationContext(n),a=i&&q(i);if(!o||!a)continue;const s=o.fields,role=e=>s.filter(t=>v222CitationRoles(t.key,a).includes(e)),l=v2222CitationSingleRef(e,r,refs??=O(e).refs);const c=role('At'),u=[...role('Page'),...role('Pages')];if(l&&c.length===1&&u.length===1&&/^(?:§{1,2}[ \t]+[1-9]\d*(?:[.–-][1-9]\d*)?|cap\.[ \t]+[1-9]\d*)$/.test(c[0].value.trim())&&v2222CitationPageList(u[0].value.trim())&&!s.some(e=>['postscript','ps'].includes(e.key))){const e=c[0];t.push({start:r.start+e.start-1,end:r.start+e.end,text:'',count:1,kind:'citation-external-explicit-locator',proof:{reader:a.oldid,retainedPages:u[0].value,locator:e.value.trim()}});t.push({start:r.end,end:r.end,text:' '+e.value.trim(),count:0,kind:'citation-external-explicit-locator',proof:{reader:a.oldid,ref:l.attrs,locator:e.value.trim()}})}const f=role('Identifier:ISBN');if(l&&f.length===1){const e=/^([\dXx -]+)[ \t]+\((brochura|capa dura|capa mole|paperback|hardback|hardcover)\)$/i.exec(f[0].value.trim());if(e&&v2221ISBNValid(e[1])&&!s.some(e=>['outros','others','tipo','type','formato','format'].includes(e.key)&&e.value.trim())){const n=f[0];t.push({start:r.start+n.valueStart,end:r.start+n.end,text:e[1],count:1,kind:'citation-isbn-physical-qualifier',proof:{reader:a.oldid,isbn:e[1],qualifier:e[2]}});t.push({start:r.end,end:r.end,text:' ('+e[2]+')',count:0,kind:'citation-isbn-physical-qualifier',proof:{reader:a.oldid,ref:l.attrs,qualifier:e[2]}})}}const d=s.filter(e=>['article-number','número-artigo'].includes(e.key));if(l&&a.kind==='periodical'&&d.length===1&&!u.length&&!c.length&&/^[A-Za-z]?[0-9]{1,18}$/.test(d[0].value.trim())&&!s.some(e=>['elocation-id','eid','article-number','número-artigo'].includes(e.key)&&e!==d[0])){const e=d[0],n=e.value.trim();t.push({start:r.start+e.start-1,end:r.start+e.end,text:'',count:1,kind:'citation-explicit-electronic-locator',proof:{reader:a.oldid,sourceRole:e.key,code:n}});t.push({start:r.end,end:r.end,text:' Artigo '+n,count:0,kind:'citation-explicit-electronic-locator',proof:{reader:a.oldid,sourceRole:e.key,code:n,ref:l.attrs}})}const v=s.filter(e=>v222CitationRoles(e.key,a).some(e=>/^AuthorList-(?:First|Last):/.test(e))&&e.value.trim()),p=role('DisplayAuthors'),m=s.filter(e=>e.key==='etal');if(m.length===1&&m[0].value.trim()==='sim'&&v.length&&p.length===0&&v222CitationTargetAccepted(i,'numero-autores',a)){const e=m[0];t.push({start:r.start+e.keyStart,end:r.start+e.end,text:'numero-autores=etal',count:1,kind:'citation-explicit-etal-flag',proof:{reader:a.oldid,authorsRetained:v.map(e=>[e.key,e.value])}})}const g=s.filter(e=>!e.value.trim()&&/^autor([A-ZÀ-ÖØ-Þ][\p{L}\p{M}'-]+(?: [\p{L}\p{M}.'-]+)+)$/u.test(e.key)&&!/^autor(?:Nome|Sobrenome|Primeiro|Link|Mascara|Máscara|Author)(?: |$)/u.test(e.key)&&!v222CitationRoles(e.key,a).length&&!v222CitationTargetAccepted(i,e.key,a)&&!v222CitationRoles(e.key.toLowerCase(),a).length&&!v222CitationTargetAccepted(i,e.key.toLowerCase(),a)&&!v2221CitationRepairKey(e.key,a));if(g.length===1&&!s.some(e=>e!==g[0]&&(/^(?:autor|autora|author|autores|authors|coautor|coauthor|primeiro|ultimo|último|last|first|nome|sobrenome|authorlink|autorlink|ref|máscaraautor|author-mask)(?:[1-9]\d*)?$/.test(e.key)||v222CitationRoles(e.key,a).some(e=>/^AuthorList-/.test(e))))&&v222CitationTargetAccepted(i,'autor',a)){const e=g[0],n=e.key.slice(5);if(n.trim()===n&&!/[{}<>\[\]|\r\n]/.test(n))t.push({start:r.start+e.keyStart,end:r.start+e.end,text:'autor='+n,count:1,kind:'citation-author-missing-separator',proof:{reader:a.oldid,explicitPrefix:'autor',literal:n}})}const h=s.filter(e=>e.key==='orig-date'),y=role('OrigYear');if(h.length===1&&!y.length&&v222CitationTargetAccepted(i,'anooriginal',a)&&/^(?:\d{4}-\d{2}-\d{2}|[A-Z][a-z]+ [1-9]\d?, \d{4}|[1-9]\d? de [a-zç]+ de \d{4})$/.test(h[0].value.trim())){const e=h[0];t.push({start:r.start+e.keyStart,end:r.start+e.keyEnd,text:'anooriginal',count:1,kind:'citation-original-publication-date',proof:{reader:a.oldid,fullValueRetained:e.value}})}}return v2221CitationEditsPlan(e,t,cfg)}function v2222CitationStructuredProof(e,t,n,cfg={}){return v222PlanProof(e,t,n,cfg,v2222CitationStructuredPlan)}function v2222CitationAPODDate(e){const t=v2222CitationDateIdentity(e);if(t)return t;const n={january:1,janeiro:1,february:2,fevereiro:2,march:3,'março':3,april:4,abril:4,may:5,maio:5,june:6,junho:6,july:7,julho:7,august:8,agosto:8,september:9,setembro:9,october:10,outubro:10,november:11,novembro:11,december:12,dezembro:12};const r=/^(\d{1,2})(?: de)? ([A-Za-zÀ-ÿ]+)(?: de)? (\d{4})$/.exec(e.trim());if(!r)return null;const o=Number(r[1]),i=n[r[2].toLowerCase()],a=Number(r[3]);return i&&T(o,i,a)?{day:o,month:i,year:a}:null}function v23TypedCitationImport(raw, parsed) {
    const isSpanishJournal = de(parsed.header, 'Cita publicación');
    const isCatalanWeb = de(parsed.header, 'Ref-web');
    if (!isSpanishJournal && !isCatalanWeb) return null;
    // Cita publicación 46323108 forwards publication, publisher and volume
    // to distinct roles. Ref-web with a Catalan title and access date was
    // rendered against the Portuguese web reader before enabling this form.
    const journal = { título: 'título', titulo: 'título', publicación: 'periódico', volumen: 'volume',
        número: 'número', páginas: 'páginas', página: 'página', apellidos: 'último', apellido: 'último',
        ultimo: 'último', nombre: 'primeiro', primeiro: 'primeiro', fecha: 'data', data: 'data',
        año: 'ano', idioma: 'língua', url: 'url', editorial: 'publicado', ubicación: 'local',
        fechaacceso: 'acessodata', urlarchivo: 'arquivourl', fechaarchivo: 'arquivodata',
        doi: 'doi', issn: 'issn', pmid: 'pmid', pmc: 'pmc' };
    const web = { títol: 'título', url: 'url', obra: 'obra', editor: 'publicado', consulta: 'acessodata', llengua: 'língua' };
    const keys = isSpanishJournal ? journal : web;
    const seen = new Set();
    const edits = [];
    for (const field of parsed.fields) {
        const target = Object.hasOwn(keys, field.key) && keys[field.key];
        if (!target || seen.has(target) || raw.slice(field.keyStart, field.keyEnd) !== field.key ||
            !/^[ \t]*=$/.test(raw.slice(field.keyEnd, field.valueStart)) ||
            /[{}<>\u0000-\u0008\u000b-\u001f\u007f]/.test(field.value)) return null;
        if (['url', 'arquivourl'].includes(target) && !v2222CitationLiteralURL(field.value.trim())) return null;
        if (['data', 'acessodata', 'arquivodata'].includes(target)) {
            const value = field.value.trim();
            const partial = target === 'data' && /^[1-9]\d{3}(?:-(?:0[1-9]|1[0-2]))?$/.test(value);
            if (!partial && (!/^[1-9]\d{3}-\d{2}-\d{2}$/.test(value) || !v2222CitationDateIdentity(value))) return null;
        }
        if (isCatalanWeb && field.key === 'editor' &&
            !/\b(?:Premsa|Edicions|Editorial|Press|Verlag|Universitat|Fundació|Institut|Associació|Ministeri|Departament|Generalitat)(?:\b|$)/iu.test(field.value)) return null;
        seen.add(target);
        edits.push({ start: field.keyStart, end: field.keyEnd, text: target });
    }
    const has = key => parsed.fields.some(field => field.key === key && field.value.trim());
    if (isSpanishJournal && (!has('publicación') || !(has('título') || has('titulo')) ||
        seen.has('primeiro') && !seen.has('último') || seen.has('arquivourl') !== seen.has('arquivodata') ||
        seen.has('ano') && seen.has('data'))) return null;
    if (isCatalanWeb && (!has('títol') || !has('url') || !has('consulta'))) return null;
    const targetTitle = isSpanishJournal ? 'Citar periódico' : 'Citar web';
    const padded = parsed.header.replace(/^([ \t]*).*?([ \t]*)$/, '$1' + targetTitle + '$2');
    const output = e.v24SyntaxApply(raw, [{ start: 2, end: 2 + parsed.header.length, text: padded }, ...edits]);
    const context = v2222CitationContext(output);
    const reader = context && v2215CitationReader(context);
    if (!reader || [...seen].some(field => !v222CitationTargetAccepted(context, field, reader))) return null;
    return output;
}
function v2222CitationImport(e,cfg={}){const t=v222Fields(e);if(!t||t.parts.length!==t.fields.length+1)return null;const typed=cfg.automaticParameterNames!==false&&v23TypedCitationImport(e,t);if(typed)return typed;const n=t.header.trim().toLowerCase(),r=t.fields,o=new Map;for(const e of r){if(o.has(e.key))return null;o.set(e.key,e.value.trim())}const i=j("\u007b\u007bCitar web|título=X}}"),a=i&&q(i);if(!a)return null;if(n==='cite apod'){const e=new Set(['title','date','access-date','accessdate','apod','language','trans-title']);if([...o.keys()].some(t=>!e.has(t))||o.has('accessdate')&&o.has('access-date')||!o.get('title')||!o.get('date'))return null;const t=v2222CitationAPODDate(o.get('date'));if(!t||t.year<1995||t.year>2094)return null;const n=String(t.year).slice(-2)+String(t.month).padStart(2,'0')+String(t.day).padStart(2,'0');if(o.has('apod')&&o.get('apod')!==n)return null;const i={title:'título',date:'data','access-date':'acessodata',accessdate:'acessodata',language:'língua','trans-title':'títulotrad'},a=[];for(const e of r){if(e.key==='apod')continue;a.push('|'+i[e.key]+'='+e.value)}return"\u007b\u007bCitar web"+a.join('')+'|url=https://apod.nasa.gov/apod/ap'+n+'.html|obra=[[Astronomy Picture of the Day]]|publicado=[[NASA]]|editor-sobrenome1=Nemiroff|editor-nome1=R.|editor-sobrenome2=Bonnell|editor-nome2=J.}}'}if(n==='cite instagram'){const e=new Set(['user','postid','title','author','date','access-date','accessdate','language','trans-title','link']);if([...o.keys()].some(t=>!e.has(t))||o.has('accessdate')&&o.has('access-date')||!o.get('author')||!o.get('title')||/https?:\/\//i.test(o.get('title'))||!o.get('date')||!/^[-\w.]{1,30}$/.test(o.get('user')||'')||!/^[-\w]+$/.test(o.get('postid')||'')||o.has('link')&&!['yes','no'].includes(o.get('link')))return null;const t={title:'título',author:'autor',date:'data','access-date':'acessodata',accessdate:'acessodata',language:'língua','trans-title':'títulotrad'},n=[];for(const e of r){if(!Object.hasOwn(t,e.key))continue;n.push('|'+t[e.key]+'='+e.value)}return"\u007b\u007bCitar web"+n.filter(e=>!e.startsWith('|autor=')).join('')+'|autor='+o.get('author')+' [@'+o.get('user')+']|url=https://www.instagram.com/p/'+o.get('postid')+'/|via='+(o.get('link')==='no'?'Instagram':'[[Instagram]]')+'}}'}return null}function v2222CitationImportCount(e,t){const n=v222Fields(e),r=v222Fields(t);if(!n||!r)return 1;let o=n.header===r.header?0:1;const i=new Set,a={title:'título',date:'data','access-date':'acessodata',accessdate:'acessodata',language:'língua','trans-title':'títulotrad',author:'autor'};for(const e of n.fields){const t=a[e.key]||e.key,n=r.fields.find(e=>e.key===t&&!i.has(e));if(!n){o++;continue}i.add(n);if(e.key!==n.key)o++;if(e.value!==n.value)o++}for(const e of r.fields)if(!i.has(e))o++;return Math.max(1,o)}function v2222CitationHeadersPlan(e,cfg={}){const t=[];if(!v2222CitationScope(e,cfg)||cfg.citations===false||cfg.multilingual===false)return v2221CitationEditsPlan(e,t,cfg);const n=v222Protected(e);for(const r of b(n.view).nodes){if(r.size!==2)continue;const n=e.slice(r.start,r.end),o=v222Fields(n);if(!o)continue;const redirect=v2232CitationRedirectEdit(e,r,o);if(redirect){t.push(redirect);continue}if(/^citar noticia$/i.test(o.header.trim())){t.push({start:r.start+2,end:r.start+2+o.header.length,text:'Citar jornal',count:1,kind:'citation-native-newspaper-wrapper',proof:{nativeWrapper:55834874,nativeModule:49463910,argumentHash:f(n.slice(2+o.header.length))}});continue}const i=v2222CitationImport(n,cfg);if(i)t.push({start:r.start,end:r.end,text:i,count:v2222CitationImportCount(n,i),kind:'citation-specialized-source-import',proof:{sourceHash:f(n),candidateHash:f(i),header:o.header}})}return v2221CitationEditsPlan(e,t,cfg)}function v2222CitationHeadersProof(e,t,n,cfg={}){return v222PlanProof(e,t,n,cfg,v2222CitationHeadersPlan)}function v2222CitationOwnerScope(source, cfg = {}, context = v2222CitationOwnerContext(source)) {
    const calls = [], eligible = [];
    // The lookup depends on the whole source, so test it once per traversal.
    const hasLiteralBank = /<references\b/i.test(source);
    let banks;
    for (const node of context.nodes) {
        if (node.size && node.size !== 2) continue;
        const raw = source.slice(node.start, node.end);
        const native = v2222CitationContext(raw), reader = native && e.v2215CitationReader(native);
        if (!reader) continue;
        calls.push({ node, raw, native, reader });
        let call = e.v2217ReferenceLiteralCall(source, node, context);
        if (!call && hasLiteralBank) {
            if (banks === undefined) banks = v2221CitationLiteralBankContext(source);
            call = v2221CitationLiteralBankCall(source, node, context, banks);
        }
        if (call) eligible.push({ node, raw });
    }
    return { calls, eligible };
}function v2222CitationStateOwners(e,cfg={}){return v2222CitationOwnerScope(e,cfg).eligible}function v2222CitationOpaqueField(e,t,n){const r=v222CitationRoles(e.key,n);return!r.length||!v222CitationTargetAccepted(t,e.key,n)||/[{}]/.test(e.value)&&r.some(e=>['Ref','Mode','DeadURL','UrlStatus'].includes(e))}function v2222CitationOpaqueTree(e,t){const n=v222Fields(e),r=n&&v2222CitationContext(e),o=r&&q(r);if(!n||!o)return null;const i=n.fields.filter(e=>/[{}]/.test(e.value)&&v2222CitationOpaqueField(e,r,o));if(!i.length)return null;let a='',s=2;for(const n of i){if(n.valueStart<s)return null;a+=Zt(e.slice(s,n.valueStart),t)+e.slice(n.valueStart,n.end);s=n.end}return a+Zt(e.slice(s,-2),t)}function v2222CitationOwnerEdits(e,t,cfg={}){if(!t.length)return t;const source=e,context=v2222CitationOwnerContext(source),n=v2222CitationOwnerScope(source,cfg,context),r=new Set(n.eligible.map(e=>e.node.start+':'+e.node.end)),o=[];for(const e of n.calls){const t=v222Fields(e.raw);if(!t)continue;for(const n of t.fields)if(v2222CitationOpaqueField(n,e.native,e.reader))o.push({start:e.node.start+n.valueStart,end:e.node.start+n.end})}const i=v2222CitationCoupledStateEdits(e,n,t);return t.filter(e=>{if(['citation-dead-key','citation-dead-state'].includes(e.kind)&&!i.has(e))return false;if(o.some(t=>t.start<=e.start&&e.end<=t.end)&&!i.has(e))return false;const t=n.calls.filter(t=>t.node.start<=e.start&&e.end<=t.node.end).sort((e,t)=>e.node.end-e.node.start-(t.node.end-t.node.start));return t.length?r.has(t[0].node.start+':'+t[0].node.end)||v2232VerifiedRefAlias(source,t[0],context,e):v2232UnprofiledCitationEdit(source,context,e)})}function v2222CitationActualFieldsEquivalent(e,t,cfg={}){const n=v222Fields(e),r=v222Fields(t),o=n&&v2222CitationContext(e),i=r&&v2222CitationContext(t),a=o&&q(o),s=i&&q(i);if(!n||!r||!a||!s||a.module!==s.module||a.oldid!==s.oldid||n.parts.length!==n.fields.length+1||r.parts.length!==r.fields.length+1)return false;const read=(e,t)=>{const n=new Map;for(const r of e.fields){const e=v222CitationRoles(r.key,t),o=e.length?'role:'+JSON.stringify(e):'opaque:'+r.key;if(!n.has(o))n.set(o,[]);n.get(o).push({f:r,roles:e})}return n},l=read(n,a),c=read(r,s),date=e=>{const t=F(e.trim(),()=>{}),n=h(t,'date')||y(t,'date');return n?JSON.stringify([n.precision,n.identity]):null};for(const[e,t]of l){const r=c.get(e);if(!r){if(e.startsWith('opaque:')&&cfg.automaticEmptyParameters!==false&&t.every(e=>!e.f.value.trim()&&!v222CitationTargetAccepted(o,e.f.key,a)))continue;return false}if(t.length!==r.length)return false;for(let o=0;o<t.length;o++){const{f:i,roles:s}=t[o],l=r[o].f;if(e.startsWith('opaque:')){if(i.key!==l.key||i.value!==l.value)return false;continue}if(t.length>1&&i.key!==l.key)return false;const c=i.value.trim(),u=l.value.trim();if(c===u)continue;if(s.some(e=>['Date','AccessDate','ArchiveDate','OrigYear','DeadURL'].includes(e))&&date(c)&&date(c)===date(u))continue;if(s.includes('Language')){const e=v2221CitationLanguageList(c),t=v2221CitationLanguageList(u);if(e&&t&&JSON.stringify(e)===JSON.stringify(t))continue}const f=v2222CitationValue(i,s,n.fields,a);if(f!==null&&f.trim()===u)continue;return false}}return[...c.keys()].every(e=>l.has(e))}function v2222CitationStateAdmission(e,cfg={}){const t=v222Fields(e),n=t&&v2222CitationContext(e),r=n&&q(n),o=t&&Bt(e,cfg),i=t&&v2221CitationTypedAnchorBinding(e);if(!t||!r||o===null||i===null||t.parts.length!==t.fields.length+1||!v2222CitationStateOwners(e,cfg).some(t=>t.node.start===0&&t.node.end===e.length))return null;return{p:t,reader:r,original:o,binding:i}}function v2222CitationStateRetentionWitness(e,cfg={}){const t=v2222CitationStateAdmission(e,cfg);if(!t)return null;const{p:n,reader:r,original:o,binding:i}=t;const a=n.fields.filter(e=>v222CitationRoles(e.key,r).includes('ArchiveDate'));if(a.length!==1)return null;let s=e;const l=a[0],c=l.value.trim();if(!v2222CitationDateIdentity(c)){const t=F(c,()=>{});if(t===c||!v2222CitationDateIdentity(t))return null;s=e.slice(0,l.valueStart)+l.value.replace(c,t)+e.slice(l.end);if(Bt(s,cfg)!==o)return null}const u=v2222CitationStatePlan(s,cfg);if(u.edits.length!==1||u.text===s||!v2222CitationStateProof(s,u.text,u,cfg))return null;const f=Bt(u.text,cfg),d=v2221CitationTypedAnchorBinding(u.text);if(f===null||i!==d)return null;return{source:u.text,original:o,expected:f,binding:i,module:r.module,revision:r.oldid,proof:u.edits[0].proof}}function v2222CitationStateRetentionContext(e,t,cfg={}){const r={source:e,alternatives:new Set,proofs:[]};if(!v2222CitationScope(e,cfg)||cfg.citations===false||cfg.automaticParameterNames===false||!/(?:url-status|url-estado|statusurl|urlmorto|dead-url|deadurl)[ \t\r\n]*=/.test(e))return r;const o=[];for(const{node:e,raw:n}of v2222CitationStateOwners(t,cfg)){const e=v2222CitationContext(n),t=e&&q(e);if(!t)continue;const r=Bt(n,cfg),i=v2221CitationTypedAnchorBinding(n);if(r!==null&&i!==null){const e=v222Fields(n),a=e?.fields.filter(e=>v222CitationStateIntent(e.key)||v222CitationRoles(e.key,t).some(e=>e==='DeadURL'||e==='UrlStatus'))||[];if(a.length===1)o.push({key:r,binding:i,raw:n,module:t.module,revision:t.oldid,stateKey:a[0].key,stateValue:a[0].value.trim()})}}const i=[],a=new Set,s=[];for(const{node:t,raw:n}of v2222CitationStateOwners(e,cfg)){const e=v2222CitationStateRetentionWitness(n,cfg);const r=e&&o.filter(t=>t.key===e.expected&&t.binding===e.binding&&t.module===e.module&&t.revision===e.revision&&t.stateKey===e.proof.target&&t.stateValue===e.proof.targetValue);if(!e||!r.length)continue;const l=r.find(t=>v2222CitationActualFieldsEquivalent(e.source,t.raw,cfg));if(!l)continue;i.push({start:t.start,end:t.end,text:l.raw});a.add(e.original);s.push({start:t.start,end:t.end,native:e.proof})}if(i.some((e,t)=>i.some((n,r)=>t!==r&&e.start<n.end&&n.start<e.end)))return r;return{source:n(e,i),alternatives:a,proofs:s}}function v2222CitationSourceInterfaceRead(e,cfg={}){const n=O(e),r=Fe(e,cfg,false,true),o=t(e),a=b(n.view),s=[],l=[],c=[],u=[];if(n.unclosed.length||n.empties.length||n.shield.unclosed.length||a.unclosed.length||!r.eligible||r.unread||n.refs.length>256||n.helpers.length>64)return null;const root=(t,n=false)=>{const r=V(e,t);return!!r&&!r.templates.length&&!r.tables.length&&!r.links.length&&!r.external.length&&r.html.every(e=>n&&e.name==='ref')};const ownership=t=>{const n=V(e,t);return n?[n.html.map(e=>e.raw),n.tables.length,n.links.length,n.external.length,n.templates.map(e=>e.size)]:null};const f=[];for(const t of n.refs){if(!t.valid||!t.renderer?.valid||t.container||!root(t.start))return null;f.push([e.slice(t.start,t.end),t.attrs,t.group,t.renderer.valid,t.renderer.group])}const d=[];for(const e of n.helpers){if(!root(e.start))return null;d.push([e.raw,e.helperKind,e.eligible,e.nativeOldid,e.nativeGroup??null,e.attributeScope??false])}for(const t of xe(n.view)){if(!root(t.start))return null;l.push([e.slice(t.start,t.end),n.refs.filter(e=>e.end<=t.start).length])}for(const t of a.nodes){if(t.size&&t.size!==2)continue;const r=e.slice(t.start,t.end),o=Bt(r,cfg);if(o===null)continue;if(!root(t.start,true))return null;const i=n.refs.map((e,t)=>({r:e,i:t})).filter(({r:e})=>e.start<t.start&&t.end<e.end);if(i.length>1)return null;s.push([r,i.length?i[0].i:null]);if(!i.length)u.push(t)}if(!s.length)return null;const v=v222ReferenceBindingSites(e,{refs:n.refs,helpers:[...n.helpers,...u].sort((e,t)=>e.start-t.start)});if(!v)return null;const p=[...n.refs,...n.helpers,...xe(n.view)];for(const t of a.nodes.filter(e=>e.depth===0)){if(p.some(e=>e.start<=t.start&&t.end<=e.end))continue;const n=e.slice(t.start,t.end);if(Bt(n,cfg)!==null)continue;const r=v222Fields(n),o=r&&U[i(n).name];if(o&&r.parts.length===r.fields.length+1&&!/<\s*ref\b/i.test(n))c.push(['native-infobox-padding',o.oldid,r.header.trim(),r.fields.map(e=>[e.key,e.value.trim()?e.value:'']),ownership(t.start)]);else c.push(['opaque-producer',n,ownership(t.start)])}const m=o.ranges.map(t=>[t.kind,e.slice(t.start,t.end),ownership(t.start)]);return{citations:s,refs:f,helpers:d,collectors:l,opaque:c,protectedBytes:m,sites:v,calls:r.calls,definitions:r.definitions,topology:r.topology,opaqueRefs:r.opaqueRefs,opaqueCollectors:r.opaqueCollectors}}function v2222CitationSourceInterfaceProof(e,t,n={}){try{if(typeof e!=='string'||typeof t!=='string'||e===t||e.length>524288||t.length>524288)return false;const cfg=w({...k,...n});if(cfg.namespaceNumber!==0||cfg.contentModel&&cfg.contentModel!=='wikitext'||cfg.model&&cfg.model!=='wikitext'||cfg.sectionOnly||cfg.discussionPage||cfg.section!==undefined&&cfg.section!==null&&cfg.section!=='')return false;const r=v2222CitationSourceInterfaceRead(e,cfg),o=v2222CitationSourceInterfaceRead(t,cfg);if(!r||!o||JSON.stringify(r)!==JSON.stringify(o))return false;return en(e,t,cfg).accepted&&tn(e,t,cfg).accepted&&nn(e,t,cfg).accepted&&!rn(e,t,cfg).length&&!on(e,t,cfg).length&&!an(e,t,cfg).length&&!sn(e,t,cfg).length}catch{return false}}function v2222CitationOriginalAuditFrame(e,t,n={}){const r=nr[nr.length-1];if(!r||r.busy||!r.inputs.has(e)||t!==r.projectedAfter||v222AuditPolicyKey(n)!==r.policyKey)return null;try{if(v222AuditOptionsSnapshot(r.originalOptions).key!==r.optionsKey)return null;if(r.unchangedCitationSourceProof===undefined){r.busy=true;try{r.unchangedCitationSourceProof=v2222CitationSourceInterfaceProof(r.before,r.after,r.options)}finally{r.busy=false}}return r.unchangedCitationSourceProof?r:null}catch{return null}}function v2222NonWikitext(e={}){const t=e.contentModel??e.contentmodel;return t!==undefined&&t!==null&&t!==''&&t!=='wikitext'}function v2222ContextProtected(e,cfg={}){return[...t(e).ranges,...ae(e),...se(e),...le(e,false),...typeof ln==='function'?ln(e,cfg):[]]}function v2222ParserFunctionEdits(e,cfg={}){if(cfg.syntaxRepairs===false||cfg.markup===false||v2222NonWikitext(cfg)||cfg.sectionOnly||cfg.pageRedirect||cfg.pageDisambiguation)return[];if(cfg.namespaceNumber===10&&!cfg.templateDefinitionInputEnabled||![0,10].includes(cfg.namespaceNumber)&&!He(e,cfg,false))return[];const t=v2222ContextProtected(e,cfg),n=et(e),o=r(n).nodes,i=[];let a=null;const s=/\{\{(#[ \t]*(?:if|se|ifeq|expr|switch))([ \t\r\n]+):/g;for(const l of n.matchAll(s)){const s=l.index,c=s+l[0].length,u=o.find(e=>e.start===s);if(!u||t.some(e=>e.start<u.end&&u.start<e.end))continue;const f=ce(n,s);if(f.html.some(e=>e.name==='noinclude'))continue;a??=cn(e,cfg);if(a.some(e=>e.start<s&&s<e.end))continue;if(!/^#(?:if|se|ifeq|expr|switch)$/.test(l[1]))continue;const d=e.slice(u.start,u.end);if(r(d).unclosed.length||je(d).issues.length)continue;const v=c-1-l[2].length;i.push(v2221LayoutEdit(v,c-1,'','v2222-native-parser-name-colon',1,{functionName:l[1],argumentBytesPreserved:true}))}return i}function v2222NativeDateDelimiterEdits(e,cfg={}){if(cfg.syntaxRepairs===false||cfg.markup===false||cfg.namespaceNumber!==0||cfg.sectionOnly||cfg.discussionPage||v2222NonWikitext(cfg))return[];const t=v2222ContextProtected(e,cfg),n=et(e),o=[];const i='Dni|Dmn|Dni2|Dmn2|Data de nascimento|Data de morte|Nascimento|Morte';const a=new RegExp("([(\u007b\\[]\u007b1,2})[ \\t]*("+i+")([ \\t]*\\|[ \\t]*[0-9][^\\r\\n\u007b}<>]*?)([)}\\]]\u007b1,2})(?=[ \\t]*(?:[),.;]|$|<ref\\b))",'gmi');for(const e of n.matchAll(a)){const i=e.index,a=i+e[0].length;if(e[1]!=="\u007b\u007b"||e[4]==='}}'||!/^[}\]]{2}$/.test(e[4]))continue;if(t.some(e=>e.start<a&&i<e.end))continue;const s=ce(n,i);if(['templates','html','tables','links','external'].some(e=>s[e].length))continue;const l="\u007b\u007b"+e[2]+e[3]+'}}',c=v2221LayoutFields(l);if(!c||c.fields.some(e=>!/^\d+$/.test(e.key)||!/^\d+$/.test(e.value.trim()))||c.fields.length!==3)continue;const u=[...c.slots.values()].map(e=>Number(e.trim()));let f,d,v;if(u[0]>31){[v,d,f]=u}else{[f,d,v]=u}const p=new Date(Date.UTC(v,d-1,f));if(v<1e3||v>9999||p.getUTCFullYear()!==v||p.getUTCMonth()!==d-1||p.getUTCDate()!==f)continue;if(!un(l)||r(l).unclosed.length||je(l).issues.length)continue;o.push(v2221LayoutEdit(i,a,l,'v2222-literal-native-date-delimiters',Number(e[1]!=="\u007b\u007b")+Number(e[4]!=='}}'),{nativeTemplate:e[2],numericArgumentsUnchanged:true,completeCalendarDate:true}))}return o}function v2222ContextEdits(e,cfg={}){return v2222ParserFunctionEdits(e,cfg).concat(v2222NativeDateDelimiterEdits(e,cfg))}function v2222ContextPlan(e,cfg={}){return v2222Plan(e,'context',v2222ContextEdits,cfg)}function v2222ContextProof(e,t,n,cfg={}){return v2222PlanProof(e,t,n,cfg,v2222ContextPlan)}function v2222HeadingNativeColourView(e){if(typeof e!=='string'||!e.includes('#'))return e;const o=U.info;if(o?.oldid!==73035397||!o.dependencies?.some(e=>e.title==='Predefinição:Info/top'&&e.oldid===69364474))return e;const i=t(e).view,a=[],s=new Set(['estilo','título-estilo','cabeçalho-estilo','imagem-estilo','tópico-estilo']);for(const t of r(i).nodes){const n=e.slice(t.start,t.end),r=v222Fields(n);if(!r||!de(r.header,'Info')||!ne(n,o)||r.parts.length!==r.fields.length+1)continue;const l=ce(i,t.start);if(['templates','links','external','tables','html'].some(e=>l[e]?.length))continue;for(const e of r.fields){if(!s.has(e.key)||r.fields.filter(t=>t.key===e.key).length!==1||!/^[ \t\r\n]*(?:color|background-color|background|border-color)[ \t]*:[ \t]*#[a-f\d]{3}(?:[a-f\d]{3})?[ \t]*;?[ \t\r\n]*$/i.test(e.value))continue;const n=t.start+e.valueStart+e.value.indexOf('#');if(i[n]==='#')a.push({start:n,end:n+1,text:' '})}}return n(e,a)}function v2222CountHeadingRemainder(e,t,n){if(n?.exact)return n;if(!n||!Array.isArray(n.unresolved)||!n.unresolved.length||n.unresolved.some(e=>e.precise===false))return null;const beforeHash=f(e),afterHash=f(t);const r=[],same=(e,t)=>['start','end','newStart','newEnd','before','after'].every(n=>e[n]===t[n]),o=n.unresolved.filter(r=>!n.events.some(n=>n.sourceHash===beforeHash&&n.outputHash===afterHash&&Array.isArray(n.fragments)&&n.fragments.some(n=>n.precise!==false&&same(r,n)&&e.slice(n.start,n.end)===n.before&&t.slice(n.newStart,n.newEnd)===n.after)));for(const e of o){const t=!e.before.trim()&&!e.after.trim();if(t){r.push({id:'spacing:'+e.start,kind:'spacing',count:1});continue}if(e.before.trim()&&e.after.trim())return null;const n=!e.before.trim(),o=n?e.after:e.before;let i=0,a=0;const s=o.replace(/(?:^|\n)[ \t]*(={1,6})[^=\r\n]+\1[ \t]*(?=\r?\n|$)/g,()=>{i++;return'\n'}).replace(/(?:^|\n)[ \t]*[*#]+[ \t]*(?=\r?\n|$)/g,()=>{a++;return'\n'});if(s.trim()||!i&&!a)return null;for(let t=0;t<i;t++)r.push({id:'heading:'+e.start+':'+t,kind:n?'heading-insertion':'heading-removal',count:1});for(let t=0;t<a;t++)r.push({id:'list-marker:'+e.start+':'+t,kind:n?'list-marker-insertion':'list-marker-removal',count:1})}return{exact:true,count:n.events.length+r.length,events:[...n.events,...r],unit:'retained-final-source-unit'}}function v2222CountOutside(e,t,n){if(!e.countHard)return v2221LayoutOutside(e,t,n);if(e.countHard.some(e=>e.start<=t&&t<e.end||e.start<n&&n<=e.end))return false;const r=e.stateAt(t);return!r.templates.length&&!r.tables.length&&!r.links.length&&!r.external.length&&(!r.html.length||v2222LayoutCountSealedHtml(e.countSource,e.nodes,r,t))}function v2222CountReadContext(e){const n=t(e).ranges.filter(e=>!['quotation','quotation-markup','quotation-template'].includes(e.kind));return{...v2221LayoutContext(v2222LayoutCountContextSource(e)),countSource:e,countHard:[...n,...ae(e),...se(e),...le(e,false)]}}function v2222CountReadFields(e){return v2221LayoutFields(e)||v2222InfoboxCountFields(e)||v2222CountCitationFields(e)}function v2222CountCitationFields(e){if(typeof e!=='string'||e.length>65536||!r(e).nodes.some(t=>t.start===0&&t.end===e.length)||!v2222CitationContext(e)&&!v2221LayoutNamed(e,['Citation','Citar bíblia']))return null;const t=v222Fields(e);if(!t||t.fields.length!==t.parts.length-1||"\u007b\u007b"+t.parts.map(e=>e.text).join('|')+'}}'!==e)return null;const n=[],o=new Map;for(let r=0;r<t.fields.length;r++){const i=t.fields[r];if(e.slice(i.keyStart,i.keyEnd)!==i.key||e.slice(i.valueStart,i.end)!==i.value||e[i.valueStart-1]!=='=')return null;const a={...i,index:r+1,equals:i.valueStart-i.start-1,positional:false};n.push(a);o.set(a.key,a.value)}return{parts:t.parts,fields:n,slots:o}}function v2222CountNSRWSource(e){const t=v222Fields(e);if(!t||!v2221LayoutNamed(e,['Cite NSRW'])||t.parts.length!==2||t.fields.length!==1||t.fields[0].key!=='wstitle')return null;const n=t.fields[0].value.trim();if(!n||n.length>512||!/[\p{L}\p{N}]/u.test(n)||/[{}<>\[\]|`:#%\\\r\n\u0000-\u001f\u007f-\u009f\uE000-\uF8FF]/.test(n)||n.startsWith('/')||n.includes('..')||n.includes('\'\''))return null;const r='The New Student\'s Reference Work';return{title:n,linkedTitle:'[[s:en:'+r+'/'+n+'|'+n+']]',work:'[[s:en:'+r+'|'+r+']]'}}function v2222CountNSRWImportPair(e,t){const n=v2222CountNSRWSource(e),r=n&&v222Fields(t),o=r&&v2222CitationContext(t),i=o&&q(o);if(!n||!r||r.parts.length!==8||r.fields.length!==7||i?.module!=='Módulo:Citar enciclopédia'||i.oldid!==49700072)return null;const a=new Map([[JSON.stringify(['Title']),n.linkedTitle],[JSON.stringify(['Encyclopedia','Periodical'].sort()),n.work],[JSON.stringify(['Year']),'1914'],[JSON.stringify(['EditorList-First:1']),'Chandler B.'],[JSON.stringify(['EditorList-Last:1']),'Beach'],[JSON.stringify(['Place']),'Chicago'],[JSON.stringify(['PublisherName']),'F. E. Compton and Co']]),s=new Set;for(const e of r.fields){const t=JSON.stringify(v222CitationRoles(e.key,i).slice().sort());if(s.has(t)||!a.has(t)||!v222CitationTargetAccepted(o,e.key,i)||e.value.trim()!==a.get(t))return null;s.add(t)}if(s.size!==a.size)return null;const l=['template-name','parameter-name','parameter-value',...Array(6).fill('parameter-insertion')];return{exact:true,count:l.length,events:l.map((e,t)=>({id:'nsrw-native-component:'+t,kind:e,count:1})),unit:'retained-final-template-field'}}function v2222CountOwnerKey(e,cfg={}){const t=v2222CountReadFields(e),n=t?.parts[0].text;if(!n)return null;let r=Mt(n);const o=v2222LayoutCountOwnerAlias(e);if(o)return o;if(/^(?:info\/|infobox[ _])/.test(r))return'@infobox';if(r==='normdaten'||v2221LayoutFooterKind(e,cfg)==='authority')return'@authority';const i=/^\s*([^:{}|]+)\s*:([^{}|<>\r\n]+)$/.exec(n);if(i&&v222MagicIdentity(i[1])==='defaultsort')return'@sort:'+i[2];if(['referências','referencias','reflist','references'].includes(r))return'@references';if(['commonscat','commonscat-inline'].includes(r))return'@sister:commonscat';if(['ver desambiguação2','ver desambig'].includes(r))return'@hatnote:ver-desambig';if(v2222CitationContext(e)||v2222CountNSRWSource(e))return'@citation';return r}function v2222CountOwnerFingerprints(e){if(e.image||e.category)return[e.raw];const t=v2222CountReadFields(e.raw);if(!t)return[];const n=['fields:'+JSON.stringify(t.fields.map(e=>[e.key,e.value.trim()]).sort((e,t)=>e[0].localeCompare(t[0])||e[1].localeCompare(t[1]))),...v2222LayoutCountOwnerContentFingerprints(e.raw)];const r=v2222CountNSRWSource(e.raw);if(r)n.push('Title:'+r.linkedTitle);if(e.key==='@citation'){const r=v2222CitationContext(e.raw),o=r&&q(r);if(o)for(const e of t.fields){const t=v222CitationRoles(e.key,o);for(const r of t)if(['Title','URL','Identifier:ISBN','Identifier:DOI'].includes(r)&&e.value.trim()&&!/[{}<>\r\n]/.test(e.value))n.push(r+':'+e.value.trim())}}return n}function v2222CountIndependentOwners(e,cfg={}){const t=v2222CountReadContext(e),n=t.nodes.filter(e=>v2222CountOutside(t,e.start,e.end));const r=n.filter(e=>!n.some(t=>t.start<e.start&&t.end>=e.end)).map(t=>{const n=e.slice(t.start,t.end),r=v2222CountOwnerKey(n,cfg);return{...t,raw:n,key:r}}).filter(e=>e.key&&e.end-e.start<=65536);const o=[];for(let n=0;n<t.view.length-1;n++){const i=t.view.slice(n,n+2);if(i==='[['){o.push(n);n++}else if(i===']]'&&o.length){const i=o.pop(),a=n+2,s=e.slice(i,a),l=/^\[\[(Ficheiro|Imagem|File|Image|Arquivo|Categoria|Category)\s*:([^|\]\r\n]+)/i.exec(s);if(l&&!r.some(e=>e.start<=i&&a<=e.end)&&v2222CountOutside(t,i,a)){const e=/^(?:Categoria|Category)$/i.test(l[1]),t=l[2].replace(/_/g,' ').trim().normalize('NFC');r.push({start:i,end:a,raw:s,key:(e?'@category:':'@image:')+t,image:!e,category:e})}n++}}if(/<references\b/i.test(e))for(const n of v2221ReferenceRows(e))if(n.native&&n.descriptor?.safe&&!n.descriptor.bank&&!r.some(e=>e.start<n.end&&n.start<e.end)&&v2222CountOutside(t,n.start,n.end))r.push({...n,key:n.descriptor.group==='nota'?'notas':'@references',nativeReference:true});return r}function v2222CountCollectorFields(e,t){if(e.nativeReference===t.nativeReference)return null;const n=e.nativeReference?e:t,r=e.nativeReference?t:e,o=v2222CountReadFields(r.raw),i=W(n.raw,0),a=i&&G(i.attrs);if(!o||!a||!i.self||Object.keys(a).some(e=>!['group','responsive'].includes(e))||o.fields.some(e=>!['nível','grupo','group','col','colwidth','largcol','larguracol'].includes(e.key)||/[{}<>\r\n]/.test(e.value)))return null;const s=[{kind:'reference-collector-syntax',count:1}];for(const e of Object.keys(a))s.push({kind:'reference-attribute-removal',key:e,count:1});for(const e of o.fields)s.push({kind:'reference-parameter-insertion',key:e.key,count:1});return{exact:true,count:s.length,events:s}}function v2222CountAdjacentDuplicateProjection(e,t,cfg={}){const r=v2222CountIndependentOwners(e,cfg).sort((e,t)=>e.start-t.start),o=v2222CountIndependentOwners(t,cfg),i=[],a=[],s=new Set,eligible=e=>e.category||['@authority','@references','portal3'].includes(e.key);for(let n=0;n<r.length;n++){const l=r[n];if(!eligible(l)||s.has(l.raw)||l.start>0&&e[l.start-1]!=='\n'||l.end<e.length&&e[l.end]!=='\n')continue;const c=[l];let u=n;while(u+1<r.length&&r[u+1].raw===l.raw&&/^\r?\n$/.test(e.slice(r[u].end,r[u+1].start))&&(r[u+1].end===e.length||e[r[u+1].end]==='\n')){c.push(r[++u])}if(c.length<2)continue;const f=r.filter(e=>e.raw===l.raw),d=o.filter(e=>e.raw===l.raw);if(f.length!==c.length||d.length!==1)continue;const v=d[0];if(v.start>0&&t[v.start-1]!=='\n'||v.end<t.length&&t[v.end]!=='\n')continue;s.add(l.raw);i.push({start:l.start,end:c.at(-1).end,text:l.raw});for(let e=1;e<c.length;e++)a.push({id:'adjacent-duplicate:'+c[e].start,kind:'duplicate-metadata-line-removal',count:1});n=u}return i.length?{before:n(e,i),after:t,events:a}:null}function v2222CountMetadataFamily(e){if(e.category)return{family:e.key,kind:'identical',raw:e.raw};const t=v2222CountReadFields(e.raw);if(!t)return null;if(e.key==='portal3'){if(!t.fields.length||t.fields.some((e,t)=>e.key!==String(t+1)||!e.value.trim()||/[{}\[\]<>|\r\n]/.test(e.value)))return null;return{family:'portal3',kind:'topics',p:t,items:t.fields.map(e=>e.value.trim().normalize('NFC'))}}const n=v2221LayoutNamed(e.raw,['Referências','Referencias','Reflist','References'])?'references':v2221LayoutNamed(e.raw,['Notas','Notelist','Listanota','NoteFoot'])?'notes':v2221LayoutNamed(e.raw,['Notas e referências'])?'both':null;if(n)return t.fields.length?null:{family:'collectors',kind:'collectors',renderer:n,p:t};if(e.key==='@authority'||e.key==='taxonbar'||e.key.startsWith('@sort:')){if(t.fields.some(e=>/[{}<>\r\n]/.test(e.value))||new Set(t.fields.map(e=>e.key)).size!==t.fields.length)return null;return{family:e.key,kind:'fields',p:t,fields:new Map(t.fields.map(e=>[e.key,e.value.trim()]))}}return null}function v2222CountStandalone(e,t){return(t.start===0||e[t.start-1]==='\n')&&(t.end===e.length||/^\r?\n/.test(e.slice(t.end)))}function v2222CountRemovedLines(e,t){const n=[];for(const r of t.slice().sort((e,t)=>e.start-t.start)){const t=n.at(-1);if(t&&/^\r?\n$/.test(e.slice(t.end,r.start)))t.end=r.end;else n.push({start:r.start,end:r.end})}return n.map(t=>{if(e.slice(t.end,t.end+2)==='\r\n')return{start:t.start,end:t.end+2,text:''};if(e[t.end]==='\n')return{start:t.start,end:t.end+1,text:''};if(e.slice(t.start-2,t.start)==='\r\n')return{start:t.start-2,end:t.end,text:''};if(e[t.start-1]==='\n')return{start:t.start-1,end:t.end,text:''};return{...t,text:''}})}function v2222CountFamilyKept(e,t,r,o){const i=v2222CountReadFields(o.raw)?.parts[0].text.trim(),a=r.filter(e=>e.raw===o.raw),s=r.filter(e=>v2222CountReadFields(e.raw)?.parts[0].text.trim()===i),l=a.length?a:s.length?s:r;const mask=(e,t,r=e.length)=>n(e.slice(0,r),t.filter(e=>e.end<=r).map(e=>({start:e.start,end:e.end,text:''}))).replace(/\s/g,''),c=mask(e,r),u=mask(t,[o]),f=fn(c,u),d=mask(t,[o],o.start).length;if(f.every(e=>e.precise!==false)){const t=l.filter(t=>{const n=mask(e,r,t.start).length,o=dn(n,f),i=dn(n,f,false,true);return Math.min(o,i)<=d&&d<=Math.max(o,i)});if(t.length)return t.at(-1)}return l.at(-1)}function v2222CountMetadataFamilyProjection(e,t,cfg={}){const r=v2222CountIndependentOwners(e,cfg).map(e=>({...e,family:v2222CountMetadataFamily(e)})).filter(t=>t.family&&v2222CountStandalone(e,t)),o=v2222CountIndependentOwners(t,cfg).map(e=>({...e,family:v2222CountMetadataFamily(e)})).filter(e=>e.family&&v2222CountStandalone(t,e)),i=[],a=[];for(const n of new Set(r.map(e=>e.family.family))){const s=r.filter(e=>e.family.family===n),l=o.filter(e=>e.family.family===n);if(!s.length||l.length!==1||s.length>128)continue;const c=l[0],u=c.family.kind;let f=0,d=0;if(u==='topics'){const e=new Set(s.flatMap(e=>e.family.items)),t=c.family.items;if(new Set(t).size!==t.length||[...e].some(e=>!t.includes(e)))continue;f=t.filter(t=>!e.has(t)).length;if(s.length===1&&!f)continue}else if(u==='fields'){const e=new Map;let t=false;for(const n of s)for(const[r,o]of n.family.fields){if(e.has(r)&&e.get(r)!==o)t=true;e.set(r,o)}if(t||[...e].some(([e,t])=>c.family.fields.get(e)!==t))continue;f=[...c.family.fields].filter(([t])=>!e.has(t)).length;if(s.length===1&&!f)continue}else if(u==='identical'){if(s.length<2||s.some(e=>e.raw!==c.raw))continue}else if(u==='collectors'){const e=new Set(s.map(e=>e.family.renderer)),t=e.has('both')||e.has('notes')&&e.has('references')?'both':[...e][0];if(s.length>1&&t!==c.family.renderer||s.length===1&&s[0].raw===c.raw)continue}const v=v2222CountFamilyKept(e,t,s,c);if(!v)continue;if(u!=='identical'&&u!=='collectors'&&v.family.p.parts[0].text.trim()!==c.family.p.parts[0].text.trim())d=1;if(u==='collectors'&&(s.length===1||s.every(e=>e.family.renderer===c.family.renderer)&&v.family.p.parts[0].text.trim()!==c.family.p.parts[0].text.trim()))d=1;const p=s.filter(e=>e!==v),m=v2222CountRemovedLines(e,p);if(m.some(e=>e.start<v.end&&v.start<e.end))continue;const g=v.raw===c.raw?[]:[{start:v.start,end:v.end,text:c.raw}];i.push(...m,...g);for(const e of p)a.push({id:'metadata-family:'+e.start,kind:'metadata-call-consolidation',count:1});for(let e=0;e<f;e++)a.push({id:'metadata-new:'+c.start+':'+e,kind:u==='topics'?'new-portal-topic':'new-native-field',count:1});if(d)a.push({id:'metadata-header:'+v.start,kind:'template-name',count:1})}if(!a.length||i.some((e,t)=>i.some((n,r)=>t!==r&&e.start<n.end&&n.start<e.end)))return null;return{before:n(e,i),after:t,events:a}}function v2222CountListSections(e,t,cfg={}){const n=v2222CountReadContext(e),r=[...n.view.matchAll(/^(={2,6})[ \t]*([^=\r\n]+?)[ \t]*\1[ \t]*\r?$/gm)].filter(e=>v2222CountOutside(n,e.index,e.index+e[0].length)),o=new Set(['ver também','bibliografia','leitura adicional','leituras adicionais','ligações externas','obras citadas']),i=[];for(let n=0;n<r.length;n++){const a=r[n],s=a[2].trim().toLocaleLowerCase('pt');if(!o.has(s))continue;const l=a.index,c=l+a[0].length;let u=r[n+1]?.index??e.length;const f=t.filter(e=>e.start>=c&&e.start<u&&(e.category||e.key==='@references'||['notas','notelist','notas e referências'].includes(e.key)||v2222LayoutCountFooterMetadata(e.raw)||['navbox','authority','taxonbar','portal','stub','sort','coord','composite'].includes(v2221LayoutFooterKind(e.raw,cfg)))).sort((e,t)=>e.start-t.start)[0];if(f)u=f.start;const d=t.filter(e=>e.start>=c&&e.end<=u&&['@bibliography:begin','@bibliography:end'].includes(e.key)),v=d.filter(e=>e.key==='@bibliography:begin'),p=d.filter(e=>e.key==='@bibliography:end');if(v.length===1&&p.length===1&&v[0].end<p[0].start){const e=v2222CountReadFields(v[0].raw),t=v2222CountReadFields(p[0].raw);if(e&&t&&!t.fields.length&&e.fields.length<=1&&e.fields.every(e=>e.key==='1'&&/^[ \t]*[1-9]\d?(?:em|px)?[ \t]*$/.test(e.value)))u=p[0].end}const m=e.slice(l,u).trimEnd();u=l+m.length;if(u<=c||!/^\s*\*/m.test(e.slice(c,u))||t.some(e=>e.start>=c&&e.end<=u&&v2222LayoutSister(e.raw)))continue;i.push({start:l,end:u,raw:m,key:'@list-section:'+a[1].length+':'+s,section:true})}return i}function v2222CountLineMargins(e,t,n){const r=t.slice().sort((e,t)=>e.start-t.start),o=new Map;let i=0;for(let t=0;t<r.length;t++){const a=r[t];let s=a.start,l=a.end;if(n.has(a.id)&&(s===0||e[s-1]==='\n')&&(l===e.length||e[l]==='\n')){if(s>0&&s-1>=i)s--;else if(l<e.length&&l+1<=(r[t+1]?.start??e.length))l++}i=l;o.set(a.id,{...a,start:s,end:l})}return o}function v2222CountPartition(e,t){let n='',r=0;const o=[];for(const i of t.slice().sort((e,t)=>e.start-t.start)){if(i.start<r)return null;n+=e.slice(r,i.start);o.push({id:i.id,gap:n.length});r=i.end}n+=e.slice(r);return{text:n,slots:o}}function v2222CountLcs(e,t){if(e.length>512||t.length>512)return null;const n=Array.from({length:e.length+1},()=>Array(t.length+1).fill(0));for(let r=e.length-1;r>=0;r--)for(let o=t.length-1;o>=0;o--)n[r][o]=e[r]===t[o]?1+n[r+1][o+1]:Math.max(n[r+1][o],n[r][o+1]);const r=new Set;let o=0,i=0;while(o<e.length&&i<t.length){if(e[o]===t[i]){r.add(e[o]);o++;i++}else if(n[o+1][i]>=n[o][i+1])o++;else i++}return r}function v2222CountMovedOwners(e,t,n){const compact=e=>e.replace(/\s/g,''),r=compact(e.text),o=compact(t.text),i=fn(r,o);if(i.some(e=>e.precise===false))return null;const a=new Set(n.map(e=>e.x.id)),s=new Set;for(const n of e.slots.filter(e=>a.has(e.id))){const r=t.slots.find(e=>e.id===n.id),o=compact(e.text.slice(0,n.gap)).length,a=compact(t.text.slice(0,r.gap)).length;const l=dn(o,i),c=dn(o,i,false,true);if(a<Math.min(l,c)||a>Math.max(l,c))s.add(n.id)}const l=e.slots.filter(e=>a.has(e.id)&&!s.has(e.id)).map(e=>e.id),c=t.slots.filter(e=>a.has(e.id)&&!s.has(e.id)).map(e=>e.id),u=v2222CountLcs(l,c);if(!u)return null;for(const e of l)if(!u.has(e))s.add(e);return s}function v2222FinalSourceCount(e,t,cfg={},n=null){if(cfg.v2233ProjectionBudget&&cfg.v2233ProjectionBudget.remaining--<=0)return null;if(typeof e!=='string'||typeof t!=='string'||e===t)return null;for(const[n,r]of[['v2235SisterPlacementCountProjected',v2235CountSisterPlacement],['v2222ReferenceFamiliesCountProjected',v2222CountReferenceFamiliesProjection],['v2222ExternalCloseCountProjected',v2222LayoutCountExternalCloseProjection],['v2222InternalCloseCountProjected',v2222LayoutCountInternalCloseProjection],['v2222ImageIndentCountProjected',v2222LayoutCountImageIndentProjection],['v2222BibliographyHeaderCountProjected',v2222LayoutCountBibliographyProjection],['v2222FamilyCountProjected',v2222CountMetadataFamilyProjection],['v2222AdjacentCountProjected',v2222CountAdjacentDuplicateProjection],['v2222LeadCountProjected',v2222InfoboxCountLeadProjection],['v2222LayoutCountProjected',v2222LayoutCountProjection],['v2222SplitColumnsCountProjected',v2222LayoutCountSplitColumnsProjection],['v2222WitnessedColumnsCountProjected',v2222LayoutCountWitnessedColumnsProjection],['v2222AdjacentRefsCountProjected',v2222CountAdjacentReferenceProjection],['v2222NamesCountProjected',v2222CountReferenceNamesProjection],['v2222TailCountProjected',v2222CountCitationTailProjection],['v2222DeadCountProjected',v2222CountDeadMarkerProjection],['v2222DedupCountProjected',v2222CountReferenceReuseProjection],['v2222ISBNCountProjected',v2222CountISBNProjection],['v2222BankCountProjected',v2222CountReferenceBankProjection],['v2222BodiesCountProjected',v2222CountReferenceBodiesProjection]]){if(cfg[n])continue;const o=r(e,t,cfg);if(!o)continue;const i={...cfg,[n]:true},a=v2222EndpointCount(o.before,o.after,['syntax'],{...i,v2222FinalBodyCount:true}),s=v2222CountHeadingRemainder(o.before,o.after,a)||v2222FinalSourceCount(o.before,o.after,i,a);if(s?.exact){const e=[...o.events,...s.events];return{exact:true,count:o.events.length+s.count,events:e,unit:'retained-final-source-unit'}}}if(!cfg.v2222ColumnCountProjected){const n=v2222CountColumnProjection(e,t);if(n){const e={...cfg,v2222ColumnCountProjected:true},t=v2222EndpointCount(n.before,n.after,['syntax'],{...e,v2222FinalBodyCount:true}),r=v2222CountHeadingRemainder(n.before,n.after,t)||v2222FinalSourceCount(n.before,n.after,e,t);if(r?.exact){const e=[...n.events,...r.events];return{exact:true,count:n.events.length+r.count,events:e,unit:'retained-final-source-unit'}}}}if(!cfg.v2222PunctuationCountProjected){const n=v2222CountReferencePunctuation(e,t,cfg);if(n){const e={...cfg,v2222PunctuationCountProjected:true},r=v2222EndpointCount(n.text,t,['syntax'],{...e,v2222FinalBodyCount:true}),o=v2222CountHeadingRemainder(n.text,t,r)||v2222FinalSourceCount(n.text,t,e,r);if(o?.exact){const e=[...n.events,...o.events];return{exact:true,count:n.events.length+o.count,events:e,unit:'retained-final-source-unit'}}}}const r=v2222CountHeadingRemainder(e,t,n);if(r?.exact)return r;let o=v2222CountIndependentOwners(e,cfg),i=v2222CountIndependentOwners(t,cfg);const a=[],s=[];if(o.length>512||i.length>512)return null;if(!cfg.v2222SkipListSectionOwners){const n=v2222CountListSections(e,o,cfg),r=v2222CountListSections(t,i,cfg);for(const e of n){const t=n.filter(t=>t.key===e.key),a=r.filter(t=>t.key===e.key);if(t.length!==1||a.length!==1)continue;const s=a[0],l={...cfg,v2222SkipListSectionOwners:true},c=e.raw===s.raw?{exact:true,count:0,events:[]}:v2222EndpointCount(e.raw,s.raw,['syntax'],l),u=v2222CountHeadingRemainder(e.raw,s.raw,c)||v2222FinalSourceCount(e.raw,s.raw,l,c);if(!u?.exact)continue;o=o.filter(t=>!(e.start<=t.start&&t.end<=e.end));i=i.filter(e=>!(s.start<=e.start&&e.end<=s.end));o.push({...e,pairedRaw:s.raw,localCount:u});i.push({...s,pairedRaw:e.raw,localCount:u})}}const l=new Set(o.map(e=>e.key)),c=new Set,u=new Set,pair=(e,t,n)=>{const r=e.section||t.section?e.section&&t.section&&e.pairedRaw===t.raw&&t.pairedRaw===e.raw?e.localCount:null:e.raw===t.raw?{count:0,exact:true,events:[]}:v2222CountNSRWImportPair(e.raw,t.raw)||v2222CountHeadingRemainder(e.raw,t.raw,v2222EndpointCount(e.raw,t.raw,['syntax'],cfg))||v2222CountCollectorFields(e,t)||v2222CountTemplateFields(e.raw,t.raw,cfg,0,n.startsWith('@'));if(!r?.exact||!Number.isSafeInteger(r.count))return false;c.add(e);u.add(t);const o='owner:'+a.length;a.push({x:{...e,id:o},y:{...t,id:o}});s.push(...Array.from({length:r.count},(e,t)=>({id:o+':'+t,kind:'template-component',count:1})));return true};for(const e of l){const t=o.filter(t=>t.key===e),n=i.filter(t=>t.key===e);for(const r of t){const o=n.filter(e=>!u.has(e)&&e.raw===r.raw);if(o.length===1&&t.filter(e=>!c.has(e)&&e.raw===r.raw).length===1)pair(r,o[0],e)}const r=new Map([...t,...n].map(e=>[e,v2222CountOwnerFingerprints(e)]));for(const o of t.filter(e=>!c.has(e)))for(const i of r.get(o)){const a=n.filter(e=>!u.has(e)&&r.get(e).includes(i));if(a.length===1&&t.filter(e=>!c.has(e)&&r.get(e).includes(i)).length===1&&pair(o,a[0],e))break}const a=t.filter(e=>!c.has(e)),s=n.filter(e=>!u.has(e));if(a.length===1&&s.length===1)pair(a[0],s[0],e)}const f=a.map(e=>e.x),d=a.map(e=>e.y);const simple=e=>{if(e.image||e.category||e.nativeReference)return true;if(!['@authority','@references'].includes(e.key)&&!e.key.startsWith('@sort:')&&!/^(?:portal3|isbn|notas|notelist|listanota|notas e referências|notes and references|imdb título|imdb titulo|descrição curta|short description|avançardiscussão|taxonbar|esboço(?:-.+)?)$/.test(e.key)&&!v2222LayoutSister(e.raw))return false;const t=v2222CountReadFields(e.raw);return!!t&&!t.fields.some(e=>/[{}]|(?:^|[\r\n])[ \t]*[*#;:=]/.test(e.value))};for(const[e,t,n]of[['old',o,f],['new',i,d]])for(const r of t){if(n.some(e=>e.start===r.start)||!simple(r))continue;const t=e+':'+r.start,o=v2221LayoutFields(r.raw),i=r.key==='portal3'?Math.max(1,o.fields.filter(e=>/^\d+$/.test(e.key)&&e.value.trim()).length):1;n.push({...r,id:t});for(let n=0;n<i;n++)s.push({id:t+':'+n,kind:e==='old'?'call-removal':'call-insertion',count:1})}if(!f.length&&!d.length)return null;const v=v2222CountPartition(e,f),p=v2222CountPartition(t,d);if(!v||!p)return null;const m=v2222CountMovedOwners(v,p,a);if(!m)return null;const g=new Set(a.map(e=>e.x.id)),h=new Set([...m,...f.filter(e=>e.id.startsWith('old:')).map(e=>e.id)]),y=new Set([...m,...d.filter(e=>e.id.startsWith('new:')).map(e=>e.id)]),b=v2222CountLineMargins(e,f,h),C=v2222CountLineMargins(t,d,y);for(const e of f.filter(e=>!g.has(e.id)))Object.assign(e,b.get(e.id));for(const e of d.filter(e=>!g.has(e.id)))Object.assign(e,C.get(e.id));for(const e of a){const t=b.get(e.x.id),n=C.get(e.y.id),hasMargin=(e,t)=>t.start<e.start||t.end>e.end;if(m.has(e.x.id)&&t&&n&&hasMargin(e.x,t)&&hasMargin(e.y,n)){Object.assign(e.x,{start:t.start,end:t.end});Object.assign(e.y,{start:n.start,end:n.end})}}const x=v2222CountPartition(e,f),P=v2222CountPartition(t,d);if(!x||!P)return null;const k=v2222CountHeadingRemainder(x.text,P.text,v2222EndpointCount(x.text,P.text,['syntax'],{...cfg,v2222FinalBodyCount:true}));if(!k?.exact||!Number.isSafeInteger(k.count))return null;s.push(...Array.from({length:k.count},(e,t)=>({id:'body:'+t,kind:'source-component',count:1})));const w=m;for(const e of w)s.push({id:e+':move',kind:'template-movement',count:1});if(!s.length)return null;return{count:s.length,exact:true,events:s,unit:'retained-final-source-unit'}}function v2222CountTemplateFields(e,t,cfg={},n=0,o=false){if(n>16||![e,t].every(e=>r(e).nodes.some(t=>t.start===0&&t.end===e.length)))return null;const i=v2222CountReadFields(e),a=v2222CountReadFields(t);if(!i||!a)return null;const s=v2222CountNSRWImportPair(e,t);if(s)return s;const l=i.parts[0].text,c=a.parts[0].text;if(!o&&l.trim().normalize('NFC').toLocaleLowerCase('pt')!==c.trim().normalize('NFC').toLocaleLowerCase('pt'))return null;const u=[],emit=e=>u.push({id:'field:'+u.length,kind:e,count:1});if(l.trim()!==c.trim())emit('template-name');if(l.replace(l.trim(),'#')!==c.replace(c.trim(),'#'))emit('template-layout');const f=i.fields.map((e,t)=>({...e,id:t,used:false})),d=a.fields.map((e,t)=>({...e,id:t,used:false})),v=[];const pair=(e,t)=>{e.used=true;t.used=true;v.push([e,t])};for(const e of f){const t=d.find(t=>!t.used&&t.key===e.key&&t.part.text===e.part.text);if(t)pair(e,t)}for(const e of f.filter(e=>!e.used)){const t=d.find(t=>!t.used&&t.key===e.key);if(t)pair(e,t)}for(const e of f.filter(e=>!e.used)){const t=d.filter(t=>!t.used&&t.value.trim()===e.value.trim());if(t.length===1&&f.filter(t=>!t.used&&t.value.trim()===e.value.trim()).length===1)pair(e,t[0])}const p=f.filter(e=>!e.used).map(e=>[e,d.find(t=>!t.used&&t.id===e.id&&t.value.trim()===e.value.trim())]).filter(([,e])=>e);for(const[e,t]of p)if(!e.used&&!t.used)pair(e,t);const m=f.filter(e=>!e.used),g=d.filter(e=>!e.used);if(m.length===1&&g.length===1&&m[0].id===g[0].id)pair(m[0],g[0]);const layout=e=>{const t=e.value,n=e.part.text;return JSON.stringify([!!e.positional,e.positional?'':n.slice(0,e.equals).replace(e.key,'#'),t.slice(0,t.length-t.trimStart().length),t.slice(t.trimEnd().length)])};for(const[e,t]of v){if(e.key!==t.key)emit('parameter-name');if(e.value.trim()!==t.value.trim()){const r=e.value.trim(),o=t.value.trim(),i=r.startsWith("\u007b\u007b")&&r.endsWith('}}')&&o.startsWith("\u007b\u007b")&&o.endsWith('}}')?v2222CountTemplateFields(r,o,cfg,n+1):null;if(i)for(const e of i.events)emit(e.kind);else emit('parameter-value')}if(layout(e)!==layout(t))emit('parameter-layout')}for(const e of f)if(!e.used)emit('parameter-removal');for(const e of d)if(!e.used)emit('parameter-insertion');const h=v.slice().sort((e,t)=>e[0].id-t[0].id);if(h.some((e,t)=>t&&e[1].id<h[t-1][1].id))emit('parameter-order');if(e!==t&&!u.length)return null;return{exact:true,count:u.length,events:u,unit:'retained-final-template-field'}}function v2222FinalLexicalDiff(e,t){const n=[];for(const r of vn(e,t,0,0)){if(r.precise!==false&&r.before&&r.after&&r.before.length+r.after.length<=1024){const e=pn(r.before,r.after,Array.from(r.before),Array.from(r.after),r.start,r.newStart,65536);if(e.every(e=>e.precise!==false)){n.push(...e);continue}}n.push(r)}let r=0,o='';for(const i of n){if(i.start<r)return[{start:0,end:e.length,newStart:0,newEnd:t.length,before:e,after:t,precise:false}];o+=e.slice(r,i.start)+i.after;r=i.end}o+=e.slice(r);return o===t?n:[{start:0,end:e.length,newStart:0,newEnd:t.length,before:e,after:t,precise:false}]}function v2222CountColumnShells(e){if(!/\{\{\s*(?:(?:Predefinição|Template)\s*:\s*)?(?:colunas[- _]lista|div[ _]col)\b/i.test(e))return{frames:[],text:e};const t=v2222CountReadContext(e),r=t.nodes.filter(e=>v2222CountOutside(t,e.start,e.end)),o=[],i=[];for(const t of r){const n=e.slice(t.start,t.end),a=v2221LayoutFields(n);if(!a)continue;if(v2221LayoutNamed(n,['Colunas-lista'])){const n=a.fields.filter(e=>e.key==='2'),r=a.fields.filter(e=>e.key==='1');if(n.length!==1||r.length!==1||a.fields.length!==2||!/^\s*[1-9]\d?(?:\.\d+)?(?:em|px)?\s*$/.test(r[0].value)||!n[0].value.trim())continue;const s=n[0],l=t.start+2+s.part.start+(s.positional?0:s.equals+1),c=t.start+2+s.part.end;if(e.slice(l,c)!==s.value)continue;o.push({kind:'list',columns:r[0].value.trim(),start:t.start,end:t.end,body:s.value});i.push({start:t.start,end:l,text:''},{start:c,end:t.end,text:''})}else if(v2221LayoutNamed(n,['Div col'])){if(a.fields.length>1||a.fields.length===1&&(a.fields[0].key!=='colunas'||!/^\s*[1-9]\d?\s*$/.test(a.fields[0].value)))continue;const n=r.filter(e=>e.start>=t.end).find(t=>v2221LayoutNamed(e.slice(t.start,t.end),['Div col','Div col fim','Div col end']));if(!n)continue;const s=e.slice(n.start,n.end),l=v2221LayoutFields(s);if(!l||l.fields.length||!v2221LayoutNamed(s,['Div col fim','Div col end']))continue;o.push({kind:'paired',columns:a.fields[0]?.value.trim()||'2',start:t.start,end:n.end,body:e.slice(t.end,n.start)});i.push({start:t.start,end:t.end,text:''},{start:n.start,end:n.end,text:''})}}if(o.length>16||i.some((e,t)=>i.some((n,r)=>t!==r&&e.start<n.end&&n.start<e.end)))return null;return{frames:o,text:n(e,i)}}function v2222CountColumnProjection(e,t){const n=v2222CountColumnShells(e),r=v2222CountColumnShells(t);if(!n||!r||!n.frames.length&&!r.frames.length)return null;const o=n.frames.map(e=>({...e,used:false})),i=r.frames.map(e=>({...e,used:false})),a=[],s=[],emit=e=>s.push({id:'column-shell:'+s.length,kind:e,count:1});for(const e of o){const t=i.filter(t=>!t.used&&t.body===e.body);if(t.length===1&&o.filter(t=>!t.used&&t.body===e.body).length===1){e.used=true;t[0].used=true;a.push([e,t[0]])}}for(const e of o.filter(e=>!e.used)){const t=e.body.trim(),n=i.filter(e=>!e.used&&e.body.trim()===t);if(t&&n.length===1&&o.filter(e=>!e.used&&e.body.trim()===t).length===1){e.used=true;n[0].used=true;a.push([e,n[0]])}}for(const s of o.filter(e=>!e.used)){const l=v2222LayoutCountColumnSectionIdentity(e,s,n.frames);if(!l)continue;const c=i.filter(e=>!e.used&&v2222LayoutCountColumnSectionIdentity(t,e,r.frames)===l);if(c.length===1&&o.filter(t=>!t.used&&v2222LayoutCountColumnSectionIdentity(e,t,n.frames)===l).length===1){s.used=true;c[0].used=true;a.push([s,c[0]])}}const l=o.filter(e=>!e.used),c=i.filter(e=>!e.used);if(l.length===1&&c.length===1){l[0].used=true;c[0].used=true;a.push([l[0],c[0]])}else if(l.length&&c.length)return null;for(const[n,r]of a){if(n.kind!==r.kind)emit('column-wrapper-kind');if(n.columns!==r.columns)emit('column-wrapper-configuration');if(n.kind===r.kind&&n.columns===r.columns&&e.slice(n.start,n.end)!==t.slice(r.start,r.end)&&n.body===r.body)emit('column-wrapper-layout')}for(const e of o)if(!e.used)emit('column-wrapper-removal');for(const e of i)if(!e.used)emit('column-wrapper-insertion');return{before:n.text,after:r.text,events:s}}function v2222CountReferencePunctuation(e,t,cfg={}){if(!/>[.,;:!?]/.test(e)||!/<ref\b/i.test(e))return null;const r=O(e),o=O(t);if(!r.refs.length||r.refs.length!==o.refs.length||[r,o].some(e=>e.unclosed.length||e.empties.length)||JSON.stringify(r.helpers.map(e=>e.raw))!==JSON.stringify(o.helpers.map(e=>e.raw)))return null;const identity=e=>JSON.stringify([e.attrs,e.group,e.body===null]);for(let e=0;e<r.refs.length;e++){const t=r.refs[e],n=o.refs[e];if(identity(t)!==identity(n)||t.typo||n.typo)return null}const i=[],a=[];for(let n=0;n<r.refs.length;n++){let s=n;while(s+1<r.refs.length&&/^[ \t]*$/.test(e.slice(r.refs[s].end,r.refs[s+1].start))&&/^[ \t]*$/.test(t.slice(o.refs[s].end,o.refs[s+1].start)))s++;const l=r.refs[s].end,c=e[l],u=o.refs[n].start;if(!/[.,;:!?]/.test(c||'')||t[u-1]!==c||t[o.refs[s].end]===c){n=s;continue}i.push({start:l,end:l+1,text:''});if(e[r.refs[n].start-1]!==c)i.push({start:r.refs[n].start,end:r.refs[n].start,text:c});a.push({id:'reference-punctuation:'+r.refs[n].start,kind:'reference-punctuation-movement',count:1});n=s}return i.length?{text:n(e,i),events:a}:null}function v2222CountReferenceKey(e){if(!e||e.typo||!e.attrs)return null;return JSON.stringify(Object.keys(e.attrs).sort().map(t=>[t,e.attrs[t]]))}function v2222CountCitationTailProjection(e,t){if(!/\|[ \t\r\n]*(?:article-number|número-artigo)\s*=/.test(e)||!/>/.test(t))return null;const o=O(e),i=O(t);if(o.unclosed.length||i.unclosed.length||o.refs.length!==i.refs.length)return null;const a=[],s=[];for(let t=0;t<o.refs.length;t++){const n=o.refs[t],l=i.refs[t];if(typeof n.body!=='string'||typeof l.body!=='string'||!n.close||!l.close||v2222CountReferenceKey(n)!==v2222CountReferenceKey(l))continue;const c=n.body.trim(),u=v222Fields(c),f=u&&v2222CitationContext(c),d=f&&q(f);if(!u||d?.kind!=='periodical'||!r(c).nodes.some(e=>e.start===0&&e.end===c.length))continue;const v=u.fields.filter(e=>['article-number','número-artigo'].includes(e.key));if(v.length!==1||!/^\s*[A-Za-z0-9][A-Za-z0-9._/-]*\s*$/.test(v[0].value))continue;const p=v[0],m=p.value.trim(),g=' Artigo '+m,h=l.body.trim();if(!h.endsWith(g))continue;const y=h.slice(0,-g.length),b=v222Fields(y),C=b&&v2222CitationContext(y),x=C&&q(C);if(!b||x?.module!==d.module||x.oldid!==d.oldid||b.fields.some(e=>['article-number','número-artigo'].includes(e.key)))continue;if(u.fields.some(e=>v222CitationRoles(e.key,d).some(e=>['Page','Pages','At'].includes(e))))continue;const P=c.slice(0,p.start-1)+c.slice(p.end),k=n.body.replace(c,P+g);if(k===n.body)continue;const w=n.end-n.body.length-(n.close.end-n.close.start);if(e.slice(w,w+n.body.length)!==n.body)return null;a.push({start:w,end:w+n.body.length,text:k});s.push({id:'literal-locator:'+t+':field',kind:'parameter-removal',count:1},{id:'literal-locator:'+t+':tail',kind:'reference-literal-locator-insertion',count:1})}return a.length?{before:n(e,a),after:t,events:s}:null}function v2222CountBankBody(e){const t=new Set,r=O(e);if(!r.refs.length||r.unclosed.length||r.empties.length||r.shield.unclosed.length)return null;const o=[];for(const e of r.refs){const n=v2222CountReferenceKey(e);if(!e.close||typeof e.body!=='string'||!e.attrs?.name||e.group||!n||t.has(n)||Object.keys(e.attrs).some(e=>e!=='name'&&e!=='group'))return null;t.add(n);o.push({start:e.start,end:e.end,text:''})}if(o.some((e,t)=>t&&e.start<o[t-1].end)||n(e,o).trim())return null;return[...t].sort().join('|')}function v2222CountReferenceBankShells(e){if(!/(?:<references\b|\{\{\s*(?:Referências|Referencias|Reflist|References)\s*\|)/i.test(e))return{text:e,frames:[]};const t=v222Protected(e).view,r=[],o=[];for(const n of t.matchAll(/<references[ \t]*>([\s\S]*?)<\/references[ \t]*>/gi)){const t=e.slice(n.index+n[0].indexOf('>')+1,n.index+n[0].lastIndexOf('<')),i=v2222CountBankBody(t);if(!i)continue;const a=n.index,s=a+n[0].length,l=a+n[0].indexOf('>')+1;r.push({kind:'html',start:a,end:s,body:t,names:i,raw:e.slice(a,s)});o.push({start:a,end:l,text:''},{start:l+t.length,end:s,text:''})}const i=b(t).nodes.filter(e=>e.size===2);for(const t of i){const n=e.slice(t.start,t.end),a=v2221LayoutFields(n);if(!a||!v2221LayoutNamed(n,['Referências','Referencias','Reflist','References'])||a.fields.filter(e=>e.key==='refs').length!==1||a.fields.some(e=>e.key!=='refs'&&(e.key!=='nível'||e.value.trim()!=='0'))||i.some(e=>e.start<t.start&&t.end<=e.end))continue;const s=a.fields.find(e=>e.key==='refs'),l=v2222CountBankBody(s.value);if(!l)continue;const c=t.start+2+s.part.start+s.equals+1,u=t.start+2+s.part.end;if(e.slice(c,u)!==s.value)continue;r.push({kind:'template',start:t.start,end:t.end,body:s.value,names:l,raw:n,auxiliaryFields:a.fields.length-1});o.push({start:t.start,end:c,text:''},{start:u,end:t.end,text:''})}if(r.length>8||o.some((e,t)=>o.some((n,r)=>t!==r&&e.start<n.end&&n.start<e.end)))return null;return{text:n(e,o),frames:r}}function v2222CountReferenceBankProjection(e,t,cfg={}){const n=v2222CountReferenceBankShells(e),r=v2222CountReferenceBankShells(t);if(!n||!r||!n.frames.length||n.frames.length!==r.frames.length)return null;const o=new Set,i=[];for(const e of n.frames){const t=r.frames.filter(t=>!o.has(t)&&e.names===t.names);if(t.length!==1)return null;const n=t[0];o.add(n);if(e.kind!==n.kind){i.push({id:'reference-bank:'+i.length,kind:'reference-bank-wrapper',count:1});for(let t=0;t<(e.auxiliaryFields||0)+(n.auxiliaryFields||0);t++)i.push({id:'reference-bank:'+i.length,kind:'reference-bank-renderer-option',count:1})}else if(e.kind==='template'){const t=e.raw.replace(e.body,'RWCOUNTBODY'),r=n.raw.replace(n.body,'RWCOUNTBODY'),o=t===r?{exact:true,count:0}:v2222CountTemplateFields(t,r,cfg,0,true);if(!o?.exact)return null;for(let e=0;e<o.count;e++)i.push({id:'reference-bank:'+i.length,kind:'reference-bank-template-component',count:1})}else if(e.raw.replace(e.body,'')!==n.raw.replace(n.body,''))return null}return{before:n.text,after:r.text,events:i}}function v2222CountReferenceBodyIdentities(e){let t=typeof e==='string'?e.trim():'';const n=v2222CountReferenceBodyFrame(t);if(n)t=n.call;const r=n?null:v2222CountReferenceBodyParts(t);if(r){const e=r.calls.map(e=>[...new Set(v2222CountReferenceBodyIdentities(e.raw).filter(e=>!e.startsWith('NativeBibliography:')))].sort());return e.every(e=>e.length)?['CitationParts:'+JSON.stringify([r.gaps,e])]:[]}const o=v222Fields(t),i=o&&v2222CitationContext(t),a=i&&q(i),s=/^\[(https?:\/\/[^\s\[\]{}<>|]+)[ \t]+([^\[\]{}<>|\r\n]+)\]$/.exec(t);if(s)return['URL:'+s[1],'Title:'+s[2]];if(!o)return[];const l=[];if(i||v2221LayoutNamed(t,['Citation']))for(const e of o.fields)if(['title','titulo','título'].includes(e.key)&&e.value.trim())l.push('Title:'+e.value.trim());if(a)for(const e of o.fields)for(const t of v222CitationRoles(e.key,a))if(['Title','URL','Identifier:DOI','Identifier:ISBN'].includes(t)&&e.value.trim())l.push(t+':'+e.value.trim());if(a&&l.length){const e=[];for(const t of o.fields)if(t.value.trim())for(const n of v222CitationRoles(t.key,a))if(['Title','URL','Periodical','Encyclopedia','Volume','Issue','Page','Pages','Year','Date','PublisherName'].includes(n)||n.startsWith('Identifier:'))e.push([n,t.value.trim()]);if(e.length)l.push('NativeBibliography:'+JSON.stringify([a.module,a.oldid,e.sort((e,t)=>JSON.stringify(e).localeCompare(JSON.stringify(t)))]))}if(/^cite (?:apod|instagram)$/i.test(o.header.trim()))for(const e of o.fields)if(e.key==='title'&&e.value.trim())l.push('Title:'+e.value.trim());if(v2221LayoutNamed(t,['Citar bíblia']))for(const e of o.fields)if(e.key==='livro'&&e.value.trim())l.push('BibleBook:'+e.value.trim());return l}function v2222CountReferenceBodyFrame(e){if(typeof e!=='string')return null;const t=b(v222Protected(e).view).nodes.filter(e=>e.size===2&&e.start===0);if(t.length!==1||t[0].end===e.length||!/^[ \t]*[.,;:]?$/.test(e.slice(t[0].end)))return null;return{call:e.slice(0,t[0].end),tail:e.slice(t[0].end)}}function v2222CountReferenceBodyParts(e){if(typeof e!=='string'||e.length>131072||!e.includes("\u007b\u007b")||r(e).nodes.some(t=>t.start===0&&t.end===e.length))return null;const t=v2222CountReadContext(e),n=[];for(const r of t.nodes){if(r.size&&r.size!==2||!v2222CountOutside(t,r.start,r.end))continue;const o=e.slice(r.start,r.end),i=v2222CitationContext(o),a=i&&q(i);if(a)n.push({...r,raw:o,module:a.module,oldid:a.oldid})}if(!n.length||n.length>32)return null;n.sort((e,t)=>e.start-t.start);if(n.some((e,t)=>t&&e.start<n[t-1].end))return null;const o=[];let i=0;for(const t of n){o.push(e.slice(i,t.start));i=t.end}o.push(e.slice(i));if(n.length===1&&o.every(e=>!e))return null;return{calls:n,gaps:o}}function v2222CountReferenceBodyPair(e,t,cfg={}){if(e===t)return{exact:true,count:0,events:[]};const n=v2222CountReferenceBodyFrame(e),r=v2222CountReferenceBodyFrame(t);if(n&&r&&n.tail===r.tail)return v2222CountReferenceBodyPair(n.call,r.call,cfg);const o=v2222CountReferenceBodyParts(e),i=v2222CountReferenceBodyParts(t);if(o&&i){if(o.calls.length!==i.calls.length||JSON.stringify(o.gaps)!==JSON.stringify(i.gaps))return null;const e=[];let t=0;for(let n=0;n<o.calls.length;n++){const r=o.calls[n],a=i.calls[n];if(r.module!==a.module||r.oldid!==a.oldid)return null;const s=v2222CountReferenceBodyIdentities(r.raw).filter(e=>!e.startsWith('NativeBibliography:')),l=v2222CountReferenceBodyIdentities(a.raw);if(!s.some(e=>l.includes(e)))return null;const c=v2222CountReferenceBodyPair(r.raw,a.raw,cfg);if(!c?.exact)return null;t+=c.count;e.push(...c.events.map((e,t)=>({...e,id:'citation-part:'+n+':'+t})))}return{exact:true,count:t,events:e,unit:'retained-final-native-citation-parts'}}const a=v2222CitationEndpointPair(e,t);if(a)return{...a,exact:true};const s=v2222CountTemplateFields(e,t,cfg,0,true);if(s?.exact)return s;const l=/^\[(https?:\/\/[^\s\[\]{}<>|]+)[ \t]+([^\[\]{}<>|\r\n]+)\]$/.exec(e),c=v222Fields(t),u=c&&v2222CitationContext(t),f=u&&q(u);if(!l||f?.module!=='Módulo:Citar web'||c.fields.length!==2)return null;const d=c.fields.filter(e=>v222CitationRoles(e.key,f).includes('URL')),v=c.fields.filter(e=>v222CitationRoles(e.key,f).includes('Title'));if(d.length!==1||v.length!==1||d[0].value.trim()!==l[1]||v[0].value.trim()!==l[2])return null;return{exact:true,count:3,events:[{kind:'citation-template-insertion',count:1},{kind:'citation-url-parameter',count:1},{kind:'citation-title-parameter',count:1}]}}function v2222CountReferenceBodiesProjection(e,t,cfg={}){if(!/<ref\b/i.test(e)||!/<ref\b/i.test(t))return null;const r=O(e),o=O(t);if(r.unclosed.length||o.unclosed.length)return null;const i=r.refs.filter(e=>e.close&&typeof e.body==='string'),a=o.refs.filter(e=>e.close&&typeof e.body==='string'),s=[],l=[],c=[];for(const n of i){const r=v2222CountReferenceKey(n);if(!r)continue;const o=i.filter(e=>v2222CountReferenceKey(e)===r),u=a.filter(e=>v2222CountReferenceKey(e)===r);let f;if(o.length===1&&u.length===1)f=u[0];else if(!n.attrs.name){const e=v2222CountReferenceBodyIdentities(n.body);for(const t of e){const e=u.filter(e=>v2222CountReferenceBodyIdentities(e.body).includes(t));if(e.length===1&&o.filter(e=>v2222CountReferenceBodyIdentities(e.body).includes(t)).length===1){f=e[0];break}}}if(!f)continue;const d=n.body.trim(),v=f.body.trim(),p=v2222CitationContext(d),m=v2222CitationContext(v),g=[d,v].every(e=>v2221LayoutNamed(e,['Citar bíblia']));if(!m&&!g&&!v2222CountReferenceBodyFrame(v)&&!v2222CountReferenceBodyParts(v))continue;const h=v2222CountReferenceBodyPair(d,v,cfg);if(!h?.exact)continue;const bodyLayout=e=>[e.slice(0,e.length-e.trimStart().length),e.slice(e.trimEnd().length)];let y=h.count;if(JSON.stringify(bodyLayout(n.body))!==JSON.stringify(bodyLayout(f.body)))y++;const b=s.length,C='reference-body-'+b+'',x=n.end-n.body.length-(n.close.end-n.close.start),P=f.end-f.body.length-(f.close.end-f.close.start);if(e.slice(x,x+n.body.length)!==n.body||t.slice(P,P+f.body.length)!==f.body)return null;s.push({start:x,end:x+n.body.length,text:C});l.push({start:P,end:P+f.body.length,text:C});for(let e=0;e<y;e++)c.push({id:'reference-body:'+b+':'+e,kind:'citation-field-component',count:1})}if(!s.length||[s,l].some(e=>e.some((t,n)=>e.some((e,r)=>n!==r&&t.start<e.end&&e.start<t.end))))return null;return{before:n(e,s),after:n(t,l),events:c}}function v2222CountDeadMarkerProjection(e,t){if(!/\{\{\s*Ligação inac?tiva\b/i.test(e))return null;const o=O(e),i=O(t);if(o.unclosed.length||i.unclosed.length||o.refs.length!==i.refs.length)return null;const a=[],s=[];for(let t=0;t<o.refs.length;t++){const n=o.refs[t],l=i.refs[t];if(!n.close||!l.close||typeof n.body!=='string'||typeof l.body!=='string'||v2222CountReferenceKey(n)!==v2222CountReferenceKey(l))continue;const c=n.body.trim(),u=l.body.trim(),top=e=>{const t=r(e).nodes;return t.filter(e=>!t.some(t=>t.start<e.start&&e.end<=t.end))},f=top(c),d=top(u);if(f.length<2||f[0].start!==0||d.length<1||d[0].start!==0||c.slice(f[0].end,f[1].start).trim())continue;const v=c.slice(0,f[0].end),p=c.slice(f[1].start,f[1].end),m=v222Fields(v),g=v2221LayoutFields(p),h=v222Fields(u.slice(0,d[0].end)),y=m&&v2222CitationContext(v),b=h&&v2222CitationContext(u.slice(0,d[0].end)),C=y&&q(y),x=b&&q(b);if(!m||!g||!h||!C||!x||C.module!==x.module||C.oldid!==x.oldid||!v2221LayoutNamed(p,['Ligação inativa','Ligação inactiva'])||g.fields.some(e=>!['data','bot'].includes(e.key))||g.fields.filter(e=>e.key==='data').length>1||g.fields.filter(e=>e.key==='bot').length>1||g.fields.some(e=>/[{}<>\r\n]/.test(e.value))||c.slice(f[1].end)!==u.slice(d[0].end))continue;const P=m.fields.filter(e=>v222CitationStateIntent(e.key)),k=h.fields.filter(e=>v222CitationStateIntent(e.key)),w=g.fields.find(e=>e.key==='data')?.value.trim()||P.find(e=>e.key==='datali')?.value.trim();if(!w||P.length>1||P.length===1&&(P[0].key!=='datali'||P[0].value.trim()!==w)||k.length!==1||k[0].key!=='datali'||k[0].value.trim()!==w)continue;const S=P.length?v:v.slice(0,-2)+'|datali='+w+'}}',R=n.end-n.body.length-(n.close.end-n.close.start),I=n.body.length-n.body.trimStart().length,L=R+I;if(e.slice(L,L+c.length)!==c)return null;a.push({start:L,end:L+f[1].end,text:S});s.push({id:'dead-marker:'+t+':marker',kind:'template-removal',count:1});if(!P.length)s.push({id:'dead-marker:'+t+':field',kind:'parameter-insertion',count:1})}return a.length?{before:n(e,a),after:t,events:s}:null}function v2222CountReferenceHelperScope(e,t){if(e.slice(t.start,t.end)!==t.raw)return null;const n=v2222CountReadContext(e),r=n.stateAt(t.start);if(!r||r.html.length||r.tables.length||r.links.length||r.external.length||n.countHard.some(e=>e.start<t.end&&t.start<e.end))return null;if(!r.templates.length)return'root';if(r.templates.length>8)return null;const o=b(n.view).nodes,a=[];for(let n=0;n<r.templates.length;n++){const s=o.find(e=>e.start===r.templates[n].start&&e.size===2&&t.end<=e.end);if(!s)return null;const l=e.slice(s.start,s.end),c=v2221InfoboxRead(l);if(!c)return null;const u=n+1<r.templates.length?o.find(e=>e.start===r.templates[n+1].start):t;if(!u)return null;const f=c.fields.filter(e=>s.start+e.valueStart<=u.start&&u.end<=s.start+e.valueEnd);if(f.length!==1||c.fields.filter(e=>e.key===f[0].key).length!==1)return null;const d=f[0],v=U[i(l).name];if(n===0&&v&&ne(l,v)&&!d.positional&&Z(v,d.key)){a.push(['native-infobox-field',v.oldid,d.key]);continue}const p=Mr.inlineProgramPins?.['Predefinição:Lista simples'];if(!v2221LayoutNamed(l,['Lista simples'])||c.fields.length!==1||d.key!=='1'||p?.revision!==69807403||p.sha256!=='f445a48876899604e78719b6bfc1d2d2e57cf554824c0453e58beec369565693'||!v2222InfoboxKnownProgram(l))return null;a.push(['native-literal-list',p.revision,'1'])}return JSON.stringify(a)}function v2222CountReferenceFamilyEndpoints(e,t){if(!/<ref\b/i.test(e)||!/<ref\b/i.test(t))return null;const n=O(e),r=O(t);if([n,r].some(e=>e.unclosed.length||e.empties.length||e.shield.unclosed.length)||!n.refs.length||n.refs.length!==r.refs.length||n.refs.length>512||[...n.helpers,...r.helpers].some(e=>!e.eligible||e.attributeScope||!['r','note'].includes(e.helperKind)||!Array.isArray(e.calls)||e.calls.some(e=>typeof e.value!=='string'||typeof e.group!=='string'))||JSON.stringify(n.helpers.map(e=>e.raw))!==JSON.stringify(r.helpers.map(e=>e.raw)))return null;for(let o=0;o<n.helpers.length;o++){const i=v2222CountReferenceHelperScope(e,n.helpers[o]),a=v2222CountReferenceHelperScope(t,r.helpers[o]);if(!i||i!==a)return null}const o=[v2222CountReadContext(e),v2222CountReadContext(t)],literal=(e,t)=>e.valid&&e.renderer?.valid&&!e.container&&e.attrs?.name&&Y(e.attrs)&&Object.keys(e.attrs).every(e=>['name','group'].includes(e))&&e.attrs.name===e.attrs.name.trim()&&!/[{}<>\[\]&\r\n"']/.test(e.attrs.name)&&v2222CountOutside(o[t],e.start,e.end)&&(e.self&&e.body===null||e.close&&typeof e.body==='string'&&e.body.trim());const unrelated=(e,t)=>[...n.helpers,...r.helpers].every(n=>n.calls.every(n=>n.group!==t||n.value!==e));return{a:n,b:r,literal:literal,unrelated:unrelated}}function v2222CountReferenceFamilyBody(e,t,cfg={}){if(e===t)return true;const n=e.trim(),r=t.trim(),o=v2222CitationContext(n),i=v2222CitationContext(r),a=o&&q(o),s=i&&q(i);if(!a||!s||a.module!==s.module||a.oldid!==s.oldid)return false;const l=v2222CountReferenceBodyIdentities(n),c=v2222CountReferenceBodyIdentities(r);return l.some(e=>c.includes(e))&&v2222CountReferenceBodyPair(n,r,cfg)?.exact===true}function v2222CountReferenceRenameProjection(e,t,cfg={}){const r=v2222CountReferenceFamilyEndpoints(e,t);if(!r)return null;const{a:o,b:i,literal:a,unrelated:s}=r,l=new Set,c=[],u=[];for(let e=0;e<o.refs.length;e++){const t=o.refs[e],n=i.refs[e],r=v2222CountReferenceKey(t),f=v2222CountReferenceKey(n);if(!r||!f||l.has(r)||t.attrs?.name===n.attrs?.name||!a(t,0)||!a(n,1)||v2222CountReferenceKey({...t,attrs:{...t.attrs,name:n.attrs.name}})!==f)continue;if(!s(t.attrs.name,t.group||'')||!s(n.attrs.name,n.group||'')||o.refs.some(e=>v2222CountReferenceKey(e)===f)||i.refs.some(e=>v2222CountReferenceKey(e)===r))continue;const d=o.refs.map((e,t)=>({r:e,j:t})).filter(e=>v2222CountReferenceKey(e.r)===r),v=i.refs.map((e,t)=>({r:e,j:t})).filter(e=>v2222CountReferenceKey(e.r)===f),p=d.filter(e=>e.r.body!==null),m=v.filter(e=>e.r.body!==null);if(!d.length||d.length!==v.length||p.length!==1||m.length!==1||p[0].j!==m[0].j||d.some((e,t)=>e.j!==v[t].j||!a(e.r,0)||!a(v[t].r,1)||e.r.body===null!==(v[t].r.body===null))||!v2222CountReferenceFamilyBody(p[0].r.body,m[0].r.body,cfg))continue;const g=[];for(const{r:e,j:r}of d){const o=e.raw,i=/\bname[ \t\r\n]*=[ \t\r\n]*(?:"([^"]*)"|'([^']*)'|([^\s>/]+))/i.exec(o);if(!i||(i[1]??i[2]??i[3])!==t.attrs.name||i[3]&&/\s/.test(n.attrs.name)){g.length=0;break}const a=i.index+i[0].indexOf('=')+1,s=o.slice(a),l=/^[ \t\r\n]*/.exec(s)[0],c=i[1]!==undefined?'"':i[2]!==undefined?'\'':'',u=l+c+n.attrs.name+c,d=o.slice(0,a)+u+o.slice(i.index+i[0].length),v=W(d,0),p=v&&G(v.attrs);if(!p||v2222CountReferenceKey({...e,attrs:p})!==f){g.length=0;break}g.push({start:e.start,end:e.start+o.length,text:d,j:r})}if(g.length!==d.length)continue;l.add(r);for(const e of g){c.push({start:e.start,end:e.end,text:e.text});u.push({id:'reference-rename:'+e.j,kind:'reference-name-value',count:1})}}return c.length?{before:n(e,c),after:t,events:u}:null}function v2222CountReferenceFirstDefinitionProjection(e,t,cfg={}){const r=v2222CountReferenceFamilyEndpoints(e,t);if(!r)return null;const{a:o,b:i,literal:a,unrelated:s}=r,l=new Set,c=[],u=[];for(let e=0;e<o.refs.length;e++){const n=o.refs[e],r=v2222CountReferenceKey(n);if(!r||l.has(r)||!a(n,0)||!s(n.attrs.name,n.group||''))continue;l.add(r);const f=o.refs.map((e,t)=>({r:e,j:t})).filter(e=>v2222CountReferenceKey(e.r)===r),d=i.refs.map((e,t)=>({r:e,j:t})).filter(e=>v2222CountReferenceKey(e.r)===r),v=f.filter(e=>e.r.body!==null),p=d.filter(e=>e.r.body!==null);if(f.length<2||f.length!==d.length||v.length!==1||p.length!==1||v[0].j<=p[0].j||p[0].j!==f[0].j||f.some((e,t)=>e.j!==d[t].j||!a(e.r,0)||!a(d[t].r,1))||!v2222CountReferenceFamilyBody(v[0].r.body,p[0].r.body,cfg))continue;const m=v[0],g=p[0],h=o.refs[g.j],y=i.refs[m.j];if(!h.self||h.body!==null||!y.self||y.body!==null||f.some(e=>![m.j,g.j].includes(e.j)&&e.r.body===null!==(i.refs[e.j].body===null)))continue;c.push({start:h.start,end:h.end,text:g.r.raw+m.r.body+g.r.close.raw},{start:m.r.start,end:m.r.end,text:t.slice(y.start,y.end)});u.push({id:'reference-first-definition:'+m.j+':'+g.j,kind:'reference-definition-movement',count:1});const attrs=e=>e.replace(/^<\s*\w+/,'').replace(/\/?\s*>$/,'').trim(),name=e=>/^<\s*(\w+)/.exec(e)?.[1];for(const[e,t,n]of[[h,g.r,g.j],[m.r,y,m.j]]){if(attrs(e.raw)!==attrs(t.raw))u.push({id:'reference-first-definition:'+n+':layout',kind:'reference-attribute-layout',count:1});if(name(e.raw)!==name(t.raw))u.push({id:'reference-first-definition:'+n+':name',kind:'reference-tag-name',count:1})}if(m.r.close.raw!==g.r.close.raw)u.push({id:'reference-first-definition:'+m.j+':close',kind:'reference-closing-tag-layout',count:1})}if(c.some((e,t)=>c.some((n,r)=>t!==r&&e.start<n.end&&n.start<e.end)))return null;return c.length?{before:n(e,c),after:t,events:u}:null}function v2222CountReferenceFamiliesProjection(e,t,cfg={}){let n=e,r=t;const o=[];for(const e of[v2222CountReferenceRenameProjection,v2222CountReferenceFirstDefinitionProjection]){const t=e(n,r,cfg);if(t){n=t.before;r=t.after;o.push(...t.events)}}if(!o.length)return null;for(const e of[v2222CountReferenceNamesProjection,v2222CountReferenceReuseProjection,v2222CountReferenceBodiesProjection]){const t=e(n,r,cfg);if(t){n=t.before;r=t.after;o.push(...t.events)}}return{before:n,after:r,events:o}}function v2222CountReferenceNamesProjection(e,t,cfg={}){if(!/<ref\b/i.test(e)||!/<ref\b/i.test(t))return null;const r=O(e),o=O(t);if(r.unclosed.length||o.unclosed.length||r.refs.length!==o.refs.length)return null;const i=[],a=[],s=new Set;for(let t=0;t<r.refs.length;t++){const n=r.refs[t],l=o.refs[t],c=l.attrs?.name;if(!c||s.has(c)||n.attrs?.name||!n.close||typeof n.body!=='string'||/[&\"'<>]/.test(c)||!Y(l.attrs)||Object.keys(l.attrs).some(e=>e!=='name')||Object.keys(n.attrs||{}).length)continue;const u=o.refs.map((e,t)=>({r:e,j:t})).filter(e=>e.r.attrs?.name===c),f=u.filter(e=>e.r.close&&typeof e.r.body==='string');if(u.length<2||f.length!==1||r.refs.some(e=>e.attrs?.name===c)||u.some(e=>r.refs[e.j].attrs?.name||r.refs[e.j].body!==n.body||!r.refs[e.j].close||Object.keys(r.refs[e.j].attrs||{}).length||e.r.group||Object.keys(e.r.attrs).some(e=>e!=='name')))continue;if(!v2222CountReferenceBodyPair(n.body.trim(),f[0].r.body.trim(),cfg)?.exact)continue;s.add(c);for(const{j:t}of u){const n=r.refs[t],o=W(e,n.start);if(!o||o.self||o.close||o.name!=='ref')return null;const s=o.raw.replace(/>$/,' name="'+c+'">');i.push({start:o.start,end:o.end,text:s});a.push({id:'reference-name:'+t,kind:'reference-name-insertion',count:1})}}return i.length?{before:n(e,i),after:t,events:a}:null}function v2222CountAdjacentReferenceProjection(e,t){if(!/<ref\b/i.test(e)||!/<ref\b/i.test(t))return null;const r=O(e),o=O(t);if(r.unclosed.length||o.unclosed.length||r.refs.length<=o.refs.length)return null;const i=[],a=[];for(let t=0;t<r.refs.length;t++){const n=r.refs[t],s=v2222CountReferenceKey(n);if(!s||!n.attrs.name||n.group||Object.keys(n.attrs).some(e=>e!=='name'&&e!=='group'))continue;const l=r.refs.filter(e=>e.close&&typeof e.body==='string'&&v2222CountReferenceKey(e)===s),c=o.refs.filter(e=>e.close&&typeof e.body==='string'&&v2222CountReferenceKey(e)===s);if(l.length!==1||c.length!==1||l[0].body!==c[0].body)continue;let u=t;while(u+1<r.refs.length&&r.refs[u+1].self&&r.refs[u+1].body===null&&v2222CountReferenceKey(r.refs[u+1])===s&&/^[ \t]*$/.test(e.slice(r.refs[u].end,r.refs[u+1].start)))u++;if(u===t)continue;i.push({start:n.end,end:r.refs[u].end,text:''});for(let e=t+1;e<=u;e++)a.push({id:'adjacent-reference:'+r.refs[e].start,kind:'adjacent-reference-reuse-removal',count:1});t=u}if(!i.length)return null;const s=n(e,i),l=O(s);if(l.refs.length!==o.refs.length||l.refs.some((e,t)=>v2222CountReferenceKey(e)!==v2222CountReferenceKey(o.refs[t])||e.body===null!==(o.refs[t].body===null)))return null;return{before:s,after:t,events:a}}function v2222CountReferenceReuseProjection(e,t,cfg={}){if(!/<ref\b/i.test(e)||!/<ref\b/i.test(t))return null;const r=O(e),o=O(t);if(r.unclosed.length||o.unclosed.length||r.refs.length!==o.refs.length)return null;const i=[],a=[];for(let e=0;e<r.refs.length;e++){const n=r.refs[e],s=o.refs[e],l=v2222CountReferenceKey(n);if(!n.close||typeof n.body!=='string'||!n.attrs?.name||s.body!==null||!s.self||!l||l!==v2222CountReferenceKey(s))continue;const c=o.refs.map((e,t)=>({r:e,j:t})).filter(({r:e})=>e.close&&typeof e.body==='string'&&v2222CountReferenceKey(e)===l);if(c.length!==1)continue;const u=c[0].r,f=r.refs[c[0].j];if(!f?.close||f.body!==n.body||v2222CountReferenceKey(f)!==l)continue;if(u.body!==f.body){const e=f.body.trim(),t=u.body.trim();if(!v2222CitationContext(e)||!v2222CitationContext(t)||!v2222CountTemplateFields(e,t,cfg,0,true)?.exact)continue}i.push({start:n.start,end:n.end,text:t.slice(s.start,s.end)});a.push({id:'reference-reuse:'+e,kind:'reference-definition-to-reuse',count:1});const open=e=>e.replace(/^<\s*\w+/,'').replace(/\/?\s*>$/,'').trim();if(open(n.raw)!==open(s.raw))a.push({id:'reference-reuse:'+e+':attributes',kind:'reference-attribute-layout',count:1});const tag=e=>/^<\s*(\w+)/.exec(e)?.[1];if(tag(n.raw)!==tag(s.raw))a.push({id:'reference-reuse:'+e+':tag',kind:'reference-tag-name',count:1})}return i.length?{before:n(e,i),after:t,events:a}:null}function v2222CountISBNProjection(e,t){if(!/\bISBN[ \t]+/i.test(e)||!/(?:\{\{\s*ISBN\s*\|)/i.test(t))return null;const r=[...v222Protected(e).view.matchAll(/\bISBN[ \t]+([0-9Xx][0-9Xx -]*[0-9Xx])/g)].map(e=>({start:e.index,end:e.index+e[0].length,code:e[1]})).filter(e=>v2221ISBNValid(e.code)),o=[];for(const e of b(v222Protected(t).view).nodes){if(e.size!==2)continue;const n=t.slice(e.start,e.end),r=v2221LayoutFields(n);if(r&&v2221LayoutNamed(n,['ISBN'])&&r.fields.length===1&&r.fields[0].key==='1'&&v2221ISBNValid(r.fields[0].value.trim()))o.push({...e,code:r.fields[0].value.trim()})}if(r.length>32||o.length>32)return null;const i=[],a=[],s=[];for(const e of r){const t=r.filter(t=>t.code===e.code),n=o.filter(t=>t.code===e.code);if(t.length!==1||n.length!==1)continue;const l=n[0],c='isbn-'+i.length+'';i.push({start:e.start,end:e.end,text:c});a.push({start:l.start,end:l.end,text:c});s.push({id:'isbn-wrapper:'+s.length,kind:'isbn-helper-wrapper',count:1})}return i.length?{before:n(e,i),after:n(t,a),events:s}:null}function v2222InfoboxCountFields(e){if(typeof e!=='string'||e.length>65536)return null;const t=v2221InfoboxRead(e);if(!t||!/^Info\/|^Infobox(?:[ _]|$)/i.test(t.title)||t.fields.length>2048)return null;const n=t.fields.length?t.fields[0].start-1:e.length-2;if(!Number.isInteger(t.headerStart)||!Number.isInteger(t.headerEnd)||t.headerStart<2||t.headerEnd<t.headerStart||t.headerEnd>n||n>e.length-2||e.slice(2,t.headerStart).trim()||e.slice(t.headerEnd,n).trim())return null;const r=[{text:e.slice(2,n),start:0,end:n-2}],o=[],i=new Map,a=new Map;let s=n;for(let n=0;n<t.fields.length;n++){const l=t.fields[n];if(![l.start,l.end,l.valueStart,l.valueEnd].every(Number.isInteger)||l.start!==s+1||e[l.start-1]!=='|'||l.end<l.start||l.end>e.length-2||l.valueStart<l.start||l.valueEnd!==l.end||e.slice(l.valueStart,l.valueEnd)!==l.value)return null;const c={text:e.slice(l.start,l.end),start:l.start-2,end:l.end-2},u=l.positional?-1:l.equal-l.start;if(l.positional){if(l.equal!==null||l.valueStart!==l.start)return null}else if(!Number.isInteger(l.equal)||l.equal<l.start||l.equal>=l.end||e[l.equal]!=='='||l.valueStart!==l.equal+1||e.slice(l.keyStart,l.keyEnd)!==l.key)return null;const f={key:l.key,value:l.value,positional:l.positional,index:n+1,part:c,equals:u};r.push(c);o.push(f);i.set(l.key,l.value);if(!a.has(l.key))a.set(l.key,[]);a.get(l.key).push(f);s=l.end}if(s!==e.length-2||"\u007b\u007b"+r.map(e=>e.text).join('|')+'}}'!==e)return null;return{parts:r,fields:o,slots:i,occurrences:a}}function v2222InfoboxCountPrincipalPersonBox(e,cfg={}){if(!mn(e))return null;if(cfg.namespaceNumber!==0||cfg.infoboxes===false||cfg.markup===false||cfg.pageRedirect||cfg.pageDisambiguation||cfg.sectionOnly||cfg.section!==undefined&&cfg.section!==null&&cfg.section!==''||!gn(cfg)||/^(?:lista|listas|anexo)(?:\s|:)/.test(Le(cfg.pageTitle||''))||/~{3,5}/.test(e)||hn(e,{discussionPage:true}).length)return null;const t=yn(e,cfg);if(!t)return null;const n=bn(t.view).nodes,r=Cn(e,n);if(r.length!==1)return null;const o=r[0],a=e.slice(o.start,o.end),s=a,l=i(s).name,c=U[l],u=xn(s,l);if(!c||!u)return null;const f=t.view.search(/^={2,6}[^=\n].*?={2,6}\s*$/m),d=e.indexOf('\n',o.end);if(f>=0&&o.start>=f||e.slice(e.lastIndexOf('\n',o.start-1)+1,o.start).trim()||e.slice(o.end,d<0?e.length:d).trim()||t.shield.ranges.some(e=>e.start<=o.start&&o.start<e.end)||Pn(e.slice(0,o.start))||Pn(e.slice(o.end)))return null;if(kn(c,u))return null;const v=wn.has(l)||Sn.has(l),p=Rn.has(l)||!v&&Object.hasOwn(In,l);if(!p&&!v)return null;if(v){const e=u.filter(e=>Le(e.key)==='fundo');if(e.length!==1||!Ln.has(Le(e[0].value))||u.some(e=>['integrantes','exintegrantes'].includes(Le(e.key))&&e.value.trim()))return null}return{context:t,node:o,sourceRaw:a,originalRaw:a,raw:s,name:l,profile:c,fields:u}}function v2222InfoboxCountLeadReferenceBindings(e,t){const n=z(e),r=new Map;for(const e of z(pe(t))){const n=An(e.attrs);if(!n||!n.name||e.body===null)continue;const o=JSON.stringify([n.group||'',n.name]),i=t.slice(e.openEnd,e.openEnd+e.body.length);if(!r.has(o))r.set(o,new Set);r.get(o).add(i)}const o=[];for(const e of n){const t=An(e.attrs);if(!t||Object.keys(t).some(e=>!['name','group'].includes(e)))return null;const n=t.group||'',i=t.name||'',a=e.body===null?r.get(JSON.stringify([n,i])):new Set([e.body]);if(!a||a.size!==1)return null;o.push([n,i,[...a][0]])}return o}function v2222InfoboxCountLeadProjection(e,t,cfg={}){if(typeof e!=='string'||typeof t!=='string'||e===t||cfg.namespaceNumber!==0)return null;const n=On(e,cfg),r=On(t,cfg);if(!n||!r||n.tuple||!r.tuple||n.nameRaw!==r.nameRaw||n.verb!==r.verb||!['é','foi'].includes(n.verb))return null;const o=En(e),i=o!==null&&v2222InfoboxCountPrincipalPersonBox(o,cfg);if(!i||!ne(i.raw,i.profile)||!Nn(i.profile))return null;if(i.fields.some(e=>/calend[aá]rio|calendar/i.test(e.key)&&e.value.trim()||['incorporar','subbox','subcaixa','nested','child','embed','embutido'].includes(Le(e.key))&&e.value.trim()&&!/^(?:não|nao|no|false|0)$/i.test(e.value.trim())))return null;const a=Tn(r.tuple.raw,t,cfg);if(!a||a.birth.reversed||a.death?.reversed||n.verb==='é'&&a.death)return null;const s=Object.fromEntries(['birthDate','birthPlace','deathDate','deathPlace'].map(t=>[t,Fn(i,t,e)]));let l=0;const c=[];for(const[n,r]of[['birth',a.birth],['death',a.death]]){if(!r)continue;if(r.suffix)return null;for(const o of['Date','Place']){const i=r[o.toLowerCase()],a=s[n+o];if(!i){if(o==='Date')return null;continue}if(!a||i.identity!==a.identity||o==='Date'&&i.template!=='dataext')return null;const u=v2222InfoboxCountLeadReferenceBindings(i.raw,t),f=v2222InfoboxCountLeadReferenceBindings(a.raw,e);if(!u?.length||!f?.length||JSON.stringify(u)!==JSON.stringify(f))return null;l++;c.push({kind:'native-cited-biography-lead-fact',role:n+o,field:a.key,count:1})}}if(!l||a.death&&(!s.deathDate||a.death.date.stamp<a.birth.date.stamp))return null;const u=r.end,f=r.tupleEnd;if(t.slice(u,r.tupleStart)!==' ')return null;return{before:e,after:t.slice(0,u)+t.slice(f),count:l,events:c,native:{title:i.profile.title,revision:i.profile.oldid}}}const Mr=Zn.v2222?.infoboxes||{keyRules:[],nativePins:{},registry:{records:[]},civilFlagFields:{},femaleOccupations:{}};function v2222InfoboxScope(e,cfg={}){return v2221FocusedScope(e,cfg)&&cfg.infoboxes!==false&&!cfg.sectionOnly&&!cfg.discussionPage}function v2222InfoboxUnique(e,t){const n=e.fields.filter(e=>e.key===t&&!e.positional);return n.length===1?n[0]:null}function v2222InfoboxCanonicalOwner(e){const t=(Mr.nativeOwnerAliases||[]).find(t=>t.owner===e);if(!t)return e;return v2221InfoboxPin(t.source)&&v2221InfoboxPin(t.target)&&t.sourceText==='#REDIRECIONAMENTO [[Predefinição:'+t.to+']]'&&v2221InfoboxSamePin(t.target,Mr.nativePins['Predefinição:'+t.to])?t.to:e}function v2222InfoboxPin(e){return Mr.nativePins['Predefinição:'+v2222InfoboxCanonicalOwner(e)]||null}function v2222InfoboxProgramView(e){const n=t(e),r=new Set(['comment','nowiki','pre','source','syntaxhighlight','math','chem']);if(n.unclosed.some(e=>r.has(e.kind)))return null;const o=n.ranges.filter(e=>r.has(e.kind));for(const t of o){if(t.kind==='comment')continue;const n=W(e,t.start);if(!n||n.attrs.trim())return null}return s(e,o)}function v2222InfoboxSafeValue(e,t='text',n=0){if(typeof e!=='string'||e.length>32768||n>8||/[\uE000-\uF8FF]/u.test(e))return false;const r=O(e);if(r.unclosed.length||r.empties.length||r.refs.some(e=>!e.valid||e.typo||e.container))return false;const o=v2222InfoboxProgramView(e);if(o===null)return false;const i=je(o),a=b(o);if(i.issues.length||a.unclosed.length)return false;if(t==='module')return v2222InfoboxModuleSafe(e,n+1);if(t==='file')return/^\s*[^:{}\[\]<>|\r\n]+\.(?:jpe?g|png|svg|gif|webp|tiff?|pdf|djvu)\s*$/i.test(e);if(t==='number')return/^\s*\d+(?:[.,]\d+)?\s*$/.test(e);if(t==='language')return/^\s*(?:[a-z]{2,3}(?:-[a-z0-9]{2,8})*)?\s*$/i.test(e);if(t==='size')return/^\s*(?:[1-9]\d{0,3})(?:x[1-9]\d{0,3})?px\s*$/.test(e);for(let e=o.indexOf('<');e>=0;){const t=W(o,e);if(!t)return false;const n=G(t.attrs);if(!n||!['ref','br','small','sup','sub','b','i','em','strong','cite','span'].includes(t.name))return false;if(t.name==='ref'){if(Object.keys(n).some(e=>!['name','group'].includes(e))||!Y(n))return false}else if(t.name==='span'){if(Object.keys(n).some(e=>!['lang','dir'].includes(e))||n.lang&&!/^[a-z]{2,3}(?:-[a-z0-9]{2,8})*$/i.test(n.lang)||n.dir&&!['ltr','rtl'].includes(n.dir))return false}else if(Object.keys(n).length)return false;e=o.indexOf('<',t.end)}const s=a.nodes;if(s.length>256)return false;for(const t of s)if(t.size!==2||!v2222InfoboxKnownProgram(e.slice(t.start,t.end),n+1))return false;return true}function v2222InfoboxKnownProgram(e,t=0){if(t>8)return false;const n=v2221InfoboxRead(e),r=i(e).name;if(['!','='].includes(r))return e==="\u007b\u007b"+r+'}}';if(/^\{\{formatnum:/i.test(e)||r==='séc')return ye(e);const o=v222FlagKey(e);if(o&&cr.has(o))return true;if(!n||new Set(n.fields.map(e=>e.key)).size!==n.fields.length)return false;const a=['dni','dataext','morte','ubl','unbulleted list','hlist','lista simples','plainlist','small','smaller','sup','nowrap','nobreak','lang','langx','url','isbn'];if(a.includes(r)&&!v2221InfoboxPin(Mr.inlineProgramPins?.['Predefinição:'+n.title]))return false;if(['dni','dataext','morte'].includes(r))return v2222InfoboxReadDate(e)!==null;if(['ubl','unbulleted list','hlist'].includes(r))return n.fields.length<=128&&n.fields.some(e=>e.value.trim())&&n.fields.every(e=>/^[1-9]\d*$/.test(e.key));if(['lista simples','plainlist'].includes(r))return n.fields.length===1&&n.fields[0].key==='1'&&!!n.fields[0].value.trim();if(['small','smaller','sup','nowrap','nobreak'].includes(r))return n.fields.length===1&&n.fields[0].key==='1'&&!!n.fields[0].value.trim();if(['lang','langx'].includes(r)){const e=new Map(n.fields.map(e=>[e.key,e.value.trim()]));return n.fields.length===2&&e.has('2')&&['pt','en','es','fr','de','it','ru','uk','he','tr','ja','zh','ko','ar','vi','th','nl','da','sv','no','fi','la','el','fa','pl','ca'].includes(e.get('1'))}if(r==='url'){const e=n.fields.find(e=>e.key==='1');if(!e||!n.fields.every(e=>['1','2'].includes(e.key)))return false;const t=e.value.trim();if(!t||/[\s<>{}|]/.test(t))return false;try{const e=new URL(t.startsWith('//')?'https:'+t:/^https?:\/\//i.test(t)?t:'https://'+t);return['http:','https:'].includes(e.protocol)&&!e.username&&!e.password&&e.hostname.includes('.')}catch{return false}}if(r==='isbn'){if(n.fields.length!==1||n.fields[0].key!=='1')return false;const e=n.fields[0].value.replace(/[- ]/g,'');if(/^\d{9}[\dX]$/i.test(e))return Array.from(e).reduce((e,t,n)=>e+(10-n)*(t.toUpperCase()==='X'?10:Number(t)),0)%11===0;if(/^\d{13}$/.test(e))return Array.from(e).reduce((e,t,n)=>e+Number(t)*(n%2?3:1),0)%10===0;return false}if(he(e)){const t=i(e);return n.fields.every(e=>!e.positional&&g(t,e.key))&&n.fields.some(e=>['título','titulo','title'].includes(e.key)&&e.value.trim())}return false}function v2222InfoboxReadDate(e,t){const n=v2221InfoboxTrim(e),r=v2221InfoboxRead(n);if(!r||!['Dni','DataExt','Morte'].includes(r.title))return null;if(t==='nascimento_data'&&r.title==='Morte'||t==='morte_data'&&r.title==='Dni')return null;const o=new Map;for(const e of r.fields){if(o.has(e.key))return null;o.set(e.key,e.value.trim())}const i=r.title==='DataExt'?['1','2','3','4','lang']:r.title==='Dni'?['1','2','3','4','lang','nowrap','nocat']:['1','2','3','4','5','6','lang','nowrap','nwrap','nocat','cat'];if([...o].some(([e,t])=>!i.includes(e)||/[{}<>\r\n]/.test(t)))return null;const a=['1','2','3'].map(e=>o.get(e));if(!a.every(e=>/^\d+$/.test(e||''))||!T(...a.map(Number)))return null;if(r.title==='Morte'&&o.has('6')){const e=['4','5','6'].map(e=>o.get(e));if(!e.every(e=>/^\d+$/.test(e||''))||!T(...e.map(Number)))return null}else if(o.has('5')||o.has('6')||o.has('4')&&!['si','sem idade',...r.title==='DataExt'?['idade']:[]].includes(Le(o.get('4'))))return null;return e}function v2222InfoboxForeignValue(e,t,n){const r=v2221InfoboxValue(e,t,n);if(r.valid||e.transform!=='date-ymd-to-dmy')return r;const o=v2222InfoboxReadDate(t,e.target);return o===null?r:{valid:true,value:o,existingNativeDatePreserved:true}}function v2222InfoboxForeignCandidate(e,t){const r=v2221InfoboxRead(e);if(!r||!v2221InfoboxPreconditions(r,t).valid||r.fields.some(e=>e.positional)||new Set(r.fields.map(e=>e.key)).size!==r.fields.length)return null;const o=new Set,i=new Set,a=[];for(const e of r.fields){const n=t.fields[e.key];if(!n||o.has(n.target)||i.has(n.evidence.role))return null;o.add(n.target);i.add(n.evidence.role);if(!v2222InfoboxSafeValue(e.value,/^module[2-6]?$/.test(e.key)?'module':e.key==='native_name_lang'?'language':'text'))return null;if(/^module[2-6]?$/.test(e.key)&&e.value.trim()&&!v2222InfoboxModuleSafe(e.value))return null;const r=v2222InfoboxForeignValue(n,e.value,false);if(!r.valid)return null;if(e.key!==n.target)a.push({start:e.keyStart,end:e.keyEnd,text:n.target,count:1});if(r.value!==e.value)a.push({start:e.valueStart,end:e.valueEnd,text:r.value,count:1})}a.push({start:r.headerStart,end:r.headerEnd,text:v2221InfoboxTitle(t.target.title),count:1});return{text:n(e,a),count:a.reduce((e,t)=>e+t.count,0),record:t.id}}function v2222InfoboxForeignPlan(e,cfg={}){const t=[];if(!v2222InfoboxScope(e,cfg)||cfg.multilingual===false||cfg.automaticParameterNames===false)return v222EditsPlan(e,t);const n=v2221InfoboxPipelineCatalog(cfg);if(!n)return v222EditsPlan(e,t);for(const r of v2221InfoboxPipelineNodes(e,cfg)){if(t.some(e=>e.start<=r.start&&r.end<=e.end))continue;if(!v2222InfoboxReferenceRenderers(e,r.raw))continue;const o=ce(v222Protected(e).view,r.start);if([o.templates,o.html,o.tables,o.links,o.external].some(e=>e.length))continue;const i=v2221InfoboxResolve(r.raw,n,v2221InfoboxPipelineContext(cfg,false));if(i.status!=='ready'||i.records.length!==1)continue;const a=i.records[0];if(!['en-person-explicit-subset','en-scientist-explicit-subset','en-football-literal-subset'].includes(a.id))continue;const s=a.id==='en-football-literal-subset'?v2222InfoboxForeignFootball(r.raw,a,cfg):v2222InfoboxForeignCandidate(r.raw,a);if(s&&s.text!==r.raw)t.push({start:r.start,end:r.end,text:s.text,count:s.count,kind:'source-bound-person-fields',proof:{record:s.record,sourceHash:f(r.raw)}})}return v222EditsPlan(e,t)}function v2222InfoboxForeignFootball(e,t,cfg={}){const r=v2221InfoboxRead(e);if(!r||!v2221InfoboxPreconditions(r,t).valid||r.fields.some(e=>e.positional)||new Set(r.fields.map(e=>e.key)).size!==r.fields.length)return null;const o=[],i=new Set,a=new Set;let s=1;const l=/^(?:(?:years|clubs|caps|goals|youthyears|youthclubs|nationalyears|nationalteam|nationalcaps|nationalgoals)[1-9]\d?|club-update|nationalteam-update)$/;for(const e of r.fields){if(l.test(e.key))continue;const n=t.fields[e.key];if(!n||i.has(n.target)||a.has(n.evidence.role)||!v2222InfoboxSafeValue(e.value))return null;i.add(n.target);a.add(n.evidence.role);const r=v2222InfoboxForeignValue(n,e.value,false);if(!r.valid)return null;if(e.key!==n.target){o.push({start:e.keyStart,end:e.keyEnd,text:n.target});s++}if(r.value!==e.value){o.push({start:e.valueStart,end:e.valueEnd,text:r.value});s++}}o.push({start:r.headerStart,end:r.headerEnd,text:v2221InfoboxTitle(t.target.title)});const c=n(e,o),u=v2222InfoboxCareerCall(c,cfg),f=u?.text||c,d=v2221InfoboxRead(f);if(!d||d.fields.some(e=>l.test(e.key)))return null;return{text:f,count:s+(u?.count||0),record:t.id}}function v2222InfoboxFormat(e,cfg={}){if(cfg.infoboxAlignment===false||cfg.alignInfoboxParameters===false||cfg.automaticFieldSyntax===false)return null;const t=v2221InfoboxRead(e);if(!t||t.fields.some(e=>e.positional)||!t.fields.length)return null;const n=U[a(t.title)];if(!n||v2221InfoboxTitle(n.title)!==t.title)return null;const r=Math.max(22,...t.fields.map(e=>Array.from(e.key).length+1));if(r>80)return null;const o=e.includes('\r\n')?'\r\n':'\n',i=t.fields.map(e=>'|'+e.key+' '.repeat(r-Array.from(e.key).length)+'='+v2221FocusedInfoboxSpacingValue(e.value)+o);const s="\u007b\u007b"+t.literal+o+i.join('')+'}}';if(s===e)return null;const l=v2221InfoboxRead(s);if(!l||JSON.stringify(l.fields.map(e=>[e.key,e.value.trim()]))!==JSON.stringify(t.fields.map(e=>[e.key,e.value.trim()])))return null;return{text:s,count:Math.max(1,t.fields.filter((t,n)=>e.slice(t.start-1,t.end).replace(/\r?\n[ \t]*$/,'')!==i[n].replace(/\r?\n$/,'')).length)}}function v2222InfoboxReferenceRenderers(e,t){const n=O(t);if(!n.refs.length)return true;const r=Se(e).rows;return n.refs.every(e=>r.some(t=>!t.typo&&(e.group===''?t.kind==='combined'||t.kind==='references'&&t.group==='':t.group===e.group)))}function v2222InfoboxForeignReferenceGuard(e,t){const n=v2221InfoboxRead(e);if(!n||v2222InfoboxReferenceRenderers(t,e))return true;const r=Mr.foreignReferenceGuardKeys?.[n.title];return!r||!n.fields.some(e=>r.includes(e.key)||n.title==='Infobox football biography'&&/^(?:years|clubs|caps|goals|youthyears|youthclubs|nationalyears|nationalteam|nationalcaps|nationalgoals)\d+$/.test(e.key))}function v2222InfoboxForeignStructuralGuard(e,t=e,cfg={}){const n=v2221InfoboxRead(e);if(!n)return true;const r=(Mr.registry?.records||[]).find(e=>e.mode==='native-repair'&&v2221InfoboxTitle(e.source.title)===v2222InfoboxCanonicalOwner(n.title));if(r&&!n.fields.every(e=>!r.fields[e.key]||v2222InfoboxLegacyMapAllowed(t,{name:n.title,fields:n.fields},{from:e.key,to:r.fields[e.key].target},cfg)))return false;if(!['Infobox person','Infobox scientist','Infobox football biography'].includes(n.title))return true;return n.fields.every(e=>v2222InfoboxSafeValue(e.value,/^module[2-6]?$/.test(e.key)?'module':e.key==='native_name_lang'?'language':'text'))}function v2222InfoboxLegacyReferenceProof(e,t,n,r,cfg={}){if(cfg.namespaceNumber!==0||typeof r!=='string'||!v2222InfoboxSafeValue(r))return null;const o=v2221InfoboxTitle(t.name),i=v2222InfoboxCanonicalOwner((Mr.nativeOwnerAliases||[]).find(e=>a(e.owner)===a(o))?.owner||o);if(i!=='Info/Biografia')return null;const s=jn.find(e=>a(e.owner)===a(o)&&e.from===n.from&&e.to===n.to),l=(Mr.legacyReferenceConsumers||[]).find(e=>e.key===n.to);if(!s||!l||!v2221InfoboxSamePin(l.native,v2222InfoboxPin(i)))return null;const c=O(r);if(!c.refs.length||c.unclosed.length||c.empties.length||c.helpers.length||c.refs.some(e=>!e.valid||e.group||e.typo||e.container))return null;for(const e of c.refs)if(e.body===null&&!c.refs.some(t=>t.body!==null&&t.body.trim()&&t.attrs?.name&&t.attrs.name===e.attrs?.name&&t.group===e.group))return null;return{owner:i,sourceOwner:o,from:s.from,to:s.to,native:l.native,reader:l.reader,superscript:l.superscript===true}}function v2222InfoboxLegacyMapAllowed(e,t,n,cfg={}){const r=v2221InfoboxTitle(t.name),o=(Mr.nativeOwnerAliases||[]).find(e=>a(e.owner)===a(r)),i=v2222InfoboxCanonicalOwner(o?.owner||r),s=(Mr.keyRules||[]).filter(e=>a(e.owner)===a(i)),l=s.filter(e=>e.target===n.to),c=t.fields.find(e=>e.key===n.from),u=s.find(e=>e.source===n.from),f=Mr.nativeBiographyReaderKeys,d=a(i)===a('Info/Biografia'),v=c&&v2222InfoboxLegacyReferenceProof(e,t,n,c.value,cfg);if(c&&d&&Array.isArray(f)&&f.includes(n.to)&&!f.includes(n.from)&&(!v2222InfoboxSafeValue(c.value,/^módulo[2-6]?$/.test(n.to)?'module':'text')||!v&&!v2222InfoboxReferenceRenderers(e,c.value)))return false;if(u&&c){if(n.to!==u.target||t.fields.some(e=>e!==c&&u.conflicts.includes(e.key)))return false;if(d&&u.source==='birth_name'&&v2221InfoboxPipelineContext(cfg,false).sourceWiki!=='en')return false;if(d&&['works','credits','notable_works'].includes(u.source)&&t.fields.some(e=>e!==c&&['works','credits','notable_works','label_name'].includes(e.key)&&e.value.trim()))return false;if(u.kind==='locality'&&!/^\s*(?:\[\[[^\[\]{}|,;\r\n]+(?:\|[^\[\]{}|,;\r\n]+)?\]\]|[^\[\]{}|,;\r\n<>]+)\s*$/.test(c.value))return false}if(l.some(e=>e.source!==n.from&&t.fields.some(t=>t.key===e.source)))return false;const p=d&&n.from==='website'&&n.to==='site'&&f?.includes('website')&&f.includes('site');return!c||!u||p||v2222InfoboxSafeValue(c.value,u.kind)&&(v||v2222InfoboxReferenceRenderers(e,c.value))}function v2222InfoboxNativeCall(e,t,cfg={},r=0,o=false){if(r>8)return null;const i=v2221InfoboxRead(e);if(!i||!v2222InfoboxPin(i.title))return null;const a=[];let s=0;const add=(t,n,r,o=1)=>{if(e.slice(t,n)!==r&&!a.some(e=>t<e.end&&e.start<n)){a.push({start:t,end:n,text:r});s+=o}};if(cfg.automaticParameterNames!==false&&cfg.multilingual!==false)for(const e of Mr.keyRules||[]){if(e.owner!==v2222InfoboxCanonicalOwner(i.title)||!v2221InfoboxPin(e.native))continue;const n=v2222InfoboxUnique(i,e.source);if(!n||i.fields.some(t=>t!==n&&e.conflicts.includes(t.key))||!v2222InfoboxSafeValue(n.value,e.kind))continue;if((Mr.keyRules||[]).some(t=>t!==e&&t.owner===e.owner&&t.target===e.target&&i.fields.some(e=>e.key===t.source)))continue;if(o&&!v2222InfoboxReferenceRenderers(t,n.value))continue;if(e.owner==='Info/Biografia'&&e.source==='birth_name'&&v2221InfoboxPipelineContext(cfg,false).sourceWiki!=='en')continue;if(e.kind==='locality'&&!/^\s*(?:\[\[[^\[\]{}|,;\r\n]+(?:\|[^\[\]{}|,;\r\n]+)?\]\]|[^\[\]{}|,;\r\n<>]+)\s*$/.test(n.value))continue;if(e.kind==='module'&&v2222InfoboxUnique(i,e.source)&&v2221InfoboxTrim(n.value)&&!v2222InfoboxModuleSafe(n.value))continue;if(i.title==='Info/Biografia'&&['works','credits','notable_works'].includes(n.key)&&i.fields.some(e=>e!==n&&['works','credits','notable_works','label_name'].includes(e.key)&&e.value.trim()))continue;add(n.keyStart,n.keyEnd,e.target)}if(i.title==='Info/Aeroporto'&&cfg.automaticParameterNames!==false&&cfg.automaticInfoboxValues!==false){const e=v2222InfoboxUnique(i,'pais');if(e&&!i.fields.some(e=>e.key==='país')){const t=/^\s*\{\{([A-Z]{3})\}\}\s*$/.exec(e.value);if(t&&(Mr.airportCountryCalls||[]).includes(t[1])){add(e.keyStart,e.keyEnd,'país');add(e.valueStart,e.valueEnd,' '+t[1])}}}if(i.title==='Info/Computador'&&cfg.automaticBiographyFields!==false&&cfg.automaticParameterNames!==false){const e=v2222InfoboxUnique(i,'soc'),n=i.fields.filter(e=>e.key==='obs');if(e&&e.value.trim()&&n.length<=1&&!n.some(e=>e.value.trim())&&v2222InfoboxSafeValue(e.value)&&(!o||v2222InfoboxReferenceRenderers(t,e.value))){if(n.length){add(n[0].valueStart,n[0].valueEnd,' SoC: '+e.value.trim());add(e.start-1,e.end,'')}else{add(e.keyStart,e.keyEnd,'obs');add(e.valueStart,e.valueEnd,' SoC: '+e.value.trim(),1)}}}for(const e of i.fields){if(a.some(t=>e.valueStart<t.end&&t.start<e.valueEnd))continue;const i=[],l=b(v2221FocusedValueView(e.value)).nodes.filter(e=>e.size===2);for(const n of l){if(l.some(e=>e!==n&&e.start<n.start&&n.end<e.end)||O(e.value).refs.some(e=>e.start<=n.start&&n.end<=e.end))continue;const a=v2222InfoboxNativeCall(e.value.slice(n.start,n.end),t,cfg,r+1,o);if(a){i.push({start:n.start,end:n.end,text:a.text});s+=a.count}}if(i.length)add(e.valueStart,e.valueEnd,n(e.value,i),0)}if(!a.length)return null;const l=n(e,a);return{text:l,count:s}}function v2222InfoboxModuleSafe(e,t=0){if(t>8)return false;const n=v2222InfoboxProgramView(e);if(n===null)return false;const r=b(n);if(r.unclosed.length||r.nodes.some(e=>e.size!==2))return false;const o=r.nodes,i=o.filter(e=>!o.some(t=>t!==e&&t.start<e.start&&e.end<t.end));if(!i.length)return!e.trim();for(const n of i){const r=v2221InfoboxRead(e.slice(n.start,n.end));if(!r||r.fields.some(e=>e.positional)||new Set(r.fields.map(e=>e.key)).size!==r.fields.length||!v2222InfoboxPin(r.title)||v2222InfoboxCanonicalOwner(r.title)!=='Info/Biografia')return false;const o=Mr.nativeBiographyReaderKeys;if(!Array.isArray(o))return false;const i=r.fields.filter(e=>['child','embed'].includes(e.key));if(i.length!==1||!['sim','s','yes','y'].includes(Le(i[0].value)))return false;for(const e of r.fields){if(!o.includes(e.key)||!v2222InfoboxSafeValue(e.value,/^módulo[2-6]?$/.test(e.key)?'module':'text',t+1))return false}}return!s(e,i).trim()}function v2222InfoboxNativePlan(e,cfg={}){const t=[];if(!v2222InfoboxScope(e,cfg))return v222EditsPlan(e,t);const n=v2221FocusedNodes(e,cfg);for(const r of n){if(n.some(e=>e!==r&&e.start<r.start&&r.end<e.end)||t.some(e=>e.start<=r.start&&r.end<=e.end))continue;const o=e.slice(r.start,r.end),i=v2221InfoboxRead(o);if(!i)continue;const a=v2222InfoboxNativeCall(o,e,cfg,0,true),s=v2222InfoboxFormat(a?.text||o,cfg);const l=s?.text||a?.text||o;if(l!==o)t.push({start:r.start,end:r.end,text:l,count:(a?.count||0)+(s?.count||0),kind:'native-reader-field-repair',proof:{owner:i.title,native:v2222InfoboxPin(i.title),sourceHash:f(o)}})}return v222EditsPlan(e,t)}function v2222InfoboxGenderPlan(e,cfg={}){const t=[];if(!v2222InfoboxScope(e,cfg)||cfg.automaticBiographyFields===false||v2221FocusedBiographyConflict(e,cfg))return v222EditsPlan(e,t);const r=qn(e,cfg);if(!r||!_n(e,cfg,r))return v222EditsPlan(e,t);const o=v2221InfoboxRead(r.node?e.slice(r.node.start,r.node.end):'');if(!o)return v222EditsPlan(e,t);for(const i of o.fields){if(!['ocupação','ocupacao','profissão','profissao','occupation'].includes(i.key)||o.fields.filter(e=>e.key===i.key).length!==1||!Bn(e.slice(r.node.start,r.node.end),i.key))continue;const a=i.value,l=v2221FocusedValueView(a,true),c=[...b(l).nodes,...se(a)];const u=[];const d=[...l.matchAll(/\[\[([^\[\]{}|\r\n]+)(?:\|([^\[\]{}\r\n]+))?\]\]/g)];for(const e of d){if(c.some(t=>t.start<=e.index&&e.index<t.end)||/^[\p{L}\p{M}]/u.test(l.slice(e.index+e[0].length)))continue;const t=e[2]===undefined?e[1]:e[2],n=t.toLocaleLowerCase('pt'),r=Mr.femaleOccupations[n];if(!r||r===n)continue;const o=t[0]===t[0].toLocaleUpperCase('pt')?r[0].toLocaleUpperCase('pt')+r.slice(1):r;u.push({start:e.index,end:e.index+e[0].length,text:'[['+e[1]+'|'+o+']]'});c.push({start:e.index,end:e.index+e[0].length})}const v=s(l,[...c,...d.map(e=>({start:e.index,end:e.index+e[0].length}))]);for(const e of v.matchAll(/(?:^|[,;]|\be\b|<br\s*\/?\s*>|\n)([ \t]*)([\p{L}\p{M}]+)([ \t]*)(?=$|[,;]|\be\b|<br\s*\/?\s*>|\n)/gu)){const t=e[2],n=t.toLocaleLowerCase('pt'),r=Mr.femaleOccupations[n];if(!r||r===n)continue;const o=t[0]===t[0].toLocaleUpperCase('pt')?r[0].toLocaleUpperCase('pt')+r.slice(1):r,i=e.index+e[0].length-e[3].length-t.length;u.push({start:i,end:i+t.length,text:o})}if(u.length)t.push({start:r.node.start+i.valueStart,end:r.node.start+i.valueEnd,text:n(a,u),count:u.length,kind:'confirmed-female-occupation',proof:{sourceHash:f(e),owner:o.title,key:i.key}})}return v222EditsPlan(e,t)}function v2222InfoboxCareerCall(e,cfg={},t=null){const r=v2221InfoboxRead(e);if(!r||r.fields.some(e=>e.positional)||new Set(r.fields.map(e=>e.key)).size!==r.fields.length)return null;const o=r.title==='Info/Titular de cargo',i=r.title==='Info/Futebolista';if(!o&&!i)return null;const readable=e=>!e||t===null||v2222InfoboxReferenceRenderers(t,e.value),a=[];let s=0;const add=(e,t,n)=>{if(!readable(e))return;if(t!==e.key){a.push({start:e.keyStart,end:e.keyEnd,text:t});s++}if(n!==undefined&&n!==e.value){a.push({start:e.valueStart,end:e.valueEnd,text:n});s++}};if(o){for(let e=0;e<=8;e++){const t=e===0?'':String(e),n=v2222InfoboxUnique(r,'term_start'+t),o=v2222InfoboxUnique(r,'term_end'+t),i=v2222InfoboxUnique(r,'office'+t),l=e<=1?'':String(e),c='mandato'+l;if(e===1&&r.fields.some(e=>['office','term_start','term_end','predecessor','successor'].includes(e.key)))continue;if(n&&o&&readable(n)&&readable(o)&&n.value.trim()&&o.value.trim()&&v2222InfoboxSafeValue(n.value)&&v2222InfoboxSafeValue(o.value)&&!r.fields.some(t=>[c,'mandato_início'+l,'mandato_fim'+l,...e<=1?['mandato1','mandato_inicio','mandato_final']:[]].includes(t.key))){add(n,c,n.value.trim()+' – '+o.value.trim());a.push({start:o.start-1,end:o.end,text:''});s++}else if(n&&!o&&e<=1&&!r.fields.some(e=>['mandato','mandato1','mandato_início'].includes(e.key))&&v2222InfoboxSafeValue(n.value))add(n,'mandato_início');for(const[n,o,i]of[['office','título',['titulo']],['predecessor','antes',['antecessor','sucedendo']],['successor','depois',['sucessor']]]){const a=v2222InfoboxUnique(r,n+t),s=o+l,c=[s,...i.map(e=>e+l),...e<=1?[o+'1',...i.map(e=>e+'1')]:[],...n==='predecessor'?['sucedendo']:[]];if(a&&v2222InfoboxSafeValue(a.value)&&!r.fields.some(e=>e!==a&&c.includes(e.key)))add(a,s)}}}else{for(const e of[{prefix:'',keys:['years','clubs','caps','goals'],targets:['ano','clubes','jogos(gols)']},{prefix:'youth',keys:['youthyears','youthclubs'],targets:['jovemanos','jovemclubes']},{prefix:'national',keys:['nationalyears','nationalteam','nationalcaps','nationalgoals'],targets:['anoselecao','selecaonacional','partidasselecao']}]){const t=[...new Set(r.fields.map(t=>{const n=new RegExp('^(?:'+e.keys.join('|')+')(\\d+)$').exec(t.key);return n?Number(n[1]):0}).filter(Boolean))].sort((e,t)=>e-t);if(!t.length||t.length>30||t.some((e,t)=>e!==t+1)||r.fields.some(t=>e.targets.includes(t.key)))continue;const n=[];let o=true;for(const i of t){const t=e.keys.map(e=>v2222InfoboxUnique(r,e+i));if(!t[0]?.value.trim()||!t[1]?.value.trim()||t.some(e=>e&&(!v2222InfoboxSafeValue(e.value)||!readable(e)))||t.length>2&&(!!t[2]!==!!t[3]||t[2]&&(!/^\d+$/.test(t[2].value.trim())||!/^\d+$/.test(t[3].value.trim())))){o=false;break}n.push(t)}if(!o)continue;const i=e.targets.map((e,t)=>n.map(e=>t<2?e[t].value.trim():e[2]?e[2].value.trim()+' ('+e[3].value.trim()+')':'').join('<br />'));const l=n[0][0],c=e.targets.map((e,t)=>'|'+e+'='+i[t]).join('\n');a.push({start:l.start-1,end:l.end,text:c});s+=e.targets.length;for(const e of n)for(const t of e)if(t&&t!==l){a.push({start:t.start-1,end:t.end,text:''});s++}}for(const[e,t]of[['club-update','pcupdate'],['nationalteam-update','ntupdate']]){const n=v2222InfoboxUnique(r,e);if(n&&!r.fields.some(e=>e.key===t)&&v2222InfoboxSafeValue(n.value))add(n,t)}}if(!a.length)return null;a.sort((e,t)=>e.start-t.start||e.end-t.end);if(a.some((e,t)=>t&&e.start<a[t-1].end))return null;return{text:n(e,a),count:s}}function v2222InfoboxCareerPlan(e,cfg={}){const t=[];if(!v2222InfoboxScope(e,cfg)||cfg.automaticBiographyFields===false||cfg.automaticParameterNames===false)return v222EditsPlan(e,t);const n=v2221FocusedNodes(e,cfg);for(const r of n){if(n.some(e=>e!==r&&e.start<r.start&&r.end<e.end))continue;const o=e.slice(r.start,r.end),i=v2222InfoboxCareerCall(o,cfg,e);if(i)t.push({start:r.start,end:r.end,text:i.text,count:i.count,kind:'native-aligned-career',proof:{sourceHash:f(o)}})}return v222EditsPlan(e,t)}function v2222InfoboxRunwayPlan(e,cfg={}){const t=[];if(!v2222InfoboxScope(e,cfg)||cfg.automaticParameterNames===false||cfg.automaticInfoboxValues===false)return v222EditsPlan(e,t);const r=Mr.airportRunways;if(!r||!v2221InfoboxPin(r.native))return v222EditsPlan(e,t);for(const o of v2221FocusedNodes(e,cfg)){const i=e.slice(o.start,o.end),a=v2221InfoboxRead(i);if(!a||a.title!=='Info/Aeroporto'||a.fields.some(e=>e.positional||e.key==='pistas')||new Set(a.fields.map(e=>e.key)).size!==a.fields.length)continue;const s=new Map;let l=true;for(const e of a.fields){const t=/^pista([1-9]\d*)_(.+)$/.exec(e.key);if(!t)continue;const n=Number(t[1]);if(n>30||!['numero','comprimento_m','superficie'].includes(t[2])){l=false;break}if(!s.has(n))s.set(n,new Map);s.get(n).set(t[2],e)}const c=[...s].sort((e,t)=>e[0]-t[0]);if(!l||!c.length||c.some(([e],t)=>e!==t+1))continue;const u=[],d=[];for(const[,e]of c){const t=e.get('numero'),n=e.get('comprimento_m'),o=e.get('superficie'),i=o&&r.surfaces[Le(o.value)];if(!t||!n||!o||!/^[0-3]\d[LRC]?\/[0-3]\d[LRC]?$/.test(t.value.trim())||!/^\d+(?:\.\d+)?$/.test(n.value.trim())||Number(n.value.trim())<=0||!i){l=false;break}u.push("\u007b\u007bInfo/Aeroporto/Pistas|cabeceira="+t.value.trim()+'|comprimento='+n.value.trim()+'|superfície='+i+'}}');d.push(t,n,o)}if(!l)continue;const v=d[0],p=[{start:v.start-1,end:v.end,text:'|pistas='+u.join('\n')}];for(const e of d.slice(1))p.push({start:e.start-1,end:e.end,text:''});t.push({start:o.start,end:o.end,text:n(i,p),count:d.length,kind:'native-airport-runway-rows',proof:{native:r.native,sourceHash:f(i),rows:c.length}})}return v222EditsPlan(e,t)}function v2222InfoboxImdbPlan(e,cfg={}){const t=v222EditsPlan(e,[]);if(!v2222InfoboxScope(e,cfg)||cfg.automaticParameterNames===false||cfg.links===false||cfg.endMatter===false)return t;const n=v2221FocusedNodes(e,cfg),r=n.filter(t=>v2221InfoboxRead(e.slice(t.start,t.end))?.title==='Info/Filme'&&v222InferenceTop(e,t.start));if(r.length!==1)return t;const o=r[0],i=v2221InfoboxRead(e.slice(o.start,o.end)),a=Cr.preserveFilledObsolete['Info/Filme']||[],s=i.fields.filter(e=>a.includes(e.key)&&e.value.trim());if(s.length!==1||i.fields.filter(e=>e.key===s[0].key).length!==1)return t;const l=s[0],c=/^(?:tt)?(\d{7,8})$/.exec(l.value.trim());if(!c)return t;const u='tt'+c[1],f=v222InferenceView(e),d=[...f.matchAll(/https?:\/\/(?:www\.)?imdb\.com\/title\/(tt\d{7,9})\b/g)];if(d.some(e=>e[1]!==u))return t;const v=Mn(e).nodes,p=b(f).nodes.filter(t=>t.size===2&&v2221InfoboxRead(e.slice(t.start,t.end))?.title==='IMDb título');if(p.some(e=>!v.some(t=>t.start===e.start&&t.end===e.end)))return t;const m=p.map(t=>v2221InfoboxRead(e.slice(t.start,t.end)));for(const e of m){const n=e.fields.filter(e=>['1','id'].includes(e.key));if(n.length!==1||!new RegExp('^(?:tt)?'+c[1]+'$').test(n[0].value.trim()))return t}const g=[{start:o.start+l.start-1,end:o.start+l.end,text:'',count:1,kind:'obsolete-imdb-retained',proof:{owner:'Info/Filme',identifier:u}}];if(!d.length&&!m.length){const n=Mn(e).headings,r=n.filter(e=>Le(e.title||e.text||'')==='ligações externas');if(r.length>1)return t;let o;if(r.length===1){const n=r[0];o=e.indexOf('\n',n.start);if(o<0)return t;o++;g.push({start:o,end:o,text:"* \u007b\u007bIMDb título|"+u+'}}\n',count:1,kind:'native-imdb-external-link'})}else{o=v222InferenceFooterPoint(e,v222InferenceCategories(e));if(o===null||!v222InferenceTop(e,o))return t;g.push({start:o,end:o,text:"\n\n== Ligações externas ==\n* \u007b\u007bIMDb título|"+u+'}}\n\n',count:1,kind:'native-imdb-external-link'})}}return v222EditsPlan(e,g)}function v2222InfoboxPlan(e,cfg={}){if(!v2222InfoboxScope(e,cfg))return v222EditsPlan(e,[]);let t=e,n=0;const r=[];for(const e of[v2222InfoboxForeignPlan,v2222InfoboxCareerPlan,v2222InfoboxRunwayPlan,v2222InfoboxNativePlan,v2222InfoboxGenderPlan,v2222InfoboxImdbPlan]){const o=e(t,cfg);if(o.text!==t&&o.edits.length){r.push({source:t,plan:o});t=o.text;n+=o.edits.reduce((e,t)=>e+(t.count??1),0)}}if(t===e)return v222EditsPlan(e,[]);let o=0,i=e.length,a=t.length;while(o<i&&o<a&&e[o]===t[o])o++;while(i>o&&a>o&&e[i-1]===t[a-1]){i--;a--}return v222EditsPlan(e,[{start:o,end:i,text:t.slice(o,a),count:Math.max(1,n),kind:'finite-infobox-readers',proof:{sourceHash:f(e),phases:r}}])}function v2222InfoboxProof(e,t,n,cfg={}){return v222PlanProof(e,t,n,cfg,v2222InfoboxPlan)}function v2222LayoutCountSealedHtml(e,t,n,r){if(typeof e!=='string'||!Array.isArray(t)||!n||!n.html?.length||['templates','tables','links','external'].some(e=>!Array.isArray(n[e])||n[e].length))return false;const o=t.filter(t=>Number.isInteger(t.start)&&Number.isInteger(t.end)&&t.start>=0&&t.end<=r&&t.end>t.start&&/^\{\{\s*(?:(?:Predefinição|Template)\s*:\s*)?(?:Info\/|Infobox(?:[ _]|$))/i.test(e.slice(t.start,t.end)));const i=[];for(let t=0;t<r-1;t++){const n=e.slice(t,t+2);if(n==='[['){i.push(t);t++}else if(n===']]'&&i.length){const n=i.pop(),r=t+2;if(/^\[\[(?:Ficheiro|Imagem|File|Image|Arquivo)\s*:[^\[\]{}<>|\r\n]+\|/i.test(e.slice(n,r)))o.push({start:n,end:r});t++}}for(const t of e.slice(0,r).matchAll(/<center>[ \t\r\n]*<gallery\b[^{}<>]*>[\s\S]*?<\/gallery>[ \t\r\n]*<\/center>/gi))o.push({start:t.index,end:t.index+t[0].length});for(const t of Hn(e,true).tables)if(!t.nested&&t.attrs?.valid&&t.end<=r)o.push({start:t.start,end:t.end});const a=new Set(['<x+dx,y,f(x+dx,y)>','<x+dx,y+dy,f(x+dx,y+dy)>']);return n.html.every(t=>Number.isInteger(t.start)&&Number.isInteger(t.end)&&t.start<t.end&&(o.some(e=>e.start<=t.start&&t.end<e.end)||t.name==='x'&&!t.close&&!t.self&&e.slice(t.start,t.end)===t.raw&&a.has(t.raw.replace(/[ \t]/g,''))))}function v2222LayoutCountOwnerAlias(e){if(typeof e!=='string')return null;const t=/^([^{}|:<>\r\n]+):([^{}|<>\r\n]+)$/.exec(v2221LayoutHeader(e)||'');if(t&&v222MagicIdentity(t[1])==='displaytitle')return'@displaytitle:'+t[2];if(v2221LayoutNamed(e,['Commonscat em linha','Commonscat-inline','Commons category']))return'@sister:commonscat';if(v2221LayoutNamed(e,['Wikisource-inline','Wikisource em linha','Wikisource']))return'@sister:wikisource';if(v2221LayoutNamed(e,['Refbegin','InícioRef']))return'@bibliography:begin';if(v2221LayoutNamed(e,['Refend','-fim']))return'@bibliography:end';const n=v2221LayoutFields(e);if(n&&n.fields.length<=2&&n.fields.every(e=>['1','2'].includes(e.key)&&!/[{}<>\r\n]/.test(e.value))&&v2221LayoutNamed(e,['Commons-inline','Commons em linha','Commons']))return'@sister:commons';const r=v2221LayoutFields(e);if(r&&r.fields.length>0&&r.fields.length<=10&&r.fields.every((e,t)=>e.key===String(t+1)&&e.value.trim()&&!/[{}<>\[\]\r\n]/.test(e.value))&&v2221LayoutNamed(e,['Portal']))return'portal3';if(v2221LayoutNamed(e,['AP','Artigo principal','Main']))return'@hatnote:article-main';if(v2221LayoutNamed(e,['desambigexplicada','Ver desambiguação2','Ver desambig']))return'@hatnote:ver-desambig';return null}function v2222LayoutCountOwnerContentFingerprints(e){const t=v2221LayoutFields(e);if(!t||!v2221LayoutNamed(e,['Caixa de citação']))return[];const n=new Map([['alinhar','position'],['posição','position'],['largura','width'],['alinhar_fonte','source-position'],['posição-autor','source-position'],['citação','quotation'],['fonte','source']]),r=new Set,o=new Map;for(const e of t.fields){const t=n.get(e.key);if(!t||r.has(t))return[];r.add(t);if(['quotation','source'].includes(t)){if(!e.value.trim())return[];o.set(t,e.value)}else if(!e.value.trim()||/[{}<>\[\]\r\n]/.test(e.value.trim()))return[]}return o.size===2?['native-quote-payload:'+JSON.stringify([o.get('quotation'),o.get('source')])]:[]}function v2222LayoutCountFooterSection(e,t,n,r){const o=new Set(['bibliografia','leitura adicional','leituras adicionais','ligações externas','obras citadas']),i=[...t.view.matchAll(/^(={2,6})[ \t]*([^=\r\n]+?)[ \t]*\1[ \t]*\r?$/gm)].filter(e=>v2222CountOutside(t,e.index,e.index+e[0].length)),a=i.findLastIndex(e=>e.index+e[0].length<=n),s=i[a];if(!s)return null;const l=s[2].trim().toLocaleLowerCase('pt'),c=i[a+1]?.index??e.length;return o.has(l)&&i.filter(e=>e[2].trim().toLocaleLowerCase('pt')===l).length===1&&r<=c?{key:'native-column-section:'+s[0],start:s.index+s[0].length,end:c}:null}function v2222LayoutCountColumnSectionIdentity(e,t,n){if(typeof e!=='string'||!t||!Array.isArray(n)||!Number.isInteger(t.start)||!Number.isInteger(t.end)||t.start<0||t.end>e.length||t.start>=t.end||typeof t.body!=='string'||!t.body.trim())return null;const r=v2222CountReadContext(e),o=r.nodes.find(e=>e.start===t.start),i=r.nodes.find(e=>e.end===t.end);if(!o||!i||!v2222CountOutside(r,o.start,o.end)||!v2222CountOutside(r,i.start,i.end))return null;const a=e.slice(o.start,o.end),s=v2221LayoutFields(a);if(!s)return null;if(t.kind==='list'){if(o.end!==t.end||!v2221LayoutNamed(a,['Colunas-lista'])||s.fields.length!==2||s.fields.filter(e=>e.key==='1'&&/^\s*[1-9]\d?(?:\.\d+)?(?:em|px)?\s*$/.test(e.value)).length!==1||s.fields.filter(e=>e.key==='2'&&e.value===t.body).length!==1)return null}else{const n=e.slice(i.start,i.end),r=v2221LayoutFields(n);if(t.kind!=='paired'||!v2221LayoutNamed(a,['Div col'])||s.fields.length>1||s.fields.some(e=>e.key!=='colunas'||!/^\s*[1-9]\d?\s*$/.test(e.value))||!r||r.fields.length||!v2221LayoutNamed(n,['Div col fim','Div col end'])||e.slice(o.end,i.start)!==t.body)return null}const l=v2222LayoutCountFooterSection(e,r,t.start,t.end);if(!l)return null;const c=n.filter(e=>e.start<l.end&&l.start<e.end);return c.length===1&&c[0].start===t.start&&c[0].end===t.end?l.key:null}function v2222LayoutCountWitnessedColumnsProjection(e,r,cfg={}){if(typeof e!=='string'||typeof r!=='string'||e===r||v2222NonWikitext(cfg))return null;const o=v2222CountColumnShells(e),i=v2222CountColumnShells(r);if(!o?.frames.length||!i||i.frames.length||o.frames.some(e=>e.kind!=='paired'||e.columns!=='2'))return null;const a=v2222CountReadContext(r),s=v2222CountReadContext(e),l=le(r,false),literal=e=>t(e).ranges.filter(e=>!['quotation','quotation-markup','quotation-template'].includes(e.kind)),c=literal(r),u=literal(e),f=new Set,d=[],v=[],labels=(e,t,n)=>{const r=e.slice(0,t).trimEnd(),o=r.slice(r.lastIndexOf('\n')+1),i=/^[ \t\r\n]*([^\r\n]+)/.exec(e.slice(n))?.[1],a=/^[ \t]*'''[^'{}<>\[\]\r\n]+'''[ \t]*$/;return a.test(o)&&typeof i==='string'&&a.test(i)?JSON.stringify([o,i]):null};for(const t of a.nodes){const n=r.slice(t.start,t.end);if(t.depth!==0||!v2221LayoutNamed(n,['Colunas-lista']))continue;const i=v2221LayoutFields(n),p=i?.fields.find(e=>e.key==='2'),m=a.stateAt(t.start),g=a.countHard.filter(e=>e.start<t.end&&t.start<e.end),h=labels(r,t.start,t.end),y=v2222LayoutCountFooterSection(r,a,t.start,t.end);if(!i||i.fields.length!==2||i.fields.filter(e=>e.key==='1'&&e.value.trim()==='2').length!==1||!p||!p.value.trim()||!h||!y||['templates','html','tables','links','external'].some(e=>m[e].length)||!g.length||g.some(e=>e.start!==t.start||e.end!==t.end)||!l.some(e=>e.start===t.start&&e.end===t.end)||c.some(e=>e.start<t.end&&t.start<e.end)||p.value.trim().split(/\r?\n/).some(e=>!/^\*[ \t]+(?:\[https?:\/\/|\{\{[ \t]*citar web[|}])/i.test(e.trimStart())))continue;const b=a.nodes.filter(e=>e.depth===0&&v2221LayoutNamed(r.slice(e.start,e.end),['Colunas-lista'])&&v2221LayoutFields(r.slice(e.start,e.end))?.fields.some(e=>e.key==='2'&&e.value===p.value)),C=o.frames.filter(e=>e.body===p.value);if(b.length!==1||C.length!==1||f.has(C[0]))continue;const x=C[0];if(labels(e,x.start,x.end)!==h||v2222LayoutCountFooterSection(e,s,x.start,x.end)?.key!==y.key||u.some(e=>e.start<x.end&&x.start<e.end))continue;const P=t.start+2+p.part.start+(p.positional?0:p.equals+1),k=t.start+2+p.part.end;if(r.slice(P,k)!==x.body)continue;f.add(x);d.push({start:t.start,end:P,text:''},{start:k,end:t.end,text:''});v.push({id:'witnessed-column:'+x.start,kind:'column-wrapper-kind',count:1,anchor:{side:'before',start:x.start,end:x.end}})}return f.size===o.frames.length&&v.length?{before:o.text,after:n(r,d),events:v}:null}function v2222LayoutCountSplitColumnsProjection(e,t,cfg={}){if(typeof e!=='string'||typeof t!=='string'||e===t||v2222NonWikitext(cfg))return null;const r=[e,t].map(v2222CountReadContext),read=(e,t,n)=>r[t].nodes.filter(o=>o.depth===0&&v2222CountOutside(r[t],o.start,o.end)&&v2221LayoutNamed(e.slice(o.start,o.end),n)).map(n=>({n:n,p:v2221LayoutFields(e.slice(n.start,n.end)),section:v2222LayoutCountFooterSection(e,r[t],n.start,n.end)})),o=read(e,0,['Colunas']),i=read(t,1,['Colunas-lista']),a=[],s=[],l=new Set;for(const e of o){const n=e.p?.fields;if(!e.section||!n||n.length!==2||n[0].key!=='col1'||n[1].key!=='col2'||n.some(e=>!/^\r?\n[\s\S]+\r?\n$/.test(e.value)||e.value.trim().split(/\r?\n/).some(e=>!/^\*[ \t]+\S/.test(e))))continue;const r=n[0].value+n[1].value,c=n[0].value+n[1].value.replace(/^\r?\n/,''),u=i.filter(t=>t.section?.key===e.section.key&&t.p?.fields.length===2&&t.p.fields[0].key==='1'&&t.p.fields[0].value.trim()==='2'&&t.p.fields[1].key==='2'&&[r,c].includes(t.p.fields[1].value));if(u.length!==1||l.has(u[0])||o.filter(t=>t.section?.key===e.section.key&&t.p?.fields.length===2&&t.p.fields[0].key==='col1'&&t.p.fields[1].key==='col2'&&t.p.fields[0].value===n[0].value&&t.p.fields[1].value===n[1].value).length!==1)continue;const f=u[0];l.add(f);a.push({start:e.n.start,end:e.n.end,text:t.slice(f.n.start,f.n.end)});s.push({id:'split-columns:'+e.n.start,kind:'column-wrapper-kind',count:1,anchor:{side:'before',start:e.n.start,end:e.n.end}})}return s.length?{before:n(e,a),after:t,events:s}:null}function v2222LayoutCountLinks(e,t){const n=[];for(const r of e.matchAll(/\[\[([^\[\]{}<>|\r\n]+)(?:\|([^\[\]{}<>\r\n]*))?\]\]([a-zà-öø-ÿ]*)/gu)){const o=r[1].replace(/_/g,' ').trim();if(!o||o.includes(':')||r[2]!==undefined&&!r[2])continue;let i=r.index,a=i+r[0].length,s=r[2]??o,l='',c='';const u=/^('{2}|'{3}|'{5})([^'](?:[^\r\n]*?[^'])?)\1$/.exec(s);if(u){l=u[1];s=u[2]}if(/'{2,}/.test(s))continue;const f=e.slice(0,i).match(/('{2}|'{3}|'{5})$/);if(f&&e[i-f[1].length-1]!=='\''&&e.slice(a,a+f[1].length)===f[1]&&e[a+f[1].length]!=='\''){c=f[1];if(l)continue;l=c;i-=c.length;a+=c.length}if(!v2222CountOutside(t,i,a))continue;const d=JSON.stringify([o[0].toLocaleUpperCase('pt')+o.slice(1),s+r[3],l]);n.push({start:i,end:a,key:d,raw:e.slice(i,a)})}return n}function v2222LayoutCountTableScopes(e,t,n,r){const o=e.slice(r.start,r.end),i=t.slice(r.start,r.end),a=[];for(const s of i.matchAll(/^([ \t]*![ \t]+)(scope[ \t]*=[ \t]*(["'])col\3[ \t]+)(?=[^|\r\n]*\|)/gm)){const l=r.start+s.index+s[1].length,c=l+s[2].length,u=i.indexOf('\n',s.index),f=o.slice(s.index,u<0?o.length:u),d=f.indexOf('|'),v=d>=0&&Dn(f.slice(s[1].length,d),l);if(!v?.valid||v.attrs.filter(e=>e.key==='scope').length!==1||n.countHard.some(e=>e.start<c&&l<e.end)||e.slice(l,c)!==t.slice(l,c))continue;a.push({start:l,end:c,text:''})}return a}function v2222LayoutCountProjection(e,t,cfg={}){if(typeof e!=='string'||typeof t!=='string'||e===t||v2222NonWikitext(cfg))return null;const r=[[],[]],o=[],i=[e,t],a=i.map(v2222CountReadContext),emit=(e,t)=>o.push({id:'layout-projection:'+o.length,kind:e,count:1,anchor:{side:'before',start:t,end:t}});const s=i.map((e,t)=>[...e.matchAll(/^(={1,6})[ \t]*([^=\r\n]+?)[ \t]*\1[ \t]*\r?$/gm)].filter(e=>v2222CountOutside(a[t],e.index,e.index+e[0].length)));const l=[];for(const e of s[0]){const t=e[2].trim(),n=s[0].filter(e=>e[2].trim()===t),r=s[1].filter(e=>e[2].trim()===t);if(n.length===1&&r.length===1)l.push([e,r[0]])}if(l.every((e,t)=>!t||l[t-1][1].index<e[1].index))for(const[e,t]of l){if(e[0]===t[0])continue;const n='== '+e[2].trim()+' ==';for(const[o,i]of[[0,e],[1,t]])r[o].push({start:i.index,end:i.index+i[0].length,text:n});emit('heading-layout',e.index)}const c=i.map((e,t)=>[...e.matchAll(/^([*#;:]+)([ \t]*)(\S[^\r\n]*)(\r?)$/gm)].filter(e=>v2222CountOutside(a[t],e.index,e.index+e[1].length+e[2].length)));for(const e of c[0]){const t=e[1]+'\n'+e[3],n=c[0].filter(e=>e[1]+'\n'+e[3]===t),o=c[1].filter(e=>e[1]+'\n'+e[3]===t);if(n.length!==1||o.length!==1||e[2]===o[0][2])continue;const i=o[0];for(const[t,n]of[[0,e],[1,i]])r[t].push({start:n.index+n[1].length,end:n.index+n[1].length+n[2].length,text:' '});emit('list-prefix-spacing',e.index)}const u=i.map((e,t)=>v2222LayoutCountLinks(e,a[t]));for(const e of u[0]){const t=u[0].filter(t=>t.key===e.key),n=u[1].filter(t=>t.key===e.key);if(t.length!==1||n.length!==1||e.raw===n[0].raw)continue;const o=n[0];if(r.some((t,n)=>t.some(t=>t.start<[e,o][n].end&&[e,o][n].start<t.end)))continue;r[0].push({start:e.start,end:e.end,text:e.raw});r[1].push({start:o.start,end:o.end,text:e.raw});emit('equivalent-link-layout',e.start)}const f=i.map((e,t)=>{const r=Hn(e);return r.tables.filter(e=>!e.nested&&e.attrs?.valid&&v2222CountOutside(a[t],e.start,e.start+2)).map(o=>{const i=[];for(const e of r.view.slice(o.start,o.end).matchAll(/^[ \t]*\|-[ \t]*\r?\n(?=[ \t]*\|(?:-[ \t]*(?:\r?\n)|}[ \t]*(?:\r?\n|$)))/gm)){const n=o.start+e.index,r=n+e[0].length;if(!a[t].countHard.some(e=>e.start<r&&n<e.end))i.push({start:n,end:r,text:''})}const s=e.slice(o.start,o.end),l=v2222LayoutCountTableScopes(e,r.view,a[t],o),c=n(s,[...i,...l].map(e=>({...e,start:e.start-o.start,end:e.end-o.start})));return{...o,raw:s,canonical:c,rows:i}})});for(const e of f[0]){if(!e.rows.length)continue;const t=f[0].filter(t=>t.canonical===e.canonical),n=f[1].filter(t=>!t.rows.length&&t.canonical===e.canonical);if(t.length!==1||n.length!==1||r[0].some(t=>e.start<t.end&&t.start<e.end))continue;r[0].push(...e.rows);for(const t of e.rows)emit('empty-table-row-removal',t.start)}if(!o.length)return null;for(const e of r)if(e.some((t,n)=>e.some((e,r)=>n!==r&&t.start<e.end&&e.start<t.end)))return null;return{before:n(e,r[0]),after:n(t,r[1]),events:o}}function v2222LayoutCountExternalCloseProjection(e,t,cfg={}){if(typeof e!=='string'||typeof t!=='string'||e===t||v2222NonWikitext(cfg))return null;const r=[...e.matchAll(/\[(https?:\/\/[^\s<>\[\]{}]+)[ \t]+([^<>\[\]{}\r\n]+)\]\]/g)];if(!r.length||r.length>32)return null;const o=[],i=[],a=v2222CountReadContext(t),one=(e,t)=>e.indexOf(t)===e.lastIndexOf(t);for(const s of r){const r=s.index,l=r+s[0].length;if(e[r-1]==='['||e[l]===']'||!s[2].trim()||!one(e,s[0]))continue;let c;try{c=new URL(s[1])}catch{continue}if(!['http:','https:'].includes(c.protocol)||!c.hostname)continue;const u=s[0].slice(0,-1),f=t.indexOf(u);if(f<0||!one(t,u)||t[f-1]==='['||t[f+u.length]===']'||!v2222CountOutside(a,f,f+u.length))continue;const d=n(e,o),v=r-o.length,p=v2222CountReadContext(d);if(!v2222CountOutside(p,v,v+1))continue;const m=l-1;o.push({start:m,end:m+1,text:''});i.push({id:'external-link-extra-close:'+m,kind:'external-link-extra-close-removal',count:1,anchor:{side:'before',start:m,end:m+1},before:']',after:''})}return o.length?{before:n(e,o),after:t,events:i}:null}function v2222LayoutCountContextSource(e){if(typeof e!=='string'||!/(?:\{\{[ \t]*(?:S-start|s-start|Começa caixa|começa caixa)[ \t]*\}\})/.test(e)||!/(?:\{\{[ \t]*(?:End|end|S-end|s-end|Termina caixa|termina caixa)[ \t]*\}\})/.test(e))return e;const r=v2221LayoutContext(e),o=t(e).ranges,prefix=t=>/^[ \t]*$/.test(e.slice(e.lastIndexOf('\n',t.start-1)+1,t.start)),standalone=t=>prefix(t)&&/^[ \t]*(?:\r?\n|$)/.test(e.slice(t.end)),safe=e=>{const t=r.stateAt(e.start);return!t.templates.length&&!t.html.length&&!t.links.length&&!t.external.length&&!o.some(t=>t.start<e.end&&e.start<t.end)},i=r.nodes.filter(t=>t.depth===0&&standalone(t)&&safe(t)&&/^\{\{[ \t]*(?:S-start|s-start|Começa caixa|começa caixa)[ \t]*\}\}$/.test(e.slice(t.start,t.end)));if(!i.length)return e;const a=[];for(const t of r.nodes){if(t.depth!==0||!prefix(t)||!safe(t)||!i.some(e=>e.end<=t.start))continue;const o=e.slice(t.start,t.end),s=/^(\{\{[ \t]*)(?:End|end)[ \t]*\}\}$/.exec(o);if(s&&standalone(t)){a.push({start:t.start+s[1].length,end:t.start+s[1].length+3,text:'Fim'});continue}if(!/^\{\{[ \t]*(?:S-end|s-end|Termina caixa|termina caixa)[ \t]*\}\}$/.test(o)||standalone(t))continue;const l=e.indexOf('\n',t.end),c=l<0?e.length:l,u=e.slice(t.end,c),f=r.nodes.filter(e=>e.depth===0&&t.end<=e.start&&e.end<=c),d=f.map(e=>({start:e.start-t.end,end:e.end-t.end,text:''}));if(!f.length||n(u,d).trim()||f.some(t=>!v2222LayoutSister(e.slice(t.start,t.end))&&!v2221LayoutFooterKind(e.slice(t.start,t.end),{})))continue;a.push({start:t.start,end:t.end,text:'|}'+o.slice(2,-1).replace(/[^\r\n]/g,' ')+'\n'})}return a.length?n(e,a):e}function v2222LayoutCountBibliographyProjection(e,t,cfg={}){if(typeof e!=='string'||typeof t!=='string'||e===t||v2222NonWikitext(cfg))return null;const read=e=>{const t=v2222CountReadContext(e);return t.nodes.filter(e=>e.depth===0&&v2222CountOutside(t,e.start,e.end)).map(t=>{const n=e.slice(t.start,t.end),r=v2222LayoutCountOwnerAlias(n),o=/^\{\{([^{}|\r\n]+)(?=[|}])/.exec(n);return o&&['@bibliography:begin','@bibliography:end'].includes(r)?{...t,raw:n,key:r,head:o[1],tail:n.slice(2+o[1].length)}:null}).filter(Boolean)};const r=read(e),o=read(t);if(r.length>32||o.length>32)return null;const i=[],a=[];for(const e of r){const t=r.filter(t=>t.key===e.key&&t.tail===e.tail),n=o.filter(t=>t.key===e.key&&t.tail===e.tail);if(t.length!==1||n.length!==1)continue;const s=n[0];if(e.head===s.head)continue;i.push({start:s.start+2,end:s.start+2+s.head.length,text:e.head});a.push({id:'bibliography-native-alias:'+e.start,kind:'bibliography-template-header',count:1,anchor:{side:'before',start:e.start+2,end:e.start+2+e.head.length},before:e.head,after:s.head})}return i.length?{before:e,after:n(t,i),events:a}:null}function v2222LayoutCountInternalCloseProjection(e,t,cfg={}){if(typeof e!=='string'||typeof t!=='string'||e===t||v2222NonWikitext(cfg))return null;const r=[...e.matchAll(/\[\[([^\[\]{}<>:\r\n]+)\](?!\])/g)];if(!r.length||r.length>32)return null;const o=[],i=[],a=v2222CountReadContext(t);for(const s of r){const l=s.index,c=l+s[0].length,u=s[0]+']',f=e.slice(Math.max(0,l-32),l),d=e.slice(c,c+32),v=[];let p=-1;while(v.length<33&&(p=t.indexOf(u,p+1))>=0)v.push(p);const m=v.filter(e=>(v.length===1||t.slice(Math.max(0,e-f.length),e)===f&&t.slice(e+u.length,e+u.length+d.length)===d)&&t[e-1]!=='['&&t[e+u.length]!==']'&&v2222CountOutside(a,e,e+u.length));if(e[l-1]==='['||!s[1].split('|')[0].trim()||s[1].split('|').length>2||r.filter(e=>e[0]===s[0]).length!==1||v.length>32||m.length!==1)continue;const g=n(e,o),h=l+o.length,y=v2222CountReadContext(g);if(!v2222CountOutside(y,h,h+1))continue;o.push({start:c,end:c,text:']'});i.push({id:'internal-link-missing-close:'+c,kind:'internal-link-missing-close',count:1,anchor:{side:'before',start:c,end:c},before:'',after:']'})}return o.length?{before:n(e,o),after:t,events:i}:null}function v2222LayoutCountImageIndentProjection(e,t,cfg={}){if(typeof e!=='string'||typeof t!=='string'||e===t||v2222NonWikitext(cfg))return null;const read=e=>{if(/[{}<>\r\n]/.test(e)||!e.startsWith('[[')||!e.endsWith(']]')||je(e).issues.length)return null;const t=v(e.slice(2,-2)),n=t&&/^\s*(?:Ficheiro|Imagem|Arquivo|File|Image)\s*:([^\[\]{}<>|\r\n]+)$/i.exec(t[0].text);if(!n||!n[1].trim())return null;return{raw:e,parts:t,key:'@image:'+n[1].replace(/_/g,' ').trim().normalize('NFC')}},same=(e,t)=>e.parts.length===t.parts.length&&e.parts.slice(1).every((e,n)=>e.text===t.parts[n+1].text||e.text.trim()==='thumb'&&t.parts[n+1].text.trim()==='miniatura'||/^upright=\d+(?:[.,]\d+)?$/.test(e.text.trim())&&t.parts[n+1].text.trim()==='superiordireito='+e.text.trim().slice(8));const r=v2222CountReadContext(e),o=v2222CountIndependentOwners(t,cfg).filter(e=>e.image),i=[];for(const t of e.matchAll(/^([ \t]+)(\[\[(?:Ficheiro|Imagem|Arquivo|File|Image)\s*:[^\r\n]*\]\])([ \t]*)(?=\r?$)/gim)){const e=read(t[2]);if(e)i.push({m:t,image:e,start:t.index+t[1].length,end:t.index+t[1].length+t[2].length})}if(i.length>32)return null;const a=[],s=[];for(const e of i){const{m:n,image:l,start:c,end:u}=e,f=r.countHard.filter(e=>e.start<u&&c<e.end),d=r.stateAt(c);if(f.length!==1||f[0].kind!=='preformatted'||['templates','html','tables','links','external'].some(e=>d[e].length)||i.filter(e=>e.image.key===l.key).length!==1)continue;const v=o.filter(e=>e.key===l.key),p=v.length===1&&v[0],m=p&&read(p.raw);if(!m||!same(l,m)||p.start!==t.lastIndexOf('\n',p.start-1)+1||!/^\s*(?:\r?\n|$)/.test(t.slice(p.end)))continue;a.push({start:n.index,end:c,text:''});s.push({id:'standalone-image-indent:'+n.index,kind:'standalone-image-indent-removal',count:1,anchor:{side:'before',start:n.index,end:c},before:n[1],after:''})}return a.length?{before:n(e,a),after:t,events:s}:null}function v2222LayoutCountTitleMetadata(e){const t=v2222LayoutCountOwnerAlias(e);if(t?.startsWith('@displaytitle:'))return true;const n=v2221LayoutFields(e);return!!n&&!n.fields.length&&v2221LayoutNamed(e,['Título em itálico'])}function v2222LayoutCountFooterMetadata(e){if(v2222LayoutCountTitleMetadata(e))return true;const t=v2221LayoutFields(e);if(!t)return false;if(!t.fields.length)return v2221LayoutNamed(e,['Artigo destacado','Subdivisões do Reino Unido','Membros da Open Handset Alliance']);return v2221LayoutNamed(e,['Bloco de navegação'])&&t.fields.length<=30&&t.fields.every((e,t)=>e.key===String(t+1)&&e.value.trim()&&!/[{}<>\[\]|:#\r\n]/.test(e.value))}const Hr=Object.freeze([{owner:'Esboço-astronomia',portal:'Astronomia',revision:56119660,sha256:'9d2437529d40b14c8797db3a4212b2a340b1d9e5916ad878bbb707a0b81c1659'},{owner:'Esboço-química',portal:'Química',revision:46265048,sha256:'3191fce1f604622d27cc55f2531ea99a9f81db692a45422f75b36c7baaa2633f'}]);const Dr=Object.freeze([{region:'Califórnia',country:'Estados Unidos',revision:73038239},{region:'Ontário',country:'Canadá',revision:71818660},{region:'Quebec',country:'Canadá',revision:73344543}]);function v2222FocusedStubRows(){return(Cr.stubs||[]).concat(Hr)}function v2222CountryCovered(e,t){const n=$(e);return Dr.some(e=>$(e.country)===n&&t.some(t=>$(t)===$(e.region)))}function v2222CategoryAutomatic(e){if(rr.categoryTargets[e[0]]==='Romances'&&rr.categoryProfiles[e[1]]==='book.work-form-or-genre'&&e[2]==='f9c95d7c3665dc9fda712eb23607119edadd52d33473463737afa779f0e45201')return{criterion:'literal-published-novel-definition',property:'P31',subjectKind:'published-book',topicTitle:'Romance',requiresPublication:true,nativeCategoryRevision:59894027};if(rr.categoryTargets[e[0]]==='Aberturas de xadrez'&&rr.categoryProfiles[e[1]]==='SPORT-TOPIC'&&e[2]==='09c95c5566c93902e8ea6e7d177ec44bb1c84c5c18c868c5d2b9820c87de5ae7')return{criterion:'literal-chess-opening-definition',property:'P31',subjectKind:'chess-opening',topicTitle:'Abertura (xadrez)',nativeCategoryRevision:34594161};return null}function v2222CategoryCriterionTopics(e,t){if(t?.automatic?.criterion==='literal-published-novel-definition')return/^Esta categoria contém \[\[romance\]\]s\.[ \t]*\r?$/m.test(e)?['Romance']:[];if(t?.automatic?.criterion==='literal-chess-opening-definition')return/^Esta categoria contém páginas relacionadas com as \[\[Abertura \(xadrez\)\|aberturas de xadrez\]\]\.[ \t]*\r?$/m.test(e)?['Abertura (xadrez)']:[];return null}function v2222PublicationDateAllowed(e,t){const n=/^\+(\d{4})-(\d{2})-(\d{2})T00:00:00Z$/.exec(e||'');if(!n||!Number.isInteger(t)||t<9)return false;const r=Number(n[1]),o=Number(n[2]),i=Number(n[3]),a=new Date;if(r<1e3||r>a.getUTCFullYear())return false;if(t===9)return o===0&&i===0&&r<a.getUTCFullYear();if(t===10)return o>=1&&o<=12&&i===0&&(r<a.getUTCFullYear()||o<a.getUTCMonth()+1);const s=new Date(Date.UTC(r,o-1,i));return s.getUTCFullYear()===r&&s.getUTCMonth()===o-1&&s.getUTCDate()===i&&e.slice(1,11)<=a.toISOString().slice(0,10)}function v2222PublicationSourceAllowed(e){const t=v222InferenceView(e);return/[ \t](?:publicado|publicada|publicados|publicadas)(?:[ \t]|[.,])/u.test(t)&&!/\b(?:inédito|inédita|futuro|futura|previsto|prevista|será|programad[oa])\b/iu.test(t)}function v2222CategoryPublicationProof(e,t){if(!t?.contract?.automatic?.requiresPublication)return null;const n=t.anchor;if(!n||!v2222PublicationSourceAllowed(n.text))return null;const r=[];for(const t of e?.claims?.P577||[]){if(!['normal','preferred'].includes(t?.rank))continue;const e=t?.mainsnak,o=e?.datavalue?.value;if(e?.snaktype!=='value'||e?.datatype!=='time'||e?.property!=='P577'||e?.datavalue?.type!=='time'||!o||o.calendarmodel!=='http://www.wikidata.org/entity/Q1985727'||!v2222PublicationDateAllowed(o.time,o.precision)||t.qualifiers&&Object.keys(t.qualifiers).length)return null;const i=v222CategoryProducerReferenceUrls(t),a=n.referenceUrls.filter(e=>i.includes(e));if(!a.length)return null;r.push({property:'P577',time:o.time,precision:o.precision,calendar:o.calendarmodel,rank:t.rank,qualifiersPresent:false,referenceUrls:a})}return r.length===1?r[0]:null}function v2222CategoryPublicationValid(e,t){const n=e.publicationEvidence;if(!n||n.property!=='P577'||!['normal','preferred'].includes(n.rank)||n.qualifiersPresent!==false||n.calendar!=='http://www.wikidata.org/entity/Q1985727'||!Number.isInteger(n.precision)||n.precision<9||!Array.isArray(n.referenceUrls)||!n.referenceUrls.some(e=>t.referenceUrls.includes(e)))return false;return v2222PublicationDateAllowed(n.time,n.precision)&&v2222PublicationSourceAllowed(t.text)}function v2222Plan(e,t,r,cfg={}){const o={source:e,sourceHash:typeof e==='string'?f(e):null,text:e,edits:[],name:t};if(typeof e!=='string'||cfg.contentModel&&cfg.contentModel!=='wikitext')return o;try{const t=r(e,cfg).filter(t=>e.slice(t.start,t.end)!==t.text).sort((e,t)=>e.start-t.start||e.end-t.end);if(t.some((n,r)=>!Number.isSafeInteger(n.start)||!Number.isSafeInteger(n.end)||n.start<0||n.end<n.start||n.end>e.length||r&&n.start<t[r-1].end))return o;return{...o,edits:t,text:n(e,t)}}catch{return o}}function v2222PlanProof(e,t,r,cfg,o){try{if(!r||r.source!==e||r.sourceHash!==f(e)||r.text!==t||n(e,r.edits)!==t)return false;const i=o(e,cfg);return i.text===t&&JSON.stringify(i.edits)===JSON.stringify(r.edits)}catch{return false}}function v2222CommentView(e){return e.replace(/<!--[\s\S]*?-->/g,e=>e.replace(/[^\r\n]/g,' '))}function v2222LayoutLoose(e,t){const n=v2222CommentView(e);return v2221LayoutLoose(n,t,v2221LayoutContext(n))}function v2222LayoutStubEdits(e,cfg={}){if(cfg.endMatter===false)return[];const t=v2221LayoutContext(e),n=t.nodes.filter(n=>v2221LayoutLoose(e,n,t)&&v2221LayoutFooterKind(e.slice(n.start,n.end),cfg)==='stub');if(n.length<2)return[];const o=n.filter(t=>{const n=e.slice(t.start,t.end),o=v2221LayoutFields(n);return o&&!o.fields.some(e=>/^(?:seção|secção|secao|seccao|section|trecho|scope)$/i.test(e.key)&&e.value.trim()||/^(?:seção|secção|secao|seccao|section|trecho)$/i.test(e.value.trim()))&&!/[<>]|\{\{\{|\x7e{3}/.test(n)&&r(n).nodes.length===1});if(o.length!==n.length)return[];const i=o.filter(t=>!v2221LayoutNamed(e.slice(t.start,t.end),['Esboço'])),a=i[0]||o[0];return o.filter(e=>e!==a).map(t=>v2221LayoutEdit(t.start,t.end,'','v2222-single-existing-article-stub',1,{retainedStart:a.start,retainedRaw:e.slice(a.start,a.end),specificPreferred:!!i.length,parametersPreserved:true}))}function v2222LayoutPortalEdits(e,cfg={}){if(cfg.endMatter===false||cfg.portals===false)return[];const t=v2221LayoutContext(e),n=t.nodes.filter(t=>v2221LayoutNamed(v2222CommentView(e.slice(t.start,t.end)),['Portal3'])&&v2222LayoutLoose(e,t));if(!n.length)return[];const o=[],i=new Set,a=new Map,s=[];let l=0;for(const t of n){const n=e.slice(t.start,t.end),c=v2222CommentView(n),u=v2221LayoutFields(c);if(!u||/[<>]|\{\{\{/.test(c)||r(c).nodes.length!==1)return[];s.push(...[...n.matchAll(/<!--[\s\S]*?-->/g)].map(e=>e[0]));for(const e of u.fields.filter(e=>/^[1-9]\d*$/.test(e.key)).sort((e,t)=>Number(e.key)-Number(t.key))){const t=e.value.trim();if(Number(e.key)>10||!t||/[{}\[\]\r\n|]/.test(t))return[];const n=v23PortalDisplayIdentity(t);if(i.has(n)){l++;continue}i.add(n);o.push(t)}for(const e of u.fields.filter(e=>!/^\d+$/.test(e.key))){const t=e.value.trim();if(/[{}\[\]<>\r\n]/.test(t)||a.has(e.key)&&a.get(e.key)!==t)return[];a.set(e.key,t)}}if(o.length>10||n.length===1&&!l)return[];const c="\u007b\u007bPortal3"+o.map(e=>'|'+e).join('')+[...a].map(([e,t])=>'|'+e+'='+t).join('')+'}}'+s.join('');return n.map((e,t)=>v2221LayoutEdit(e.start,e.end,t?'':c,'v2222-comment-preserving-portal-merge',t?1:l,{existingThemesOnly:true,commentBytesPreserved:true,optionsCompatible:true}))}function v2222LayoutSister(e){return rt(e)||v2221LayoutNamed(e,['Correlatos','Wikiversidade','Wikinotícias'])}function v2222LayoutMovableSister(e){const t=v2221LayoutFields(e);return v2222LayoutSister(e)&&!!t&&!t.fields.some(e=>['le','LE','section','heading'].includes(e.key)&&e.value.trim())&&!/[<>]|\{\{\{|__|\x7e{3}/.test(e)&&!/^\s*={1,6}[^\r\n]*=+[ \t]*\r?$/m.test(e)&&r(e).nodes.length===1}function v2222LayoutInlineSisterEdits(e,cfg={}){if(cfg.endMatter===false||cfg.namespaceNumber!==0||!cfg.pageTitle||/[\/{}<>\r\n]/.test(cfg.pageTitle))return[];const t=v2221LayoutContext(e),n=v2221LayoutSections(e,t),r=[];for(const o of t.nodes){const i=e.slice(o.start,o.end);if(!v2221LayoutNamed(i,['Commonscat em linha','Commonscat-inline'])||!v2221LayoutOutside(t,o.start,o.end))continue;const a=v2221LayoutFields(i);if(!a||a.fields.some(e=>!['1','2'].includes(e.key)||/[{}<>\r\n]/.test(e.value)))continue;if(!n.some(e=>['ver também','ligações externas'].includes(e.title.toLocaleLowerCase('pt'))&&e.bodyStart<=o.start&&o.end<=e.end))continue;const s=v2221LayoutWholeLine(e,o),l=e.slice(s.start,o.start),c=e.slice(o.end,s.end);if(!/^[ \t]*\*?[ \t]*$/.test(l)||c.trim())continue;const u="\u007b\u007bCommonscat"+a.fields.map(e=>'|'+e.key+'='+e.value.trim()).join('')+'}}';r.push(v2221LayoutEdit(s.start,o.end,u,'v2222-equivalent-commons-inline-box',1,{targetAndLabelPreserved:true,implicitPageDefaultsEqual:true,dynamicPropertyConventionPreserved:a.slots.get('1')?.trim().toLowerCase()==='getwikidata'}))}return r}function v2222LayoutSisterCrossingKnown(e,t,n,r,cfg={}){const o=Math.min(n,r),i=Math.max(n,r);return t.nodes.filter(e=>e.start>=o&&e.end<=i&&!t.blocked(e.start,e.end)).every(t=>{const n=e.slice(t.start,t.end);if(v2222LayoutSister(n))return v2221LayoutMovableSister(n);if(Et(n)||$n(n)!==null)return true;if(v2221LayoutNamed(n,['Div col','Divcol','Div col fim','Div col end','Divcol end'])){const e=v2221LayoutFields(n);return!!e&&e.fields.every(e=>['1','2','colunas','cols','colwidth','gap','rules'].includes(e.key)&&!/[{}<>\r\n]/.test(e.value))}if(v2221LayoutNamed(n,['Colunas-lista','Colunas'])){const e=v2221LayoutColumnsBody(n,cfg);return!!e&&(!!v2221LayoutList(v2221LayoutListPartition(e.body,cfg).body)||v2221LayoutHeadingList(e.body))}if(v2221LayoutNamed(n,['Referências','Referencias','Reflist','References','Notas','Notas e referências','Notelist','NoteFoot','InícioRef','RefFim','Taxonbar','Citar livro','Citar web','Citar periódico','Citar jornal','Citar relatório','Citar relatório técnico','Citation','Cite book','Cite web','Cite journal','Cite news']))return true;return['navbox','authority','taxonbar','portal','stub','sort','coord'].includes(v2221LayoutProfile(n,cfg)?.role)})}function v2222LayoutCompositeEdits(e,cfg={}){if(cfg.endMatter===false||cfg.endTemplateOrder===false||cfg.portals===false)return[];const t=v2221LayoutContext(e),r=t.nodes.filter(n=>v2221LayoutLoose(e,n,t)).map(t=>({...t,raw:e.slice(t.start,t.end),role:v2221LayoutFooterKind(e.slice(t.start,t.end),cfg)})),o=r.filter(e=>e.role==='composite');if(!o.length)return[];const i=r.filter(e=>['portal','stub'].includes(e.role));if(!i.length)return[];const a=Math.min(...o.concat(i).map(e=>e.start)),s=t.view.slice(a),l=r.filter(e=>e.start>=a),c=v2221LayoutCategoryItems(e,t).filter(e=>e.start>=a);if(l.some(e=>!['navbox','authority','taxonbar','portal','stub','sort','coord','composite'].includes(e.role)))return[];const u=l.concat(c).map(e=>({start:e.start-a,end:e.end-a,text:s.slice(e.start-a,e.end-a).replace(/[^\r\n]/g,' ')}));if(n(s,u).trim())return[];if(o.some(e=>!v2221LayoutFields(e.raw)||/[<>]|\{\{\{/.test(e.raw)))return[];const f=o.at(-1).end,d=v2221LayoutNewline(e),v=i.filter(e=>e.role==='portal').concat(i.filter(e=>e.role==='stub')),p=v.map(e=>e.raw).join(d+d);if(c.some(e=>e.start<f))return[];if(i.every((e,t)=>e===v[t]&&e.start>=f)){let t=e.slice(f,i.at(-1).end);for(const e of i.slice().reverse())t=t.slice(0,e.start-f)+t.slice(e.end-f);if(!t.trim())return[]}const m=i.map(e=>({start:e.start,end:e.end,text:''}));m.push({start:f,end:f,text:d+d+p});const g=n(e,m);if(g===e)return[];return[v2221LayoutEdit(0,e.length,g,'v2222-composite-footer-independent-metadata',i.length,{compositeCalls:o.map(e=>e.raw),sortAndCategoryOrderPreserved:true,existingOnly:true})]}function v2222LayoutHeadingEdits(e,cfg={}){if(cfg.headings===false)return[];const t=v2221LayoutContext(e),n=[...t.view.matchAll(/^(==)[ \t]*(See also|Veja tambem|Veja também|Ver tambem|Leia na Wikipédia|Lei na Wikipédia)[ \t]*\1[ \t]*\r?$/gm)],r=[];for(const o of n){if(!v2221LayoutOutside(t,o.index,o.index+o[0].length)||/\[\[[^\]\n]*#(?:See also|Veja tambem|Veja também|Ver tambem|Leia na Wikipédia|Lei na Wikipédia)(?:\||\]\])/i.test(t.view))continue;const n=e.slice(o.index+o[0].length),i=/^==[^=\r\n]/m.exec(n),a=me(et(n)).find(e=>v2221LayoutNamed(n.slice(e.start,e.end),['Referências','Notas','Notas e referências','References','Reflist','Notelist'])),s=Math.min(i?.index??n.length,a?.start??n.length),l=n.slice(0,s);if(!v2221LayoutList(v2221LayoutListPartition(l,cfg).body)||/^==[ \t]*Ver também[ \t]*==[ \t]*\r?$/im.test(e))continue;r.push(v2221LayoutEdit(o.index,o.index+o[0].length,'== Ver também ==','v2222-remission-heading-before-collector',1,{completeRemissionList:true,referenceBoundaryPreserved:true}))}return r.concat(v2232PlainHeadingEdits(e,t,r))}function v2222LayoutEdits(e,cfg={}){if(!v2221LayoutScope(e,cfg,false)||cfg.discussionPage||cfg.namespaceNumber%2===1)return[];let t=e,n=0;const r=[];for(const e of[v2222LayoutHeadingEdits,v2222LayoutInlineSisterEdits,v2222LayoutCompositeEdits]){const o=v2222Plan(t,'layout-step',e,cfg);if(o.text===t)continue;r.push(...o.edits);n+=o.edits.reduce((e,t)=>e+(t.count??1),0);t=o.text}return t===e?[]:[v2221LayoutEdit(0,e.length,t,'v2222-source-bound-layout-components',n,{components:r.map(e=>e.kind)})]}function v2222LayoutPlan(e,cfg={}){return v2222Plan(e,'layout',v2222LayoutEdits,cfg)}function v2222LayoutProof(e,t,n,cfg={}){return v2222PlanProof(e,t,n,cfg,v2222LayoutPlan)}function v2222LayoutComponentPlan(e,t,n,cfg={}){const r=v2221LayoutScope(e,cfg,false)&&!cfg.discussionPage&&cfg.namespaceNumber%2!==1;return v2222Plan(e,t,r?n:()=>[],cfg)}function v2222LayoutHeadingPlan(e,cfg={}){return v2222LayoutComponentPlan(e,'layout-heading',v2222LayoutHeadingEdits,cfg)}function v2222LayoutHeadingProof(e,t,n,cfg={}){return v2222PlanProof(e,t,n,cfg,v2222LayoutHeadingPlan)}function v2222LayoutInlinePlan(e,cfg={}){return v2222LayoutComponentPlan(e,'layout-inline',v2222LayoutInlineSisterEdits,cfg)}function v2222LayoutInlineProof(e,t,n,cfg={}){return v2222PlanProof(e,t,n,cfg,v2222LayoutInlinePlan)}function v2222LayoutCompositePlan(e,cfg={}){return v2222LayoutComponentPlan(e,'layout-composite',v2222LayoutCompositeEdits,cfg)}function v2222LayoutCompositeProof(e,t,n,cfg={}){return v2222PlanProof(e,t,n,cfg,v2222LayoutCompositePlan)}function v2222SpellingSubjectNames(e,cfg={}){try{const t=l(e,cfg);if(!t||!c(t))return[];return t.fields.filter(e=>['nome','nome_completo','nome de nascimento'].includes(e.key)&&e.value.trim()&&!/[{}\[\]<>\r\n]/.test(e.value)).map(e=>e.value.trim())}catch{return[]}}function v2222SpellingMetalinguisticSpans(e){const t=[{start:0,end:e.length}],n=/\b(?:palavra|palavras|grafia|grafias|ortografia|expressão|expressões|termo|termos|denominação|denominações|nome|nomes|título|títulos|alcunha|pseudônimo|pseudónimo|apelido|erro ortográfico)\b/iu;const r=[...e.matchAll(/\p{Ll}{4,}\.[ \t]+(?=(?:O|A|Os|As|Um|Uma)[ \t]+\p{Ll})/gu)];if(r.length!==1)return t;const o=r[0].index+r[0][0].length,i=e.slice(0,o),a=e.slice(o);if(!n.test(i)||n.test(a)||!/^(?:O|A|Os|As|Um|Uma)[ \t]+[\p{Ll}\p{M}][\p{Ll}\p{M} ,\t-]*[.!?]?[ \t]*$/u.test(a)||/\b(?:aprox|aproxim|abrev|aproximad|exempl|refer|p[aá]g|cap[ií]t)\.$/iu.test(i.trim()))return t;return[{start:0,end:o}]}function v2222ProseEdits(e,cfg={}){if(cfg.automaticSpelling===false||cfg.namespaceNumber!==0||cfg.discussionPage||cfg.sectionOnly||v2222NonWikitext(cfg))return[];const t=v2221LayoutContext(e),n=v2222ContextProtected(e,cfg),r=[];for(const o of e.matchAll(/\b(medicamento[ \t]+utilizado[ \t]+)parao(?=[ \t]+tratamento\b)/gu)){const i=o.index+o[1].length,a=i+5,s=e.lastIndexOf('\n',o.index-1)+1,l=e.slice(s,o.index),c=e.slice(Math.max(0,e.lastIndexOf('\n\n',o.index)),e.indexOf('\n\n',a)<0?e.length:e.indexOf('\n\n',a));if(!v2221LayoutOutside(t,i,a)||n.some(e=>e.start<a&&o.index<e.end)||/^(?:[ *#:;|!]|=)/.test(l)||/\b(?:palavra|grafia|termo|nome|expressão)\b/iu.test(c))continue;r.push(v2221LayoutEdit(i,a,'para o','v2222-portuguese-treatment-word-boundary',1,{phrase:'medicamento utilizado parao tratamento',finiteLexicalSeparation:true}))}return r}function v2222ProsePlan(e,cfg={}){return v2222Plan(e,'prose',v2222ProseEdits,cfg)}function v2222ProseProof(e,t,n,cfg={}){return v2222PlanProof(e,t,n,cfg,v2222ProsePlan)}function v2222ReferenceLiteralBotMetadata(e){return typeof e==='string'&&e.trim().length<=80&&!/[\x00-\x1f\x7f-\x9f\u00ad\u061c\u180e\u200b-\u200f\u2028-\u202e\u2060-\u206f\ud800-\udfff\ufeff{}[\]<>|&'"`\\~]/.test(e.replace(/[\ud800-\udbff][\udc00-\udfff]/g,''))}function v2222ReferenceDeadLinkRetentionContext(e,t,cfg={}){const r={source:e,alternatives:new Set,proofs:[]};if(e===t||!v2221ReferenceScope(e,cfg)||cfg.citations===false)return r;const o=v2222ReferenceDeadLinkPlan(e,cfg);if(!o.edits.length||!v2222ReferenceDeadLinkProof(e,o.text,o,cfg))return r;const i=O(e).refs,a=O(t).refs,s=v2222CitationStateOwners(e,cfg),l=v2222CitationStateOwners(t,cfg),c=[],u=new Set,d=[];if(i.length!==a.length)return r;for(const n of o.edits){if(n.kind!=='reference-dead-marker-native-date')continue;const r=s.find(e=>e.node.start===n.start&&e.node.end<=n.end),o=i.findIndex(e=>e.valid&&e.body!==null&&e.close&&e.start<n.start&&n.end<=e.close.start);if(!r||o<0)continue;const v=i[o],p=a[o];if(!p?.valid||p.body===null||!p.close||v.group!==p.group||v.attrs?.name&&v.attrs.name!==p.attrs?.name)continue;const m=Bt(r.raw,cfg),g=Bt(n.text,cfg),h=v2221CitationTypedAnchorBinding(n.text),y=v2222CitationContext(n.text),b=y&&q(y);if(m===null||g===null||h===null||!b)continue;const C=e.slice(v.start+v.raw.length,r.node.start),x=e.slice(n.end,v.close.start),P=l.filter(e=>p.start<e.node.start&&e.node.end<=p.close.start&&t.slice(p.start+p.raw.length,e.node.start)===C&&t.slice(e.node.end,p.close.start)===x);if(P.length!==1)continue;const k=P[0],w=v222Fields(k.raw),S=v2222CitationContext(k.raw),R=S&&q(S),I=w?.fields.filter(e=>v222CitationStateIntent(e.key)||v222CitationRoles(e.key,R||b).some(e=>e==='DeadURL'||e==='UrlStatus'))||[];if(!R||R.module!==b.module||R.oldid!==b.oldid||I.length!==1||I[0].key!=='datali'||I[0].value.trim()!==n.proof.date||Bt(k.raw,cfg)!==g||v2221CitationTypedAnchorBinding(k.raw)!==h)continue;if(!v2222CitationActualFieldsEquivalent(n.text,k.raw,cfg))continue;c.push({start:n.start,end:n.end,text:k.raw});u.add(m);d.push({start:n.start,end:n.end,native:{kind:n.kind,reader:b.module,oldid:b.oldid,date:n.proof.date,markerHash:n.proof.markerHash,sourceReferenceOrdinal:o,sourcePrefixHash:f(C),sourceSuffixHash:f(x)}})}if(c.some((e,t)=>c.some((n,r)=>t!==r&&e.start<n.end&&n.start<e.end)))return r;return{source:n(e,c),alternatives:u,proofs:d}}function v2222CitationRetentionContext(e,t,cfg={}){const n=v2222CitationStateRetentionContext(e,t,cfg),r=v2222ReferenceDeadLinkRetentionContext(n.source,t,cfg);return{source:r.source,alternatives:new Set([...n.alternatives,...r.alternatives]),proofs:[...n.proofs,...r.proofs]}}function v2222ReferenceDeadLinkLegacyEdits(e,t){if(!t.length)return t;const cfg={...k,namespaceNumber:0,contentModel:'wikitext'},n=v2222ReferenceDeadLinkPlan(e,cfg);return t.filter(e=>n.edits.some(t=>t.start===e.start&&t.end===e.end&&t.text===e.text))}const $r=Object.freeze([{owner:'Info/Navio',key:'propulsão',source:'propulsao',native:{title:'Predefinição:Info/Navio',revision:72041787,sha256:'940bb2e08da1d08b6b3490d748479cae1c3f08cd4be62c6d1a192cbd4e250771'},reader:"dados173=\u007b\u007b\u007bpropulsão|}}}"},{owner:'Info/Computador',key:'obs',source:'soc',native:{title:'Predefinição:Info/Computador',revision:72837193,sha256:'464ca1a18802dacca46a2547532ece3540a07cbd926f11ba939877d38e8c7daa'},reader:"dados61=\u007b\u007b#if:\u007b\u007b\u007bobs|}}}|\u007b\u007b\u007bobs|}}}}}"}]);function v2222PreviousReferenceInfoboxActivation(e,cfg={}){if(!v2221ReferenceScope(e,cfg)||e.length>524288||cfg.namespaceNumber!==0||cfg.infoboxes===false||cfg.automaticReferenceRepairs===false||cfg.endMatter!==true||!/<ref\b/i.test(e)||je(e).issues.length)return null;const r=t(e),o=me(r.view),i=[];for(const t of o){const n=e.slice(t.start,t.end),r=v2221InfoboxRead(n);if(!r)continue;const o=$r.find(e=>e.owner===r.title);if(o)i.push({node:t,raw:n,p:r,row:o})}if(i.length!==1)return null;const a=i[0],s=v2222InfoboxPin(a.p.title);if(!s||!v2221InfoboxSamePin(s,a.row.native)||new Set(a.p.fields.map(e=>e.key)).size!==a.p.fields.length)return null;const l=a.p.fields.filter(e=>e.key===a.row.source),c=a.p.fields.filter(e=>e.key===a.row.key);if(l.length>1||c.length>1||l.length&&c.some(e=>e.value.trim()))return null;const u=l.length?l:c;if(u.length!==1||!/<ref\b/i.test(u[0].value))return null;const d=v2222InfoboxNativeCall(a.raw,e,cfg),v=d?.text||a.raw,p=v2221InfoboxRead(v);if(!p||p.title!==a.p.title)return null;const m=p.fields.filter(e=>e.key===a.row.key);if(m.length!==1||!/<ref\b/i.test(m[0].value))return null;const g=n(e,[{start:a.node.start,end:a.node.end,text:v}]),h=O(e),y=O(g),b={name:a.p.title,start:a.node.start,end:a.node.start+v.length,native:a.row.native};if(!y.refs.length||[h,y].some(e=>e.unclosed.length||e.empties.length||e.helpers.length)||xe(y.view).length)return null;const inventory=(e,t)=>t.refs.map(t=>[e.slice(t.start,t.end),t.attrs,t.group]);if(JSON.stringify(inventory(e,h))!==JSON.stringify(inventory(g,y)))return null;for(const e of y.refs){if(!e.attrs||e.typo||e.container||e.group||e.body!==null&&(!e.close||!e.body.trim())||!Y(e.attrs)||Object.keys(e.attrs).some(e=>!['name','group'].includes(e)))return null;if(!(b.start+m[0].valueStart<=e.start&&e.end<=b.start+m[0].valueEnd))return null;const t=ce(y.view,e.start);if(t.templates.length!==1||t.templates[0].start!==b.start||['html','tables','links','external'].some(e=>t[e]?.length))return null}const C={schema:2,originalSource:e,sourceHash:f(e),mappedHash:f(g),owner:b,fields:[{from:u[0].key,to:a.row.key,valueHash:f(m[0].value),native:a.row.native,reader:a.row.reader}],referenceInventoryHash:f(JSON.stringify(inventory(g,y)))};return{source:e,mapped:g,count:d?.count||0,packet:C}}function v2222ReferenceInfoboxAllows(e,cfg={},t=null,n=null){if(!t||t.schema!==2||typeof t.originalSource!=='string'||t.sourceHash!==f(t.originalSource)||t.mappedHash!==f(e))return false;const r=v2222ReferenceInfoboxActivation(t.originalSource,cfg);if(!r||r.mapped!==e||JSON.stringify(r.packet)!==JSON.stringify(t))return false;return n===null||n.start===t.owner.start&&n.end===t.owner.end}function v2222ReferenceInfoboxPlan(e,cfg={}){const t=v222EditsPlan(e,[]),n=v2222ReferenceInfoboxActivation(e,cfg);if(!n)return t;const r=bt(n.mapped,cfg,n.packet);if(!r.edits?.length||!Ct(n.mapped,r.text,r,cfg,n.packet))return t;let o=0,i=e.length,a=r.text.length;while(o<i&&o<a&&e[o]===r.text[o])o++;while(i>o&&a>o&&e[i-1]===r.text[a-1]){i--;a--}return v222EditsPlan(e,[{start:o,end:i,text:r.text.slice(o,a),count:n.count+r.edits.length,kind:'native-infobox-reference-prerequisite',proof:{activation:n.packet,collector:r.edits}}])}function v2222ReferenceInfoboxProof(e,t,n,cfg={}){return v222PlanProof(e,t,n,cfg,v2222ReferenceInfoboxPlan)}function v2222ReferenceLegacyBioActivation(e,cfg={}){if(!v2221ReferenceScope(e,cfg)||e.length>524288||cfg.namespaceNumber!==0||cfg.infoboxes===false||cfg.automaticReferenceRepairs===false||cfg.endMatter!==true||!/<ref\b/i.test(e)||je(e).issues.length)return null;const t=gt(e);if(!t)return null;const r=v2221InfoboxRead(t.raw);if(!r||v2222InfoboxCanonicalOwner(r.title)!=='Info/Biografia'||r.fields.some(e=>e.positional)||new Set(r.fields.map(e=>e.key)).size!==r.fields.length)return null;const o=v2222InfoboxPin('Info/Biografia'),i=(Mr.legacyReferenceConsumers||[]).filter(e=>e.superscript===true&&v2221InfoboxSamePin(o,e.native));if(!i.length)return null;const a=e+"\n\u007b\u007bReferências}}\n",s=gt(a);if(!s||s.node.start!==t.node.start||s.raw!==t.raw)return null;const l=zn(a,cfg,s),c=[],u=[];for(const t of l){if(t.ruleId!=='v221InfoboxField'||!t.proof?.from||!t.proof?.to)continue;const n=r.fields.find(e=>e.key===t.proof.from),o=n&&v2222InfoboxLegacyReferenceProof(e,{name:r.title,fields:r.fields},{from:t.proof.from,to:t.proof.to},n.value,cfg);if(!o?.superscript)continue;c.push(t);u.push(o)}for(const e of l)if(e.ruleId==='v221InfoboxEmptyDestination'&&u.some(t=>t.to===e.proof?.destination)){const t=r.fields.find(t=>t.key===e.proof.destination);if(!t||!/^[ \t\r\n]*$/.test(t.value))return null;c.push(e)}const d=n(e,c),v=gt(d),p=v&&v2221InfoboxRead(v.raw);if(!p||p.title!==r.title||new Set(p.fields.map(e=>e.key)).size!==p.fields.length)return null;const m=[];for(const e of p.fields){const t=i.find(t=>t.key===e.key);if(!t||!/<ref\b/i.test(e.value)||!v2222InfoboxSafeValue(e.value)||t.requiresEmptyOrAbsent?.some(e=>p.fields.some(t=>t.key===e&&t.value.trim())))continue;m.push({field:e,consumer:t})}if(!m.length)return null;const g=O(e),h=O(d);if(!h.refs.length||[g,h].some(e=>e.unclosed.length||e.empties.length||e.helpers.length)||xe(h.view).length)return null;const inventory=(e,t)=>t.refs.map(t=>[e.slice(t.start,t.end),t.attrs,t.group]);if(JSON.stringify(inventory(e,g))!==JSON.stringify(inventory(d,h)))return null;const y={name:r.title,start:v.node.start,end:v.node.end,native:o};for(const e of h.refs){if(!e.attrs||e.typo||e.container||e.group||e.body!==null&&(!e.close||!e.body.trim())||!Y(e.attrs)||Object.keys(e.attrs).some(e=>!['name','group'].includes(e)))return null;const t=m.find(({field:t})=>y.start+t.valueStart<=e.start&&e.end<=y.start+t.valueEnd);if(!t)return null;const n=ce(h.view,e.start);if(n.templates.length!==1||n.templates[0].start!==y.start||['html','tables','links','external'].some(e=>n[e]?.length))return null}const b=m.map(({field:e,consumer:t})=>({from:u.find(t=>t.to===e.key)?.from||e.key,to:e.key,valueHash:f(e.value),native:t.native,reader:t.reader}));const C={schema:2,kind:'verified-base-biography-fields',originalSource:e,sourceHash:f(e),mappedHash:f(d),owner:y,fields:b,referenceInventoryHash:f(JSON.stringify(inventory(d,h)))};return{source:e,mapped:d,count:c.reduce((e,t)=>e+(t.count??1),0),packet:C}}function v2222ReferenceInfoboxActivation(e,cfg={}){return v2222ReferenceLegacyBioActivation(e,cfg)||v2222PreviousReferenceInfoboxActivation(e,cfg)}function v2222ReferenceLinkPrerequisitePlan(e,cfg={}){const n=cfg.citations!==false&&Vn(e,cfg)?Un(e,cfg):[];const r=n.length?t(e).view:'';return v222EditsPlan(e,n.length&&v2222CitationOwnerScope(e,cfg).calls.length?n.filter(e=>!ce(r,e.start-1).external.length):[])}function v2222ReferenceLinkPrerequisiteProof(e,t,n,cfg={}){return v222PlanProof(e,t,n,cfg,v2222ReferenceLinkPrerequisitePlan)}function v2222ReferenceSyntaxPlan(e,cfg={}){const n=[];if(!v2221ReferenceScope(e,cfg))return v222EditsPlan(e,n);const r=t(e).view,o=b(r).nodes,i=O(e);for(let t=r.indexOf('<');t>=0;){const a=W(r,t);t=r.indexOf('<',a?a.end:t+1);if(!a||a.name!=='ref'||!a.self||a.close||a.typo||!v2221ReferenceOutside(e,a.start,a.end,r))continue;const s=G(a.attrs);if(!s||!Y(s)||Object.keys(s).some(e=>!['name','group'].includes(e)))continue;const l=o.find(t=>t.size===2&&t.start>=a.end&&!e.slice(a.end,t.start).trim());if(!l)continue;const c=e.slice(l.start,l.end),u=v2222CitationContext(c);if(!u||!v222Fields(c))continue;const d=/^[ \t\r\n]*<\/ref\s*>/i.exec(e.slice(l.end));if(!d)continue;const v=l.end+d[0].length;if(s.name&&i.refs.some(e=>e.body!==null&&e.attrs?.name===s.name&&(e.group||'')===(s.group||'')))continue;const p=b(pe(c));if(p.unclosed.length||p.nodes.filter(e=>e.depth===0).length!==1)continue;n.push({start:a.start,end:a.end,text:a.raw.replace(/\/\s*>$/,'>'),count:1,kind:'reference-early-self-close',proof:{attrs:s,citationHash:f(c),closingEnd:v}})}return v222EditsPlan(e,n)}function v2222ReferenceSyntaxProof(e,t,n,cfg={}){return v222PlanProof(e,t,n,cfg,v2222ReferenceSyntaxPlan)}function v2222ReferenceCollectorPlan(e,cfg={}){const t=[];if(!v2221ReferenceScope(e,cfg)||cfg.headings===false||cfg.automaticReferenceCollectorHeadings===false)return v222EditsPlan(e,t);const n=v2221ReferenceRows(e),r=O(e),o=v2221ReferenceClosed(e,n);if(!o||r.unclosed.length||r.empties.length||v2221ReferenceOpaqueConsumers(e,n,r).length)return v222EditsPlan(e,t);const i=r.refs.some(e=>e.group)||(r.helpers||[]).some(e=>e.nativeGroup||(e.calls||[]).some(e=>e.group));if(i)return v222EditsPlan(e,t);for(const r of n){const n=r.descriptor;if(!n?.combined||!n.safe||n.bank||n.groupExplicit||n.presentationFields||!v2221ReferenceCombinable(n))continue;const o=v222Fields(r.raw);if(!o||o.parts.length!==1||v2221ReferenceHeadingTargeted(e,v2221ReferenceHeadingChain(e,r.start)))continue;t.push({start:r.start,end:r.end,text:"\u007b\u007bReferências}}",count:1,kind:'reference-empty-combined-notes',proof:{closedProducerGraph:true,noNotes:true,argumentFree:true}})}return v222EditsPlan(e,t)}function v2222ReferenceCollectorProof(e,t,n,cfg={}){return v222PlanProof(e,t,n,cfg,v2222ReferenceCollectorPlan)}function v2222ReferenceDeadLinkPlan(e,cfg={}){const t=[];if(!/ligação inac?tiva/i.test(e)||!v2221ReferenceScope(e,cfg)||cfg.citations===false)return v2221CitationEditsPlan(e,t,cfg);const n=v222Protected(e),r=b(n.view).nodes,o=O(e).refs;for(const{node:n,raw:i}of v2222CitationStateOwners(e,cfg)){const a=v222Fields(i),s=v2222CitationContext(i),l=s&&q(s);if(!a||!l||!v2221CitationAccessReader(l)||!v2222CitationStateAdmission(i,cfg))continue;const c=/^[ \t\r\n]*/.exec(e.slice(n.end))[0],u=r.find(e=>e.size===2&&e.start===n.end+c.length);if(!u)continue;const d=e.slice(u.start,u.end),v=v222Fields(d);if(!v||!/^ligação inac?tiva$/i.test(v.header.trim())||v.parts.length!==v.fields.length+1)continue;const p=o.find(e=>e.valid&&e.body!==null&&e.close&&e.start<n.start&&u.end<=e.close.start);if(!p)continue;const m=v.fields.filter(e=>e.key==='data'),g=v.fields.filter(e=>e.key==='bot'),b=v.fields.filter(e=>!['data','bot'].includes(e.key));if(b.length||m.length>1||g.length>1||g.some(e=>!v2222ReferenceLiteralBotMetadata(e.value)))continue;const C=a.fields.filter(e=>v222CitationRoles(e.key,l).includes('URL')&&v2222CitationLiteralURL(e.value.trim())),x=a.fields.filter(e=>v222CitationStateIntent(e.key));if(C.length!==1||x.length>1||x.length===1&&x[0].key!=='datali')continue;const P=x[0],k=m[0]?.value.trim()||'',w=k&&(h(k,'date')||y(k,'date'));if(k&&!w)continue;if(P){const e=h(P.value.trim(),'date')||y(P.value.trim(),'date');if(!e||k&&(JSON.stringify(e.identity)!==JSON.stringify(w.identity)||e.precision!==w.precision))continue}else if(!k)continue;const S=P?i:i.slice(0,-2)+'|datali='+k+'}}';t.push({start:n.start,end:u.end,text:S,count:1,kind:'reference-dead-marker-native-date',proof:{reader:l.oldid,markerHash:f(d),date:k||P.value.trim(),archiveFieldsRetained:true,completeRef:p.attrs}})}return v2221CitationEditsPlan(e,t,cfg)}function v2222ReferenceDeadLinkProof(e,t,n,cfg={}){return v222PlanProof(e,t,n,cfg,v2222ReferenceDeadLinkPlan)}function v2222ReferenceBiblePlan(e,cfg={}){const t=[];if(!v2221ReferenceScope(e,cfg))return v222EditsPlan(e,t);const n=v222Protected(e);for(const r of b(n.view).nodes){if(r.size!==2)continue;const n=e.slice(r.start,r.end),o=v222Fields(n);if(!o||!/^citar bíblia$/i.test(o.header.trim())||o.parts.length!==o.fields.length+1)continue;const i=o.fields.filter(e=>e.key==='verso'),a=o.fields.map(e=>e.key),s=o.fields.filter(e=>e.key==='livro');if(i.length!==1||s.length!==1||a.some(e=>['capítulo','capitulo','verso_final','verso-final'].includes(e)))continue;const l=/^([1-9]\d*):([1-9]\d*)(?:[-–]([1-9]\d*))?$/.exec(i[0].value.trim());if(!l||l[3]&&Number(l[3])<Number(l[2]))continue;const c=s[0].value.trim(),u=Object.values(Kn).includes(c)||Object.hasOwn(Kn,Le(c));if(!u)continue;const f=i[0];t.push({start:r.start+f.valueStart,end:r.start+f.end,text:l[2]+'|capítulo='+l[1]+(l[3]?'|verso_final='+l[3]:''),count:l[3]?3:2,kind:'reference-explicit-bible-passage',proof:{nativeBook:s[0].value,chapter:l[1],verse:l[2],last:l[3]||null}})}return v222EditsPlan(e,t)}function v2222ReferenceBibleProof(e,t,n,cfg={}){return v222PlanProof(e,t,n,cfg,v2222ReferenceBiblePlan)}function v2222TalkFamily(e,cfg={}){if(typeof e!=='string'||v2222NonWikitext(cfg))return null;const t=i(v2222CommentView(e));if(!t||v2221LayoutHeader(v2222CommentView(e))===null)return null;if(Ye(t.parts[0]))return'PD';if(v2222TalkProjectOwner(e))return'Marca de projeto';if(v2221LayoutNamed(e,['Traduzido','Tradução']))return'Traduzido';return null}function v2222TalkProjectOwner(e){return v2221LayoutNamed(v2222CommentView(e),['Marca de projeto','Marca de projecto','Wikipédia:Projetos/Subdivisões do Brasil/Artigo membro','Wikipedia:Projetos/Subdivisões do Brasil/Artigo membro'])}function v2222TalkProjectDisplayName(e){return e&&typeof e.raw==='string'&&v2221LayoutNamed(v2222CommentView(e.raw),['Marca de projecto'])?'Marca de projecto':'Marca de projeto'}function v2222TalkUncollectedProjectOwner(e,t){const n=v2221LayoutContext(v2222CommentView(e));return r(n.view).nodes.some(r=>!n.blocked(r.start,r.end)&&v2222TalkProjectOwner(e.slice(r.start,r.end))&&!t.some(e=>e.start===r.start&&e.end===r.end))}function v2222TalkArticleHeaderEdits(e,cfg={}){if(cfg.namespaceNumber!==1||!He(e,cfg,true)||v2222NonWikitext(cfg)||cfg.model&&cfg.model!=='wikitext'||cfg.auxiliaryTemplates===false)return[];const t=v2221LayoutContext(v2222CommentView(e));if(/^[ \t\r\n]*#(?:redirect|redirecionamento)\b/iu.test(t.view))return[];if(r(t.view).nodes.some(n=>!t.blocked(n.start,n.end)&&v2222TalkProjectOwner(e.slice(n.start,n.end))))return[];const n=t.nodes.filter(e=>v2221LayoutOutside(t,e.start,e.end));const o=n.find(t=>{const n=i(v2222CommentView(e.slice(t.start,t.end)));return n&&Ye(n.parts[0])&&v2222TalkLoose(e,t)}),a=v2221LayoutNewline(e);if(o)return[v2221LayoutEdit(o.end,o.end,a+"\u007b\u007bMarca de projeto|?}}",'v2222-article-talk-empty-project-header',1,{articleTalkOnly:true,existingHeaderPreserved:true,noInferredAssessment:true})];return[v2221LayoutEdit(0,0,"\u007b\u007bPD}}"+a+"\u007b\u007bMarca de projeto|?}}"+(e?a:''),'v2222-article-talk-empty-project-header',2,{articleTalkOnly:true,noInferredAssessment:true,conversationUntouched:true})]}function v2222TalkArticleHeaderPlan(e,cfg={}){return v2222Plan(e,'article-talk-header',v2222TalkArticleHeaderEdits,cfg)}function v2222TalkArticleHeaderProof(e,t,n,cfg={}){return v2222PlanProof(e,t,n,cfg,v2222TalkArticleHeaderPlan)}function v2222TalkLoose(e,t){const n=v2222CommentView(e);return v2221LayoutLoose(n,t,v2221LayoutContext(n))}function v2222TalkParts(e){if(!v2221LayoutHeader(v2222CommentView(e)))return null;const t=v(e.slice(2,-2));if(!t)return null;const n=[];let o=1;for(let e=1;e<t.length;e++){const i=t[e],a=v2222CommentView(i.text),s=r(et(a)).nodes;let l=-1;for(let e=0;e<a.length;e++)if(a[e]==='='&&!s.some(t=>t.start<=e&&e<t.end)){l=e;break}const c=l<0?String(o++):a.slice(0,l).trim();if(!c||/[{}\[\]<>|\r\n]/.test(c))return null;n.push({key:c,value:l<0?i.text:i.text.slice(l+1),part:i.text,positional:l<0})}return{header:t[0].text,fields:n}}function v2222TalkOldReviewDate(e){const t=/^(\d{4})(\d{2})(\d{2})$/.exec(v2222CommentView(e).trim());if(!t)return false;const n=Number(t[1]),r=Number(t[2]),o=Number(t[3]),i=new Date(Date.UTC(n,r-1,o));return n>=1e3&&n<2021&&i.getUTCFullYear()===n&&i.getUTCMonth()===r-1&&i.getUTCDate()===o}
const v22391ProjectNames = new Set(["24 Horas","30 Rock","ABBA","AC/DC","Abecásia","Abelhas","Academia Brasileira de Letras","Acre","Activision Blizzard","Adele","Afeganistão","Agropecuária","Al-Andalus","Al-Andaluz","Alabama","Alagoas","Alandalus","Alasca","Alaska","Albânia","Alemanha","Alemanha Nazi","Alemanha Nazista","Alemanha nazista","Algarve","Alicia Keys","Amapá","Amazonas","Amazônia","American Horror Story","América","América Central","América Latina","América do Norte","América do Sul","Anarquia","Anastacia","Anatomia","Andebol","Andorra","Andrelândia","Anelídeos","Anfíbios e répteis","Anglicanismo","Angola","Angra dos Reis","Anime e Mangá","Anitta","Antigo Egito","Antropologia","Antártica","Antártida","Antígua e Barbuda","Apiologia","Apple","Apple Inc.","Aquarismo","Aquidauana","Aracnídeos","Arara (Paraíba)","Araripina","Archie Comics","Argentina","Argélia","Ariana Grande","Arizona","Arkansas","Armas","Armênia","Arquitectura e urbanismo","Artsaque","Arábia Saudita","As Crônicas de Nárnia","Assassin's Creed","Assu","Asteca","Astecas","Astrologia","Atlas","Atletismo","Atlético Mineiro","Austin Mahone","Austrália","Austrália Meridional","Austrália Ocidental","Avaí","Avril Lavigne","Ayrton Senna","Azerbaijão","Açores","BBC","Badmínton","Bahai","Bahamas","Bahia","Bahrain","Bahrein","Banda Desenhada","Bangladesh","Barbados","Barein","Basquete","Basquetebol","Bebidas","Bee Gees","Beisebol","Bejeweled","Belarus","Belize","Belo Horizonte","Belém","Benim","Benin","Bermudas","Beyoncé","Bielorrússia","Billie Eilish","Biologia Celular","Blues","Boa Vista-RR","Bob Dylan","Bolívia","Bonito","Botswana","Brasil","Brasília","Bretanha","Brinquedos","Britney Spears","Brunei","Bruno Mars","Bulgária","Burquina Fasso","Burundi","Butão","Bélgica","Bíblia Sagrada","Bósnia e Herzegovina","COVID-19","CSI","CSI: Crime Scene Investigation","Cabo Verde","Califórnia","Call of Duty","Calvinismo","Camarões","Camboja","Caminhões","Campinas","Campo Grande","Canada","Canadá","Caninos","Canárias","Capitalismo","Carolina do Norte","Carolina do Sul","Carros","Cartoon Network","Caruaru","Cascavel","Catalunha","Catar","Caxemira","Cazaquistão","Ceará","Cerveja","Chade","Checoslováquia","Chile","China","Chipre","Chipre do Norte","Christina Aguilera","Chéquia","Cibercultura","Ciclismo","Ciclones tropicais","Cidade de São Paulo","Cidade do Rio de Janeiro","Cinemática","Ciências da Terra","Ciências naturais","Clube Atlético Mineiro","Coldplay","Coleopterologia","Colorado","Colômbia","Comores","Complexo do Pantanal","Comunicação","Comunismo","Concursos de beleza","Confucianismo","Confucionismo","Connecticut","Conservadorismo","Copa do Mundo","Corea","Coreia","Coreia do Norte","Coreia do Sul","Cores","Corinthians","Cornualha","Coronel Fabriciano","Corumbá","Corumbá-Ladário","Cosmologia","Costa Rica","Costa do Marfim","Crash Bandicoot","Crepúsculo","Crimeia","Criptografia","Cristianismo","Cristianismo evangélico","Croácia","Crustáceos","Cruzadas","Cuba","Cuiabá e Várzea Grande","Cuiabá-Várzea Grande","Curdistão","Curitiba","Cáucaso","DC Comics","Dakota do Norte","Dakota do Sul","David Guetta","Delaware","Demografia","Desambiguação","Desenvolvimento sustentável","Design","Dev","Dinamarca","Direitos Animais","Direitos dos Animais","Direitos dos animais","Discriminação","Disney","Distrito Federal (Brasil)","Diáspora africana","Djibuti","Doctor Who","Dominica","Dourados","Doutrina Espírita","Drogas","Década de 2020","Economia e negócios","Edm","Egito","Egito Antigo","El Salvador","Electronic Arts","Electrônica","Elvis Presley","Eminem","Emirados Árabes Unidos","Enfermagem","Engenharia","Entomologia","Equador","Erechim","Eritreia","Escotismo","Escravidão","Escultura","Escócia","Esgrima","Eslováquia","Eslovénia","Espanha","Esperanto","Espiritismo","Espiritualidade","Espírito Santo","Espírito Santo (estado)","Essuatíni","Estados Federados da Micronésia","Estados Unidos","Estados extintos","Estrelas","Estónia","Etiópia","Europa","Eurovisão","Evanescence","Exploração Espacial","Exploração espacial","Extinção","FC","Fallout","Farmácia","Fauna de Portugal","Felinos","Feriados","Ferrovipédia","Festival Eurovisão da Canção","Ficção científica","Fiji","Filatelia","Filipinas","Filosofia da ciência","Filósofos","Final Fantasy","Finlândia","Fisioterapia","Flora de Portugal","Flórida","Forza","Forças Armadas","Fotografia","França","Fungos","Futebol americano","Fé Bahá'í","Fé bahá'í","Fórmula 1","Fórmula Um","Gabão","Galiza","Gana","Gatos","Gears of War","Genocídio na Faixa de Gaza","Geologia","Geometria","Geopolítica","Geórgia","Geórgia (Estados Unidos)","Ghost","Gibraltar","Goa","Goiana","Goiás","Goiânia","Golfe","Google","Governador Valadares","Grammy Award","Gramática","Granada","Grand Theft Auto","Grande Porto","Green Day","Gronelândia","Grécia","Grécia Antiga","Grécia antiga","Grêmio FBPA","Guam","Guatemala","Guerra","Guerra Fria","Guerras Médicas","Guiana","Guiné","Guiné Equatorial","Guiné-Bissau","Guitarra","Gâmbia","HQ","Haiti","Halo","Harry Potter","Havaí","Hawaii","Heavy Metal","Heavy metal","Heráldica","Hinduísmo","Hip-hop","História","História da Europa","História da ciência","História de Portugal","História do Brasil","Honduras","Hong Kong","Humor","Hungria","Hóquei de gelo","Hóquei no gelo","Ibo","Idade Antiga","Idade Média","Idade antiga","Idaho","Igbo","Igreja Adventista do Sétimo Dia","Ilhabela","Ilhas","Ilhas Falkland","Ilhas Fiji","Ilhas Malvinas","Ilhas Marshall","Ilhas Molucas","Ilhas Salomão","Illinois","Imprensa","Império Bizantino","Império Otomano","Incas","Indiana","Indonésia","Infraestruras da Região do Norte de Portugal","Inglaterra","Insetos","Instituto Sou da Paz","Inteligência artificial","Iorubá","Iorubás","Iowa","Ipatinga","Iraque","Irlanda","Irlanda do Norte","Iron Maiden","Irão","Islândia","Islão","Israel","Itaquaquecetuba","Itália","Iugoslávia","Iémen","J-music","J. K. Rowling","Jamaica","Japão","Jennifer Lopez","Jessie J","Ji-Paraná","Jimi Hendrix","Jogos Olímpicos","Jogos Olímpicos da Juventude","Jogos Vorazes","Jogos eletrónicos","Jordânia","Jornalismo","João Pessoa","Just Dance","Justin Bieber","Justin Timberlake","Jão","Kansas","Kardecismo","Katy Perry","Ke$ha","Kelly Clarkson","Kelly Rowland","Kentucky","Kesha","Kiribati","Kiss","Kosovo","Kuwait","Kylie Minogue","LGBT","Lady Gaga","Lana Del Rey","Laos","Latim","Led Zeppelin","Leona Lewis","Lepidopterologia","Lesoto","Letónia","Lexa","Liberalismo","Libertarianismo","Libertarismo","Libéria","Liechtenstein","Lingüística","Lingüístico","Linkin Park","Linux","Lisboa","Listas","Lituânia","Londres","Lost","Lua","Luisiana","Luteranismo","Luxemburgo","Líbano","Líbia","MMA","MMO","Macapá","Macau","Macedónia","Macedónia do Norte","Maceió","Madagáscar","Madeira","Madonna","Maias","Maine","Malawi","Maldivas","Mali","Malta","Malásia","Mammalia","Manaus","Marabá","Maranhão","Mariah Carey","Marina Sena","Marinha","Marinha do Brasil","Maroon 5","Marrocos","Marselha","Marvel","Marvel Comics","Marxismo","Maryland","María la del Barrio","Massachusetts","Mato Grosso","Mato Grosso do Sul","Mauritânia","Maurícia","Maurício","Maçonaria","Melanie Martinez","Mercosul","Mesopotâmia","Metalurgia","Meteorologia","Metropolitanos do Mundo","Mianmar","Michael Jackson","Michigan","Micologia","Microbiologia","Micronésia","Microsoft","Miley Cyrus","Minas Gerais","Minecraft","Minnesota","Miranda Cosgrove","Miranda do Douro","Mississippi","Missouri","Mitologia greco-romana","Mitologia nórdica","Moda","Modelismo","Mogi das Cruzes","Moldávia","Moluscos","Monarquia","Monarquia de Espanha","Mongólia","Montana","Montenegro","Monumentos de Portugal","Moscou","Moscovo","Mossoró","Motociclismo","Moçambique","Mulheres a vermelho","Municípios de Portugal","Museu Nacional","Museu Paulista","Myanmar","Mário","México","Mónaco","Música Clássica","Música Erudita","Música Portuguesa","Música alternativa","Música clássica","Música do Japão","Música eletrônica","Música erudita","Música pop","Nagorno-Karabakh","Namíbia","Naruto","Natal","Natal (Rio Grande do Norte)","Natal (cidade)","Natasha Bedingfield","Natação","Nauru","Naval","Navarra","Naviraí","Nebraska","Negócios e Economia","Negócios e economia","Nelly Furtado","Nepal","Nevada","Nicarágua","Nickelodeon","Nigéria","Nintendo","Niterói","Niue","Nobel","Nordeste","Noruega","Nova Andradina","Nova Gales do Sul","Nova Guiné","Nova Hampshire","Nova Iorque","Nova Iorque (estado)","Nova Jersey","Nova Jérsia","Nova York","Nova Zelândia","Novo México","Numismática","Nárnia","Náutico","Níger","ONU","OTAN","Oceania","Oceanos","Ocultismo","Odontologia","Of Monsters and Men","Ohio","Oklahoma","Olimpíadas","Omã","One Direction","Oriente Médio","Ortodoxia","Os Instrumentos Mortais","Ossétia do Sul","P!nk","Palau","Paleontologia","Palestina","Palmeiras","Panamá","Pantanal","Papua-Nova Guiné","Paquistão","Paraguai","Paramore","Paranaíba","Paraná","Paraíba","Paris","Pará","Patinação artística no gelo","Patrimonio historico-cultural","Patrimônio Cultural","Patrimônio cultural","Pau dos Ferros","Paulínia","País Basco","País de Gales","Países Baixos","PeE","Pennsylvania","Pensilvânia","Pentecostalismo","Percy Jackson","Pernambuco","Peru","Piauí","Pink","Pink Floyd","Pixie Lott","Playstation","Poesia","Polícia","Polónia","Ponta Porã","Porto Alegre","Porto Rico","Porto Velho","Portugal","Potter","Primeira Guerra Mundial","Probabilidade","Probabilidade e estatística","Programa Espacial Brasileiro","Psiquiatria","Punk","Punk rock","Quebec","Queen","Queensland","Quirguistão","Quiribáti","Quénia","R&B","RBD","RPG","Racionais MC's","Realeza e nobreza","Região Autónoma da Madeira","Região Centro-Oeste do Brasil","Região Norte do Brasil","Região Sudeste do Brasil","Região Sul do Brasil","Reino Unido","República Centro-Africana","República Democrática do Congo","República Dominicana","República Popular da China","República Turca de Chipre do Norte","República da China","República da Macedónia do Norte","República da Macedônia do Norte","República do Congo","Reunião","Revolução dos Cravos","Rhode Island","Rihanna","Rio Grande do Norte","Rio Grande do Sul","Rio de Janeiro","Rio de Janeiro (cidade)","Rio de Janeiro (estado)","Robótica","Rodésia","Roma Antiga","Romênia","Rondônia","Roraima","Rouge","Ruanda","Rugby","Rússia","SIC","Saara Ocidental","Sacro Império Romano-Germânico","Salvador","Samba","Samoa","San Marino","Santa Catarina","Santa Lúcia","Santa Maria","Santa Maria (Rio Grande do Sul)","Santa Maria da Boca do Monte","Santos dos Últimos Dias","Santos ortodoxos","Scorpions","Sega","Segunda Guerra Mundial","Segurança Pública","Seicheles","Selena Gomez","Senegal","Sergipe","Serra Leoa","Sexualidade","Seychelles","Shakira","Shawn Mendes","Simpsons","Singapura","Sinop e Sorriso","Sistema Solar","Socialismo","Software Livre","Software livre","Somália","Soure","Sri Lanka","Star Wars","StarCraft","Stephenie Meyer","Studio Ghibli","Sudão","Sudão do Sul","Surdos","Surfe","Suriname","Suzanne Collins","Suécia","Suíça","São Cristóvão e Neves","São Cristóvão e Nevis","São Marinho","São Mateus (Espírito Santo)","São Miguel (Rio Grande do Norte)","São Paulo","São Paulo (cidade)","São Paulo (estado)","São Paulo Futebol Clube","São Tomé e Príncipe","São Vicente e Granadinas","Sérvia","Síria","TI","TVI","Tailândia","Taiwan","Tajiquistão","Take-Two Interactive","Tanzânia","Tasmânia","Taylor Swift","Tchecoslováquia","Tecnologia","Tecnologia da informação","Tecnologia e ciências aplicadas","Tecnologias de informação","Televisão/Cartoon Network","Templos ortodoxos","Tennessee","Teologia","Teoria da História","Teoria da história","Teresópolis","Terra","Terra-Média","Terra-média","Território do Norte","Texas","The Beatles","The Hunger Games","The Office","The Simpsons","The Sims","The Walking Dead","Tibete","Timor-Leste","Timóteo","Tina Fey","Tocantins","Togo","Tolkien","Tonga","Tornados","Traduções da Bíblia","Transnístria","Trens","Trindade e Tobago","Trovadores","Três Lagoas","Três Pontas","Tunísia","Turcomenistão","Turismo","Turquemenistão","Turquia","Tuvalu","Twilight","Ténis","Tóquio","U2","UK","URSS","Ubisoft","Ucrânia","Ufologia","Uganda","União Europeia","União Soviética","União São João","Uruguai","Utah","Uzbequistão","Vale do Aço","Vanuatu","Vaticano","Venezuela","Vermont","Vexilologia","Video games","Videogames","Vietname","Virgínia","Virgínia Ocidental","Virologia","Vulcões","WP Offline","WWE","Wallis e Futuna","Wanessa","Wanessa Camargo","Warcraft","Washington (estado)","Washington, D.C.","Wicca","Wikipédia","Wikipédia Offline","Wisconsin","Wrestling","Wrestling profissional","Wyoming","Xbox","Yoruba","ZeniMax Media","Zimbabwe","Zoologia","Zâmbia","administração","aeroportos do Brasil","alimentos","ambiente","anarquismo","anfíbios","animangá","animação","anos","antivandalismo","arqueologia","arquitetos","arquitetura","arquitetura de Portugal","arte","artes marciais","artrópodes","asteróide","astronomia","atores do Brasil","automobilismo","aves","aviação","bactérias","bairros do Brasil","bandas","biografias","biologia","bioquímica","bossa nova","botânica","budismo","canções","capitais","carnaval","catolicismo","ceticismo científico","cidades","cidades da Espanha","cidades do Brasil","cidades do Paquistão","cidades dos Estados Unidos","cientistas","cinema","ciência","ciência da computação","ciências sociais","coleópteros","cultura","cultura da Internet","cães","dança","digressões","dinossauros","direito","direitos animais","direitos humanos","discografias","dramaturgia","ecologia","economia","educação","eleição","eletrônica","empresas","energia","entretenimento","enxadrismo","escolares e universitários","esporte","estatística","eventos multi-esportivos","evolução","feminismo","filosofia","futebol","futebol na Noruega","fármacos","física","galáxia","genética","geografia","ginástica","gospel","handebol","hidrografia","hip hop","história militar","internet","invertebrados","jazz","jogos eletrônicos","judaísmo","linguística","literatura","localidades de Portugal","lusofonia","línguas","lógica","magnetismo animal","mamíferos","matemática","medicina","metal","mitologia","mulheres","música","música portuguesa","património Mundial da UNESCO","património de Portugal","países","peixes","pintura","plantas","pokémon","política","políticos","pornografia","povos nativos do Brasil","primatas","psicologia","química","relações internacionais","religião","rock","rádio","répteis","santos","saúde","skate","sociedade","sociobiologia","sociologia","subdivisões do Brasil","série de televisão","teatro","telenovela","televisão","transporte","tênis","urbanismo","vinho","voleibol","vírus","África","África do Sul","Água","Ásia","Áustria","Áustria-Hungria","Índia","Óregon","álbuns","árvore da vida"]);
const v22391ProjectAliases = {"Animais":"Zoologia","Animanga":"animangá","Arménia":"Armênia","Arquitetura e Urbanismo":"arquitetura","Arquitetura e urbanismo":"arquitetura","Artes":"arte","Astronáutica":"Exploração espacial","Austria":"Áustria","BD":"Banda Desenhada","Banda desenhada":"Banda Desenhada","Barém":"Bahrein","Beyoncé Knowles":"Beyoncé","Burkina Faso":"Burquina Fasso","Bíblia":"Bíblia Sagrada","Ciência da Computação":"ciência da computação","Ciências":"ciência","Computação":"ciência da computação","Conteúdo/Listas":"Listas","Crime":"direito","Cultura da internet":"cultura da Internet","Distrito Federal":"Distrito Federal (Brasil)","Djibouti":"Djibuti","EUA":"Estados Unidos","Egiptologia":"Antigo Egito","Escritora":"literatura","Eslovênia":"Eslovénia","Estados Unidos da América":"Estados Unidos","Estudos LGBT":"LGBT","Estônia":"Estónia","Eventos multidesportivos":"eventos multi-esportivos","Eventos multiesportivos":"eventos multi-esportivos","Forças  Armadas":"Forças Armadas","Forças armadas":"Forças Armadas","Geografia":"geografia","Hip Hop":"hip hop","História e sociedade":"História","História europeia":"História da Europa","Igreja Anglicana":"Anglicanismo","Igreja Católica":"catolicismo","Igreja Ortodoxa":"Ortodoxia","Irã":"Irão","Islamismo":"Islão","Islã":"Islão","Iêmen":"Iémen","Judaismo":"judaísmo","Macedônia do Norte":"Macedónia do Norte","Madagascar":"Madagáscar","Magnetismo animal":"magnetismo animal","Meio ambiente":"ambiente","Mônaco":"Mónaco","Música/Álbuns":"álbuns","Negócios":"Negócios e economia","Nordeste brasileiro":"Nordeste","Nordeste do Brasil":"Nordeste","Náutica":"Náutico","Os Santos dos Últimos Dias":"Santos dos Últimos Dias","Património Mundial":"património Mundial da UNESCO","Património Mundial da UNESCO/Marca":"património Mundial da UNESCO","Patrimônio Mundial":"património Mundial da UNESCO","Pessoas":"biografias","Polônia":"Polónia","Povos indígenas do Brasil":"povos nativos do Brasil","Qatar":"Catar","Quênia":"Quénia","Rap":"hip hop","Realeza e Nobreza":"Realeza e nobreza","Região Nordeste":"Nordeste","Região Nordeste do Brasil":"Nordeste","Relações Internacionais":"relações internacionais","República Checa":"Chéquia","República Tcheca":"Chéquia","República da Macedónia":"Macedónia do Norte","República da Macedônia":"Macedónia do Norte","Rick Riordan":"Percy Jackson","Role-playing game":"RPG","Roménia":"Romênia","Suazilândia":"Essuatíni","Séries  de televisão":"série de televisão","Séries de televisão":"série de televisão","Tadjiquistão":"Tajiquistão","Tchéquia":"Chéquia","Tecnologias da informação":"Tecnologias de informação","Transportes":"transporte","Trinidad e Tobago":"Trindade e Tobago","Usbequistão":"Uzbequistão","Vietnam":"Vietname","Vietnã":"Vietname","Wikipedia:Projetos/Cinema":"cinema","Xadrez":"enxadrismo","anime":"animangá","biografia":"biografias","capital":"capitais","cidade":"cidades","cidade dos EUA":"cidades dos Estados Unidos","cidades dos EUA":"cidades dos Estados Unidos","culinária":"alimentos","desporto":"esporte","desportos":"esporte","eleições":"eleição","empresa":"empresas","escolas de samba":"carnaval","esportes":"esporte","ferrovia":"Ferrovipédia","filme":"cinema","games":"jogos eletrônicos","gastronomia":"alimentos","história":"História","história e sociedade":"História","holanda":"Países Baixos","info":"ciência da computação","informática":"ciência da computação","jogos":"jogos eletrônicos","letônia":"Letónia","livros":"literatura","manga":"animangá","mangá":"animangá","memes":"cultura da Internet","metros do Mundo":"Metropolitanos do Mundo","mulher":"mulheres","país":"países","político":"políticos","quadrinhos":"Banda Desenhada","sériesTV":"série de televisão","telenovelas":"telenovela","Álbum":"álbuns","Árvore da Vida":"árvore da vida","índios do Brasil":"povos nativos do Brasil"};
const v22391ForeignProjectNames = Object.freeze({
    deportes: 'Esporte',
    deportos: 'Esporte',
    'ciencia da computacao': 'Ciência da computação',
});

function v22391ProjectSpelling(value) {
    return value.normalize('NFC').replace(/_/g, ' ').trim().replace(/[ \t]+/g, ' ').toLocaleLowerCase('pt');
}

// Match the two case attempts made by the native assessment module. A common
// target page is insufficient because separate marks can share that page.
function v22391ProjectTarget(value) {
    const original = value.normalize('NFC').trim();
    if (!original) return null;
    const spelling = v22391ProjectSpelling(original);
    const name = Object.hasOwn(v22391ForeignProjectNames, spelling)
        ? v22391ForeignProjectNames[spelling] : original;
    const [head, ...tail] = name;
    const rest = tail.join('');
    for (const first of [head.toLocaleLowerCase('pt'), head.toLocaleUpperCase('pt')]) {
        const native = first + rest;
        if (Object.hasOwn(v22391ProjectAliases, native)) return v22391ProjectAliases[native];
        if (v22391ProjectNames.has(native)) return native;
    }
    return null;
}

function v22391ProjectKey(value) {
    const target = v22391ProjectTarget(value);
    return target === null ? 'literal:' + value.normalize('NFC').trim() : 'native:' + target;
}

function v22391ProjectName(value) {
    return value && !/^[?\d]+$/.test(value) && !/[{}\[\]<>|#:=\r\n]/.test(value);
}

function v22391ProjectRegistered(value) {
    return v22391ProjectTarget(value) !== null;
}

function v22391ProjectSlotRepair(raw) {
    const unchanged = { raw, count: 0, blocked: false };
    const parsed = v2222TalkParts(raw);
    if (!parsed || parsed.fields.length > 256) return unchanged;
    const fields = parsed.fields;
    const numeric = fields.filter(field => /^\d+$/.test(field.key));
    const first = numeric.find(field => field.key === '1');
    if (!first) return unchanged;
    const literal = field => field && v2222CommentView(field.value).trim();
    const leading = literal(first);
    const shifted = v22391ProjectName(leading) && v22391ProjectRegistered(leading);
    const opaque = shifted ? { ...unchanged, blocked: true } : unchanged;
    if ((!shifted && leading !== '?') || numeric.length < 2 || numeric.some(field => !field.positional) ||
        fields.some(field => field.key === 'qualidade')) return opaque;

    const skipped = new Set();
    for (let index = shifted ? 0 : 1; index < numeric.length;) {
        const field = numeric[index];
        const name = literal(field);
        if (index && name === '?' && !skipped.size && !field.part.includes('<!--') &&
            (index === numeric.length - 1 ? shifted : v22391ProjectRegistered(literal(numeric[index + 1])))) {
            skipped.add(field);
            index++;
            continue;
        }
        const importance = literal(numeric[index + 1]);
        if (!v22391ProjectName(name) || importance === undefined || !/^[?1-4]?$/.test(importance)) return opaque;
        index += 2;
    }
    if (!shifted && !skipped.size) return unchanged;
    return {
        raw: "\u007b\u007b" + parsed.header + (shifted ? '|?' : '') +
            fields.filter(field => !skipped.has(field)).map(field => '|' + field.part).join('') + '}}',
        count: Number(shifted) + skipped.size,
        blocked: false,
    };
}

function v22391ProjectDisplay(value) {
    const spelling = v22391ProjectSpelling(value);
    return Object.hasOwn(v22391ForeignProjectNames, spelling) ? v22391ForeignProjectNames[spelling] : value;
}

function v22391ProjectPut(map, project) {
    const key = v22391ProjectKey(project.name);
    const current = map.get(key);
    if (current && current.rating !== '?' && project.rating !== '?' && current.rating !== project.rating) return false;
    if (!current) map.set(key, { ...project, name: v22391ProjectDisplay(project.name) });
    else if (current.rating === '?' && project.rating !== '?') map.set(key, { ...current, rating: project.rating });
    return true;
}

function v2222TalkProjectPrerequisite(e){if(!v2221LayoutNamed(e,['Marca de projeto','Marca de projecto']))return{raw:e,count:0};const recovery=v22391ProjectSlotRepair(e);if(recovery.blocked)return recovery;e=recovery.raw;const t=v2222TalkParts(e);if(!t)return{raw:e,count:0};const n=t.fields.some(e=>e.key==='bot'),r=t.fields.filter(e=>e.key==='bot'||e.key==='rev'&&(n||v2222TalkOldReviewDate(e.value)));if(!r.length)return recovery;const comments=e=>[...e.matchAll(/<!--[\s\S]*?-->/g)].map(e=>e[0]).join(''),o=[];let i='',a=0;for(const e of t.fields){if(r.includes(e)){const t=comments(e.part);if(o.length)o.at(-1).value+=t;else i+=t;continue}const t=e.positional?'':comments(e.part.slice(0,e.part.length-e.value.length)),s=n&&['1','qualidade'].includes(e.key);let l=s?'?'+comments(e.value):e.value;if(s&&v2222CommentView(e.value).trim()!=='?')a++;l=i+t+l;i='';o.push({...e,value:l})}if(n&&!o.some(e=>['1','qualidade'].includes(e.key)))o.push({key:'1',value:i+'?'});else if(i&&o.length)o.at(-1).value+=i;const s="\u007b\u007b"+v2222TalkProjectDisplayName({raw:e})+o.map(e=>'|'+e.key+'='+e.value).join('')+'}}',l=comments(e),c=comments(s);if(l!==c)return{raw:e,count:0};return{raw:s,count:r.length+a+recovery.count}}function v2222TalkRevision(e,t,n){const r=e.trim();if(/^[1-9]\d*$/.test(r))return r;const o=/^\[(https:\/\/[^\s\[\]]+)(?:[ \t]+([^\[\]\r\n]+))?\]$/.exec(r);if(o){try{const e=new URL(o[1]),r=e.searchParams.get('oldid'),i=e.searchParams.get('title');if(e.hostname!==t+'.wikipedia.org'||e.pathname!=='/w/index.php'||e.username||e.password||!r||!/^[1-9]\d*$/.test(r)||new Set(e.searchParams.keys()).size!==[...e.searchParams.keys()].length||[...e.searchParams.keys()].some(e=>!['title','oldid'].includes(e))||i&&i.replace(/_/g,' ')!==n.replace(/_/g,' ')||o[2]&&/^[1-9]\d*$/.test(o[2])&&o[2]!==r)return null;return r}catch{return null}}const i=/^\[\[:([a-z][a-z0-9-]{1,19}):Special:PermaLink\/([1-9]\d*)(#[^\[\]{}<>|\r\n]+)?(?:\|([1-9]\d*))?\]\]$/i.exec(r);if(!i||i[1]!==t||i[4]&&i[4]!==i[2])return null;const a=n.includes('#')?'#'+n.split('#').slice(1).join('#'):'';if((i[3]||'')!==a)return null;return i[2]}function v2222TalkLegacyProject(e){if(!v2221LayoutNamed(e,['Wikipédia:Projetos/Subdivisões do Brasil/Artigo membro','Wikipedia:Projetos/Subdivisões do Brasil/Artigo membro']))return e;const t=v2222TalkParts(e);if(!t||t.fields.some(e=>!['qualidade','importância','rev'].includes(e.key)||/[{}<>\r\n]/.test(e.value))||new Set(t.fields.map(e=>e.key)).size!==t.fields.length)return e;const n=new Map(t.fields.map(e=>[e.key,e.value.trim()]));if(!/^[?1-5]?$/.test(n.get('qualidade')||'')||!/^[?1-4]?$/.test(n.get('importância')||''))return e;const r="\u007b\u007bMarca de projeto|"+(n.get('qualidade')||'?')+'|Subdivisões do Brasil|'+(n.get('importância')||'?')+(n.has('rev')?'|rev='+n.get('rev'):'')+'}}';return v2222TalkProjectPrerequisite(r).raw}function v2222TalkTranslation(e){if(!v2221LayoutNamed(v2222CommentView(e),['Traduzido','Tradução']))return e;const t=v2222TalkParts(e);if(!t)return e;const n=t.fields,r=new Set;if(n.some(e=>r.has(e.key)||!r.add(e.key)))return e;const comments=e=>[...e.matchAll(/<!--[\s\S]*?-->/g)].map(e=>e[0]),clean=e=>v2222CommentView(e).trim(),o=new Map(n.map(e=>[e.key,e.value]));const take=e=>{const t=e.filter(e=>o.has(e)).map(e=>clean(o.get(e)));return new Set(t.filter(Boolean)).size>1?null:t.find(Boolean)||''};let i=take(['cód_idioma']),a=take(['página','texto','Texto']);if(i===null||a===null)return e;const s=clean(o.get('1')||''),l=clean(o.get('2')||'');let c=[];if(s&&/^[a-z][a-z0-9-]{1,19}$/.test(s)&&l){if(i&&i!==s||a&&a!==l)return e;i=i||s;a=a||l;c.push('1','2')}else if(s&&!l&&!a&&!/^(?:V|NV|SEM|NT)$/.test(s)){a=s;c.push('1')}const u=/^([a-z][a-z0-9-]{1,19}):([^{}<>\r\n]+)$/.exec(a||'');if(u){if(i&&i!==u[1])return e;i=i||u[1];a=u[2]}if(!/^[a-z][a-z0-9-]{1,19}$/.test(i)||!a||/[{}<>\r\n]/.test(a))return e;const f=['oldid original','oldid_original'],d=f.filter(e=>o.has(e)).map(e=>v2222TalkRevision(clean(o.get(e)),i,a));if(d.some(e=>!e)||new Set(d).size>1)return e;if(d.length){const t=take(['oldid']);if(t&&t!==d[0])return e;o.set('oldid',d[0]);c.push(...f)}const v=['3','fontes','Fontes'],p=take(v);if(p===null)return e;const m=n.filter(e=>e.positional&&!c.includes(e.key)&&/^(?:V|NV|SEM|NT)$/.test(clean(e.value)));if(m.length===1){const t=clean(m[0].value);if(p&&p!==t)return e;o.set('fontes',t);c.push(m[0].key)}const g=[];for(const e of['página','texto','Texto','cód_idioma',...c]){if(o.has(e))g.push(...comments(o.get(e)));o.delete(e)}const h=[];for(const[t,n]of o){if(f.includes(t))continue;const r=v2222CommentView(n);if(/[\r\n]/.test(r.trim())||/[{}]/.test(r))return e;h.push('|'+t+'='+n.trim())}const y="\u007b\u007bTraduzido|página="+a+'|cód_idioma='+i+h.join('')+g.join('')+'}}';const b=[...e.matchAll(/<!--[\s\S]*?-->/g)].map(e=>e[0]),C=[...y.matchAll(/<!--[\s\S]*?-->/g)].map(e=>e[0]);if(b.length!==C.length||b.some((e,t)=>e!==C[t]))return e;return y}function v2222TalkEdits(e,cfg={}){if(!v2221LayoutScope(e,cfg,true)||cfg.auxiliaryTemplates===false||!cfg.discussionPage&&!(Number.isInteger(cfg.namespaceNumber)&&cfg.namespaceNumber%2===1))return[];const t=v2221LayoutContext(e),n=[];for(const r of t.nodes){if(!v2222TalkLoose(e,r))continue;const t=e.slice(r.start,r.end),o=v2222TalkLegacyProject(t),i=v2221LayoutTalkKind(v2222CommentView(o));let a=o,s=Number(o!==t);if(i==='projects'){const e=v2222TalkProjectPrerequisite(o);a=e.raw;s+=e.count}else if(i==='translation')a=v2222TalkTranslation(t);if(a!==t)n.push(v2221LayoutEdit(r.start,r.end,a,'v2222-talk-native-argument-repair',Math.max(1,s),{nativeOwner:i,conversationUntouched:true}))}return n}function v2222TalkPlan(e,cfg={}){return v2222Plan(e,'talk',v2222TalkEdits,cfg)}function v2222TalkProof(e,t,n,cfg={}){return v2222PlanProof(e,t,n,cfg,v2222TalkPlan)}const zr={rows:[],maximumEntries:8,maximumBytes:16777216};function v2222TalkSummaryState(e,cfg={}){const t={calls:[],signatures:{PD:[],'Marca de projeto':[],Traduzido:[]},order:[]};if(typeof e!=='string')return t;const n=v2221LayoutContext(e);for(const r of n.nodes){if(!v2222TalkLoose(e,r))continue;const n=e.slice(r.start,r.end),o=v2222TalkFamily(n,cfg);if(!o)continue;t.calls.push({family:o,raw:n,start:r.start,end:r.end});t.signatures[o].push(n);t.order.push(o)}return t}function v2222DiscussionSummary(e,t,cfg={}){if(typeof e!=='string'||typeof t!=='string')return'';const n=v2222TalkSummaryState(e,cfg),r=v2222TalkSummaryState(t,cfg),o=['PD','Marca de projeto','Traduzido'],i=new Set;for(const e of o)if(JSON.stringify(n.signatures[e])!==JSON.stringify(r.signatures[e]))i.add(e);for(let e=0;e<o.length;e++)for(let t=e+1;t<o.length;t++){const a=o[e],s=o[t];if(n.signatures[a].length!==1||n.signatures[s].length!==1||r.signatures[a].length!==1||r.signatures[s].length!==1)continue;if(n.order.indexOf(a)<n.order.indexOf(s)!==r.order.indexOf(a)<r.order.indexOf(s)){i.add(a);i.add(s)}}const outsideHeader=(e,t,n)=>{let r=e.slice(0,n.start);for(const e of t.calls.filter(e=>e.end<=n.start).reverse())r=r.slice(0,e.start)+r.slice(e.end);return/^\s*={1,6}[^\r\n]*=/m.test(et(r))};for(const a of o){const o=n.calls.filter(e=>e.family===a),s=r.calls.filter(e=>e.family===a);if(o.length===1&&s.length===1&&outsideHeader(e,n,o[0])!==outsideHeader(t,r,s[0]))i.add(a)}return o.filter(e=>i.has(e)).map(e=>"\u007b\u007b"+e+'}}').join('')}function v2222JournalLeaves(e,t,r,o=[],i=0){if(i>32||!e||typeof t!=='string'||typeof r!=='string')return null;if(t===r)return o;const a=e.steps;if(Array.isArray(a)&&a.length&&a.every(e=>typeof e.before==='string'&&typeof e.after==='string')){let e=t;for(const t of a){if(t.before!==e||!v2222JournalLeaves(t.plan||t,t.before,t.after,o,i+1))return null;e=t.after}return e===r?o:null}const s=e.edits;if(!Array.isArray(s)||!s.length)return null;if(s.some(e=>!Number.isSafeInteger(e.start)||!Number.isSafeInteger(e.end)||e.start<0||e.end<e.start||e.end>t.length||typeof e.text!=='string'||!Number.isSafeInteger(e.count??1)||(e.count??1)<0))return null;try{if(n(t,s)!==r)return null}catch{return null}o.push({before:t,after:r,edits:s.map(e=>({start:e.start,end:e.end,text:e.text,count:e.count??1,countExplicit:Number.isSafeInteger(e.count),kind:e.kind||e.ruleId||'source-repair'}))});return o}function v2222RememberOperations(e,t){if(typeof e!=='string'||typeof t?.text!=='string'||e===t.text)return;const n=v2222JournalLeaves(t,e,t.text);if(!n)return;const r=(e.length+t.text.length)*2+n.reduce((e,t)=>e+(t.before.length+t.after.length)*2+t.edits.reduce((e,t)=>e+t.text.length*2+128,0),0);if(r>zr.maximumBytes)return;const o={source:e,after:t.text,leaves:n,bytes:r};zr.rows.push(o);while(zr.rows.length>zr.maximumEntries||zr.rows.reduce((e,t)=>e+t.bytes,0)>zr.maximumBytes)zr.rows.shift()}function v2222JournalCount(e,t){const n=zr.rows.findLast(n=>n.source===e&&n.after===t);if(!n)return null;const r=[{start:0,end:e.length,origin:0,changed:false}],o=[];let i=e.length;for(const e of n.leaves){const t=e.edits.slice().sort((e,t)=>e.start-t.start||e.end-t.end);let n=-1;for(const e of t){if(e.start<n)return null;n=e.end}for(const e of t.slice().reverse()){const t=r.filter(t=>e.start===e.end?e.start>t.start&&e.start<t.end:e.start<t.end&&t.start<e.end);if(t.some(e=>e.changed))return null;let n;if(t.length){n=t[0].origin+e.start-t[0].start;if(t.some((e,n)=>n&&e.origin!==t[n-1].origin+t[n-1].end-t[n-1].start))return null}else{const t=r.find(t=>t.start>=e.start),o=r.findLast(t=>t.end<=e.start);if(t?.changed||o?.changed)return null;n=t?t.origin:o?o.origin+o.end-o.start:0}const a=e.text.length-(e.end-e.start),s=[];for(const t of r){if(t.end<=e.start)s.push(t);else if(t.start>=e.end)s.push({...t,start:t.start+a,end:t.end+a});else{if(t.start<e.start)s.push({...t,end:e.start});if(t.end>e.end)s.push({...t,start:e.start+e.text.length,end:t.end+a,origin:t.origin+e.end-t.start})}}if(e.text.length)s.push({start:e.start,end:e.start+e.text.length,origin:n,changed:true});s.sort((e,t)=>e.start-t.start);r.splice(0,r.length,...s);i+=a;if(e.count)o.push({kind:e.kind,count:e.count,sourceStart:n,sourceEnd:n+(e.end-e.start)})}}if(i!==t.length)return null;const a=o.reduce((e,t)=>e+t.count,0);return Number.isSafeInteger(a)?{count:a,exact:true,events:o,unit:'verified-independent-execution-operation'}:null}function v2222CountTalkState(e,cfg){const t=v2221LayoutContext(e),n=[];for(const r of t.nodes){if(!v2222TalkLoose(e,r))continue;const t=e.slice(r.start,r.end);let o=v2222TalkFamily(t,cfg);if(!o){const e=v2221LayoutTalkKind(t);if(e==='oka')o='OKA';else if(e==='advance')o='AvançarDiscussão';else if(e==='other')o='fusion:'+Xe(t)}if(o)n.push({family:o,raw:t,start:r.start,end:r.end,identity:null,id:n.length})}return{calls:n}}function v2222CountTalkProjection(e,t){let n='',r=0;const o=[];for(const i of t){n+=e.slice(r,i.start);o.push(n.length);i.bodyOffset=n.replace(/[ \t\r\n]/g,'').length;r=i.end}n+=e.slice(r);const i=[],a=[];let s=0;for(const e of n.matchAll(/[^ \t\r\n]+/g)){a.push({text:n.slice(s,e.index),touched:o.some(t=>s<=t&&t<=e.index)});i.push(e[0]);s=e.index+e[0].length}a.push({text:n.slice(s),touched:o.some(e=>s<=e&&e<=n.length)});return{text:n,words:i,gaps:a}}function v2222CountTalkLcs(e,t){const n=new Array(t.length+1).fill(0);for(const r of e){let e=0;for(let o=1;o<=t.length;o++){const i=n[o];n[o]=r===t[o-1]?e+1:Math.max(n[o],n[o-1]);e=i}}return n[t.length]}function v2222CountTalkTranslationIdentity(e){const t=v2222TalkParts(e);if(!t)return null;const n=new Map;for(const e of t.fields){const t=v2222CommentView(e.value).trim();if(n.has(e.key))return null;n.set(e.key,t)}const take=e=>{const t=e.filter(e=>n.has(e)).map(e=>n.get(e)).filter(Boolean);return new Set(t).size>1?null:t[0]||''};let r=take(['cód_idioma']),o=take(['página','texto','Texto']);if(r===null||o===null)return null;const i=n.get('1')||'',a=n.get('2')||'';if(i&&a&&/^[a-z][a-z0-9-]{1,19}$/.test(i)){if(r&&r!==i||o&&o!==a)return null;r=r||i;o=o||a}else if(i&&!a&&!o)o=i;const s=/^([a-z][a-z0-9-]{1,19}):(.+)$/.exec(o);if(s){if(r&&r!==s[1])return null;r=r||s[1];o=s[2]}if(!r||!o)return null;const l=take(['oldid','oldid original','oldid_original']);if(l===null)return null;const c=l?v2222TalkRevision(l,r,o):'';if(l&&!c)return null;let u=take(['fontes','Fontes','3']);if(u===null)return null;if(!u&&/^(?:V|NV|SEM|NT)$/.test(i))u=i;return JSON.stringify([r,o,c,n.get('data')||'',u])}function v2222CountTalkFields(e,t,n){const recovery=e.family==='Marca de projeto'?v22391ProjectSlotRepair(e.raw):{raw:e.raw,count:0};for(let index=0;index<recovery.count;index++)n('project-slot-repair',e);const r=v2222TalkParts(recovery.raw),o=v2222TalkParts(t.raw);if(!r||!o||r.fields.length>256||o.fields.length>256)return false;if(r.header!==o.header)n(r.header.trim()===o.header.trim()?'template-layout':'template-name',e);const i=o.fields.map((e,t)=>({...e,index:t,used:false})),a=[];for(const t of r.fields){const r=i.find(e=>!e.used&&e.key===t.key);if(!r){n('parameter-removal',e);continue}r.used=true;a.push(r.index);if(t.part!==r.part)n(t.value!==r.value?'parameter-value':'parameter-layout',e)}for(const e of i)if(!e.used)n('parameter-insertion',t);const s=a.slice().sort((e,t)=>e-t),l=a.length-v2222CountTalkLcs(a,s);for(let t=0;t<l;t++)n('parameter-order',e);return true}function v2222CountTalkMergeProjects(e,t,n){const r=[];for(const n of e.concat(t)){if(/<!--|\{\{\{|[<>]/.test(n.raw))return false;const recovery=v22391ProjectSlotRepair(n.raw);if(recovery.blocked)return false;const e=v2222TalkParts(recovery.raw);if(!e)return false;const t=new Map;for(const n of e.fields){if(t.has(n.key))return false;t.set(n.key,n.value.trim())}const o=t.has('bot'),i=t.get('1'),a=t.get('qualidade');if(i!==undefined&&a!==undefined&&i!==a)return false;let s=i??a??'?';if(o||['','qualidade','x','"x"','X','"X"'].includes(s))s='?';const l=[],c=[...t.keys()].filter(e=>/^\d+$/.test(e)).map(Number);if(c.some(e=>e<1)||Math.max(1,...c)>256)return false;for(let e=2;e<=Math.max(1,...c);e+=2){const n=t.get(String(e)),r=t.get(String(e+1))||'?';if(!n||/[{}\[\]\r\n]/.test(n)||!/^[?1-4]$/.test(r))return false;l.push({name:n,rating:r})}r.push({call:n,p:e,recovery,quality:s,projects:l,named:new Map([...t].filter(([e])=>!/^\d+$/.test(e)&&!['qualidade','bot','rev'].includes(e))),reviews:e.fields.filter(e=>e.key==='bot'||e.key==='rev')})}const o=r.pop(),i=new Map,a=new Map;let s='?';for(const e of r){if(e.quality!=='?'){if(s!=='?'&&s!==e.quality)return false;s=e.quality}for(const t of e.projects){if(!v22391ProjectPut(i,t))return false}for(const[t,n]of e.named){if(a.has(t)&&a.get(t)!==n)return false;a.set(t,n)}}if(o.quality!==s||JSON.stringify(o.projects.map(e=>[e.name,e.rating]))!==JSON.stringify([...i.values()].map(e=>[e.name,e.rating]))||JSON.stringify([...o.named].sort())!==JSON.stringify([...a].sort()))return false;const l=o.p.fields.filter(e=>['bot','rev'].includes(e.key)).map(e=>({key:e.key,value:e.value,used:false}));for(const e of r)for(const t of e.reviews){const r=l.find(e=>!e.used&&e.key===t.key&&e.value===t.value);if(r)r.used=true;else n('parameter-removal',e.call)}if(l.some(e=>!e.used))return false;for(const item of r)for(let index=0;index<item.recovery.count;index++)n('project-slot-repair',item.call);const c=r[0].p.fields.filter(e=>['1','qualidade'].includes(e.key)),u=o.p.fields.filter(e=>['1','qualidade'].includes(e.key));if(c.length>1||u.length>1)return false;if(!c.length&&u.length)n('parameter-insertion',t);else if(c.length&&!u.length)n('parameter-removal',e[0]);else if(c.length){if(c[0].key!==u[0].key)n('parameter-name',e[0]);if(c[0].part!==u[0].part&&c[0].key===u[0].key)n(c[0].value!==u[0].value?'parameter-value':'parameter-layout',e[0]);else if(c[0].value!==u[0].value)n('parameter-value',e[0])}for(let t=1;t<e.length;t++)n('template-removal',e[t]);if(r[0].p.header!==o.p.header)n(r[0].p.header.trim()===o.p.header.trim()?'template-layout':'template-name',e[0]);return true}function v2222TalkEndpointCount(e,t,cfg={}){if(typeof e!=='string'||typeof t!=='string'||v2222NonWikitext(cfg)||!cfg.discussionPage&&!(Number.isInteger(cfg.namespaceNumber)&&cfg.namespaceNumber>0&&cfg.namespaceNumber%2===1))return null;const n=v2222CountTalkState(e,cfg),r=v2222CountTalkState(t,cfg);if(n.calls.length>128||r.calls.length>128)return null;const comments=e=>[...e.matchAll(/<!--[\s\S]*?-->/g)].map(e=>e[0]).join('');if(comments(e)!==comments(t))return null;const o=v2222CountTalkProjection(e,n.calls),i=v2222CountTalkProjection(t,r.calls);if(JSON.stringify(o.words)!==JSON.stringify(i.words)||o.gaps.length!==i.gaps.length||o.gaps.some((e,t)=>e.text!==i.gaps[t].text&&!e.touched&&!i.gaps[t].touched))return null;const a=[],emit=(e,t)=>a.push({id:'talk:'+a.length,kind:e,count:1,...t?{anchor:{side:n.calls.includes(t)?'before':'after',start:t.start,end:t.end}}:{}}),s=[];let l=false;for(const e of new Set(n.calls.concat(r.calls).map(e=>e.family))){let t=n.calls.filter(t=>t.family===e),o=r.calls.filter(t=>t.family===e);const i=new Set,a=new Set;if(e==='PD'&&t.length>1&&o.length===1){const e=new Map;for(const n of t){const t=v2222TalkParts(n.raw);if(!t||new Set(t.fields.map(e=>e.key)).size!==t.fields.length)return null;for(const n of t.fields){if(e.has(n.key)&&e.get(n.key)!==n.value)return null;e.set(n.key,n.value)}}const n=v2222TalkParts(o[0].raw);if(!n||n.fields.length!==e.size||n.fields.some(t=>!e.has(t.key)||e.get(t.key)!==t.value))return null}for(const e of t){const t=o.find(t=>!a.has(t)&&e.raw===t.raw);if(t){i.add(e);a.add(t);s.push([e,t])}}let c=t.filter(e=>!i.has(e)),u=o.filter(e=>!a.has(e));if(e==='Marca de projeto'&&t.length>1&&o.length===1){if(!v2222CountTalkMergeProjects(t,o[0],emit))return null;s.splice(0,s.length,...s.filter(([t])=>t.family!==e));s.push([t[0],o[0]]);l=true;continue}if(e==='Traduzido'&&(t.length>1||o.length>1)){if(c.length!==u.length)return null;for(const e of c){const t=v2222CountTalkTranslationIdentity(e.raw);if(!t)return null;const n=u.filter(e=>!a.has(e)&&v2222CountTalkTranslationIdentity(e.raw)===t);if(n.length!==1)return null;const r=n[0];a.add(r);if(!v2222CountTalkFields(e,r,emit))return null;s.push([e,r])}continue}if(e==='Traduzido'&&c.length===1&&u.length===1){const e=v2222CountTalkTranslationIdentity(c[0].raw),t=v2222CountTalkTranslationIdentity(u[0].raw);if(e&&t&&e!==t)return null}while(c.length&&u.length){const e=c.shift(),t=u.shift();if(!v2222CountTalkFields(e,t,emit))return null;s.push([e,t])}if(e==='Traduzido'&&(c.length||u.length))return null;for(const t of c){if(e==='PD'&&o.length){const e=v2222TalkParts(t.raw),n=v2222TalkParts(o[0].raw);if(!e||!n||e.fields.some(e=>!n.fields.some(t=>t.key===e.key&&t.value===e.value)))return null}emit('template-removal',t);l=true}for(const e of u){emit('template-insertion',e);l=true}}const c=s.filter(([e,t])=>e.bodyOffset===t.bodyOffset),u=c.slice().sort((e,t)=>e[0].start-t[0].start).map(e=>e[0].id),d=c.slice().sort((e,t)=>e[1].start-t[1].start).map(e=>e[0].id);let v=u.length-v2222CountTalkLcs(u,d);for(const[e,t]of s)if(e.bodyOffset!==t.bodyOffset){emit('discussion-header-movement',e);v++}for(let e=0;e<u.length-v2222CountTalkLcs(u,d);e++)emit('discussion-header-order');if(!l&&!v&&o.text!==i.text&&o.text.trim())emit('discussion-header-spacing');return{exact:true,count:a.length,events:a,sourceHash:f(e),outputHash:f(t),unit:'retained-discussion-field'}}function v2222AtomicJournalCount(e,t){const n=zr.rows.findLast(n=>n.source===e&&n.after===t);if(!n)return null;const r=/^[\p{L}\p{N}_-]+$/u,o=/^\s*$/u;for(const e of n.leaves)for(const t of e.edits){const n=e.before.slice(t.start,t.end);if(n===t.text||!t.countExplicit||t.count!==1||!(r.test(n)&&r.test(t.text)||o.test(n)&&o.test(t.text)))return null}return v2222JournalCount(e,t)}function v2222RetainedMetadata(e,t){if(e.kind==='adjust'&&typeof t?.text==='string')return v2233AttachAppliedCount(e,t);if(!['adjust','final-count'].includes(e.kind)||typeof t?.text!=='string')return t;const n=e.originalSource??e.source,r=t.text;if(typeof n!=='string')return t;let o=null,i=false;try{if(e.kind==='adjust'&&n!==r){o=v2222AtomicJournalCount(n,r);i=o?.exact!==true}else{const cfg=e.options||{};o=n===r?{exact:true,count:0,events:[],unit:'retained-final-source-unit'}:v2222TalkEndpointCount(n,r,cfg)||v2222FinalSourceCount(n,r,cfg)||v2222CitationEndpointCount(n,r,cfg);if(o?.exact!==true)o=v2222EndpointCount(n,r,['syntax'],{...cfg,v218RetainedCountSkip:true,v217RetainedCountSkip:true,v216RetainedCountSkip:true,v2151RetainedCountSkip:true});if(o?.exact!==true){const e=v2222AtomicJournalCount(n,r);if(e)o=e}i=e.kind==='adjust'&&o?.exact!==true}}catch{i=e.kind==='adjust'}const a=o?.exact===true&&Number.isSafeInteger(o.count)&&(n===r?o.count===0:o.count>0);if(!a&&e.kind==='adjust')i=true;t.retainedAdjustments={schema:1,sourceHash:f(n),outputHash:f(r),count:a?o.count:null,exact:a,pending:!a&&i,unit:o?.unit||'retained-syntax-component',eventCount:a?(o.events||[]).length:0,events:a?(o.events||[]).slice(0,128).map((e,t)=>({id:String(e.id||t),kind:String(e.kind||'syntax'),count:e.count??1})):[]};return t}function v2222FinalCountJob(e){return v2222RetainedMetadata(e,{kind:'final-count',text:e.source})}function v2222EndpointCount(e,t,r=[],o={},lexicalEdits=null){if((o.v2222EndpointDepth||0)>16)return{count:null,exact:false,events:[],unresolved:[]};if(typeof e!=='string'||typeof t!=='string')return{count:null,exact:false,events:[],topics:[],text:'Comparação indisponível'};const a=Wn.find(n=>n.before===e&&n.after===t&&n.kinds===r.join('|')&&n.options===Jn(o)+'|finalBody:'+String(o.v2222FinalBodyCount===true));if(a)return JSON.parse(JSON.stringify(a.result));const s=[],l=f(e),c=f(t);if(e===t)return{count:0,exact:true,events:[],topics:s,sourceHash:l,outputHash:c,text:'Nenhum ajuste mantido',unit:'retained-syntax-component'};const u=Gn(e),d=Gn(t),v=o.v2222FinalBodyCount?(lexicalEdits||v2222FinalLexicalDiff(e,t)):Yn(e,t,fn(e,t),d),p=Xn(u.units),m=Xn(d.units),g=[],h=new Set,y=[];const touches=(e,t,n,r)=>e===t?e>=n&&e<=r:e<r&&t>n;const contained=(e,t,n,r)=>{const o=t==='old'?e.start:e.newStart,i=t==='old'?e.end:e.newEnd;return o>=n&&i<=r&&(o<i||o>n&&o<r)};const indices=(e,t,n)=>v.map((r,o)=>contained(r,e,t,n)?o:-1).filter(e=>e>=0);const spacedIndices=(e,t,n)=>{let r=n.start,o=n.end;while(r>0&&/\s/.test(t[r-1]))r--;while(o<t.length&&/\s/.test(t[o]))o++;return indices(e,r,o)};const emit=(n,r,o,i=[],a=[])=>{const s=o.filter(e=>!h.has(e));if(!s.length)return;s.forEach(e=>h.add(e));const u=s.map(e=>v[e]),f=Math.min(...u.map(e=>e.start)),d=Math.max(...u.map(e=>e.end)),p=Math.min(...u.map(e=>e.newStart)),m=Math.max(...u.map(e=>e.newEnd));g.push({id:l+':'+n+':'+f+':'+d,rule:'retained-'+n,kind:n,label:r,sourceHash:l,outputHash:c,sourceAnchors:i.length?i:[{start:f,end:d}],outputAnchors:a.length?a:[{start:p,end:m}],before:e.slice(f,d),after:t.slice(p,m),fragments:s.map(e=>({...v[e]}))})};const component=(n,r,o,i,a,s)=>{const u=e.slice(o,i),f=t.slice(a,s);if(u===f)return;g.push({id:l+':'+n+':'+o+':'+i,rule:'retained-'+n,kind:n,label:r,sourceHash:l,outputHash:c,sourceAnchors:[{start:o,end:i}],outputAnchors:[{start:a,end:s}],before:u,after:f,fragments:fn(u,f).map(e=>({...e,start:e.start+o,end:e.end+o,newStart:e.newStart+a,newEnd:e.newEnd+a}))})};const removalVariants=(e,t)=>{const n=[];for(const r of[0,1])for(const o of[0,1]){const i=t.start-(r&&e[t.start-1]==='\n'?1:0),a=t.end+(o&&e[t.end]==='\n'?1:0);n.push({start:i,end:a,remainder:e.slice(0,i)+e.slice(a)})}return n};const movable=e=>[...e.whole.filter(e=>e.kind==='template'&&e.depth===0),...e.units.filter(e=>e.kind==='link'&&e.label==='Categoria')];const b=movable(u),C=movable(d),objectMap=(e,t)=>{const n=new Map;for(const r of e){const e=t.slice(r.start,r.end);if(!n.has(e))n.set(e,[]);n.get(e).push(r)}return n};const x=objectMap(b,e),P=objectMap(C,t),k=[];let w=0;for(const n of b){const r=e.slice(n.start,n.end),o=x.get(r),i=P.get(r);if(o.length!==1||i?.length!==1)continue;const a=i[0],s=a.start;if(s===n.start)continue;if(e.length===t.length&&v.length<=64&&e.length+t.length<=1e6&&w++<32){const r=removalVariants(e,n),o=removalVariants(t,a),i=r.find(e=>o.some(t=>e.remainder===t.remainder));if(i){emit('structural-relocation',n.label==='Categoria'?'Posição de categoria':'Posição de predefinição',v.map((e,t)=>t),[{start:n.start,end:n.end}],[a]);break}}if(s===dn(n.start,v)||s===dn(n.start,v,false,true))continue;k.push({old:n,fresh:a})}for(const r of e.matchAll(/<ref\b[^<>]*>/gi)){const o=W(e,r.index);if(!o||o.close||u.view.slice(o.start,o.end)!==o.raw)continue;const i=dn(o.start,v),a=dn(o.end,v,false,true),s=W(t,i);if(!s||s.name!=='ref'||s.close||s.self!==o.self||s.end!==a||d.view.slice(i,a)!==s.raw)continue;const l=new Set(['name','group']),c=Qn(o.attrs,l),f=Qn(s.attrs,l);if(!c||!f||c.duplicates.length||f.duplicates.length||c.entries.length!==2||f.entries.length!==2||!['name','group'].every(e=>c.values.has(e)&&f.values.has(e)&&c.values.get(e).trim()&&c.values.get(e)===f.values.get(e)))continue;if(c.entries.map(e=>e.key).join('|')===f.entries.map(e=>e.key).join('|'))continue;const p=[...new Set([...indices('old',o.start,o.end),...indices('new',i,a)])];if(!p.length||p.some(e=>h.has(e)||!contained(v[e],'old',o.start,o.end)||!contained(v[e],'new',i,a)))continue;const m=p.map(e=>({start:v[e].start-o.start,end:v[e].end-o.start,text:v[e].after}));if(n(o.raw,m)!==s.raw)continue;emit('reference-opener-layout','Ordem e espaçamento dos atributos da referência',p,[{start:o.start,end:o.end}],[{start:i,end:a}])}for(const n of u.refs){const r=d.refs.filter(e=>e.raw===n.raw);if(r.length!==1)continue;const o=r[0],i=e[n.end];if(!/[.,;:!?]/.test(i||'')||t[o.start-1]!==i)continue;const a=v.map((e,t)=>e.before===i&&!e.after&&e.start===n.end||!e.before&&e.after===i&&e.newStart===o.start-1?t:-1).filter(e=>e>=0);if(a.length===2)emit('reference-punctuation','Pontuação junto à referência',a)}const refKey=e=>{const t=An(e.attrs);return t?.name?JSON.stringify([t.group||'',we(t.name)]):null};const S=new Set;for(const e of u.refs.filter(e=>e.body!==null&&refKey(e))){const t=refKey(e),n=d.refs.filter(e=>e.body!==null&&refKey(e)===t),r=u.refs.filter(e=>e.body!==null&&refKey(e)===t);if(n.length!==1||r.length!==1)continue;const i=n[0];const a=u.refs.find(e=>e.body===null&&refKey(e)===t&&dn(e.start,v)===i.start);if(!a||dn(e.start,v)===i.start)continue;const s=v.map((t,n)=>touches(t.start,t.end,e.start,e.end)||touches(t.start,t.end,a.start,a.end)||touches(t.newStart,t.newEnd,i.start,i.end)?n:-1).filter(e=>e>=0);if(!s.length)continue;const f=v2222EndpointCount(e.body,i.body,[],{...o,v2222EndpointDepth:(o.v2222EndpointDepth||0)+1});if(!f.exact)continue;emit('reference-relocation','Definição transferida à primeira chamada',s,[{start:e.start,end:e.end},{start:a.start,end:a.end}],[{start:i.start,end:i.end}]);S.add(e);for(const t of f.events){const mapRanges=(e,t)=>e.map(e=>({start:e.start+t,end:e.end+t}));g.push({...t,id:l+':reference-body:'+e.start+':'+t.id,sourceHash:l,outputHash:c,sourceAnchors:mapRanges(t.sourceAnchors,e.openEnd),outputAnchors:mapRanges(t.outputAnchors,i.openEnd),logicalBody:{sourceStart:e.openEnd,outputStart:i.openEnd,sourceHash:f.sourceHash,outputHash:f.outputHash},fragments:t.fragments.map(t=>({...t,start:t.start+e.openEnd,end:t.end+e.openEnd,newStart:t.newStart+i.openEnd,newEnd:t.newEnd+i.openEnd}))})}}for(const e of u.refs.filter(e=>e.body!==null&&!S.has(e))){const t=dn(e.start,v),n=dn(e.end,v,false,true);const r=d.refs.find(e=>e.body===null&&e.start===t&&e.end===n);if(r)emit('reference-reuse','Reutilização de referência',indices('old',e.start,e.end),[{start:e.start,end:e.end}],[{start:r.start,end:r.end}])}for(const e of k){const t=[...indices('old',e.old.start,e.old.end),...indices('new',e.fresh.start,e.fresh.end)].filter(e=>!h.has(e));if(t.length)y.push(t[0])}const portalNodes=(e,t)=>e.whole.filter(e=>e.kind==='template'&&['portal','portal3'].includes(i(t.slice(e.start,e.end)).name));const R=portalNodes(u,e),I=portalNodes(d,t);if(R.length===1&&I.length===1){const n=R[0],r=I[0];if(e.slice(n.start,n.end)!==t.slice(r.start,r.end)&&r.start!==dn(n.start,v)&&r.start!==dn(n.start,v,false,true)){const o=[...spacedIndices('old',e,n),...spacedIndices('new',t,r)].filter(e=>!h.has(e));if(o.length)y.push(o[0])}}for(const r of e.matchAll(/<references\b[^<>]*>/gi)){const o=r.index;if(u.view.slice(o,o+r[0].length)!==r[0])continue;const i=W(e,o),a=i&&Qn(i.attrs,new Set(['group','responsive']));if(!i||i.close||!a?.duplicates.length||a.values.has('responsive')&&!['0','1'].includes(a.values.get('responsive')))continue;const s=i.raw.indexOf(i.attrs),l=a.duplicates.map(e=>({start:s+e.start,end:s+e.end,text:''})),c=n(i.raw,l),f=dn(i.start,v),d=dn(i.end,v,false,true);if(t.slice(f,d)!==c)continue;const p=[...new Set([...indices('old',i.start,i.end),...indices('new',f,d)])];if(!p.length||p.some(e=>h.has(e)))continue;p.forEach(e=>h.add(e));let m=0;for(const e of l){const t=i.start+e.start,n=i.start+e.end,r=f+e.start+m;component('html-attribute','Retirada de atributo idêntico',t,n,r,r);m-=e.end-e.start}}for(const n of u.whole.filter(e=>e.kind==='template')){const r=dn(n.start,v),o=dn(n.end,v,false,true),a=d.whole.find(e=>e.kind==='template'&&e.start===r&&e.end===o);if(!a)continue;const s=i(e.slice(n.start,n.end)).parts,l=i(t.slice(a.start,a.end)).parts;if(s.length===l.length)continue;const c=Math.min(s.length,l.length);if(!s.slice(1,c).every((e,t)=>e===l[t+1]))continue;const u=[...new Set([...indices('old',n.start,n.end),...indices('new',a.start,a.end)])];if(!u.length||u.some(e=>h.has(e)))continue;u.forEach(e=>h.add(e));component('template-name','Nome de predefinição',n.start+2,n.start+2+s[0].length,a.start+2,a.start+2+l[0].length);let f=n.start+2+s[0].length,p=a.start+2+l[0].length;for(let e=1;e<Math.max(s.length,l.length);e++){if(e<c){f+=s[e].length+1;p+=l[e].length+1;continue}const t=e<s.length?f:n.end-2,r=e<s.length?f+s[e].length+1:t,o=e<l.length?p:a.end-2,i=e<l.length?p+l[e].length+1:o;component('parameter-field',e<s.length?'Retirada de campo':'Inclusão de campo',t,r,o,i);if(e<s.length)f=r;if(e<l.length)p=i}}for(const e of d.whole.filter(e=>e.kind==='template')){const n=t.slice(e.start,e.end),r=i(n);if(!['portal','portal3'].includes(r.name))continue;const o=spacedIndices('new',t,e);if(o.length!==1||h.has(o[0]))continue;const a=v[o[0]];if(a.before.trim()||a.after.trim()!==n.trim())continue;const s=r.parts.slice(1).filter(e=>e.trim());if(!s.length)continue;h.add(o[0]);let u=e.start+2+r.parts[0].length;s.forEach((n,r)=>{const o=r?u:a.newStart,i=r===s.length-1?a.newEnd:u+n.length+1;const f=n.replace(/^\s*\d+\s*=\s*/,'').trim();const d=r?a.end:a.start,v=a.end,p=r?'':a.before;g.push({id:l+':portal-slot:'+a.start+':'+r,rule:'retained-portal-slot',kind:'portal-slot',label:'Portal: '+f,sourceHash:l,outputHash:c,sourceAnchors:[{start:d,end:v}],outputAnchors:[{start:o,end:i}],before:p,after:t.slice(o,i),fragments:[{start:d,end:v,newStart:o,newEnd:i,before:p,after:t.slice(o,i),precise:true}],logicalObject:{kind:'portal-template',start:e.start,end:e.end}});u+=n.length+1})}for(const[n,r,o]of[['old',u,d],['new',d,u]])for(const i of r.whole.filter(e=>e.kind==='template').sort((e,t)=>t.end-t.start-(e.end-e.start))){const r=spacedIndices(n,n==='old'?e:t,i);if(!r.length||r.some(e=>h.has(e)))continue;const a=n==='new',s=dn(i.start,v,a),l=dn(i.end,v,a,true);if(n==='new'&&s!==l&&!o.whole.some(e=>e.kind==='template'&&e.start<l&&e.end>s)){emit('template-conversion','Conversão para predefinição',r,[{start:s,end:l}],[{start:i.start,end:i.end}]);continue}if(s!==l)continue;const c=n==='old'?e.slice(i.start,i.end):t.slice(i.start,i.end),u=r.map(e=>n==='old'?v[e].before:v[e].after).join('');if(u.trim()!==c.trim())continue;emit(n==='old'?'template-removal':'template-insertion',n==='old'?'Retirada de predefinição':'Inclusão de predefinição',r,n==='old'?[{start:i.start,end:i.end}]:[{start:s,end:l}],n==='new'?[{start:i.start,end:i.end}]:[{start:s,end:l}])}for(const[n,r]of[['old',u],['new',d]])for(const o of r.whole.filter(e=>e.kind==='paired-markup')){const r=indices(n,o.start,o.openEnd),i=indices(n,o.closeStart,o.end),a=[...r,...i].filter(e=>!h.has(e));if(!r.length||!i.length||a.length!==r.length+i.length)continue;const s=n==='new',l=dn(o.start,v,s),c=dn(o.end,v,s,true);const f=s?e:t,p=(n==='old'?e:t).slice(o.openEnd,o.closeStart);const m=n==='old'?d:u,g=m.whole.some(e=>e.kind==='paired-markup'&&e.start===l&&e.end===c),y=r.every(e=>(n==='old'?v[e].after:v[e].before)==='')&&i.every(e=>(n==='old'?v[e].after:v[e].before)==='');if(!g&&!y&&(!p.trim()||!f.slice(l,c).includes(p.trim())))continue;emit('paired-markup',o.label,a,n==='old'?[{start:o.start,end:o.openEnd},{start:o.closeStart,end:o.end}]:[],n==='new'?[{start:o.start,end:o.openEnd},{start:o.closeStart,end:o.end}]:[])}const L=new Map,A=new Map;const find=e=>{if(!A.has(e))A.set(e,e);let t=A.get(e);if(t!==e){t=find(t);A.set(e,t)}return t};const union=(e,t)=>{e=find(e);t=find(t);if(e!==t)A.set(t,e)};const O=new Map(d.whole.filter(e=>e.kind==='template').map(e=>[e.start+':'+e.end,e])),E=new Map;for(const e of d.units)if(e.templateStart!==undefined)E.set(e.templateStart+':'+e.fieldIndex+':'+e.fieldCount+':'+e.kind,e);const N=new Map;for(const e of u.whole.filter(e=>e.kind==='template')){const t=dn(e.start,v),n=dn(e.end,v,false,true),r=O.get(t+':'+n);if(r)N.set(e.start,r.start)}for(const e of u.units)if(e.templateStart!==undefined&&N.has(e.templateStart)){const t=E.get(N.get(e.templateStart)+':'+e.fieldIndex+':'+e.fieldCount+':'+e.kind);if(t)union('old:'+e.key,'new:'+t.key)}for(let n=0;n<v.length;n++){if(h.has(n))continue;const r=v[n];if(r.precise===false){y.push(n);continue}let o=p(r.start,r.end),i=m(r.newStart,r.newEnd);if(o?.kind==='parameter-layout'&&i?.kind==='parameter-layout'){const r=e.slice(o.start,o.end),a=t.slice(i.start,i.end),s=r.match(/^\|\s*([^=]+?)\s*=([\s\S]*)$/),l=a.match(/^\|\s*([^=]+?)\s*=([\s\S]*)$/);if(s&&l&&s[1].trim()!==l[1].trim()&&s[2].trim()!==l[2].trim()){y.push(n);continue}}if(!o&&!i){y.push(n);continue}const templateComponent=e=>e&&['template-name','parameter-name','parameter-value','parameter-layout','positional-value'].includes(e.kind);if(templateComponent(o)&&r.after.includes('|')&&!i||templateComponent(i)&&r.before.includes('|')&&!o){y.push(n);continue}if(o?.fieldName&&i?.fieldName&&o.fieldName!==i.fieldName){if(!r.before)o=null;else if(!r.after)i=null;else{y.push(n);continue}}if(!o&&i?.kind==='link'&&!r.before)o=u.units.find(e=>e.kind==='link'&&e.end===r.start);if(!r.before&&i&&o?.kind!==i.kind)o=null;if(!r.after&&o&&o.kind!==i?.kind)i=null;const a=o?'old:'+o.key:null,s=i?'new:'+i.key:null;if(a)find(a);if(s)find(s);if(a&&s)union(a,s);L.set(n,{key:a||s,a:o,b:i})}const T=new Map;for(const[e,t]of L){const n=find(t.key);if(!T.has(n))T.set(n,{ids:[],units:[]});T.get(n).ids.push(e);T.get(n).units.push(t.a||t.b)}for(const e of T.values()){const t=e.units.find(e=>!['word','whitespace','syntax-token','parameter-layout','tag-layout'].includes(e.kind))||e.units[0];emit(t.kind,t.label,e.ids)}g.sort((e,t)=>e.sourceAnchors[0].start-t.sourceAnchors[0].start||e.outputAnchors[0].start-t.outputAnchors[0].start||e.kind.localeCompare(t.kind));const F=new Map;g.forEach(e=>{const t=F.get(e.id)||0;F.set(e.id,t+1);if(t)e.id+=':'+t});const j=!y.length&&h.size===v.length&&v.every(e=>e.precise!==false),q=j?g.length:null;const _={count:q,exact:j,events:g,topics:s,sourceHash:l,outputHash:c,unit:'retained-syntax-component',coveredFragments:h.size,totalFragments:v.length,unresolvedFragments:y.length,unresolved:y.map(e=>({...v[e]})),text:j?q+' ajuste'+(q===1?'':'s')+' aplicado'+(q===1?'':'s'):'Ajustes aplicados, confira a comparação'};if(e.length+t.length<2e6){Wn.unshift({before:e,after:t,kinds:r.join('|'),options:Jn(o)+'|finalBody:'+String(o.v2222FinalBodyCount===true),result:_});while(Wn.length>2)Wn.pop()}return JSON.parse(JSON.stringify(_))}
const v24SyntaxProtected = t;
const v24SyntaxApply = n;
const v24SyntaxHash = f;
const v24SyntaxParts = v;
const v24SyntaxTag = W;
const v24SyntaxContext = ce;
const v24SyntaxReferences = Te;
const editorialWikiLinkRanges = $e;
const norm = Le;
const v218CitationDateValue = h;
const v219SupplementalCitationDateValue = y;
const v219IndexedSyntaxContext = V;
const v2217ReferenceOwnerContext = jt;
const v2217ReferenceLiteralCall = qt;
const v2215CitationReader = q;
const v219NativeCitationRoles = N;
const v219UnknownTemplateRanges = cn;
const V223_CAPTION_BOXES = {
    'info/biografia': ['legenda', 'imagem_legenda', 'desc'],
    'info/futebolista': ['imagem_legenda'],
    'info/ator': ['descrição', 'legenda', 'imagem_legenda'],
    'info/filme': ['legenda', 'descrição', 'imagem_legenda', 'legenda_imagem', 'legenda imagem'],
};

function v223ArticleScope(cfg) {
    return cfg.namespaceNumber === 0 && !cfg.discussionPage && !cfg.pageRedirect &&
        !cfg.pageDisambiguation && (!cfg.contentModel || cfg.contentModel === 'wikitext') &&
        (!cfg.model || cfg.model === 'wikitext') && cfg.markup !== false;
}

function v223SourcePlan(source, edits) {
    const ordered = edits.filter(edit => source.slice(edit.start, edit.end) !== edit.text)
        .sort((a, b) => a.start - b.start || a.end - b.end);
    const disjoint = ordered.every((edit, i) => i === 0 || ordered[i - 1].end <= edit.start);
    return { source, sourceHash: v24SyntaxHash(source), text: disjoint ? v24SyntaxApply(source, ordered) : source,
        edits: disjoint ? ordered : [] };
}

function v223CaptionPeriod(value) {
    const trimmed = value.trimEnd();
    if (!trimmed.endsWith('.') || /[<>{}"“”«»\r\n]|''|https?:\/\/|&[a-z#]/i.test(trimmed)) return -1;
    const visible = trimmed.slice(0, -1).replace(/\[\[([^\[\]|\r\n]+)(?:\|([^\[\]|\r\n]+))?\]\]/g,
        (_, target, label) => label ?? target);
    if (!/[\p{L}\p{N})]$/u.test(visible) || /[.!?…[\]]/.test(visible) || !/\p{L}/u.test(visible) ||
        !/\s/u.test(visible.trim()) || /(?:^|[\s(])(?:etc|ex|p|pp|sr|sra|dr|dra|prof|profa|av|ed|vol|fig|aprox|c|tel|nos?|n\.º|séc|[A-Z])\)?$/iu.test(visible) ||
        /(?:^|\s)\p{Lu}{2,4}$/u.test(visible) || /(?:^|\s)\d+[.,]\d+$/.test(visible)) return -1;
    return trimmed.length - 1;
}

function v223ImageParts(body, gallery) {
    const parts = v24SyntaxParts(body);
    if (!parts || parts.length < 2) return null;
    const file = parts[0].text.trim();
    const namespace = /^(?:ficheiro|imagem|arquivo|file|image)\s*:/i;
    if ((!gallery && !namespace.test(file)) || /^:/.test(file) ||
        !/^[^<>{}[\]|:\r\n]+\.(?:avif|gif|jpe?g|png|svg|tiff?|webp)$/i.test(file.replace(namespace, '').trim())) return null;
    const options = /^(?:thumb(?:nail)?|miniatura|miniaturada|frame(?:less)?|sem[ _]moldura|framed|moldura|border|borda|right|left|center|none|direita|esquerda|centro|nenhum|upright|superior|baseline|sub|super|top|text-top|middle|bottom|text-bottom|\d*(?:x\d+)?\s*px)$/i;
    const parameters = /^(?:alt|link|lang|page|class|thumb|thumbnail|miniatura|upright|superiordireito|lossy|start|end|thumbtime)\s*=/i;
    const captions = parts.slice(1).filter(part => {
        const value = part.text.trim();
        return value && !options.test(value) && !parameters.test(value);
    });
    if (captions.length !== 1 || /^(?:\w+)\s*=/.test(captions[0].text.trim())) return null;
    if (!gallery && !parts.slice(1).some(part => /^(?:thumb(?:nail)?|miniatura|frame|framed|moldura)$/i.test(part.text.trim()))) return null;
    return captions[0];
}

function v223CaptionPlan(source, cfg = {}) {
    if (!v223ArticleScope(cfg) || cfg.imageCaptions === false || !/\[\[|<gallery|\{\{\s*info\//i.test(source)) {
        return v223SourcePlan(source, []);
    }
    const shield = v24SyntaxProtected(source);
    const context = v2221LayoutContext(source);
    const edits = [];
    function add(start, value) {
        const at = v223CaptionPeriod(value);
        if (at >= 0) edits.push(v2221LayoutEdit(start + at, start + at + 1, '', 'caption-terminal-period'));
    }
    for (const link of editorialWikiLinkRanges(shield.view)) {
        if (!/^\[\[(?:Ficheiro|Arquivo|Imagem|File|Image)\s*:/i.test(source.slice(link.start, link.start + 30)) ||
            source.slice(link.end - 2, link.end) !== ']]' || !v2221LayoutOutside(context, link.start, link.end)) continue;
        const caption = v223ImageParts(source.slice(link.start + 2, link.end - 2), false);
        if (caption) add(link.start + 2 + caption.start, caption.text);
    }
    for (const range of shield.ranges.filter(mark => mark.kind === 'gallery')) {
        const open = v24SyntaxTag(source, range.start);
        const closing = /<\/gallery\s*>$/i.exec(source.slice(range.start, range.end));
        if (!open || open.self || !closing || v24SyntaxContext(shield.view, range.start).templates.length) continue;
        const body = source.slice(open.end, range.end - closing[0].length);
        for (const line of body.matchAll(/^[^\r\n]+/gm)) {
            const caption = v223ImageParts(line[0], true);
            if (caption) add(open.end + line.index + caption.start, caption.text);
        }
    }
    for (const box of context.nodes) {
        const head = /^\{\{\s*([^{}|\r\n]{1,90})\s*(?=[|}])/.exec(source.slice(box.start, Math.min(box.end, box.start + 96)));
        const aliases = head && V223_CAPTION_BOXES[norm(v215TemplateTitle(head[1]))];
        if (!aliases) continue;
        const raw = source.slice(box.start, box.end);
        const fields = v222Fields(raw);
        if (!fields || !v2221LayoutOutside(context, box.start, box.end)) continue;
        const images = fields.fields.filter(field => ['imagem', 'Imagem', 'foto'].includes(field.key) && field.value.trim());
        const labels = fields.fields.filter(field => aliases.includes(field.key));
        if (images.length !== 1 || labels.length !== 1 ||
            !/^[^<>{}[\]|:\r\n]+\.(?:avif|gif|jpe?g|png|svg|tiff?|webp)$/i.test(images[0].value.trim()) ||
            /^(?:example|exemplo|no[ _-]?image|sem[ _-]?imagem|placeholder|replace[ _-]?this[ _-]?image)\b/i.test(images[0].value.trim())) continue;
        add(box.start + labels[0].valueStart, labels[0].value);
    }
    return v223SourcePlan(source, edits);
}

function v223CaptionProof(before, after, plan, cfg) {
    return v222PlanProof(before, after, plan, cfg, v223CaptionPlan);
}

// Native contracts: NM 69930368, NF 49438042, Dni 69218531, Morte 69218537.
// Dni and Morte use a year category only when that category exists.
const V2223_BIRTH_TEMPLATES = ['Dni', 'DNI', 'Nascimento e idade', 'Data de nascimento'];
const V2223_DEATH_TEMPLATES = ['Morte', 'Morte e idade'];
const V2223_AUTHORITY_TEMPLATES = ['Controle de autoridade', 'Controlo de autoridade', 'Authority control', 'Normdaten'];
const V2223_PERSON_DATE_FIELDS = {
    'Info/Biografia': {
        birth: ['nascimento_data', 'data_nascimento', 'nasceu', 'nascimento'],
        death: ['morte_data', 'data_morte', 'data_falecimento', 'faleceu', 'falecimento'],
    },
    'Info/Futebolista': {
        birth: ['data_nascimento', 'datadenascimento', 'nascimento_data'],
        death: ['morte_data', 'data_morte', 'datadefalecimento'],
    },
    'Info/Político': {
        birth: ['data_nascimento', 'nascimento_data'],
        death: ['data_morte', 'morte_data'],
    },
    'Info/Titular de cargo': {
        birth: ['data_nascimento', 'nascimento_data'],
        death: ['data_morte', 'morte_data'],
    },
    'Info/Ator': {
        birth: ['data_nascimento', 'nascimento_data'],
        death: ['morte_data', 'data_falecimento'],
    },
    'Info/Artista': {
        birth: ['nascimento_data', 'datanascimento'],
        death: ['morte_data', 'datafalecimento'],
    },
    'Info/Música/artista': {
        birth: ['nascimento_data', 'nascimento'],
        death: ['morte_data', 'morte', 'falecimento'],
    },
};
V2223_PERSON_DATE_FIELDS['Info/Cientista'] = V2223_PERSON_DATE_FIELDS['Info/Biografia'];
V2223_PERSON_DATE_FIELDS['Info/Escritor'] = V2223_PERSON_DATE_FIELDS['Info/Biografia'];
const V2223_SORT_START = /^\{\{[ \t]*(?:DEFAULTSORT|DEFAULTSORTKEY|DEFAULTCATEGORYSORT|ORDENAÇÃOPADRÃO|ORDENACAOPADRAO|ORDEMPADRÃO|ORDEMPADRAO)[ \t]*:/;

function v2223Year(value) {
    return typeof value === 'string' && /^[1-9][0-9]{0,3}$/.test(value) &&
        Number(value) <= new Date().getUTCFullYear();
}

function v2223SortKey(value) {
    const key = typeof value === 'string' ? value.trim() : '';
    return key.length <= 200 && /[\p{L}\p{N}]/u.test(key) &&
        /^[\p{L}\p{M}\p{N} .,'’()\-‐‑–]+$/u.test(key) ? key : null;
}

function v2223LiteralSort(raw) {
    const head = V2223_SORT_START.exec(raw);
    return head && raw.endsWith('}}') ? v2223SortKey(raw.slice(head[0].length, -2)) : null;
}

function v2223LiteralBiographyDate(value) {
    const linked = value.replace(/\[\[([\p{L}\p{N} ]+)\]\]/gu, '$1');
    if (v2223Year(linked)) return linked;
    const iso = /^([1-9][0-9]{3})-([0-9]{2})-([0-9]{2})$/.exec(linked);
    if (iso && v2223ValidCalendar(iso[3], iso[2], iso[1])) return iso[1];
    const date = /^(?:([0-9]{1,2}) de )?(janeiro|fevereiro|março|abril|maio|junho|julho|agosto|setembro|outubro|novembro|dezembro) de ([1-9][0-9]{0,3})$/i.exec(linked);
    if (!date) return null;
    const months = ['janeiro','fevereiro','março','abril','maio','junho','julho','agosto','setembro','outubro','novembro','dezembro'];
    return v2223ValidCalendar(date[1] || '', String(months.indexOf(date[2].toLowerCase()) + 1), date[3]) ? date[3] : null;
}

function v2223ValidCalendar(day, month, year) {
    if (!v2223Year(year) || !/^[0-9]{0,2}$/.test(day) || !/^[0-9]{0,2}$/.test(month)) return false;
    const d = Number(day), m = Number(month), y = Number(year);
    if (d > 31 || m > 12 || (day && !d) || (month && !m) || (d && !m)) return false;
    const date = new Date(0);
    date.setUTCFullYear(y, (m || 1) - 1, d || 1);
    return date.getUTCMonth() === (m || 1) - 1 && date.getTime() <= Date.now();
}

function v2223BiographyDate(raw, type) {
    const value = raw.trim();
    if (!value) return { year: null, categorized: false, living: false };
    const birth = type === 'birth';
    if (!v2221LayoutNamed(value, birth ? V2223_BIRTH_TEMPLATES : V2223_DEATH_TEMPLATES)) {
        const year = v2223LiteralBiographyDate(value);
        return year ? { year, categorized: false, living: false } : null;
    }
    const fields = v2221LayoutFields(value);
    if (!fields || !/^\{\{[^{}<>\r\n]*\}\}$/.test(value)) return null;
    const options = birth ? ['1','2','3','4','lang','nowrap','nocat','circa','c'] :
        ['1','2','3','4','5','6','lang','nowrap','nwrap','nocat','cat','circa'];
    if (fields.fields.some(field => !options.includes(field.key) || /[{}<>\[\]\r\n|]/.test(field.value))) return null;
    const get = key => (fields.slots.get(key) || '').trim();
    const year = get('3'), age = get('4').toLowerCase();
    if (!v2223ValidCalendar(get('1'), get('2'), year) || get('circa') || get('c')) return null;
    if (birth && !['', 'si', 'sem idade'].includes(age)) return null;
    if (!birth && [get('4'), get('5'), get('6')].some(Boolean) &&
        (!v2223ValidCalendar(get('4'), get('5'), get('6')) || Number(get('6')) > Number(year))) return null;
    if (get('lang') && !['br','pt'].includes(get('lang'))) return null;
    // Category existence verified for 1800–2026. These two birth years
    // fall back to a different category in the native reader.
    const categorized = Number(year) >= 1800 && Number(year) <= 2026 &&
        (!birth || !['2022', '2026'].includes(year)) && !get('nocat') &&
        (birth || !['no','n','não'].includes(get('cat').toLowerCase()));
    return { year, categorized, living: birth && !age };
}

function v2223BoxDates(source, context, footer) {
    const boxes = [];
    for (const node of context.nodes) {
        if (node.start >= footer.start) break;
        if (!/^\{\{\s*(?:(?:predefinição|template)\s*:\s*)?info\//i.test(source.slice(node.start, Math.min(node.end, node.start + 110)))) continue;
        const raw = source.slice(node.start, node.end);
        const profile = Object.keys(V2223_PERSON_DATE_FIELDS).find(name => v2221LayoutNamed(raw, [name]));
        if (profile && v2221LayoutOutside(context, node.start, node.end)) boxes.push({ raw, profile });
    }
    if (boxes.length > 1) return null;
    if (!boxes.length) return { birth: v2223BiographyDate('', 'birth'), death: v2223BiographyDate('', 'death') };
    const box = boxes[0], fields = v2221LayoutFields(box.raw);
    if (!fields) return null;
    const dates = {};
    for (const type of ['birth', 'death']) {
        const keys = V2223_PERSON_DATE_FIELDS[box.profile][type];
        const values = keys.filter(key => fields.slots.has(key));
        if (values.length > 1) return null;
        dates[type] = v2223BiographyDate(fields.slots.get(values[0]) || '', type);
        if (!dates[type]) return null;
    }
    return dates;
}

function v2223BiographyCategory(raw) {
    const link = /^\[\[[ \t]*(?:Categoria|Category|CAT)[ \t]*:([^\[\]{}<>\r\n]+)\]\]$/i.exec(raw);
    if (!link) return null;
    const [name, ...keys] = link[1].split('|');
    const title = name.trim().replace(/[ _]+/g, ' ');
    const prefix = title.slice(0, 1).toUpperCase() + title.slice(1);
    if (prefix === 'Pessoas vivas') return { family: 'death', value: 'VIVA', keyed: keys.length > 0 };
    const match = /^(Nascidos|Mortos) em (.+)$/.exec(prefix);
    if (!match) return null;
    return { family: match[1] === 'Nascidos' ? 'birth' : 'death',
        value: match[2] === 'ano desconhecido' ? '?' : match[2], keyed: keys.length > 0 };
}

function v2223FooterScope(source, context, first, sorts) {
    const permitted = new Map(sorts.map(node => [node.start, node.end]));
    for (const node of context.nodes) {
        if (node.start < first.end || permitted.has(node.start)) continue;
        const raw = source.slice(node.start, node.end);
        if (v2221LayoutLoose(source, node, context) && /^\{\{[^{}|]+\}\}$/.test(raw) &&
            v2221LayoutNamed(raw, ['Esboço', 'Esboço-biografia', 'Esboço-bio',
                'Esboço-futebolista', 'Esboço-desportista'])) {
            permitted.set(node.start, node.end);
            continue;
        }
        // Portal3 passes its supported literal labels to a local switch.
        if (!v2221LayoutNamed(raw, ['Portal3']) || !v2221LayoutLoose(source, node, context)) return false;
        const parts = v2221LayoutFields(raw);
        if (!parts || parts.fields.some(field => !/^(?:[1-9]|10)$/.test(field.key) ||
            !/^[\p{L}\p{M}\p{N} .,()'’\-–]*$/u.test(field.value.trim()))) return false;
        permitted.set(node.start, node.end);
    }
    for (const link of context.view.slice(first.end).matchAll(/\[\[[ \t]*(?:Categoria|Category|CAT)\s*:[^\[\]{}<>\r\n]+\]\]/gi)) {
        const start = first.end + link.index;
        if (!v2221LayoutOutside(context, start, start + link[0].length)) return false;
        permitted.set(start, start + link[0].length);
    }
    let start = first.end;
    for (const [from, to] of [...permitted].sort((a, b) => a[0] - b[0])) {
        if (from < start || source.slice(start, from).replace(/<!--[\s\S]*?-->/g, '').trim()) return false;
        start = to;
    }
    return !source.slice(start).replace(/<!--[\s\S]*?-->/g, '').trim();
}

function v2223RetainedCategories(source, context, first) {
    const categories = [];
    for (const match of context.view.matchAll(/\[\[[ \t]*(?:Categoria|Category|CAT)[ \t]*:[^\[\]{}<>\r\n]+\]\]/gi)) {
        const category = v2223BiographyCategory(match[0]);
        if (!category) continue;
        const node = { start: match.index, end: match.index + match[0].length };
        if ((category.keyed && !v2223SortKey(match[0].slice(match[0].indexOf('|') + 1, -2))) ||
            node.start < first.end || !v2223Standalone(source, node, context) ||
            !(v2223Year(category.value) || category.value === '?' || category.value === 'VIVA')) return null;
        categories.push({ ...node, ...category });
    }
    return categories;
}

function v2223Standalone(source, node, context) {
    const line = v2221LayoutWholeLine(source, node);
    return !source.slice(line.start, node.start).trim() && !source.slice(node.end, line.end).trim() &&
        v2221LayoutOutside(context, node.start, node.end);
}

function v2223BiographyFooterEdits(source, cfg) {
    if (!v223ArticleScope(cfg) || cfg.categories === false || cfg.authorityControl === false ||
        (typeof cfg.biographyOriginalSource === 'string' && cfg.biographyOriginalSource !== source) ||
        cfg.endMatter === false || cfg.sectionOnly || cfg.pageRedirect || cfg.pageDisambiguation ||
        (cfg.section != null && cfg.section !== '') ||
        !/\{\{[^{}|\r\n]*(?:\b(?:NM|NF|Normdaten)\b|autoridade|Authority control)/i.test(source)) return [];
    const context = v2221LayoutContext(source), tree = v24SyntaxTemplates(context.view);
    if (tree.unclosed.length || /<\/?(?:includeonly|noinclude|onlyinclude)\b/i.test(context.view)) return [];
    const sorts = [], composites = [], authorities = [];
    for (const node of tree.nodes) {
        if (node.size !== 2) continue;
        const raw = source.slice(node.start, node.end);
        if (V2223_SORT_START.test(raw)) {
            const key = v2223LiteralSort(raw);
            if (!key || node.depth !== 0 || !v2223Standalone(source, node, context)) return [];
            sorts.push({ ...node, key });
            continue;
        }
        const header = /^\{\{\s*([^{}\r\n|]{1,100})\s*(?=[|}])/.exec(raw);
        const name = header && norm(v215TemplateTitle(header[1]));
        if (name === 'nm' || name === 'nf') composites.push({ ...node, raw });
        else if (name && V2223_AUTHORITY_TEMPLATES.some(alias => norm(alias) === name)) authorities.push({ ...node, raw });
    }
    if (new Set(sorts.map(sort => sort.key)).size > 1 || composites.length > 1) return [];
    const creating = composites.length === 0, first = creating ? authorities[0] : composites[0];
    if (!first || first.depth !== 0 || !v2223Standalone(source, first, context) ||
        sorts.some(sort => sort.start < first.end) || !v2223FooterScope(source, context, first, sorts)) return [];
    const key = sorts[0]?.key ?? null;
    const edits = sorts.map(sort => v2221LayoutEdit(sort.start, sort.end, '', 'redundant-biography-sort-key', 1, { key }));
    if (!creating) {
        const fields = v2221LayoutFields(first.raw);
        if (!fields || fields.fields.some(field => !['1','2','3'].includes(field.key) ||
            /[{}<>\[\]\r\n|]/.test(field.value)) || (key && v2223SortKey(fields.slots.get('3')) !== key)) return [];
        if (!fields.slots.get('2')?.trim()) {
            const categories = v2223RetainedCategories(source, context, first);
            const dates = v2223BoxDates(source, context, first);
            const birth = fields.slots.get('1')?.trim();
            if (categories?.some(category => category.value === 'VIVA') && dates &&
                (dates.birth.year === null || dates.birth.year === birth) && !dates.death.year &&
                categories.filter(category => category.family === 'death').every(category => category.value === 'VIVA') &&
                v2223Year(birth) && new Date().getUTCFullYear() - Number(birth) <= 130) {
                const second = fields.fields.find(field => field.key === '2');
                const parts = fields.parts.map(part => part.text);
                if (second) {
                    const at = second.equals < 0 ? 0 : second.equals + 1;
                    parts[second.index] = parts[second.index].slice(0, at) + 'VIVA' + second.value;
                } else parts.push('2=VIVA');
                edits.push(v2221LayoutEdit(first.start, first.end, "\u007b\u007b" + parts.join('|') + '}}',
                    'explicit-living-biography-footer'));
            }
        }
        return edits;
    }
    const bare = v2221LayoutFields(first.raw);
    if (authorities.length !== 1 || !bare || bare.fields.length) return [];
    const categories = v2223RetainedCategories(source, context, first);
    if (!categories) return [];
    const dates = v2223BoxDates(source, context, first);
    if (!dates) return [];
    const birthCategories = new Set(categories.filter(category => category.family === 'birth').map(category => category.value));
    const deathCategories = new Set(categories.filter(category => category.family === 'death').map(category => category.value));
    if (dates.birth.categorized) birthCategories.add(dates.birth.year);
    if (dates.birth.living) deathCategories.add('VIVA');
    if (dates.death.categorized) deathCategories.add(dates.death.year);
    if (birthCategories.size !== 1 || deathCategories.size !== 1) return [];
    const [birth] = birthCategories, [death] = deathCategories;
    if ((dates.birth.year && dates.birth.year !== birth) || (dates.death.year && dates.death.year !== death) ||
        (death === 'VIVA' && v2223Year(birth) && new Date().getUTCFullYear() - Number(birth) > 130) ||
        (v2223Year(death) && v2223Year(birth) && Number(death) < Number(birth))) return [];
    const text = "\u007b\u007bNM|" + birth + '|' + death + (key ? '|' + key : '') + '}}';
    edits.push(v2221LayoutEdit(first.start, first.end, text, 'consolidated-biography-footer', 1, { birth, death, key }));
    for (const category of categories.filter(category => !category.keyed)) {
        edits.push(v2221LayoutEdit(category.start, category.end, '', 'redundant-biography-category'));
    }
    return edits;
}


const V24_BIO_MONTHS = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho',
    'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'];
const V24_BIO_MONTH = '(' + V24_BIO_MONTHS.join('|') + ')';
const V24_BIO_DAY = '(?:0?[1-9]|[12][0-9]|3[01])(?:\\.?(?:º|°))?';
const V24_BIO_DATE = new RegExp('^(' + V24_BIO_DAY + ')([ \\t]+de[ \\t]+)' + V24_BIO_MONTH + '$', 'iu');
const V24_BIO_YEAR = /^(?:1[0-9]{3}|20[0-9]{2})$/;
const V24_BIO_APPROX = /^(?:cerca de|por volta de|ca\.|c\.)[ \t]+/iu;
const V24_BIO_PERSON = /^(?:um |uma |o |a )?(?:(?:[\p{L}-]+[ \t]+)?(?:escritor(?:a)?|cientista|jornalista|músic[oa]|compositor(?:a)?|polític[oa]|presidente|cantor(?:a)?|autor(?:a)?|poeta|pintor(?:a)?|historiador(?:a)?|filósof[oa]|engenheir[oa]|pesquisador(?:a)?|futebolista|atleta|jogador(?:a)?|diretor(?:a)?|ator|atriz|astrônom[oa]|matemátic[oa]|professor(?:a)?|médic[oa]|militar|imperador(?:a)?|filántrop[oa]|filantrop[oa]))(?=[ \t.,;:()\n]|$)/iu;
const V24_BIO_PLACES = /^[\p{Lu}][\p{L}\p{M} .’'\-,]{1,105}(?: \([\p{L}\p{M} .’'\-]+\))?$/u;
const V24_BIO_PREFIX = /^(?:descrição curta|short description|ver desambig[\p{L}\d ]*|desambig[\p{L}\d ]*|sobre|ver também|mais notas|mais fontes|sem fontes|carece de fontes|biografia de pessoa viva|nota de rodapé|em construção|rev|título em itálico|exibetítulo|displaytitle)$/u;
const V24_BIO_HUMAN_BOX = new Set(['info/biografia/wikidata', 'info/música/artista', 'info/artista musical', 'info/nadador']);
const V24_BIO_ROLE_FIELDS = [
    ['nascimento_data', 'data_nascimento', 'datadenascimento', 'data de nascimento', 'nasceu', 'nascimento', 'DatadeNascimento', 'dateofbirth'],
    ['morte_data', 'data_morte', 'datadefalecimento', 'data de morte', 'data_falecimento', 'faleceu', 'falecimento', 'DatadaMorte', 'dateofdeath'],
    ['nascimento_local', 'local_nascimento', 'local de nascimento', 'cidadenatal', 'nascimento_cidade', 'LocaldeNascimento', 'localidaden', 'placeofbirth'],
    ['morte_local', 'local_morte', 'local de morte', 'cidadedamorte', 'morte_cidade', 'LocaldaMorte', 'localidadef', 'placeofdeath']
];

// Literal role pairs whose displayed fields were verified in the native readers.
const V24_BIO_NATIVE = new Map([
    ['Info/Biografia', [73545992, ['nascimento_data','morte_data','nascimento_local','morte_local']]],
    ['Info/Biografia/Wikidata', [73365969, ['nascimento_data','morte_data','nascimento_local','morte_local']]],
    ['Info/Ator', [72882232, ['nascimento_data','morte_data','nascimento_local','morte_local']]],
    ['Info/Futebolista', [73340185, ['nascimento_data','morte_data','nascimento_local','morte_local']]],
    ['Info/Político', [73532937, ['data_nascimento','data_morte','local_nascimento','local_morte']]],
    ['Info/Titular de cargo', [72581852, ['data_nascimento','data_morte','local_nascimento','local_morte']]],
    ['Info/Música/artista', [73532994, ['nascimento_data','morte_data','nascimento_cidade','morte_local']]]
]);

function v24BioLink(raw) {
    const link = /^\[\[([^|#[\]{}<>\r\n]+)(?:\|([^|[\]{}<>\r\n]+))?\]\]$/.exec(raw);
    return link && { target: link[1], label: link[2] ?? link[1] };
}

function v24BioDate(raw) {
    const approximation = raw.match(V24_BIO_APPROX)?.[0] || '';
    const value = raw.slice(approximation.length);
    // Preserve a template and any age, category or calendar options it carries.
    const tpl = /^\{\{(?:DataExt|Dtlink|Dni|Morte)\|([^{}\r\n]+)\}\}$/i.exec(value);
    if (tpl) {
        const args = tpl[1].split('|');
        if (args.length < 3 || !args.slice(0, 3).every(arg => /^\d{1,4}$/.test(arg.trim()))) return null;
        const parts = args.slice(0, 3).map(Number);
        if (!T(...parts)) return null;
        return { kind: 'date', text: raw, year: parts[2], stamp: parts[2] * 10000 + parts[1] * 100 + parts[0], count: 0 };
    }
    const space = /[ \t]+de[ \t]+(\[\[[^\r\n]*?\]\]|\d{4})$/iu.exec(value);
    const dayText = space ? value.slice(0, space.index) : '';
    const dayLink = v24BioLink(dayText), yearLink = space && v24BioLink(space[1]);
    const full = space && V24_BIO_DATE.exec(dayLink?.label || dayText);
    const yearText = space && (yearLink ? yearLink.label : space[1]);
    const current = new Date().getUTCFullYear();
    const monthOnly = new RegExp('^' + V24_BIO_MONTH + '([ \\t]+de[ \\t]+)(\\d{4}|\\[\\[[^\\r\\n]*?\\]\\])$', 'iu').exec(value);
    if (full && V24_BIO_YEAR.test(yearText)) {
        const day = parseInt(full[1], 10), month = V24_BIO_MONTHS.indexOf(full[3].toLowerCase()) + 1, year = Number(yearText);
        const dayTarget = day + ' de ' + V24_BIO_MONTHS[month - 1];
        if (year > current || !T(day, month, year) ||
            (dayLink && dayLink.target !== dayTarget) || (yearLink && yearLink.target !== yearText)) return null;
        const linkedDay = dayLink ? dayText : '[[' + dayTarget + (dayTarget === dayText ? '' : '|' + dayText) + ']]';
        const linkedYear = yearLink ? space[1] : '[[' + yearText + ']]';
        return { kind: 'date', text: approximation + linkedDay + space[0].slice(0, -space[1].length) + linkedYear,
            year, stamp: year * 10000 + month * 100 + day, count: Number(!dayLink) + Number(!yearLink) };
    }
    if (monthOnly) {
        const linked = v24BioLink(monthOnly[3]), year = linked?.label || monthOnly[3];
        if (!V24_BIO_YEAR.test(year) || Number(year) > current || (linked && linked.target !== year)) return null;
        return { kind: 'date', text: linked ? raw : approximation + monthOnly[1] + monthOnly[2] +
            '[[' + year + ']]', year: Number(year), stamp: null, count: Number(!linked) };
    }
    const alone = v24BioLink(value), year = alone?.label || value;
    if (V24_BIO_YEAR.test(year) && Number(year) <= current && (!alone || alone.target === year)) {
        return { kind: 'date', text: alone ? raw : approximation + '[[' + year + ']]',
            year: Number(year), stamp: null, count: Number(!alone) };
    }
    const iso = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
    const dmy = /^(\d{1,2})([-/])(\d{1,2})\2(\d{4})$/.exec(value);
    const parts = iso ? [iso[3], iso[2], iso[1]] : dmy && Number(dmy[1]) > 12 ? [dmy[1], dmy[3], dmy[4]] : null;
    if (!parts) return null;
    const [day, month, dateYear] = parts.map(Number);
    if (dateYear < 1583 || dateYear > current || !T(day, month, dateYear)) return null;
    return { kind: 'date', text: approximation + '[[' + day + ' de ' + V24_BIO_MONTHS[month - 1] + ']] de [[' + dateYear + ']]',
        year: dateYear, stamp: dateYear * 10000 + month * 100 + day, count: 2 };
}

function v24BioSafePlace(raw) {
    const links = [...raw.matchAll(/\[\[[^\r\n]*?\]\]/g)];
    const label = raw.replace(/\[\[[^\r\n]*?\]\]/g, link => v24BioLink(link)?.label || '');
    return V24_BIO_PLACES.test(label) && links.every(link => v24BioLink(link[0])) &&
        !/^(?:cerca|aprox|aparentemente|desconhecid|faleceu|morreu|nasceu|batism|falecid|nascid|entre|possiv|citado)/iu.test(label);
}

function v24BioDateCell(raw) {
    const references = z(raw);
    const end = references[0]?.start ?? raw.length;
    if (references.length && raw.slice(end).replace(/<ref\b[^<>]*\/\s*>|<ref\b[^<>]*>[\s\S]*?<\/ref\s*>/gi, '').trim()) return null;
    const value = raw.slice(0, end).trim();
    const date = v24BioDate(value);
    if (!date) return null;
    const start = raw.indexOf(value);
    return { date, start, end: start + value.length };
}

function v24BioEvent(raw, start) {
    const direct = v24BioDateCell(raw);
    const result = (cell, begin, city, reverse) => ({
        date: cell.date,
        start: start + begin + cell.start, end: start + begin + cell.end,
        place: city, reverse,
    });
    if (direct) return result(direct, 0, null, false);
    const commas = s(raw, [...z(raw), ...me(raw), ...$e(raw)]);
    const readings = [];
    for (const { index } of commas.matchAll(/,/g)) {
        for (const dateFirst of [false, true]) {
            const dateOffset = dateFirst ? 0 : index + 1;
            const placeOffset = dateFirst ? index + 1 : 0;
            const date = v24BioDateCell(dateFirst ? raw.slice(0, index) : raw.slice(index + 1));
            const place = dateFirst ? raw.slice(index + 1) : raw.slice(0, index);
            if (date && v24BioSafePlace(place.trim())) {
                const begin = start + placeOffset + place.indexOf(place.trim());
                readings.push(result(date, dateOffset, { raw: place.trim(), start: begin, end: begin + place.trim().length }, dateFirst));
            }
        }
    }
    return readings.length === 1 ? readings[0] : null;
}

function v24BioInside(source, offset) {
    const owned = V(source, offset);
    return !owned || ['templates', 'html', 'tables', 'links', 'external'].some(key => owned[key]?.length);
}

function v24BioPerson(source, cfg, box, head, start, name) {
    const title = cfg.pageTitle?.replaceAll('_', ' ')?.replace(/ \([^()]+\)$/, '')?.normalize('NFC');
    const headers = box?.fields.filter(field => ['nome', 'name', 'nome_comp', 'nome_nascimento'].includes(field.key)) || [];
    const personBox = box && (c(box) || V24_BIO_HUMAN_BOX.has(box.name));
    const equivalentName = name === title || (personBox && headers.some(field => field.value.trim() === name) &&
        (' ' + name + ' ').includes(' ' + title + ' '));
    if (!equivalentName || !title || title.includes(':') || v24BioInside(source, start)) return false;
    const prefix = head.slice(0, start);
    const tr = b(prefix);
    if (tr.unclosed.length) return false;
    const allowable = [];
    for (const node of tr.nodes.filter(node => node.depth === 0)) {
        const raw = source.slice(node.start, node.end), template = a(i(raw).parts[0]);
        if (node.start === box?.node?.start && personBox || V24_BIO_PREFIX.test(template)) allowable.push(node);
    }
    for (const node of $e(prefix)) {
        if (/^\[\[(?:ficheiro|imagem|file|image):/i.test(source.slice(node.start, node.end))) allowable.push(node);
    }
    return !s(prefix, allowable).replace(/^\uFEFF/, '').trim();
}

function v24BioPlaceLink(value, other) {
    const raw = value.trim();
    const peer = other?.trim();
    if (!peer || !V24_BIO_PLACES.test(raw) || !v24BioSafePlace(peer)) return null;
    const first = /^\[\[[^\r\n]*?\]\](?=$|[, ])/.exec(peer);
    const link = first && v24BioLink(first[0]);
    // The other occurrence explicitly identifies this label in this same event.
    return link && link.label === raw && !/[:#\[\]{}<>]/.test(link.target) && !/\(desambiguação\)$/i.test(link.target)
        ? first[0] : null;
}

function v24BioUniqueRole(fields, keys, index) {
    if (!keys) return null;
    const matches = fields.filter(field => !field.positional &&
        (V24_BIO_ROLE_FIELDS[index].includes(field.key) || field.key === keys[index]));
    return matches.length === 1 && matches[0].key === keys[index] ? matches[0] : null;
}

function v24BioDatesAgree(first, second) {
    return !first || !second || (first.year === second.year &&
        (!first.stamp || !second.stamp || first.stamp === second.stamp));
}

function v24BioLeadEdits(source, cfg, peerEvents) {
    if (!v223ArticleScope(cfg) || cfg.automaticBiographyLead === false || source.length > 4194304 ||
        cfg.sectionOnly || cfg.section != null && cfg.section !== '' || cfg.discussionPage ||
        cfg.pageRedirect || cfg.pageDisambiguation || cfg.structuralRepairs === false || cfg.links === false ||
        /^(?:lista|listas|anexo)\b/i.test(cfg.pageTitle || '')) return [];
    if (!source.slice(0, 16000).includes("'''") ||
        !/\d{4}/.test(source.slice(0, 16000))) return [];
    const layout = et(source), heading = layout.search(/^={2,6}[^=\n].*?={2,6}[ \t]*\r?$/m);
    const head = layout.slice(0, heading < 0 ? 16000 : Math.min(heading, 16000));
    const match = /^(?:\uFEFF)?'''([^'{}<>\[\]\r\n]{2,180})'''(?=[ \t(,<])/m.exec(head);
    if (!match) return [];
    const box = l(source, cfg);
    const start = match.index + (match[0].startsWith('\uFEFF') ? 1 : 0);
    if (t(source).ranges.some(range => range.start <= start && range.end > start && range.kind !== 'quotation-markup')) return [];
    if (!v24BioPerson(source, cfg, box, head, start, match[1].normalize('NFC'))) return [];
    const leadEnd = match.index + match[0].length;
    const lineEnd = source.indexOf('\n', leadEnd);
    const tail = source.slice(leadEnd, Math.min(lineEnd < 0 ? source.length : lineEnd, leadEnd + 1400));
    const tailView = s(tail, [...z(tail), ...me(tail), ...$e(tail)]);
    const layoutView = s(tail, [...z(tail), ...$e(tail)]);
    const ped = /^\s*\(/.exec(tailView);
    const edits = [], add = (startAt, end, text, count) =>
        edits.push({ start: startAt, end, text, count, kind: 'biography-vital-link' });
    const nounBody = text => text.replace(/^\s*(?:[,;][ \t]*)?/, '').replace(/^(?:foi|é|era)[ \t]+/iu, '')
        .replace(/\[\[([^\r\n]+?)\]\]/g, (_, role) => role.split('|').at(-1)).trimStart();
    const evidence = box && V24_BIO_NATIVE.get(v2221InfoboxRead(box.raw)?.title)?.[1];
    const member = (part, number) => {
        if (!part) return;
        if (peerEvents) peerEvents[number] = part;
        if (part.date.count) add(part.start, part.end, part.date.text, part.date.count);
        const otherDateField = box && v24BioUniqueRole(box.fields, evidence, number);
        const otherDate = otherDateField && v24BioDateCell(otherDateField.value)?.date;
        const other = box && v24BioUniqueRole(box.fields, evidence, number + 2);
        const link = part.place && other && v24BioDatesAgree(part.date, otherDate) && v24BioPlaceLink(part.place.raw, other.value);
        if (link) add(part.place.start, part.place.end, link, 1);
    };
    if (ped) {
        const at = ped[0].length;
        let end = -1, depth = 1;
        for (let offset = at; offset < tailView.length; offset++) {
            if (tailView[offset] === '(') depth++;
            if (tailView[offset] === ')' && --depth === 0) { end = offset; break; }
        }
        if (end < 0 || !V24_BIO_PERSON.test(nounBody(tail.slice(end + 1).replace(/^(?:\s*<ref\b[^<>]*\/\s*>)+/gi,'')))) return [];
        let content = tail.slice(at, end), base = leadEnd + at;
        const leadIn = /^(?:\{\{(?:IPA|AFI|IPA-pt|pronúncia)[^{}\r\n]*\}\}[ \t]*[;,][ \t]*)/iu.exec(content);
        if (leadIn) { content = content.slice(leadIn[0].length); base += leadIn[0].length; }
        const contentView = s(content, [...z(content), ...me(content), ...$e(content)]);
        const separators = [...contentView.matchAll(/[–—-]/g)].filter(separator => separator[0] !== '-' ||
            /[ \t]/.test(content[separator.index - 1] || '') && /[ \t]/.test(content[separator.index + 1] || ''));
        for (const node of me(content)) {
            if (/^\{\{(?:snd|spaced ndash)\}\}$/i.test(content.slice(node.start, node.end))) {
                separators.push({ index: node.start, 0: content.slice(node.start, node.end) });
            }
        }
        if (separators.length > 1) return [];
        const separator = separators[0];
        const birth = v24BioEvent(separator ? content.slice(0, separator.index) : content, base);
        const after = separator ? separator.index + separator[0].length : null;
        const death = after === null ? null : v24BioEvent(content.slice(after), base + after);
        if (birth && death && (birth.date.year > death.date.year ||
            birth.date.stamp && death.date.stamp && birth.date.stamp > death.date.stamp)) return [];
        if (birth && after !== null && !death || !birth && death) return [];
        member(birth, 0);
        member(death, 1);
        // Only reorder a pair if no citation or qualifier would change owner.
        // Put all existing edits into the reordered text, then replace one span.
        const reorder = (part, segmentStart, segmentEnd) => {
            if (!part?.reverse || !part.place || !/^[ ,\t]+$/.test(source.slice(part.end, part.place.start)) ||
                /[\r\n<>]|\{\{/.test(source.slice(segmentStart, segmentEnd))) return;
            const date = edits.find(edit => edit.start === part.start);
            const place = edits.find(edit => edit.start === part.place.start);
            for (const edit of [date, place]) if (edit) edits.splice(edits.indexOf(edit), 1);
            add(part.start, part.place.end, (place?.text || part.place.raw) + ', ' + (date?.text || source.slice(part.start, part.end)),
                1 + (date?.count || 0) + (place?.count || 0));
        };
        if (separator && birth && death && separator[0] === '-' && !/[<>]/.test(content)) {
            const left = content.slice(0, separator.index).trimEnd().length;
            const right = after + (/^[ \t]*/.exec(content.slice(after))[0].length);
            add(base + left, base + right, ' – ', 1);
        }
        reorder(birth, base, base + (separator?.index ?? content.length));
        if (death) reorder(death, base + after, base + content.length);
    } else {
        // A clause immediately attached to the bold subject is still part of the
        // lead identification. A relative clause or later sentence is not.
        const life = /^[ \t]*,[ \t]*(?:nascid[oa]|falecid[oa]) em[ \t]+/iu.exec(layoutView);
        const boundary = life && /,\s*(?:foi|é|era)\s/iu.exec(layoutView.slice(life[0].length));
        if (!boundary) return [];
        const dateAt = life[0].length, end = dateAt + boundary.index;
        if (!V24_BIO_PERSON.test(nounBody(tail.slice(end)))) return [];
        const date = v24BioDateCell(tail.slice(dateAt, end));
        if (date?.date.count) add(leadEnd + dateAt + date.start, leadEnd + dateAt + date.end, date.date.text, date.date.count);
    }
    return edits;
}

const V24_NATIVE_FIELD_MAP = new Map([
    ['Info/Assentamento/Espanha', {'gentilicio':'gentílico','gentilicis':'gentílico','lloc_web':'sítio','partido':'subdivisão_nome3'}],
    ['Info/Assentamento/Itália', {'Divisione amm grado 2':'cidade_metro','Patrono':'padroeiro','Festivo':'feriado'}],
    ['Info/Empresa', {'légende image':'imagem_legenda','Gründungsdatum':'fundacao','Homepage':'website'}],
    ['Info/Alimento', {'ingrediente_principal':'ingredientes'}],
    ['Info/Erupção', {'VEI':'IEV'}],
    ['Info/Barragem', {'localização':'localizacao'}],
    ['Info/Linguagem de computador', {'obra':'website'}],
    ['Info/Linguagem de programação', {'obra':'website'}],
]);
const V24_DUPLICATES = new Map([
    ['Info/Software', new Set(['desenvolvedor'])], ['Info/Missão', new Set(['astronautas'])],
    ['Info/Televisão', new Set(['diretor'])], ['Info/Político', new Set(['nome_comp'])],
]);
const V24_SOFTWARE_NATIVE_FIELDS = new Set(['nome','logo','screenshot','legenda','imagem_tamanho',
    'desenvolvedor','data_do_lançamento','última_versão','data_última_versão','plataforma',
    'sistema_operacional','licença','website','repositório','repo','gênero','linguagem',
    'lançamento','logo_alt','logo_escala','logotipo_tamanho','logo_tamanho']);

function v24BioWebsiteValue(raw) {
    const value = raw.trim();
    return /^(?:https?:\/\/[^\s{}<>]+|\[https?:\/\/[^\s{}<>\[\]]+[ \t]+[^{}<>\[\]\r\n]+\]|\{\{URL\|https?:\/\/[^\s{}<>|]+\}\})$/i.test(value);
}

function v24BioSoftwareAlias(raw, source, cfg, box) {
    if (cfg.v2221InfoboxSourceWiki && cfg.v2221InfoboxSourceWiki !== 'en' ||
        cfg.automaticParameterNames === false || cfg.multilingual === false) return null;
    const fields = box.fields;
    if (fields.some(field => field.positional || !V24_SOFTWARE_NATIVE_FIELDS.has(field.key)) ||
        !fields.some(field => field.key === 'nome' && field.value.trim()) ||
        new Set(fields.map(field => field.key)).size !== fields.length ||
        !v2222InfoboxReferenceRenderers(source, raw)) return null;
    const edits = [{ start:box.headerStart, end:box.headerEnd, text:'Info/Software' }];
    const rename = { repo:'repositório', logotipo_tamanho:'logo_tamanho' };
    for (const field of fields) {
        if (!Object.hasOwn(rename, field.key) || !field.value.trim()) continue;
        if (fields.some(other => other.key === rename[field.key]) || !v2222InfoboxSafeValue(field.value)) return null;
        edits.push({ start:field.keyStart, end:field.keyEnd, text:rename[field.key] });
    }
    return { text:n(raw, edits), count:edits.length };
}

function v24BioNativeBox(raw, source, cfg) {
    if (cfg.infoboxes === false) return null;
    const box = v2221InfoboxRead(raw);
    if (!box || !(V24_DUPLICATES.has(box.title) || V24_NATIVE_FIELD_MAP.has(box.title) ||
          V24_BIO_NATIVE.has(box.title) || box.title === 'Infobox software') ||
        !v2221FocusedScope(source, cfg)) return null;
    const at = source.indexOf(raw);
    if (at < 0 || source.indexOf(raw, at + raw.length) >= 0 || v24BioInside(source, at)) return null;
    if (box.title === 'Infobox software') return v24BioSoftwareAlias(raw, source, cfg, box);
    const fields = box.fields, edits = [], unique = key => {
        const matches = fields.filter(field => field.key === key && !field.positional);
        return matches.length === 1 ? matches[0] : null;
    };
    let count = 0;
    const edit = (start, end, text, amount = 1) => { edits.push({ start, end, text }); count += amount; };
    const duplicateKeys = V24_DUPLICATES.get(box.title);
    if (duplicateKeys && cfg.automaticParameterDuplicates !== false) {
        for (const key of duplicateKeys) {
            const matches = fields.filter(field => field.key === key && !field.positional);
            if (matches.length !== 2 || !matches[1].value.trim()) continue;
            const [first, last] = matches.map(field => field.value.trim());
            if ((!first || first === last) && !/[<>]|<!--|\{\{|\[\[/.test(first) &&
                !/[<>]|<!--|\{\{/.test(last)) edit(matches[0].start - 1, matches[0].end, '');
        }
    }
    const map = V24_NATIVE_FIELD_MAP.get(box.title);
    if (map && cfg.automaticParameterNames !== false && cfg.multilingual !== false) {
        for (const key of Object.keys(map)) {
            const field = unique(key), target = map[key];
            if (!field?.value.trim() || fields.some(other => Object.hasOwn(map, other.key) && other.key !== key && map[other.key] === target ||
                other.key === target) || /<!--|\{\{\{|#cite[_-]/.test(field.value) ||
                !v2222InfoboxSafeValue(field.value) || !v2222InfoboxReferenceRenderers(source, field.value)) continue;
            if (key === 'partido' && (!/^(?:partido judicial|\[\[partido judicial\]\])$/i.test(unique('subdivisão_tipo3')?.value.trim() || '') ||
                !/^\[\[Partido judicial (?:de|do|da) /i.test(field.value.trim()))) continue;
            if (key === 'Divisione amm grado 2' && (fields[0]?.value.trim() !== 'comuna' ||
                !/^\[\[[^\n\]]+\(cidade metropolitana\)/i.test(field.value.trim()))) continue;
            if (key === 'légende image' && !unique('imagem')?.value.trim()) continue;
            if (['Homepage','obra','lloc_web'].includes(key) &&
                (fields.some(other => other !== field && ['site','sítio','url','website','sítio_web'].some(alias => alias === other.key)) ||
                    !v24BioWebsiteValue(field.value))) continue;
            if (key === 'Gründungsdatum' && unique('fundação')) continue;
            if (key === 'VEI' && (!/^[0-8]\b/.test(field.value.trim()) || unique('iev'))) continue;
            edit(field.keyStart, field.keyEnd, target);
        }
    }
    const person = V24_BIO_NATIVE.get(box.title);
    if (person && cfg.automaticBiographyFields !== false && cfg.automaticInfoboxValues !== false &&
        !fields.some(field => /(?:calend[aá]rio|calendar|subbox|incorporar|nested|child)/i.test(field.key) && field.value.trim())) {
        const peerEvents = [];
        const locations = [2,3].map(role => v24BioUniqueRole(fields, person[1], role));
        if (locations.some(field => field && V24_BIO_PLACES.test(field.value.trim()))) v24BioLeadEdits(source, cfg, peerEvents);
        for (const role of [0,1]) {
            const field = v24BioUniqueRole(fields, person[1], role);
            const date = field && /\d{4}/.test(field.value) && v24BioDateCell(field.value);
            if (date?.date.count && !date.date.text.includes('|') && date.date.stamp) {
                edit(field.valueStart + date.start, field.valueStart + date.end, date.date.text, date.date.count);
            }
            const location = locations[role], peer = peerEvents[role];
            const link = location && peer?.place && v24BioDatesAgree(date?.date, peer.date) &&
                v24BioPlaceLink(location.value, peer.place.raw);
            if (link) {
                const value = location.value.trim(), start = location.valueStart + location.value.indexOf(value);
                edit(start, start + value.length, link);
            }
        }
    }
    return edits.length ? { text:n(raw, edits), count } : null;
}

function v24InfoboxFollowingLead(source, node, cfg) {
    if (cfg.structuralRepairs === false || cfg.sectionOnly || cfg.section != null && cfg.section !== '' ||
        !v223ArticleScope(cfg) || v24BioInside(source, node.start)) return null;
    const tail = source.slice(node.end, node.end + 230);
    const match = /^[ \t]*'''([^'{}\[\]\r\n]{2,180})'''(?=[ \t(,<])/.exec(tail);
    const title = cfg.pageTitle?.replaceAll('_', ' ')?.replace(/ \([^()]+\)$/, '')?.normalize('NFC');
    if (!match || !title || title !== match[1].normalize('NFC')) return null;
    const prefix = source.slice(0, node.start);
    if (prefix.length > 3500) return null;
    const permissible = b(prefix).nodes.filter(item => item.depth === 0 &&
        V24_BIO_PREFIX.test(a(i(prefix.slice(item.start, item.end)).parts[0])));
    if (s(et(prefix), permissible).replace(/^\uFEFF/, '').trim()) return null;
    const end = node.end + match[0].indexOf("'''");
    return { end, separator:source.includes('\r\n') ? '\r\n' : '\n' };
}

function v223BiographyPlan(source, cfg = {}) {
    return v223SourcePlan(source, v2223BiographyFooterEdits(source, cfg).concat(v24BioLeadEdits(source, cfg)));
}

function v223BiographyProof(before, after, plan, cfg) {
    return v222PlanProof(before, after, plan, cfg, v223BiographyPlan);
}

const V223_ARQUIVO_HOSTS = new Set(['archive.org', 'web.archive.org', 'arquivo.pt', 'archive.today',
    'archive.is', 'archive.ph', 'archive.fo', 'archive.li', 'archive.vn', 'archive.md',
    'webcitation.org', 'www.webcitation.org', 'perma.cc']);
const V223_ARCHIVE_FORMAT = /^[^{}\[\]<>\s|]+$/;

function v223URL(value, { relative = false, publicSource = false } = {}) {
    if (typeof value !== 'string') return null;
    let literal = value.trim().replace(/&(?:amp;|#0*38;|#x0*26;)/gi, '&');
    if (relative && literal.startsWith('//')) literal = 'https:' + literal;
    if (!/^https?:\/\//i.test(literal) || !V223_ARCHIVE_FORMAT.test(literal) || /[\\\u0000-\u001f\u007f]/.test(literal)) return null;
    try {
        const url = new URL(literal);
        if (url.username || url.password) return null;
        const host = url.hostname.toLowerCase().replace(/\.$/, '');
        if (publicSource && (!/^(?:[a-z0-9-]+\.)+[a-z][a-z0-9-]*$/i.test(host) ||
            /(?:^|\.)(?:local|localhost|lan|intranet|internal|home|test|invalid)$/.test(host) ||
            (url.port && !['80', '443'].includes(url.port)) || V223_ARQUIVO_HOSTS.has(host) ||
            /(?:^|\/)(?:private|my-account|intranet)(?:\/|$)|;jsessionid=/i.test(url.pathname) ||
            [...url.searchParams.keys()].some(key => /token|session|signature|password|passwd|credential|api[_-]?key|access[_-]?key|^(?:x-amz-|x-goog-)|^(?:auth|sig|saml|sso|ticket|jwt|key-pair-id|policy)$/i.test(key)))) return null;
        const fragment = url.hash;
        url.hash = '';
        return { href: url.href, fragment, literal, host };
    } catch { return null; }
}

function v223Date(value, kind = 'archive') {
    const raw = typeof value === 'string' ? value.trim() : '';
    if (!raw || /[<>{}[\]|]/.test(raw)) return null;
    const parsed = v218CitationDateValue(raw, kind) || v219SupplementalCitationDateValue(raw, kind);
    if (parsed?.precision !== 'day') return null;
    const { year, month, day } = parsed.identity;
    return [year, String(month).padStart(2, '0'), String(day).padStart(2, '0')].join('-');
}

function v223Stamp(stamp) {
    if (!/^[0-9]{14}$/.test(stamp)) return null;
    const date = stamp.slice(0, 4) + '-' + stamp.slice(4, 6) + '-' + stamp.slice(6, 8);
    const time = stamp.slice(8, 10) + ':' + stamp.slice(10, 12) + ':' + stamp.slice(12);
    const iso = date + 'T' + time + 'Z';
    const instant = new Date(iso);
    return Number.isFinite(instant.getTime()) && instant.toISOString() === date + 'T' + time + '.000Z' &&
        Number(stamp.slice(0, 4)) >= 1990 && instant.getTime() <= Date.now() ? date : null;
}

function v223WebCiteDate(key) {
    if (!/^[A-Za-z0-9]{9,10}$/.test(key) || /^\d+$/.test(key)) return null;
    const alphabet = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz';
    let code = 0n;
    for (const char of key) code = code * 62n + BigInt(alphabet.indexOf(char));
    const value = new Date(Number(code.toString().slice(0, 10)) * 1000);
    return Number.isFinite(value.getTime()) && value.getUTCFullYear() >= 1990 && value.getTime() <= Date.now()
        ? value.toISOString().slice(0, 10) : null;
}

function v223ArchiveAddress(value) {
    const address = v223URL(value, { relative: true });
    if (!address) return null;
    const url = new URL(address.href);
    if (url.port) return null;
    const path = url.pathname + url.search;
    let match;
    let provider;
    if (address.host === 'web.archive.org') {
        provider = 'wayback';
        match = /^\/(?:web\/)?(\d{8,14}|\*)([a-z]+_)?\/(https?:\/\/.+)$/i.exec(path);
    } else if (address.host === 'arquivo.pt') {
        provider = 'arquivo';
        match = /^\/(?:wayback|noFrame\/replay)\/(\d{14})([a-z]+_)?\/(https?:\/\/.+)$/i.exec(path);
        if (url.pathname === '/textsearch' && [...url.searchParams].length === 1 && url.searchParams.has('metadata')) {
            const meta = /^(https?:\/\/.+)\/(\d{14})$/i.exec(url.searchParams.get('metadata'));
            const original = meta && v223URL(meta[1], { publicSource: true });
            const date = meta && v223Stamp(meta[2]);
            return original && date && !address.fragment ? { ...address, provider, stamp: meta[2], date, original,
                metadata: true, complete: false, mode: '' } : null;
        }
    } else if (/^archive\.(?:today|is|ph|fo|li|vn|md)$/.test(address.host)) {
        provider = 'archive-today';
        match = /^\/(\d{4}\.\d{2}\.\d{2}-\d{6})()(?:\/)(https?:\/\/.+)$/i.exec(path);
        if (!match && /^\/[a-z0-9]+$/i.test(path)) return { ...address, provider, complete: false, mode: '' };
    } else if (['webcitation.org', 'www.webcitation.org'].includes(address.host)) {
        provider = 'webcite';
        const key = /^\/([a-z0-9]+)$/i.exec(path)?.[1];
        return { ...address, provider, date: key ? v223WebCiteDate(key) : null, complete: false, mode: '' };
    }
    if (!match) return null;
    const original = v223URL(match[3] + address.fragment, { publicSource: true });
    if (!original) return null;
    const stamp = match[1].replace(/[.-]/g, '');
    const date = v223Stamp(stamp);
    if (!date && (provider !== 'wayback' || !/^(?:\d{8,13}|\*)$/.test(stamp))) return null;
    return { ...address, provider, stamp, date, original, mode: match[2] || '', complete: !!date, metadata: false };
}

function v223SameSource(a, b) {
    return !!(a && b && a.href === b.href && (!a.fragment || !b.fragment || a.fragment === b.fragment));
}

function v223Playback(capture, source) {
    return capture.href.replace(/^http:/i, 'https:') + (source.fragment || capture.fragment || '');
}

function v223LiteralURLFromField(value) {
    const text = value.trim();
    if (v223URL(text, { relative: true })) return text;
    const bracket = /^\[(https?:\/\/[^\s[\]<>]+)(?:[ \t]+(?:arquivo|archive|cópia arquivada|captura))?[ \t]*\]$/i.exec(text);
    return bracket?.[1] ?? null;
}

function v223MetadataCapture(row, entry) {
    if (!row || Number(row.statusCode) !== 200 || typeof row.linkToArchive !== 'string') return null;
    const capture = v223ArchiveAddress(row.linkToArchive);
    const reported = v223URL(row.originalURL, { publicSource: true });
    if (!capture?.complete || capture.provider !== 'arquivo' || !v223SameSource(reported, entry.target) ||
        !v223SameSource(capture.original, entry.target) || capture.stamp !== String(row.tstamp)) return null;
    return { ...capture, mime: typeof row.mimeType === 'string' ? row.mimeType.split(';')[0].trim().toLowerCase() : '',
        title: typeof row.title === 'string' ? row.title : '', rawFile: row.linkToOriginalFile || '' };
}

function v223ValidCapture(capture, entry, verifyStored = false) {
    if (!capture?.complete || !v23ArchiveTargetMatches(capture, entry.target) ||
        (entry.publication && capture.date < entry.publication) ||
        (entry.archiveDay && capture.date !== entry.archiveDay) ||
        (entry.capture?.metadata && capture.stamp !== entry.capture.stamp) ||
        (/\.pdf(?:$|\?)/i.test(entry.target.href) && capture.mime && capture.mime !== 'application/pdf')) return false;
    return !verifyStored || (capture.stamp === entry.capture?.stamp && capture.provider === entry.capture.provider);
}

const V223_ARCHIVE_FIELDS = ['arquivourl', 'archive-url', 'archiveurl', 'arquivo-url', 'urlarquivo',
    'url-arquivo', 'urlarchivo', 'urlarchivio', 'archiv-url', 'arxiuurl'];
const V223_ARCHIVE_DATES = ['arquivodata', 'archive-date', 'archivedate', 'arquivo-data', 'dataarquivo',
    'data-arquivo', 'fechaarchivo', 'dataarchivio', 'archiv-datum', 'arxiudata'];
const V223_CHAPTER_URLS = ['capítulo-url', 'capítulourl', 'capitulourl', 'url-capítulo', 'urlcapitulo', 'urlcapítulo',
    'chapter-url', 'chapterurl', 'section-url', 'article-url', 'contribution-url', 'entry-url'];
const V223_CITATION_STATES = ['urlmorta', 'urlmorto', 'dead-url', 'deadurl', 'url-status', 'datali',
    'li', 'ligação inativa', 'ligação inactiva', 'urlmorto', 'urlmuerta', 'urlestat'];
const V223_DEAD_MARKERS = new Set(['ligação inativa', 'ligação inactiva', 'dead link', 'deadlink',
    'lien brisé', 'link quebrado', 'inativa', 'link inativo']);
const V223_CITATION_TIMES = ['data', 'date', 'fecha', 'datum'];
const V223_CITATION_ACCESS = ['acessodata', 'access-date', 'accessdate', 'consulta', 'fechaacceso', 'consulté le'];
const V223_CITATION_TITLES = ['título', 'titulo', 'title', 'títol', 'titolo', 'titre'];
const V223_MONTH_NAMES = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho',
    'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'];
const V223_ARCHIVE_LOCAL_FIELDS = /\|\s*(?:wayb|(?:arquivo|archive)[- _]?(?:url|date|data)|urlarchivio|arxiuurl|urlarquivo|url-arquivo|urlarchivo|archiv-url)\s*=/i;
const V223_ARCHIVE_LOCAL_MARKERS = /\{\{\s*(?:predefinição\s*:\s*)?(?:webarchive|ligaç[ãa]o[ _]inac?tiva|dead[ _]?link|lien[ _]brisé|link[ _](?:quebrado|inativo)|inativa)\b/i;

function v223ReadCall(raw) {
    const parsed = v222Fields(raw);
    if (!parsed || parsed.parts.length !== parsed.fields.length + 1 ||
        new Set(parsed.fields.map(field => field.key.toLowerCase())).size !== parsed.fields.length) return null;
    const head = v215TemplateTitle(parsed.header).trim().replace(/_/g, ' ').toLowerCase();
    if (!/^[\p{L}\p{M}\d /()_-]+$/u.test(head)) return null;
    return { raw, head, parsed, fields: parsed.fields };
}

function v223Field(call, names) {
    const fields = call.fields.filter(field => names.includes(field.key.toLowerCase()));
    const filled = fields.filter(field => field.value.trim());
    const field = filled[0] ?? fields[0] ?? null;
    return { fields, field, value: field?.value.trim() ?? '', conflict: filled.length > 1 };
}

function v223Writer(call) {
    const patches = new Map();
    const additions = new Map();
    const counts = new Set();
    function set(group, key, value, rename = false) {
        const field = group?.field;
        if (!key || typeof value !== 'string' || /[\r\n]/.test(value)) return false;
        if (rename && field && call.fields.some(item => item !== field && item.key === key)) return false;
        if (field) {
            if (value !== field.value.trim()) {
                const padding = /^([ \t]*)[\s\S]*?([ \t\r\n]*)$/.exec(field.value);
                patches.set(field.valueStart, { start: field.valueStart, end: field.end, text: padding[1] + value + padding[2] });
                counts.add(key);
            }
            if (rename && key !== field.key) {
                patches.set(field.keyStart, { start: field.keyStart, end: field.keyEnd, text: key });
                counts.add(key);
            }
        } else {
            additions.set(key, value);
            counts.add(key);
        }
        return true;
    }
    function remove(group) {
        for (const field of group?.fields || []) {
            patches.delete(field.valueStart);
            patches.delete(field.keyStart);
            patches.set(field.start - 1, { start: field.start - 1, end: field.end, text: '' });
            counts.add(field.key);
        }
    }
    function finish() {
        let text = v24SyntaxApply(call.raw, [...patches.values()]);
        if (additions.size) {
            const lines = /(\r?\n)([ \t]*)\|([ \t]*)/.exec(call.raw);
            const separator = lines ? lines[1] + lines[2] + '|' + lines[3] : '|';
            const end = text.slice(0, -2).trimEnd().length;
            text = text.slice(0, end) + [...additions].map(([key, value]) => separator + key + '=' + value).join('') + text.slice(end);
        }
        return { text, count: text !== call.raw ? counts.size : 0 };
    }
    return { set, remove, finish };
}

function v223ObservationDate(value) {
    const text = value.trim().toLowerCase();
    if (!text) return '';
    const exact = v223Date(text, 'date');
    if (exact) {
        const [year, month, day] = exact.split('-');
        return Number(day) + ' de ' + V223_MONTH_NAMES[Number(month) - 1] + ' de ' + year;
    }
    const monthYears = /^([\p{L}]+)(?: de)? (19\d\d|20\d\d)$/u.exec(text);
    if (!monthYears || Number(monthYears[2]) > new Date().getUTCFullYear()) return null;
    const aliases = [
        ['january', 'janvier'], ['february', 'février'], ['march', 'mars'], ['april', 'avril'], ['may', 'mai'],
        ['june', 'juin'], ['july', 'juillet'], ['august', 'août'], ['september', 'septembre'],
        ['october', 'octobre'], ['november', 'novembre'], ['december', 'décembre'],
    ];
    const at = V223_MONTH_NAMES.findIndex((month, index) => month === monthYears[1] || aliases[index].includes(monthYears[1]));
    return at < 0 ? null : V223_MONTH_NAMES[at] + ' de ' + monthYears[2];
}

function v223DeadMarker(node, source, target) {
    if (!node) return null;
    const call = v223ReadCall(source.slice(node.start, node.end));
    if (!call || !V223_DEAD_MARKERS.has(call.head) ||
        call.fields.some(field => !['data', 'date', 'url'].includes(field.key.toLowerCase()))) return null;
    const dates = v223Field(call, ['data', 'date']);
    const url = v223Field(call, ['url']);
    if (dates.conflict || url.conflict || (url.value && !v223SameSource(v223URL(url.value, { publicSource: true }), target))) return null;
    const date = v223ObservationDate(dates.value);
    return date === null ? null : { ...node, date, explicitURL: !!url.value };
}

function v223ArchiveTemplateCapture(node, source, target) {
    if (!node) return null;
    const call = v223ReadCall(source.slice(node.start, node.end));
    if (!call || !['webarchive', 'wayback'].includes(call.head)) return null;
    const url = v223Field(call, ['url']);
    const date = v223Field(call, ['date', 'data', 'datum']);
    if (url.conflict || date.conflict || !url.value) return null;
    let capture = v223ArchiveAddress(url.value);
    if (call.head === 'wayback' && !capture && v223Stamp(date.value) && v223URL(url.value)) {
        capture = v223ArchiveAddress('https://web.archive.org/web/' + date.value + '/' + url.value);
    }
    return capture?.complete && v223SameSource(capture.original, target) &&
        (!date.value || date.value === capture.stamp || v223Date(date.value) === capture.date) ? capture : null;
}

function v23ArchiveDateFloor(call) {
    const date = v223Field(call, V223_CITATION_TIMES);
    const year = v223Field(call, ['ano', 'year', 'año', 'année', 'jahr', 'any', 'anno']);
    if (date.conflict || year.conflict) return false;
    const value = date.value || year.value;
    if (!value || /[<>{}[\]|]/.test(value)) return null;
    const read = v218CitationDateValue(value, 'date') || v219SupplementalCitationDateValue(value, 'date');
    if (!read?.identity || !['day', 'month', 'year'].includes(read.precision)) return null;
    const parts = read.identity;
    if (year.value && (!/^\d{4}$/.test(year.value) || Number(year.value) !== Number(parts.year))) return false;
    if (parts.year < 1000 || parts.year > 9999) return null;
    return [parts.year, parts.month || 1, parts.day || 1].map((part, index) => String(part).padStart(index ? 2 : 4, '0')).join('-');
}

function v23ArchiveTargetMatches(capture, target) {
    return !!(capture?.original && target && capture.original.href === target.href &&
        (!capture.fragment || capture.fragment === target.fragment));
}

function v23ArchiveStatusKey(entry, writer, capture) {
    const status = entry.state.value.toLowerCase();
    if (entry.state.field?.key !== 'url-status' || !['unfit', 'usurped'].includes(status) || entry.tweet ||
        !v223ValidCapture(capture, entry) ||
        !v222CitationTargetAccepted(v2222CitationContext(entry.raw), 'urlmorta', entry.reader)) return;
    writer.set(entry.state, 'urlmorta', status, true);
}

function v223ArchiveCitation(raw) {
    const call = v223ReadCall(raw);
    if (!call) return null;
    const ctx = v2222CitationContext(raw, true);
    const reader = ctx && v2215CitationReader(ctx);
    const tweet = ['citar tweet', 'cite tweet'].includes(call.head);
    if (!tweet && (!reader || !v222CitationTargetAccepted(ctx, 'arquivourl', reader) ||
        !v222CitationTargetAccepted(ctx, 'arquivodata', reader))) return null;
    const field = names => v223Field(call, names);
    const original = field(['url']);
    const chapter = field(V223_CHAPTER_URLS);
    const archived = field(V223_ARCHIVE_FIELDS);
    const archiveDate = field(V223_ARCHIVE_DATES);
    const compact = field(['wayb']);
    const state = field(V223_CITATION_STATES);
    const extraArchive = field(['urlarchivio2']);
    const extraDate = field(['dataarchivio2']);
    if ([original, chapter, archived, archiveDate, compact, state, extraArchive, extraDate].some(group => group.conflict)) return null;
    if ([original, chapter, archived, archiveDate, compact, state].some(group =>
        group.fields.some(item => /<!--|[{}<>]/.test(item.value)))) return null;
    const title = field(V223_CITATION_TITLES);
    const publication = v23ArchiveDateFloor(call);
    if (publication === false) return null;
    const accessDay = v223Date(field(V223_CITATION_ACCESS).value, 'access');
    const mainTarget = v223URL(original.value, { publicSource: true });
    const chapterTarget = v223URL(chapter.value, { publicSource: true });
    let target = mainTarget || chapterTarget;
    if (tweet) {
        const user = field(['usuário', 'usuario', 'utilizador', 'user']);
        const number = field(['number', 'número', 'numero']);
        if (user.conflict || number.conflict || !/^[A-Za-z0-9_]{1,15}$/.test(user.value) || !/^[1-9][0-9]{5,20}$/.test(number.value)) return null;
        target = v223URL('https://twitter.com/' + user.value + '/status/' + number.value, { publicSource: true });
        if (original.value && !v223SameSource(target, v223URL(original.value, { publicSource: true }))) return null;
    }
    const literalArchive = archived.value && v223LiteralURLFromField(archived.value);
    const capture = literalArchive && v223ArchiveAddress(literalArchive);
    const wayb = compact.value && (v223ArchiveAddress(compact.value) ||
        (target && v223Stamp(compact.value) &&
            v223ArchiveAddress('https://web.archive.org/web/' + compact.value + '/' + target.literal)));
    let alternate = null;
    if (original.value && chapter.value) {
        if (tweet || !mainTarget || !chapterTarget || state.value || compact.value) return null;
        if (capture) {
            const matching = [chapterTarget, mainTarget].filter(value => v23ArchiveTargetMatches(capture, value));
            if (!matching.length || matching.length === 2 && !v223SameSource(mainTarget, chapterTarget)) return null;
            target = matching[0];
        } else {
            target = chapterTarget;
            if (!archiveDate.value && !v223SameSource(chapterTarget, mainTarget)) alternate = mainTarget;
        }
    }
    return { call, reader, tweet, original, chapter, archived, archiveDate, compact, state, title, extraArchive, extraDate,
        target, alternate, capture: capture || null, wayb: wayb || null,
        publication, accessDay, archiveDay: v223Date(archiveDate.value), literalArchive };
}

function v223PublicLink(raw) {
    const match = /^\[(https?:\/\/[^\s<>{}[\]|]+)(?:[ \t]+([^\r\n<>{}[\]|]+))?\]$/i.exec(raw);
    return match ? v223URL(match[1], { publicSource: true }) : null;
}

function v223HtmlBankAllows(source, node, ref, context) {
    if (!ref?.container?.valid || !ref.attrs?.name || ref.renderer?.group ||
        ref.group !== (ref.container.attrs.group || '') || ref.body.trim() !== source.slice(node.start, node.end) ||
        context.protected.some(range => range.start < node.end && node.start < range.end)) return false;
    const owner = v219IndexedSyntaxContext(context.view, ref.container.start) || v24SyntaxContext(context.view, ref.container.start);
    return ['templates', 'html', 'tables', 'links', 'external'].every(key => !owner[key]?.length);
}


function v223DraftArchiveScope(cfg, source) {
    return v223ArticleScope(cfg) || (typeof source === 'string' && cfg.markup !== false &&
        !cfg.discussionPage && e.v2215ArticleDraftContext(cfg, source));
}

function v23ArchiveIgnoreNode(source, node, context) {
    return node && /^\{\{\s*(?:predefinição\s*:\s*)?cbignore\s*\}\}$/iu.test(source.slice(node.start, node.end)) &&
        !context.protected.some(range => range.start < node.end && node.start < range.end);
}
function v223ArchiveInventory(source, cfg, localOnly = false) {
    const scan = v23ArchiveScan(source, cfg, localOnly);
    let step = scan.next();
    while (!step.done) step = scan.next();
    return step.value;
}

function* v23ArchiveScan(source, cfg, localOnly = false) {
    if (!v223DraftArchiveScope(cfg, source) || cfg.citations === false || !/https?:\/\/|citar[ _]tweet|cite[ _]tweet/i.test(source)) return [];
    const context = v2217ReferenceOwnerContext(source);
    if (!localOnly && source.length > 24000) yield;
    const reference = v24SyntaxReferences(source);
    if (!localOnly && source.length > 24000) yield;
    const nodes = [...context.nodes].sort((a, b) => a.start - b.start);
    const byStart = new Map(nodes.map(node => [node.start, node]));
    const definitions = new Map();
    const entries = [];
    const headingRows = [...reference.view.matchAll(/^[ \t]*={2,6}[ \t]*([^=\r\n]+?)[ \t]*={2,6}[ \t]*$/gm)];
    const isSourcesHeading = value => /^(?:bibliografia|leitura adicional|obras citadas|fontes|ligações externas|referências bibliográficas)$/.test(norm(value));
    let activeHeading = '';
    let headingIndex = 0;
    let refIndex = 0;
    for (const ref of reference.refs) {
        if (ref.body === null || !ref.attrs?.name) continue;
        const identity = ref.group + '\0' + ref.attrs.name;
        definitions.set(identity, (definitions.get(identity) || 0) + 1);
    }
    const after = (end, bound) => {
        const space = /^[ \t]*/.exec(source.slice(end, Math.min(end + 300, bound)))[0].length;
        const node = byStart.get(end + space);
        return node?.end <= bound ? node : null;
    };
    function referenceKey(ref) {
        return ref?.attrs?.name ? ref.group + '\0' + ref.attrs.name : '';
    }
    const ignoredRefs = new Set();
    const ignoredNames = new Set();
    const ignores = nodes.filter(node => v23ArchiveIgnoreNode(source, node, context));
    let ignoredIndex = 0;
    if (ignores.length) for (const ref of reference.refs) {
        while (ignores[ignoredIndex]?.end <= ref.start) ignoredIndex++;
        const lineEnd = source.indexOf('\n', ref.end);
        const following = after(ref.end, lineEnd === -1 ? source.length : lineEnd);
        if (ref.valid && (ignores[ignoredIndex]?.start < ref.end || v23ArchiveIgnoreNode(source, following, context))) {
            ignoredRefs.add(ref.start);
            if (referenceKey(ref)) ignoredNames.add(referenceKey(ref));
        }
    }
    let scanned = 0;
    for (const node of nodes) {
        if (!localOnly && source.length > 24000 && ++scanned % 96 === 0) yield;
        const raw = source.slice(node.start, node.end);
        if (!localOnly && /^\{\{\s*(?:predefinição\s*:\s*)?webarchive\b/i.test(raw) &&
            /\|\s*url(?:[2-9]|10)?\s*=\s*https?:\/\/arquivo\.pt\/textsearch\?metadata=/i.test(raw) &&
            v2217ReferenceLiteralCall(source, node, context)) {
            const call = v223ReadCall(raw);
            const matches = call?.fields.filter(field => /^url(?:[2-9]|10)?$/.test(field.key))
                .map(field => ({ field, capture: v223ArchiveAddress(field.value) }))
                .filter(row => row.capture?.metadata);
            if (matches?.length === 1) {
                const [{ field, capture }] = matches;
                const suffix = field.key.slice(3);
                const archiveDate = v223Field(call, ['date' + suffix, 'data' + suffix]);
                const archiveDay = v223Date(archiveDate.value);
                if (!archiveDate.conflict && (!archiveDate.value || archiveDay === capture.date)) {
                    entries.push({ start: node.start, end: node.end, raw, call, scope: 'archive-template',
                        refKey: '', target: capture.original, capture, archiveDate, archiveDay, archiveField: field });
                }
            }
            continue;
        }
        if (!/^\{\{\s*(?:(?:predefinição|template)\s*:)?\s*(?:cit[ae]|ref-web|lien web|internetquelle|ouvrage|literatur)/i.test(raw)) continue;
        if (localOnly && !V223_ARCHIVE_LOCAL_FIELDS.test(raw) &&
            !V223_ARCHIVE_LOCAL_MARKERS.test(source.slice(node.end, node.end + 300))) continue;
        const cite = v223ArchiveCitation(raw);
        if (!cite) continue;
        while (reference.refs[refIndex]?.end <= node.start) refIndex++;
        const owner = reference.refs[refIndex];
        const ref = owner?.body !== null && owner?.start <= node.start && owner?.end >= node.end ? owner : null;
        if (ref && (!ref.valid || !ref.close || ignoredRefs.has(ref.start) ||
            ignoredNames.has(referenceKey(ref)) || (ref.attrs?.name && definitions.get(referenceKey(ref)) !== 1))) continue;
        if (!v2217ReferenceLiteralCall(source, node, context) && !v223HtmlBankAllows(source, node, ref, context) && (localOnly || !v2238IndependentLiteralCitation(source, node, ref, context, cfg))) continue;
        const lineStart = source.lastIndexOf('\n', Math.max(0, node.start - 1)) + 1;
        const lineEnd = source.indexOf('\n', node.end);
        while (headingRows[headingIndex]?.index < node.start) activeHeading = headingRows[headingIndex++][1];
        const prefix = source.slice(lineStart, node.start);
        if (!ref && (!/^[ \t]*\*+[ \t]*$/.test(prefix) &&
            !(isSourcesHeading(activeHeading) && !prefix.trim()) ||
            !isSourcesHeading(activeHeading) && !cfg.sectionOnly)) continue;
        const limit = ref?.close.start ?? (lineEnd < 0 ? source.length : lineEnd);
        const next = after(node.end, limit);
        const adjacent = cite.target && v223ArchiveTemplateCapture(next, source, cite.target);
        const alternateAdjacent = cite.alternate && v223ArchiveTemplateCapture(next, source, cite.alternate);
        const plain = !ref || !source.slice(ref.close.start - ref.body.length, node.start).trim();
        const comma = !next && ref && /^[ \t]*,[ \t]*/.exec(source.slice(node.end, limit));
        const markerNode = adjacent || alternateAdjacent ? after(next.end, limit) :
            next || (comma && byStart.get(node.end + comma[0].length));
        const marker = cite.target && plain && markerNode?.end <= limit && v223DeadMarker(markerNode, source, cite.target);
        if (v23ArchiveIgnoreNode(source, next, context) ||
            v23ArchiveIgnoreNode(source, marker && after(marker.end, limit), context)) continue;
        const bareMarker = marker && (!source.slice(marker.end, limit).trim() || marker.explicitURL) ? marker : null;
        const literals = source.slice(node.end, Math.min(limit, node.end + 1200));
        const direct = !adjacent && /^\s*(\[[^\]\r\n]+\])\s*$/.exec(literals);
        const linkedArchive = direct && v223ArchiveAddress(/^\[(https?:\/\/\S+?)(?:[ \t]|\])/.exec(direct[1])?.[1]);
        const existing = adjacent || (linkedArchive?.complete && v223SameSource(linkedArchive.original, cite.target) ? linkedArchive : null);
        entries.push({ ...cite, start: node.start, end: node.end, raw, refKey: referenceKey(ref),
            scope: ref ? 'ref' : /^\s*\*/.test(source.slice(lineStart, node.start)) ? 'list' : 'standalone',
            marker: bareMarker || null, adjacent: existing || null, alternateAdjacent });
    }
    if (!localOnly && cfg.references !== false) {
        for (const ref of reference.refs) {
            if (source.length > 24000 && ++scanned % 96 === 0) yield;
            if (!ref.body || !ref.close || !ref.valid || ignoredRefs.has(ref.start) || ignoredNames.has(referenceKey(ref)) ||
                (ref.attrs?.name && definitions.get(referenceKey(ref)) !== 1)) continue;
            const body = ref.body.trim();
            const at = ref.close.start - ref.body.length + ref.body.indexOf(body);
            const located = /^\[[^\]\r\n]+\]/.exec(body);
            if (!located) continue;
            const raw = located[0], target = v223PublicLink(raw);
            if (!target) continue;
            const end = at + raw.length;
            const next = after(end, ref.close.start);
            const archive = v223ArchiveTemplateCapture(next, source, target);
            const marker = v223DeadMarker(archive ? after(next.end, ref.close.start) : next, source, target);
            if (source.slice(marker?.end ?? (archive ? next.end : end), ref.close.start).trim()) continue;
            entries.push({ start: at, end, raw, target, scope: 'bare-ref', refKey: referenceKey(ref),
                ...(archive && { adjacent: archive }), ...(marker && { marker }) });
        }
        let section = '';
        for (const row of reference.view.matchAll(/^[^\r\n]+/gm)) {
            const heading = /^\s*=+\s*(.*?)\s*=+\s*$/.exec(row[0]);
            if (heading) { section = norm(heading[1]); continue; }
            if (!['ligações externas', 'bibliografia', 'leitura adicional'].includes(section)) continue;
            const link = /^\*[ \t]*(\[[^\]\n]+\])[ \t]*\{\{/.exec(row[0]);
            if (!link) continue;
            const target = v223PublicLink(link[1]);
            const start = row.index + row[0].indexOf(link[1]);
            const end = start + link[1].length, bound = row.index + row[0].length;
            const next = after(end, bound);
            const archive = target && v223ArchiveTemplateCapture(next, source, target);
            const marker = target && v223DeadMarker(archive ? after(next.end, bound) : next, source, target);
            if (v23ArchiveIgnoreNode(source, next, context) ||
                v23ArchiveIgnoreNode(source, marker && after(marker.end, bound), context)) continue;
            if (marker && !source.slice(marker.end, bound).trim()) {
                entries.push({ start, end: start + link[1].length, raw: link[1], target, scope: 'bare-list',
                    refKey: '', marker, ...(archive && { adjacent: archive }) });
            }
        }
    }
    return entries.sort((a, b) => a.start - b.start);
}

function v223NativeArchiveKeys(entry, writer, capture, network = false) {
    const archiveKey = 'arquivourl';
    const dateKey = 'arquivodata';
    const other = entry.archived.field && !['arquivourl', 'archive-url', 'archiveurl', 'arquivo-url', 'urlarquivo', 'urlarquivo'].includes(entry.archived.field.key);
    const urlWritten = writer.set(entry.archived, archiveKey,
        network ? v223Playback(capture, entry.target) : capture.literal, !!other);
    const dateOther = entry.archiveDate.field && !['arquivodata', 'archive-date', 'archivedate', 'arquivo-data'].includes(entry.archiveDate.field.key);
    const dateWritten = writer.set(entry.archiveDate, dateKey,
        entry.archiveDay === capture.date ? entry.archiveDate.value : capture.date, !!dateOther);
    return urlWritten && dateWritten;
}

function v223ArchiveStatus(entry, writer, hasArchive) {
    const marker = entry.marker;
    if (!marker || !entry.call || entry.tweet) return false;
    const prior = entry.state.value;
    if (prior) {
        if (!hasArchive) return false;
        const same = v223ObservationDate(prior);
        return marker.date ? same === marker.date : !!same || /^(?:sim|yes|dead|true)$/i.test(prior);
    }
    if (!marker.date && !hasArchive) return false;
    const key = marker.date ? 'datali' : 'urlmorta';
    if (!v222CitationTargetAccepted(v2222CitationContext(entry.raw, true), key, entry.reader)) return false;
    return writer.set(entry.state, key, marker.date || 'sim', true);
}

function v223ArchiveLocalEdit(source, entry) {
    if (!entry.call || entry.scope === 'archive-template') return null;
    const writer = v223Writer(entry.call);
    const edits = [];
    const { capture, wayb, target, archiveDate, compact, call, archived, original, chapter } = entry;
    const explicitState = /^(?:sim|não|no|yes|true|false|dead|live|usurped|unfit)$/i.test(entry.state.value) ||
        !!v223ObservationDate(entry.state.value);
    const rawOriginal = v223ArchiveAddress(original.value);
    const archiveDateOk = !archiveDate.value || entry.archiveDay === capture?.date || archiveDate.value === capture?.stamp;
    if (explicitState && rawOriginal?.complete && (!archiveDate.value || entry.archiveDay === rawOriginal.date) &&
        ((v223SameSource(rawOriginal.original, v223URL(archived.value, { publicSource: true }))) ||
         (capture?.complete && capture.href === rawOriginal.href && capture.fragment === rawOriginal.fragment)) &&
        !compact.value && !chapter.value) {
        writer.set(original, 'url', rawOriginal.original.literal);
        if (!v223NativeArchiveKeys(entry, writer, rawOriginal)) return null;
    } else if (capture?.complete && archiveDateOk && !compact.value && !original.value && !chapter.value && !entry.tweet &&
        (!entry.publication || capture.date >= entry.publication)) {
        writer.set(original, 'url', capture.original.literal);
        if (!v223NativeArchiveKeys(entry, writer, capture)) return null;
    } else if (wayb?.complete && target && v223ValidCapture(wayb, entry) && !entry.tweet &&
        !archived.value && v223ArchiveAddress(compact.value)) {
        writer.remove(compact);
        if (!v223NativeArchiveKeys(entry, writer, wayb)) return null;
    } else if (capture?.date && !capture.metadata && !compact.value && archiveDateOk &&
        (!entry.publication || capture.date >= entry.publication) &&
        ((target && (!capture.original && capture.provider === 'webcite' || v223SameSource(capture.original, target))) ||
            (!entry.original.value && entry.tweet && v223SameSource(capture.original, target)))) {
        if (entry.literalArchive !== archived.value) writer.set(archived, 'arquivourl', entry.literalArchive);
        if (!archiveDate.value || archiveDate.value === capture.stamp) writer.set(archiveDate, 'arquivodata', capture.date, true);
        if (['arxiuurl', 'urlarchivio'].includes(archived.field?.key) || ['arxiudata', 'dataarchivio'].includes(archiveDate.field?.key)) {
            if (!entry.extraArchive.value && !v223NativeArchiveKeys(entry, writer, capture)) return null;
        }
    } else if (capture?.complete && wayb?.complete && target && v223ValidCapture(wayb, entry) &&
        v223CaptureIdentity(capture, wayb) && entry.archiveDay === capture.date &&
        /^\d{14}$/.test(compact.value)) {
        writer.remove(compact);
    }
    let suffix = '';
    if (entry.extraArchive.value && entry.extraDate.value && !compact.value && target &&
        ['cita web', 'citar web'].includes(call.head) && capture?.complete && v223ValidCapture(capture, entry)) {
        const second = v223ArchiveAddress(entry.extraArchive.value);
        if (second?.complete && v223SameSource(second.original, target) && v223Date(entry.extraDate.value) === second.date) {
            if (!v223NativeArchiveKeys(entry, writer, capture)) return null;
            writer.remove(entry.extraArchive);
            writer.remove(entry.extraDate);
            if (capture.href !== second.href || capture.fragment !== second.fragment) {
                suffix = " \u007b\u007bWebarchive|url=" + second.literal + '|date=' + second.date + '}}';
            }
        }
    }
    if (entry.title.field?.key === 'títol' && !entry.title.conflict &&
        ['ref-web', 'citar web'].includes(call.head) && entry.title.fields.length === 1) {
        writer.set(entry.title, 'título', entry.title.value, true);
    }
    if (entry.marker?.date && !entry.state.value && !entry.capture && !entry.adjacent && !entry.wayb &&
        target && !entry.marker.explicitURL && entry.scope === 'ref' && v223ArchiveStatus(entry, writer, false)) {
        edits.push({ start: entry.end, end: entry.marker.end, text: '', kind: 'archiving-dead-link-date' });
    }
    if (archiveDateOk) v23ArchiveStatusKey(entry, writer, capture);
    const result = writer.finish();
    if (result.text !== entry.raw || suffix) {
        edits.unshift(v2221LayoutEdit(entry.start, entry.end, result.text + suffix, 'archiving-metadata', result.count || 1));
    }
    return edits.length ? edits : null;
}

function v223ExistingWebarchiveDates(source) {
    const shield = v24SyntaxProtected(source);
    const context = v2217ReferenceOwnerContext(source);
    const edits = [];
    for (const node of v24SyntaxTemplates(shield.view).nodes) {
        const raw = source.slice(node.start, node.end);
        if (!/^\{\{\s*(?:predefinição\s*:\s*)?webarchive\b/i.test(raw) || !v2217ReferenceLiteralCall(source, node, context)) continue;
        const call = v223ReadCall(raw);
        if (!call) continue;
        const writer = v223Writer(call);
        for (const link of call.fields.filter(field => /^url(?:[2-9]|10)?$/.test(field.key))) {
            const suffix = link.key.slice(3);
            const date = v223Field(call, ['date' + suffix, 'data' + suffix, 'datum' + suffix]);
            const capture = v223ArchiveAddress(link.value);
            if (date.conflict || !capture?.date || capture.metadata || (date.value && v223Date(date.value) !== capture.date)) continue;
            if (!date.value && capture.provider === 'wayback' || date.value === capture.date) continue;
            writer.set(date, 'date' + suffix, capture.date);
        }
        const result = writer.finish();
        if (result.count) edits.push(v2221LayoutEdit(node.start, node.end, result.text, 'archive-date-format', result.count));
    }
    return edits;
}

function v223ArchiveLocalPlan(source, cfg = {}) {
    if (!v223ArticleScope(cfg) || cfg.citations === false ||
        !V223_ARCHIVE_LOCAL_FIELDS.test(source) && !V223_ARCHIVE_LOCAL_MARKERS.test(source)) return v223SourcePlan(source, []);
    const edits = v223ArchiveInventory(source, cfg, true).flatMap(entry => v223ArchiveLocalEdit(source, entry) || []);
    if (/\{\{\s*(?:predefinição\s*:\s*)?webarchive\b/i.test(source)) edits.push(...v223ExistingWebarchiveDates(source));
    return v223SourcePlan(source, edits);
}

function v223ArchiveLocalProof(before, after, plan, cfg) {
    return v222PlanProof(before, after, plan, cfg, v223ArchiveLocalPlan);
}

const V223_NETWORK_DELAY = 240;
const V223_FETCH_TIMEOUT = 11000;
const V223_MAX_BODY = 1048576;

function v223CaptureIdentity(left, right) {
    return !!(left && right && left.provider === right.provider && left.stamp === right.stamp &&
        left.mode === right.mode && v223SameSource(left.original, right.original) &&
        left.fragment === right.fragment);
}

function v223ArchiveTarget(entry) {
    if (!entry.target || (entry.archiveDate?.value && !entry.archiveDay)) return null;
    const existing = entry.capture || entry.wayb || entry.adjacent;
    if (entry.archived?.value && !entry.capture || entry.compact?.value && !entry.wayb) return null;
    if (existing && (existing.provider === 'webcite' || existing.provider === 'archive-today' ||
        !v223SameSource(existing.original, entry.target))) return null;
    if (existing?.complete && !entry.marker) return null;
    if (entry.capture?.metadata && (entry.compact?.value || entry.extraArchive?.value)) return null;
    if (entry.adjacent && existing !== entry.adjacent && !v223CaptureIdentity(existing, entry.adjacent)) return null;
    if (entry.original?.value && entry.chapter?.value && entry.marker) return null;
    return { entry, existing, priority: entry.marker || entry.state?.value || existing || entry.archiveDay ? 0 : 1 };
}

function v223ArchiveCandidates(source, cfg) {
    return v223ArchiveInventory(source, cfg).map(v223ArchiveTarget).filter(Boolean)
        .sort((a, b) => a.priority - b.priority || a.entry.start - b.entry.start);
}

function v223ArchiveRequest(task) {
    const { entry, existing } = task;
    const exact = existing?.complete || existing?.metadata ? existing.stamp : '';
    const preferred = exact || (entry.archiveDay || entry.accessDay || '').replace(/-/g, '') ||
        (existing?.stamp && existing.stamp !== '*' ? existing.stamp : '');
    const query = new URL('https://archive.org/wayback/available');
    query.searchParams.set('url', entry.target.href);
    if (preferred) query.searchParams.set('timestamp', preferred);
    const fallback = existing?.metadata ? new URL(existing.href) : new URL('https://arquivo.pt/textsearch');
    if (!existing?.metadata) {
        fallback.searchParams.set('versionHistory', entry.target.href);
        fallback.searchParams.set('maxItems', '20');
        if (entry.archiveDay || exact) {
            const day = exact ? exact.slice(0, 8) : entry.archiveDay.replace(/-/g, '');
            fallback.searchParams.set('from', day + '000000');
            fallback.searchParams.set('to', day + '235959');
        }
    }
    return { query: query.href, fallback: fallback.href, exact,
        provider: existing?.complete || existing?.metadata ? existing.provider : '',
        key: JSON.stringify([entry.target.href, entry.target.fragment, preferred, exact, existing?.provider || '',
            entry.archiveDay, entry.publication]) };
}

function v223AbortDelay(ms, signal) {
    return new Promise(resolve => {
        if (signal.aborted) { resolve(false); return; }
        const timer = setTimeout(() => settle(true), ms);
        function cancelled() { settle(false); }
        function settle(value) {
            clearTimeout(timer);
            signal.removeEventListener('abort', cancelled);
            resolve(value);
        }
        signal.addEventListener('abort', cancelled, { once: true });
    });
}

async function v223ResponseBody(response) {
    if (!response.body?.getReader) {
        const body = await response.text();
        return body.length <= V223_MAX_BODY ? body : null;
    }
    const reader = response.body.getReader();
    const decoder = new TextDecoder('utf-8');
    let body = '';
    let total = 0;
    try {
        for (;;) {
            const next = await reader.read();
            if (next.done) return body + decoder.decode();
            total += next.value.byteLength;
            if (total > V223_MAX_BODY) return null;
            body += decoder.decode(next.value, { stream: true });
        }
    } finally {
        await reader.cancel().catch(() => {});
    }
}

async function v223Download(address, signal, fetcher, options, format) {
    if (signal.aborted) return { cancelled: true };
    const controller = new AbortController();
    let settle;
    const interruption = new Promise(resolve => { settle = resolve; });
    function abort(result) {
        settle(result);
        controller.abort();
    }
    function cancel() { abort({ cancelled: true }); }
    signal.addEventListener('abort', cancel, { once: true });
    const timeout = setTimeout(() => abort({ failed: true, timedOut: true }), format === 'title' ? Math.min(options.timeoutMs ?? V223_FETCH_TIMEOUT, 5000) : options.timeoutMs ?? V223_FETCH_TIMEOUT);
    async function request() {
        try {
            const response = await fetcher(address, { signal: controller.signal, credentials: 'omit',
                referrerPolicy: 'no-referrer', redirect: 'error', mode: 'cors' });
            if (!response.ok) {
                const retry = response.headers.get('Retry-After');
                const delay = retry && (/^\d+$/.test(retry) ? Number(retry) * 1000 : new Date(retry).getTime() - Date.now());
                return { failed: true, transient: response.status === 429 || response.status >= 500,
                    retryDelay: Math.max(0, delay || 0) };
            }
            const mime = response.headers.get('content-type')?.split(';')[0].toLowerCase() || '';
            if (format === 'title' && mime !== 'text/html' && mime !== 'application/xhtml+xml') return { failed: true };
            if (format === 'json' && mime && !mime.includes('json') && mime !== 'text/plain') return { failed: true };
            if (format === 'title') return { title: await v23ArchiveReadTitle(response) };
            const body = await v223ResponseBody(response);
            if (body === null) return { failed: true };
            const json = JSON.parse(body);
            return json && typeof json === 'object' && !Array.isArray(json) ? { json } : { failed: true };
        } catch {
            return signal.aborted ? { cancelled: true } : { failed: true, transient: true };
        }
    }
    try {
        return await Promise.race([request(), interruption]);
    } finally {
        clearTimeout(timeout);
        signal.removeEventListener('abort', cancel);
    }
}

function v223Network(signal, fetcher, options) {
    const origins = new Map();
    const delay = options.delayMs ?? V223_NETWORK_DELAY;
    let active = 0;
    let titleActive = false;
    let timer = null;

    function finish(state, task, reply) {
        active--;
        if (task.format === 'title') titleActive = false;
        if (reply.transient || reply.timedOut) {
            const retry = reply.retryDelay || options.retryMs || 500;
            state.next = Math.max(state.next, Date.now() + retry);
            if (reply.retryDelay > 15000) state.disabled = true;
            if (task.format !== 'title') state.failures++;
            if (task.format !== 'title' && !reply.timedOut && task.attempt === 0 &&
                !state.disabled && !signal.aborted) {
                task.attempt++;
                state.lookup.unshift(task);
                schedule();
                return;
            }
        } else if (!reply.cancelled && task.format !== 'title') {
            state.failures = 0;
        }
        task.resolve(reply);
        schedule();
    }

    function schedule() {
        if (timer !== null) clearTimeout(timer);
        timer = null;
        for (const state of origins.values()) {
            if (signal.aborted || state.disabled || state.failures >= 5) {
                const reply = signal.aborted ? { cancelled: true } : { failed: true };
                for (const task of [...state.lookup, ...state.titles]) task.resolve(reply);
                state.lookup.length = state.titles.length = 0;
            }
        }
        if (signal.aborted || active >= 3) return;
        let next = Infinity;
        for (const key of ['lookup', 'titles']) {
            if (key === 'titles' && (titleActive || active >= 3)) break;
            for (const state of origins.values()) {
                const now = Date.now();
                while (active < 3 && state[key].length && (key !== 'titles' || !titleActive)) {
                    if (state.next > now) {
                        next = Math.min(next, state.next);
                        break;
                    }
                    const task = state[key].shift();
                    state.next = now + delay;
                    active++;
                    if (key === 'titles') titleActive = true;
                    void v223Download(task.address, signal, fetcher, options, task.format)
                        .then(reply => finish(state, task, reply));
                    if (delay > 0) {
                        if (state[key].length) next = Math.min(next, state.next);
                        break;
                    }
                }
            }
        }
        if (active < 3 && Number.isFinite(next)) timer = setTimeout(schedule, Math.max(0, next - Date.now()));
    }
    signal.addEventListener('abort', schedule, { once: true });

    return (address, format = 'json') => new Promise(resolve => {
        if (signal.aborted) { resolve({ cancelled: true }); return; }
        const origin = new URL(address).origin;
        const state = origins.get(origin) || { next: 0, failures: 0, disabled: false, lookup: [], titles: [] };
        origins.set(origin, state);
        (format === 'title' ? state.titles : state.lookup).push({ address, format, attempt: 0, resolve });
        schedule();
    });
}

function v223WaybackCapture(reply) {
    const result = reply?.archived_snapshots?.closest;
    if (!result || result.available !== true || String(result.status) !== '200') return null;
    const capture = v223ArchiveAddress(result.url);
    const mime = typeof result.mimeType === 'string' ? result.mimeType.split(';')[0].trim().toLowerCase() : '';
    return capture?.provider === 'wayback' && capture.complete && capture.stamp === String(result.timestamp)
        ? { ...capture, mime } : null;
}

function v223ProofOfCapture(capture, task, request) {
    const pdf = /\.pdf(?:$|\?)/i.test(task.entry.target.href);
    return v223ValidCapture(capture, task.entry) && (!pdf || capture.mime === 'application/pdf') &&
        (!request.exact || capture.stamp === request.exact) &&
        (!request.provider || capture.provider === request.provider);
}

async function v223Lookup(task, request, download) {
    let failed = false;
    if (request.provider !== 'arquivo') {
        const reply = await download(request.query);
        if (reply.cancelled) return {};
        const snapshots = reply.json?.archived_snapshots;
        const capture = v223WaybackCapture(reply.json);
        if (v223ProofOfCapture(capture, task, request)) return { capture };
        failed = !snapshots || typeof snapshots !== 'object' || Array.isArray(snapshots);
    }
    if (request.provider === 'wayback') return { failed };
    const reply = await download(request.fallback);
    if (reply.cancelled) return {};
    const replay = reply.json?.response_items;
    if (!Array.isArray(replay)) return { failed: true };
    const candidates = replay.slice(0, 20).map(row => v223MetadataCapture(row, task.entry))
        .filter(candidate => v223ProofOfCapture(candidate, task, request));
    const targetTime = task.entry.accessDay ? new Date(task.entry.accessDay + 'T12:00:00Z').getTime() : null;
    function difference(capture) { return Math.abs(new Date(capture.date + 'T12:00:00Z').getTime() - targetTime); }
    candidates.sort((a, b) => (targetTime ? difference(a) - difference(b) : 0) || b.stamp.localeCompare(a.stamp));
    return { capture: candidates[0], failed: !candidates.length && failed };
}

function v223Title(value) {
    if (typeof value !== 'string') return null;
    const entities = { amp: '&', quot: '"', apos: "'", lt: '<', gt: '>', nbsp: ' ' };
    const text = value.replace(/&(amp|quot|apos|lt|gt|nbsp|#(?:x[0-9a-f]{1,6}|\d{1,7}));/gi,
        (all, entity) => {
            if (entity[0] !== '#') return entities[entity.toLowerCase()] || all;
            const code = entity[1].toLowerCase() === 'x' ? parseInt(entity.slice(2), 16) : Number(entity.slice(1));
            return code > 31 && code <= 0x10ffff && !(code >= 0xd800 && code <= 0xdfff) ? String.fromCodePoint(code) : all;
        }).replace(/\s+/g, ' ').trim();
    return text.length >= 4 && text.length <= 280 && /\p{L}/u.test(text) &&
        !/[{}<>\[\]|\u0000-\u001f\u007f\u200b-\u200f\u202a-\u202e\u2066-\u2069]|''|__|&(?:#|[a-z]+;)|https?:\/\//i.test(text) &&
        !/^(?:wiki(?:pedia|media)[: ]|redirect\b|wayback machine\b|arquivo\.pt\b|internet archive\b|\w+\.\w{1,5}(?:\/|$)|home\b$|página inicial$|untitled$|\d{3}\b)/i.test(text) &&
        !/access denied|not found|forbidden|page unavailable|just a moment|documento não encontrado|internal server error|service unavailable|erro 40\d|error 40\d/i.test(text)
        ? text.normalize('NFC') : null;
}

function v23ArchiveTitleFromHead(markup) {
    // This deliberately reads only an explicit HTML head without constructing
    // a DOM from provider HTML, which can contain external resource elements.
    if (!/<\/head\s*>/i.test(markup)) return null;
    const token = /\s+|<!--[\s\S]*?-->|<!doctype\s+html\b[^<>]*>|<(\/?)([a-z][a-z0-9:-]*)\b(?:[^'"<>]|"[^"]*"|'[^']*')*>/giy;
    let insideHead = false;
    let title = null;
    for (let match; (match = token.exec(markup));) {
        const tag = match[2]?.toLowerCase();
        if (!tag) continue;
        if (!insideHead) {
            if (match[1] || !['html', 'head'].includes(tag)) return null;
            insideHead = tag === 'head';
            continue;
        }
        if (match[1]) return tag === 'head' ? title : null;
        if (tag === 'meta' && /\bhttp-equiv\s*=\s*(?:"\s*refresh\s*"|'\s*refresh\s*'|refresh\b)/i.test(match[0])) return null;
        if (['meta', 'base', 'link'].includes(tag)) continue;
        if (!['title', 'style', 'script'].includes(tag)) return null;
        const close = new RegExp('</' + tag + '\\s*>', 'gi');
        close.lastIndex = token.lastIndex;
        const end = close.exec(markup);
        if (!end) return null;
        const value = markup.slice(token.lastIndex, end.index);
        if (tag === 'title') {
            if (title !== null) return null;
            title = v223Title(value);
            if (!title) return null;
        }
        if (tag === 'script' && /<script\b/i.test(value)) return null;
        token.lastIndex = close.lastIndex;
    }
    return null;
}

async function v23ArchiveReadTitle(response) {
    if (!response.body?.getReader) {
        const body = await response.text();
        return v23ArchiveTitleFromHead(body.slice(0, 65536));
    }
    const reader = response.body.getReader();
    const decoder = new TextDecoder('utf-8');
    let text = '';
    let count = 0;
    try {
        for (;;) {
            const { done, value } = await reader.read();
            if (done) return v23ArchiveTitleFromHead(text + decoder.decode());
            const chunk = value.subarray(0, 65536 - count);
            count += chunk.byteLength;
            text += decoder.decode(chunk, { stream: true });
            const title = v23ArchiveTitleFromHead(text);
            if (title) return title;
            if (count >= 65536) return null;
        }
    } finally {
        // A transport may leave cancellation pending after a verified head is complete.
        void reader.cancel().catch(() => {});
    }
}

async function v223CaptureTitle(capture, target, download) {
    const indexed = v223Title(capture.title);
    if (indexed) return indexed;
    if (!['text/html', 'application/xhtml+xml'].includes(capture.mime?.split(';')[0])) return null;
    const raw = v223ArchiveAddress(capture.rawFile);
    if (!raw?.complete || raw.provider !== 'arquivo' || raw.stamp !== capture.stamp ||
        !v223SameSource(raw.original, target) || !/^https:\/\/arquivo\.pt\/noFrame\/replay\//i.test(raw.href)) return null;
    return (await download(raw.href, 'title')).title || null;
}

function v223ReusableArchives(entries) {
    const known = new Map();
    for (const entry of entries) {
        const capture = entry.capture || entry.adjacent;
        if (!entry.target || !capture?.complete || !entry.title?.value ||
            !entry.archiveDay || !v223ValidCapture(capture, entry)) continue;
        const key = JSON.stringify([entry.target.href, entry.target.fragment, entry.title.value, entry.publication, entry.accessDay]);
        if (!known.has(key)) known.set(key, []);
        known.get(key).push(capture);
    }
    return known;
}

function v223ReuseCapture(known, task) {
    const { entry, existing } = task;
    if (existing || entry.marker || entry.state.value || !entry.title.value ||
        (!entry.archiveDay && !entry.accessDay)) return null;
    const key = JSON.stringify([entry.target.href, entry.target.fragment, entry.title.value, entry.publication, entry.accessDay]);
    const available = (known.get(key) || []).filter(capture => v223ValidCapture(capture, entry));
    return available.length && available.every(capture => v223CaptureIdentity(capture, available[0]))
        ? available[0] : null;
}

const archiveInventoryProof = new WeakMap();

function v23ArchiveInventoryFlags(cfg) {
    return [cfg.namespaceNumber, cfg.contentModel, cfg.pageTitle, cfg.title, cfg.sectionOnly,
        cfg.citations, cfg.references, cfg.markup, cfg.discussionPage].join('\0');
}

async function v223ArchiveRun(source, cfg, options = {}) {
    const signal = options.signal || new AbortController().signal;
    const fetcher = options.fetch || root.fetch?.bind(root);
    const pause = () => new Promise(resolve => root.setTimeout(resolve, 0));
    const empty = { source, matches: [], total: 0, queries: 0, failed: 0 };
    if (signal.aborted) return empty;
    const scan = v23ArchiveScan(source, cfg);
    let step = scan.next();
    while (!step.done) {
        await pause();
        if (signal.aborted) return empty;
        step = scan.next();
    }
    const entries = step.value;
    const tasks = entries.map(v223ArchiveTarget).filter(Boolean)
        .sort((a, b) => a.priority - b.priority || a.entry.start - b.entry.start);
    const known = v223ReusableArchives(entries);
    const matches = [];
    const cached = new Map();
    const titleCache = new Map();
    const provider = fetcher && v223Network(signal, fetcher, options);
    const replies = new Map();
    let done = 0;
    let failed = 0;
    const progress = () => options.progress?.({ done, total: tasks.length, found: matches.length });
    progress();
    await pause();
    if (signal.aborted || options.beforeLookup?.() === false) return empty;

    function download(address, format = 'json') {
        // The transport result may be shared even when fragment or date
        // requirements force each referencing citation to decide independently.
        const key = format + ' ' + address;
        if (!replies.has(key)) replies.set(key, provider(address, format));
        return replies.get(key);
    }

    function query(task) {
        if (!provider) return { failed: true };
        const request = v223ArchiveRequest(task);
        if (!cached.has(request.key)) cached.set(request.key, v223Lookup(task, request, download));
        return cached.get(request.key);
    }

    async function find(task) {
        if (signal.aborted) return;
        const { entry } = task;
        const fromDraft = entry.call && entry.scope !== 'archive-template' && v223ReuseCapture(known, task);
        const outcome = fromDraft ? { capture: fromDraft } : await query(task);
        let incomplete = outcome.failed;
        const { capture } = outcome;
        let match;
        if (capture && v223ValidCapture(capture, entry)) {
            match = { ...task, capture, confirmed: !fromDraft };
            matches.push(match);
            if (entry.title && !entry.title.value && !entry.title.conflict && !entry.tweet &&
                !entry.chapter.value && !fromDraft) {
                const key = capture.href + capture.fragment;
                if (!titleCache.has(key)) titleCache.set(key, v223CaptureTitle(capture, entry.target, download));
                match.titleLookup = titleCache.get(key);
            }
        }
        if (!signal.aborted && entry.alternate && !entry.alternateAdjacent && !entry.adjacent && !entry.extraArchive.value) {
            if (match) progress();
            const alternate = { ...entry, target: entry.alternate };
            const result = await query({ entry: alternate, existing: null });
            incomplete ||= result.failed;
            if (result.capture && v223ValidCapture(result.capture, alternate)) {
                if (match) match.secondary = result.capture;
                else matches.push({ ...task, secondary: result.capture, confirmed: true });
            }
        }
        if (incomplete) failed++;
        done++;
        progress();
    }

    await Promise.all(tasks.map(find));
    await Promise.all(matches.map(async match => {
        if (!match.titleLookup) return;
        match.title = await match.titleLookup;
        delete match.titleLookup;
    }));
    matches.sort((a, b) => a.priority - b.priority || a.entry.start - b.entry.start);
    const result = { source, matches, total: tasks.length, queries: cached.size, failed };
    archiveInventoryProof.set(result, { cfg, entries, flags: v23ArchiveInventoryFlags(cfg) });
    return result;
}

function v223ArchiveReplacement(match, entry) {
    const { capture } = match;
    const url = capture ? v223Playback(capture, entry.target) : null;
    if (!entry.call) {
        if (entry.adjacent) return null;
        return { text: entry.raw + " \u007b\u007bWebarchive|url=" + url + '|date=' + capture.date + '}}', end: entry.end, url };
    }
    const writer = v223Writer(entry.call);
    if (entry.scope === 'archive-template') {
        writer.set({ field: entry.archiveField }, entry.archiveField.key, url);
        writer.set(entry.archiveDate, 'date' + entry.archiveField.key.slice(3), capture.date);
        return { text: writer.finish().text, end: entry.end, url };
    }
    const existing = entry.capture || entry.wayb || entry.adjacent;
    if (entry.marker && (!match.confirmed || !v223ProofOfCapture(capture, match, v223ArchiveRequest(match)))) return null;
    const duplicate = existing?.complete && existing.stamp === capture.stamp && existing.provider === capture.provider;
    if (capture && !duplicate) {
        if (entry.compact.value) writer.remove(entry.compact);
        const wayb = capture.provider === 'wayback' && !capture.mode && !entry.target.fragment && !capture.fragment &&
            /^http:\/\/web\.archive\.org\/web\//i.test(capture.literal) && !entry.chapter.value &&
            !entry.tweet && !entry.archived.value && !entry.archiveDate.value &&
            v222CitationTargetAccepted(v2222CitationContext(entry.raw), 'wayb', entry.reader);
        if (wayb) writer.set(entry.compact, 'wayb', capture.stamp);
        else if (!v223NativeArchiveKeys(entry, writer, capture, true)) return null;
    }
    if (match.title && !entry.title.conflict && !entry.title.value && !entry.tweet &&
        v222CitationTargetAccepted(v2222CitationContext(entry.raw), 'título', entry.reader)) {
        writer.set(entry.title, 'título', match.title);
    }
    const format = v223Field(entry.call, ['arquivoformato', 'archive-format', 'archiveformat']);
    if (capture && !duplicate && capture.mime === 'application/pdf' && !format.value && !format.conflict &&
        !/\.pdf(?:$|[?#])/i.test(url) && !entry.tweet &&
        v222CitationTargetAccepted(v2222CitationContext(entry.raw), 'arquivoformato', entry.reader)) {
        writer.set(format, 'arquivoformato', 'PDF');
    }
    if (capture) v23ArchiveStatusKey(entry, writer, capture);
    const keepMarker = !entry.marker || !match.confirmed || duplicate && entry.adjacent || !v223ArchiveStatus(entry, writer, true);
    const result = writer.finish();
    const secondary = match.secondary && v223ValidCapture(match.secondary, { ...entry, target: entry.alternate })
        ? v223Playback(match.secondary, entry.alternate) : null;
    if (!result.count && keepMarker && !secondary) return null;
    const text = result.text + (secondary ? " \u007b\u007bWebarchive|url=" + secondary + '|date=' + match.secondary.date + '|title=Livro}}' : '');
    return { text, end: keepMarker ? entry.end : entry.marker.end, url: url || secondary, secondary: url && secondary };
}

function v223EntryKey(entry, source) {
    const attachment = entry.marker ? source.slice(entry.end, entry.marker.end) : '';
    return JSON.stringify([entry.scope, entry.refKey, entry.raw, entry.target?.href, entry.target?.fragment,
        attachment, entry.adjacent?.literal, entry.alternateAdjacent?.literal]);
}

function v223ArchiveApply(current, archive, cfg) {
    if (!archive.matches.length) return { text: current, changes: [] };
    const byKey = new Map();
    const proof = current === archive.source && archiveInventoryProof.get(archive);
    const entries = proof?.cfg === cfg && proof.flags === v23ArchiveInventoryFlags(cfg)
        ? proof.entries : v223ArchiveInventory(current, cfg);
    for (const entry of entries) {
        const key = v223EntryKey(entry, current);
        if (!byKey.has(key)) byKey.set(key, []);
        byKey.get(key).push(entry);
    }
    const proposals = [];
    for (const match of archive.matches) {
        const original = match.entry;
        const matches = byKey.get(v223EntryKey(original, archive.source));
        const entry = current === archive.source ? matches?.find(item => item.start === original.start)
            : matches?.length === 1 ? matches[0] : null;
        if (!entry || (match.capture && !v223ValidCapture(match.capture, entry))) continue;
        const replacement = v223ArchiveReplacement(match, entry);
        if (!replacement) continue;
        const before = current.slice(entry.start, replacement.end);
        if (before === replacement.text) continue;
        proposals.push({ start: entry.start, end: replacement.end, text: replacement.text,
            original: before, scope: entry.scope, entry, url: replacement.url, secondary: replacement.secondary });
    }
    const applied = proposals.sort((a, b) => a.start - b.start).filter((item, i, all) =>
        (!i || all[i - 1].end <= item.start) && (i === all.length - 1 || item.end <= all[i + 1].start));
    const text = v24SyntaxApply(current, applied);
    let offset = 0;
    const changes = applied.map(edit => {
        const at = edit.start + offset;
        offset += edit.text.length - edit.original.length;
        const { entry, ...patch } = edit;
        return { ...patch, afterStart: at, named: !!entry.refKey,
            owner: JSON.stringify(v23ArchiveLocation(entry, text, at, at + edit.text.length)) };
    });
    return { text, changes };
}

function v23ArchiveLocation(entry, source, start, end) {
    if (entry.refKey) return [entry.scope, entry.refKey, entry.target?.href, entry.target?.fragment];
    const lineStart = source.lastIndexOf('\n', start - 1) + 1;
    const lineEnd = source.indexOf('\n', end);
    return [entry.scope, source.slice(lineStart, start), source.slice(end, lineEnd === -1 ? source.length : lineEnd)];
}

function v223ArchiveUndo(current, previous, cfg) {
    if (current !== previous.text && !v223DraftArchiveScope(cfg, current)) {
        return { text: current, count: 0, remaining: previous.changes };
    }
    const unchanged = current === previous.text;
    const entries = unchanged ? null : new Map(v223ArchiveInventory(current, cfg).map(entry => [entry.start, entry]));
    const templates = !unchanged && previous.changes.some(edit => edit.scope === 'archive-template')
        ? v2217ReferenceOwnerContext(current) : null;
    const templateNodes = templates && new Map(templates.nodes.map(node => [node.start, node]));
    const named = new Map();
    for (const entry of entries?.values() || []) {
        if (!entry.refKey) continue;
        const key = JSON.stringify(v23ArchiveLocation(entry, current, entry.start, entry.end));
        if (!named.has(key)) named.set(key, []);
        named.get(key).push(entry.start);
    }
    const edits = [];
    for (const record of previous.changes) {
        const { text, original, scope, owner, afterStart } = record;
        if (unchanged) {
            if (current.startsWith(text, afterStart)) {
                edits.push({ start: afterStart, end: afterStart + text.length, text: original, record });
            }
            continue;
        }
        if (!owner || !text) continue;
        const offsets = function* () {
            if (record.named) {
                yield* named.get(owner) || [];
                return;
            }
            for (let at = current.indexOf(text); at !== -1; at = current.indexOf(text, at + text.length)) yield at;
        };
        let match = -1;
        for (const at of offsets()) {
            if (!current.startsWith(text, at)) continue;
            const end = at + text.length;
            let entry = entries.get(at);
            if (!entry && scope === 'archive-template') {
                const node = templateNodes?.get(at);
                if (node?.end === end && v2217ReferenceLiteralCall(current, node, templates)) entry = { scope };
            }
            if (!entry || JSON.stringify(v23ArchiveLocation(entry, current, at, end)) !== owner) continue;
            if (match !== -1) {
                match = -1;
                break;
            }
            match = at;
        }
        if (match !== -1) edits.push({ start: match, end: match + text.length, text: original, record });
    }
    edits.sort((a, b) => a.start - b.start);
    const safe = edits.filter((item, index) =>
        (!index || edits[index - 1].end <= item.start) &&
        (index === edits.length - 1 || item.end <= edits[index + 1].start));
    const restored = new Set(safe.map(item => item.record));
    return { text: v24SyntaxApply(current, safe), count: safe.length,
        remaining: previous.changes.filter(record => !restored.has(record)) };
}

const V223_ARCHIVE_LAUNCH = 'RevisaWiki.archive.open.v1';


function v223ArchiveSummary(previous, count) {
    if (previous !== '' || !count) return previous;
    return 'Arquivamento de ' + count + (count === 1 ? ' referência' : ' referências');
}

function v223DraftArchivePage(title) {
    if (typeof title !== 'string') return false;
    const path = title.replace(/_/g, ' ');
    return /\/[^/\s]/u.test(path) && !/\.(?:js|css|json|lua)(?:\/|$)|\/(?:Predefinição|Template|Módulo|Module)(?::|\/|$)/iu.test(path);
}

function v223MountArchive({ panel, actions, editor, summary, context, contextSame, writeDraft, options, busy, archiveBusy, mw, document }) {
    const adapter = editor();
    const page = context(adapter);
    const draft = page?.namespace === 2 && page.section === null && v223DraftArchivePage(page.title);
    if (!adapter || (page?.namespace !== 0 && !draft) || page.model !== 'wikitext' ||
        panel.querySelector('#revisawiki-archive')) return;
    const english = !/^pt(?:-|$)/i.test(mw.config.get('wgUserLanguage') || 'pt');
    const label = (pt, en) => english ? en : pt;
    function button(id, text) {
        const item = document.createElement('button');
        item.id = id;
        item.type = 'button';
        item.className = 'ajg-btn';
        item.textContent = text;
        return item;
    }
    const start = button('revisawiki-archive', label('Arquivar referências', 'Archive references'));
    const cancel = button('revisawiki-archive-cancel', label('Cancelar', 'Cancel'));
    const use = button('revisawiki-archive-use', label('Usar as capturas encontradas', 'Use captures found'));
    const undo = button('revisawiki-archive-undo', label('Desfazer arquivamento', 'Undo archiving'));
    for (const control of [start, undo]) control.classList.add('ajg-archive-gated');
    const row = document.createElement('div');
    const status = document.createElement('span');
    const links = document.createElement('details');
    const heading = document.createElement('summary');
    const list = document.createElement('ul');
    row.className = 'ajg-actions';
    status.setAttribute('role', 'status');
    status.setAttribute('aria-live', 'polite');
    status.setAttribute('aria-atomic', 'true');
    heading.textContent = label('Capturas aplicadas', 'Applied captures');
    links.append(heading, list);
    row.append(status, use, cancel, undo, links);
    actions.append(start);
    panel.append(row);
    use.hidden = cancel.hidden = links.hidden = undo.hidden = row.hidden = true;
    let operation = null;
    let history = null;

    function connected() {
        return panel.isConnected && contextSame(page, context(editor()));
    }

    const incomplete = label('Não foi possível concluir a busca.', 'The search could not be completed.');

    function showApplied(applied, archive) {
        const number = applied.changes.length;
        if (number) {
            status.textContent = label(number + (number === 1 ? ' referência arquivada no rascunho.' : ' referências arquivadas no rascunho.'),
                number + (number === 1 ? ' reference archived in the draft.' : ' references archived in the draft.'));
            if (archive.failed) status.textContent += ' ' + incomplete;
        } else if (archive.failed) {
            status.textContent = incomplete;
        } else if (!archive.total) {
            status.textContent = label('Nenhuma referência pôde ser consultada neste rascunho.', 'No references could be checked in this draft.');
        } else if (archive.matches.length) {
            status.textContent = label('Nenhuma cópia foi adicionada ao rascunho.', 'No copies were added to the draft.');
        } else {
            status.textContent = label('Nenhuma cópia arquivada encontrada.', 'No archived copies found.');
        }
        list.replaceChildren();
        const captures = applied.changes.flatMap(update => [update.url, update.secondary].filter(Boolean));
        for (const [index, url] of captures.entries()) {
            const item = document.createElement('li');
            const link = document.createElement('a');
            link.href = url;
            link.rel = 'noopener noreferrer';
            link.target = '_blank';
            link.textContent = label('Captura ' + (index + 1), 'Capture ' + (index + 1));
            item.append(link);
            list.append(item);
        }
        links.hidden = number === 0;
        undo.hidden = !history;
    }

    async function run() {
        if (operation || busy() || !connected()) return;
        const token = { controller: new AbortController(), disposition: 'finish' };
        operation = token;
        let lifecycle;
        row.hidden = cancel.hidden = false;
        links.hidden = undo.hidden = use.hidden = true;
        status.textContent = label('Buscando cópias arquivadas…', 'Searching for archived copies…');
        try {
            archiveBusy(panel, true);
            const cfg = { ...options(), namespaceNumber: page.namespace, contentModel: page.model };
            const source = editor().read();
            if (draft && !v223DraftArchiveScope(cfg, source)) {
                status.textContent = label('Nenhum rascunho de artigo reconhecido nesta página.', 'No article draft recognized on this page.');
                return;
            }
            lifecycle = new MutationObserver(() => {
                if (!connected()) {
                    token.disposition = 'discard';
                    token.controller.abort();
                }
            });
            lifecycle.observe(panel.parentNode, { childList: true });
            await new Promise(resolve => root.setTimeout(resolve, 0));
            if (!connected()) return;
            const archive = await v223ArchiveRun(source, cfg, {
                signal: token.controller.signal,
                beforeLookup() {
                    if (connected() && editor().read() === source) return true;
                    token.disposition = 'changed';
                    token.controller.abort();
                    return false;
                },
                progress({ done, total, found }) {
                    if (!connected() || token.disposition !== 'finish') return;
                    if (total && done < total) {
                        status.textContent = label('Referências consultadas ' + done + ' de ' + total,
                            'References checked ' + done + ' of ' + total);
                    }
                    use.hidden = found === 0;
                    if (found && done === total) {
                        status.textContent = label('Capturas encontradas…', 'Captures found…');
                    }
                },
            });
            if (!connected()) return;
            if (token.disposition === 'changed') {
                status.textContent = label('O rascunho mudou antes da busca. Tente novamente.', 'The draft changed before the search. Try again.');
                return;
            }
            if (token.disposition === 'discard') {
                status.textContent = label('Arquivamento cancelado.', 'Archiving cancelled.');
                return;
            }
            const current = editor();
            const applied = v223ArchiveApply(current.read(), archive, cfg);
            if (applied.changes.length) {
                writeDraft(current, applied.text);
                if (current.read() !== applied.text) {
                    status.textContent = label('O editor não confirmou as alterações.', 'The editor did not confirm the changes.');
                    return;
                }
                const record = { applied, owned: null, cfg };
                history = record;
                const field = summary();
                const before = field?.read();
                const after = typeof before === 'string' ? v223ArchiveSummary(before, applied.changes.length) : '';
                if (field && before !== after) {
                    field.write(after);
                    record.owned = { id: field.id, before, after };
                }
            }
            showApplied(applied, archive);
        } catch {
            status.textContent = incomplete;
        } finally {
            lifecycle?.disconnect();
            operation = null;
            use.hidden = cancel.hidden = true;
            undo.hidden = !history;
            archiveBusy(panel, false);
        }
    }
    start.addEventListener('click', run);
    cancel.addEventListener('click', () => {
        if (!operation) return;
        operation.disposition = 'discard';
        operation.controller.abort();
    });
    use.addEventListener('click', () => {
        if (!operation) return;
        operation.disposition = 'use';
        operation.controller.abort();
    });
    undo.addEventListener('click', () => {
        if (!history || operation || busy() || !connected()) return;
        const current = editor();
        const { applied, owned, cfg } = history;
        const result = v223ArchiveUndo(current.read(), applied, cfg);
        if (result.count) {
            writeDraft(current, result.text);
            if (current.read() !== result.text) {
                status.textContent = label('O editor não confirmou as alterações.', 'The editor did not confirm the changes.');
                return;
            }
        }
        if (owned && result.count) {
            const field = summary();
            if (field?.id === owned.id && field.read() === owned.after) {
                const next = v223ArchiveSummary(owned.before, result.remaining.length);
                field.write(next);
                owned.after = next;
            } else history.owned = null;
        }
        history = result.remaining.length ? { ...history, applied: { ...applied, changes: result.remaining } } : null;
        list.replaceChildren();
        links.hidden = true;
        undo.hidden = !history;
        status.textContent = result.count === 0 ? label('Nenhum trecho restaurado.', 'No changes restored.')
            : label('Arquivamento desfeito em ' + result.count + (result.count === 1 ? ' referência.' : ' referências.'),
                'Archiving undone in ' + result.count + (result.count === 1 ? ' reference.' : ' references.'));
        if (result.remaining.length) {
            status.textContent += ' ' + label('Ainda há alterações registradas para desfazer.', 'Some changes remain in the undo history.');
        }
    });
    try {
        const prior = root.sessionStorage.getItem(V223_ARCHIVE_LAUNCH);
        if (prior) {
            root.sessionStorage.removeItem(V223_ARCHIVE_LAUNCH);
            if (draft) return;
            const next = JSON.parse(prior);
            if (typeof next?.at === 'number' && next.at <= Date.now() && Date.now() - next.at < 120000 &&
                next.page === page.title.replace(/_/g, ' ') && page.section === null) void run();
        }
    } catch {}
}


const v24SyntaxAttrs = G;
const v24SyntaxLiteralIdentity = Y;
// Direct template redirects in the Portuguese edition. Each revision has
// the title mapping and no arguments to forward or transform.
const V2232_CITATION_REDIRECTS = Object.freeze({
    'Cite web': ['Citar web', 46214208],
    'Cite book': ['Citar livro', 50398808],
    'Cite news': ['Citar jornal', 50398889],
    'Cite journal': ['Citar periódico', 50398876],
    'Cite conference': ['Citar conferência', 46323680],
    'Cite encyclopedia': ['Citar enciclopédia', 48139752],
    'Cite video': ['Citar vídeo', 46315058],
    'Cite arXiv': ['Citar arXiv', 43684360],
    'Cite thesis': ['Citar tese', 48242328],
    'Cite magazine': ['Citar revista', 60995882],
    'Cite report': ['Citar relatório', 43688061],
    'Cite map': ['Citar mapa', 43722190],
    'Cite AV media': ['Citar vídeo', 48242274],
    'Cite press release': ['Citar comunicado de imprensa', 47999283],
    'Cite podcast': ['Citar podcast', 47922510],
    'Cite speech': ['Citar discurso', 56253593],
});

function v2232CitationRedirectEdit(source, node, call) {
    if (!/^[ \t]*(?:(?:predefinição|template)[ \t]*:[ \t]*)?cite[ _][^<>{}\[\]|=\r\n]+$/i.test(call.header)) return null;
    const literal = v215TemplateTitle(call.header);
    const title = literal[0].toUpperCase() + literal.slice(1);
    if (!Object.hasOwn(V2232_CITATION_REDIRECTS, title)) return null;
    const [target, nativeRedirect] = V2232_CITATION_REDIRECTS[title];
    const header = node.start + 2;
    const start = header + call.header.length - call.header.trimStart().length;
    const end = header + call.header.trimEnd().length;
    return { start, end, text: target, count: 1, kind: 'citation-native-local-redirect',
        proof: { nativeRedirect, target, argumentHash: v24SyntaxHash(source.slice(end, node.end)) } };
}

function v2232VerifiedRefAlias(source, owner, context, edit) {
    if (edit.kind !== 'citation-native-local-redirect') return false;
    const { node, raw } = owner;
    const call = v222Fields(raw);
    const expected = call && v2232CitationRedirectEdit(source, node, call);
    if (!expected || expected.start !== edit.start || expected.end !== edit.end || expected.text !== edit.text ||
        context.protected.some(range => range.start < edit.end && edit.start < range.end)) return false;

    // An exact redirect can pass the stricter field-edit quarantine only
    // when the complete reference and its single citation are independently
    // present in the document's indexed tree. The arguments stay unchanged.
    const ref = context.refs.find(row => row.body !== null && row.openEnd <= node.start &&
        node.end <= row.openEnd + row.body.length);
    if (!ref || ref.body.trim() !== raw || source.slice(ref.start, ref.end) !== ref.raw ||
        !v24SyntaxLiteralIdentity(v24SyntaxAttrs(ref.attrs))) return false;
    const state = v219IndexedSyntaxContext(context.view, node.start);
    return !!state && !state.templates.length && !state.tables.length && !state.links.length &&
        !state.external.length && state.html.length === 1 && state.html[0].name === 'ref' &&
        state.html[0].start === ref.start;
}

function v2232UnprofiledCitationEdit(source, context, edit) {
    if (edit.kind !== 'citation-native-local-redirect') return true;
    const node = context.nodes.find(row => row.start + 2 <= edit.start && edit.end < row.end &&
        /^[ \t]*$/.test(source.slice(row.start + 2, edit.start)));
    if (!node) return false;
    return !!v2217ReferenceLiteralCall(source, node, context) ||
        v2232VerifiedRefAlias(source, { node, raw: source.slice(node.start, node.end) }, context, edit);
}

function v2232PlainHeadingEdits(source, context, existing) {
    // Both equal-sign runs and the complete label must be literal source.
    const pattern = /^(={2,6})(?!=)[ \t]*([^=\r\n<>{}\[\]|\uE000-\uF8FF]+?)[ \t]*\1[ \t]*(?=\r?$)/gm;
    const edits = [];
    let syntaxView;
    for (const match of source.matchAll(pattern)) {
        const [raw, delimiter, label] = match;
        if (!/[\p{L}\p{N}]/u.test(label) || /''|&(?:#|[a-z])/i.test(label)) continue;
        const title = label.replace(/^[ \t]+|[ \t]+$/g, '');
        const normalized = delimiter + ' ' + title + ' ' + delimiter;
        if (normalized === raw) continue;
        const start = match.index, end = start + raw.length;
        syntaxView ??= v24SyntaxProtected(source).view;
        if (syntaxView.slice(start, end) !== raw || context.view.slice(start, end) !== raw ||
            existing.some(edit => edit.start < end && start < edit.end) || !v2221LayoutOutside(context, start, end)) continue;
        edits.push(v2221LayoutEdit(start, end, normalized, 'heading-delimiter-spacing', 1,
            { title, level: delimiter.length }));
    }
    return edits;
}


const v2233SourceDiff = fn;
const v2233SourceTokens = vn;
const v2233IndexedContext = V;
const v2233ProtectedContext = t;
const v2233SourceHash = f;
// Counting observes only the current request and its final output. The writer
// never consults a count, and no repair rule is run to obtain one.
const V2233_COUNT_FOCUS_LENGTH = 8192;
const V2233_COUNT_FOCUS_EDITS = 96;

function v2233CountWhitespace(before, edits) {
    let count = 0;
    let end = -1;
    for (const edit of edits) {
        if (edit.before.trim() || edit.after.trim()) return null;
        // A gap can contain multiple fragments, for example around a CRLF.
        if (end < 0 || before.slice(end, edit.start).trim()) count++;
        end = edit.end;
    }
    return count;
}

function v2233CountFocus(before, after, edits) {
    if (before.length + after.length <= V2233_COUNT_FOCUS_LENGTH) return { before, after };
    if (edits.length > V2233_COUNT_FOCUS_EDITS) return null;
    const first = edits[0];
    const last = edits.at(-1);
    // Keep the full changed interval together. In particular, a moved item
    // and its destination must reach the same counter.
    const start = first.start ? before.lastIndexOf('\n', first.start - 1) + 1 : 0;
    const nextLine = before.indexOf('\n', last.end);
    const end = nextLine < 0 ? before.length : nextLine + 1;
    const outputEnd = last.newEnd + end - last.end;
    if (end - start + outputEnd - start > V2233_COUNT_FOCUS_LENGTH) return null;

    const boundary = (source, at) => {
        if (at === 0 || at === source.length) return true;
        if (source[at - 1] !== '\n') return false;
        const state = v2233IndexedContext(source, at);
        return state && !Object.values(state).some(stack => stack.length) &&
            !v2233ProtectedContext(source).ranges.some(range => range.start < at && at < range.end);
    };
    if (!boundary(before, start) || !boundary(after, start) ||
        !boundary(before, end) || !boundary(after, outputEnd)) return null;
    return { before: before.slice(start, end), after: after.slice(start, outputEnd) };
}

function v2233CountReplacements(before, after, edits, cfg) {
    // A bounded diff may omit alignment for dense changes. Pair short
    // corresponding lines when their line boundaries agree, reusing counts
    // for repeated pairs across a table or list.
    const pairs = new Map();
    let count = 0;
    for (const edit of edits) {
        if (edit.precise !== false) {
            count++;
            continue;
        }
        const start = edit.start ? before.lastIndexOf('\n', edit.start - 1) + 1 : 0;
        const next = before.indexOf('\n', edit.end);
        const end = next < 0 ? before.length : next;
        const left = before.slice(start, edit.start);
        const right = before.slice(edit.end, end);
        const leftContext = after.slice(Math.max(0, edit.newStart - left.length), edit.newStart) === left ? left : '';
        const rightContext = after.slice(edit.newEnd, edit.newEnd + right.length) === right ? right : '';
        const older = (leftContext + edit.before + rightContext).split('\n');
        const newer = (leftContext + edit.after + rightContext).split('\n');
        if (older.length !== newer.length || older.length === 1) {
            count++;
            continue;
        }
        for (let index = 0; index < older.length; index++) {
            const a = older[index];
            const b = newer[index];
            if (a === b) continue;
            if (a.length + b.length > 1024) {
                count++;
                continue;
            }
            const key = JSON.stringify([a, b]);
            if (!pairs.has(key)) {
                const template = a.startsWith("\u007b\u007b") && b.startsWith("\u007b\u007b") &&
                    a.endsWith('}}') && b.endsWith('}}');
                const fieldCount = template ? v2222CountTemplateFields(a, b, cfg) : null;
                const local = fieldCount?.count || v2233SourceTokens(a, b).length;
                if (pairs.size >= 1024) pairs.clear();
                pairs.set(key, local);
            }
            count += pairs.get(key);
        }
    }
    return count;
}

function v2233CountBounded(before, after, edits, cfg) {
    const focus = v2233CountFocus(before, after, edits);
    if (focus && edits.length <= V2233_COUNT_FOCUS_EDITS) {
        const local = { ...cfg, v2233ProjectionBudget: { remaining: 4 } };
        const identified = v2222TalkEndpointCount(focus.before, focus.after, local) ||
            v2222FinalSourceCount(focus.before, focus.after, local) ||
            v2222CitationEndpointCount(focus.before, focus.after, local);
        if (identified?.exact && identified.count > 0) return identified;
    }

    // Align syntax tokens across line breaks before classifying the
    // components. Formatting a long template can otherwise look like many
    // unrelated deletions and insertions to a line-aligned comparison.
    const size = before.length + after.length;
    if (size > 800000) return null;
    for (const source of [before, after]) {
        let references = 0;
        const tags = /<ref\b/gi;
        while (tags.test(source)) {
            if (++references > 1000) return null;
        }
    }
    const lexical = v2222FinalLexicalDiff(before, after);
    if (size * lexical.length > 90000000) {
        return { count: v2233CountReplacements(before, after, lexical, cfg),
            events: [], unit: 'retained-source-replacement' };
    }
    const counted = v2222EndpointCount(before, after, ['syntax'], { ...cfg, v2222FinalBodyCount: true }, lexical);
    const exact = v2222CountHeadingRemainder(before, after, counted);
    if (exact?.exact && exact.count > 0) return exact;

    // A few paired operations need to be compared as a whole, for example
    // replacing an alias inside a reference and moving it into a list.
    if (!focus && size <= 180000) {
        const identified = v2222FinalSourceCount(before, after, {
            ...cfg, v2233ProjectionBudget: { remaining: 4 }
        });
        if (identified?.exact && identified.count > 0) return identified;
    }
    const count = counted.events.length + v2233CountReplacements(before, after, counted.unresolved, cfg);
    return count ? { count, events: counted.events, unit: 'retained-source-component' } : null;
}

function v2233RetainedComponents(before, after, cfg) {
    if (before === after) return { count: 0, events: [], unit: 'retained-source-component' };
    const edits = v2233SourceDiff(before, after);
    const spaces = v2233CountWhitespace(before, edits);
    if (spaces !== null) return { count: spaces, events: [], unit: 'retained-whitespace-gap' };

    // The count is metadata. An unusual source shape must never delay or
    // discard a result the existing preservation checks already confirmed.
    try {
        const result = v2233CountBounded(before, after, edits, cfg);
        if (result) return result;
    } catch {
        // The already verified edit script remains sufficient to count.
    }
    return { count: v2233CountReplacements(before, after, edits, cfg), events: [], unit: 'retained-source-replacement' };
}

function v2233AttachAppliedCount(job, result) {
    const before = job.source;
    const after = result.text;
    if (typeof before !== 'string') return result;
    const retained = v2233RetainedComponents(before, after, job.options || {});
    const count = retained.count;
    result.retainedAdjustments = {
        schema: 1,
        sourceHash: v2233SourceHash(before),
        outputHash: v2233SourceHash(after),
        count,
        exact: true,
        pending: false,
        unit: retained.unit || 'retained-source-component',
        eventCount: count,
        events: retained.events.slice(0, 128).map((event, index) => ({
            id: String(event.id || index),
            kind: String(event.kind || 'syntax'),
            count: event.count ?? 1
        }))
    };
    return result;
}


// Preserve the native observer's complete data and shared collector identity.
// The snapshot never escapes to a writer or to another caller.
function v2234CopyReferenceRead(observed) {
    const containers = new Map();
    const copyRow = row => {
        const copy = { ...row };
        if (row.attrs && typeof row.attrs === 'object') {
            copy.attrs = Object.assign(Object.create(Object.getPrototypeOf(row.attrs)), row.attrs);
        }
        if (row.renderer) copy.renderer = { ...row.renderer };
        if (row.close && typeof row.close === 'object') copy.close = { ...row.close };
        if (row.container) {
            if (!containers.has(row.container)) {
                containers.set(row.container, copyRow(row.container));
            }
            copy.container = containers.get(row.container);
        }
        return copy;
    };
    const helpers = observed.helpers.map(row => {
        const copy = { ...row, calls: row.calls.map(call => ({ ...call })) };
        if (row.fields) copy.fields = row.fields.map(field => ({ ...field }));
        return copy;
    });
    return {
        ...observed,
        refs: observed.refs.map(copyRow),
        empties: observed.empties.map(copyRow),
        unclosed: observed.unclosed.map(copyRow),
        helpers,
        shield: { ...observed.shield, unclosed: observed.shield.unclosed.map(copyRow) }
    };
}


const templates = r;
// A single-level list item containing only a sister-project box has no
// article text to move with the box. Keep nested items with their parent.
function v2235SisterListItem(source, node, context) {
    const line = v2221LayoutWholeLine(source, node);
    if (!/^\*[ \t]*$/.test(source.slice(line.start, node.start)) ||
        /[\r\n]/.test(source.slice(node.start, node.end)) ||
        !/^[ \t]*\r?$/.test(source.slice(node.end, line.end))) return null;
    const end = line.next < 0 ? line.end : line.next + 1;
    if (!v2221LayoutOutside(context, line.start, end)) return null;
    // Earlier spacing rules can turn "*:" into "* :". Preserve either form.
    if (/^(?:[ \t]*\r?\n)*[ \t]*\*[ \t]*[*#:;]/.test(context.view.slice(end))) return null;
    return { start: line.start, end, text: '' };
}

function v2221LayoutSisterEdits(source, cfg = {}) {
    if (cfg.endMatter === false) return [];
    const context = v2221LayoutContext(source);
    const sections = v2221LayoutSections(source, context);
    const priority = ['Ver também', 'Ligações externas', 'Leitura adicional', 'Leituras adicionais'];
    let destination = null;
    for (const title of priority) {
        const matches = sections.filter(section => section.level === 2 &&
            section.title.toLocaleLowerCase('pt') === title.toLocaleLowerCase('pt'));
        if (matches.length > 1) return [];
        if (matches.length === 1) {
            destination = matches[0].bodyStart;
            if (source[destination - 1] === '\r' && source[destination] === '\n') destination--;
            break;
        }
    }

    let boxes = [];
    for (const node of context.nodes) {
        const raw = source.slice(node.start, node.end);
        if (!v2221LayoutSister(raw) || !v2221LayoutMovableSister(raw)) continue;
        if (v2221LayoutLoose(source, node, context)) {
            boxes.push({ ...node, raw, removal: v2221LayoutRemove(source, node) });
        } else if (sections.some(section => section.eligible && section.bodyStart <= node.start &&
                node.end <= section.end)) {
            const removal = v2235SisterListItem(source, node, context);
            if (removal) boxes.push({ ...node, raw, removal });
        }
    }
    if (!boxes.length) return [];
    if (destination === null) {
        const refs = context.nodes.filter(node => v2221LayoutLoose(source, node, context) &&
            v2221LayoutNamed(source.slice(node.start, node.end), ['Referências', 'Notas e referências']));
        if (refs.length !== 1) return [];
        destination = refs[0].end;
    }
    boxes = boxes.filter(node => v2221LayoutSisterCrossingKnown(source, context, destination, node.start, cfg));
    if (!boxes.length) return [];
    const newline = v2221LayoutNewline(source);
    const body = boxes.map(node => node.raw).join(newline);
    const leadingSpace = /^[ \t\r\n]*/.exec(source.slice(destination))[0];
    const start = destination + leadingSpace.length;
    if (source.startsWith(body, start) &&
        boxes.every((node, i) => i === 0 || !source.slice(boxes[i - 1].end, node.start).trim())) return [];
    if (boxes.some(({ removal }) => removal.start < destination && destination < removal.end)) return [];
    const listItemMoved = boxes.some(node => node.removal.start < node.start);
    const separator = listItemMoved && /^[\r\n]/.test(source.slice(destination, destination + 1)) ? '' : newline;
    return [
        ...boxes.map(({ removal, raw }) => ({ ...removal, count: 1,
            kind: 'v2221-sister-existing-call-move', proof: { raw } })),
        v2221LayoutEdit(destination, destination, newline + body + separator,
            'v2221-sister-fallback-destination', 0, { priority, destination }),
    ];
}

// Count the observed placement as one adjustment. Check that the same
// complete call appears on its own line, and compare everything else as usual.
function v2235CountSisterPlacement(before, after, cfg) {
    if (!/^\*[ \t]*\{\{/m.test(before) || v2222NonWikitext(cfg)) return null;
    const original = v2221LayoutContext(before);
    let final;
    const previousRows = [];
    const updatedRows = [];
    const events = [];
    for (const node of original.nodes) {
        const line = v2221LayoutWholeLine(before, node);
        if (before[line.start] !== '*') continue;
        const raw = before.slice(node.start, node.end);
        if (!v2221LayoutSister(raw) || !v2221LayoutMovableSister(raw) ||
            before.indexOf(raw) !== before.lastIndexOf(raw)) continue;
        const oldRow = v2235SisterListItem(before, node, original);
        if (!oldRow) continue;
        const start = after.indexOf(raw);
        const end = start + raw.length;
        if (start < 0 || after.lastIndexOf(raw) !== start || (start > 0 && after[start - 1] !== '\n')) continue;
        const suffix = /^[ \t]*(?:\r?\n|$)/.exec(after.slice(end));
        if (!suffix) continue;
        final ??= v2221LayoutContext(after);
        if (!final.nodes.some(target => target.start === start && target.end === end) ||
            !v2221LayoutOutside(final, start, end)) continue;
        previousRows.push(oldRow);
        updatedRows.push({ start, end: end + suffix[0].length, text: '' });
        events.push({ id: 'sister-project-placement:' + node.start, kind: 'sister-project-placement', count: 1 });
    }
    return events.length ? { before: v24SyntaxApply(before, previousRows),
        after: v24SyntaxApply(after, updatedRows), events } : null;
}

function v2221LayoutListPartition(body, cfg = {}) {
    const context = v2221LayoutContext(body);
    const extracted = [];
    for (const node of context.nodes) {
        const raw = body.slice(node.start, node.end);
        const sister = v2221LayoutSister(raw) && v2221LayoutMovableSister(raw);
        if (sister) {
            const removal = v2235SisterListItem(body, node, context);
            if (removal) {
                extracted.push({ ...node, removal });
                continue;
            }
        }
        if (v2221LayoutLoose(body, node, context) &&
            (sister ||
                ['navbox', 'authority', 'taxonbar', 'portal', 'stub'].includes(v2221LayoutFooterKind(raw, cfg))) &&
            templates(raw).nodes.length === 1 && !/[<>]|\{\{\{/.test(raw) && v2221LayoutFields(raw) !== null) {
            extracted.push(node);
        }
    }
    const bullets = [...context.view.matchAll(/^\*(?!\*)/gm)];
    const last = bullets.at(-1)?.index ?? body.length;
    extracted.push(...v2221LayoutCategoryItems(body, context).filter(node => node.start > last));
    extracted.sort((left, right) => left.start - right.start);
    return {
        body: v24SyntaxApply(body, extracted.map(node => node.removal ?? v2221LayoutRemove(body, node))).trim(),
        blocks: extracted.map(node => body.slice(node.start, node.end)),
        extracted,
    };
}


// Audited ptwiki layout calls. The opening templates use their fields as
// presentation settings. Keep heading, free-form CSS and unknown fields opaque.
// Div col 54733928, InícioRef 69705531, closing div -fim 53629928.
const V2236_REFERENCE_LAYOUT = new Map([
    ['Div col', ['1', '2', 'col', 'cols', 'colunas', 'colwidth', 'separador', 'pequeno', 'small']],
    ['InícioRef', ['1', 'colwidth', 'largcol', 'larguracol', 'indent', 'indentar', 'indentação',
        'fontenormal', 'normalfont']],
    ['Refbegin', ['1', 'colwidth', 'largcol', 'larguracol', 'indent', 'indentar', 'indentação',
        'fontenormal', 'normalfont']],
    ['Div col fim', []],
    ['Div col end', []],
    ['RefFim', []],
    ['Refend', []],
]);

// These native navigation boxes contain links, labels and presentation
// options without calling either of Cite's reference tags.
// Revolução Cultural 72066001, Economia da China 73591769.
const V2236_REFERENCE_NAVIGATION = new Set(['Revolução Cultural', 'Economia da China']);

function v2236ReferenceLayoutNeutral(raw, title) {
    const extra = v2237ReferenceLayoutContract(raw, title); if (extra !== null) return extra;
    const keys = V2236_REFERENCE_LAYOUT.get(title);
    const navigation = V2236_REFERENCE_NAVIGATION.has(title);
    if (!keys && !navigation) return false;
    const call = v2221LayoutFields(raw);
    if (!call) return false;
    if (navigation) {
        return call.fields.every(field => field.key === 'state' &&
            /^(?:autocollapse|collapsed|expanded|plain|off)?$/.test(field.value.trim()));
    }
    return call.fields.every(field => keys.includes(field.key) &&
        /^(?:\d{1,3}(?:\.\d{1,2})?(?:px|em|rem|%)?|yes|no|sim|não|nao|s|n|true|false)?$/i.test(field.value.trim()));
}


const V2237_FLAG_NATIVE_DATA={"bandeira":[["AFG","[[Afeganistão]]"],["Afeganistão","[[Afeganistão]]"],["AGO","[[Angola]]"],["Angola","[[Angola]]"],["ALB","[[Albânia]]"],["Albânia","[[Albânia]]"],["AND","[[Andorra]]"],["Andorra","[[Andorra]]"],["ARE","[[Emirados Árabes Unidos]]"],["Emirados Árabes Unidos","[[Emirados Árabes Unidos]]"],["ARG","[[Argentina]]"],["Argentina","[[Argentina]]"],["ARM","[[Arménia]]"],["Arménia","[[Arménia]]"],["Armênia","[[Arménia]]"],["ATG","[[Antígua e Barbuda]]"],["Antígua e Barbuda","[[Antígua e Barbuda]]"],["AUS","[[Austrália]]"],["Austrália","[[Austrália]]"],["AUT","[[Áustria]]"],["Áustria","[[Áustria]]"],["AZE","[[Azerbaijão]]"],["Azerbaijão","[[Azerbaijão]]"],["Burundi","[[Burundi]]"],["BEL","[[Bélgica]]"],["Bélgica","[[Bélgica]]"],["Benim","[[Benim]]"],["Burkina Faso","[[Burquina Fasso]]"],["Burquina Fasso","[[Burquina Fasso]]"],["Bangladeche","[[Bangladesh]]"],["Bangladesh","[[Bangladesh]]"],["Bahamas","[[Bahamas]]"],["Bósnia e Herzegovina","[[Bósnia e Herzegovina]]"],["Bielorrússia","[[Bielorrússia]]"],["Belize","[[Belize]]"],["Bolívia","[[Bolívia]]"],["BRA","[[Brasil]]"],["Brasil","[[Brasil]]"],["Barbados","[[Barbados]]"],["Brunei","[[Brunei]]"],["Butão","[[Butão]]"],["Botswana","[[Botswana]]"],["República Centro-Africana","[[República Centro-Africana]]"],["CAN","[[Canadá]]"],["Canadá","[[Canadá]]"],["SUI","[[Suíça]]"],["Suíça","[[Suíça]]"],["CHL","[[Chile]]"],["Chile","[[Chile]]"],["CHN","[[China]]"],["China","[[China]]"],["República Popular da China","[[China]]"],["Camarões","[[Camarões]]"],["Colômbia","[[Colômbia]]"],["Cabo Verde","[[Cabo Verde]]"],["Chipre","[[Chipre]]"],["Chéquia","[[Chéquia]]"],["República Checa","[[Chéquia]]"],["Alemanha","[[Alemanha]]"],["DEU","[[Alemanha]]"],["GER","[[Alemanha]]"],["DEN","[[Dinamarca]]"],["DIN","[[Dinamarca]]"],["Dinamarca","[[Dinamarca]]"],["DOM","[[República Dominicana]]"],["República Dominicana","[[República Dominicana]]"],["Argélia","[[Argélia]]"],["DZA","[[Argélia]]"],["Equador","[[Equador]]"],["EGY","[[Egito]]"],["Egito","[[Egito]]"],["ESP","[[Espanha]]"],["Espanha","[[Espanha]]"],["Estónia","[[Estónia]]"],["Etiópia","[[Etiópia]]"],["FIN","[[Finlândia]]"],["Finlândia","[[Finlândia]]"],["FJI","[[Fiji]]"],["Fiji","[[Fiji]]"],["FRA","[[França]]"],["França","[[França]]"],["GBR","[[Reino Unido|Grã-Bretanha]]"],["Reino Unido","[[Reino Unido]]"],["UK","[[Reino Unido]]"],["Grécia","[[Grécia]]"],["HUN","[[Hungria]]"],["Hungria","[[Hungria]]"],["IND","[[Índia]]"],["Índia","[[Índia]]"],["ISL","[[Islândia]]"],["Islândia","[[Islândia]]"],["ITA","[[Itália]]"],["Itália","[[Itália]]"],["JOR","[[Jordânia]]"],["Jordânia","[[Jordânia]]"],["JPN","[[Japão]]"],["Japão","[[Japão]]"],["Cazaquistão","[[Cazaquistão]]"],["Quirguistão","[[Quirguistão]]"],["Camboja","[[Camboja]]"],["Coreia do Sul","[[Coreia do Sul]]"],["KOR","[[Coreia do Sul]]"],["KWT","[[Kuwait]]"],["Kuwait","[[Kuwait]]"],["LBN","[[Líbano]]"],["Líbano","[[Líbano]]"],["Luxemburgo","[[Luxemburgo]]"],["Marrocos","[[Marrocos]]"],["Moldávia","[[Moldávia]]"],["MEX","[[México]]"],["México","[[México]]"],["Mongólia","[[Mongólia]]"],["Mauritânia","[[Mauritânia]]"],["MYS","[[Malásia]]"],["Malásia","[[Malásia]]"],["Nicarágua","[[Nicarágua]]"],["NED","[[Países Baixos]]"],["NLD","[[Países Baixos]]"],["Países Baixos","[[Países Baixos]]"],["Noruega","[[Noruega]]"],["NZL","[[Nova Zelândia]]"],["Nova Zelândia","[[Nova Zelândia]]"],["OMN","[[Omã]]"],["Omã","[[Omã]]"],["Peru","[[Peru]]"],["Filipinas","[[Filipinas]]"],["PHL","[[Filipinas]]"],["POL","[[Polônia]]"],["Polônia","[[Polônia]]"],["PRT","[[Portugal]]"],["Portugal","[[Portugal]]"],["Paraguai","[[Paraguai]]"],["RUS","[[Rússia]]"],["Rússia","[[Rússia]]"],["Arábia Saudita","[[Arábia Saudita]]"],["SIN","[[Singapura]]"],["Singapura","[[Singapura]]"],["Somália","[[Somália]]"],["Sudão do Sul","[[Sudão do Sul]]"],["Eslováquia","[[Eslováquia]]"],["SVK","[[Eslováquia]]"],["SUE","[[Suécia]]"],["Suécia","[[Suécia]]"],["Chade","[[Chade]]"],["THA","[[Tailândia]]"],["Tailândia","[[Tailândia]]"],["Tajiquistão","[[Tajiquistão]]"],["Turcomenistão","[[Turquemenistão]]"],["Timor-Leste","[[Timor-Leste]]"],["TON","[[Tonga]]"],["Tonga","[[Tonga]]"],["TUN","[[Tunísia]]"],["Tunísia","[[Tunísia]]"],["TUR","[[Turquia]]"],["Turquia","[[Turquia]]"],["URU","[[Uruguai]]"],["Uruguai","[[Uruguai]]"],["EUA","[[Estados Unidos]]"],["Estados Unidos","[[Estados Unidos]]"],["USA","[[Estados Unidos]]"],["VEN","[[Venezuela]]"],["Venezuela","[[Venezuela]]"],["Samoa","[[Samoa]]"],["WSM","[[Samoa]]"],["RSA","[[África do Sul]]"],["ZAF","[[África do Sul]]"],["África do Sul","[[África do Sul]]"],["Zimbabwe","[[Zimbabwe]]"]],"suffixedIcons":[["AFGb","[[Afeganistão]]",null],["AGOb","[[Angola]]",null],["ALBb","[[Albânia]]",null],["ALGb","[[Argélia]]",null],["ANDb","[[Andorra]]",null],["ANGb","[[Angola]]",null],["AREb","[[Emirados Árabes Unidos]]",null],["ARGb","[[Argentina]]",null],["ARMb","[[Arménia|Armênia]]",null],["ATGb","[[Antígua e Barbuda]]",null],["AUSb","[[Austrália]]",null],["AUTb","[[Áustria]]",null],["AZEb","[[Azerbaijão]]",null],["BAHb","[[Bahamas]]",null],["BANb","[[Bangladesh]]",null],["BARb","[[Barbados]]",null],["BDIb","[[Burundi]]",null],["BELb","[[Bélgica]]",null],["BENb","[[Benim]]",null],["BFAb","[[Burquina Fasso]]",null],["BGDb","[[Bangladesh]]",null],["BGRb","[[Bulgária]]",null],["BHSb","[[Bahamas]]",null],["BHUb","[[Butão]]",null],["BIHb","[[Bósnia e Herzegovina]]",null],["BIZb","[[Belize]]",null],["BLRb","[[Bielorrússia]]",null],["BLZb","[[Belize]]",null],["BOLb","[[Bolívia]]",null],["BOTb","[[Botswana]]",null],["BRAb","[[Brasil]]",null],["BRBb","[[Barbados]]",null],["BRNb","[[Brunei]]",null],["BRUb","[[Brunei]]",null],["BTNb","[[Butão]]",null],["BULb","[[Bulgária]]",null],["BURb","[[Burquina Fasso]]",null],["BWAb","[[Botswana]]",null],["CAFb","[[República Centro-Africana]]",null],["CAMb","[[Camboja]]",null],["CANb","[[Canadá]]",null],["CHAb","[[Chade]]",null],["CHEb","[[Suíça]]",null],["CHIb","[[Chile]]",null],["CHLb","[[Chile]]",null],["CHNb","[[China]]",null],["CIVb","[[Costa do Marfim]]",null],["CMRb","[[Camarões]]",null],["CODb","[[República Democrática do Congo]]",null],["COLb","[[Colômbia]]",null],["COMb","[[Comores]]",null],["CPVb","[[Cabo Verde]]",null],["CRCb","[[Costa Rica]]",null],["CRIb","[[Costa Rica]]",null],["CROb","[[Croácia]]",null],["CTAb","[[República Centro-Africana]]",null],["CUBb","[[Cuba]]",null],["CYPb","[[Chipre]]",null],["DENb","[[Dinamarca]]",null],["DEUb","[[Alemanha]]",null],["DINb","[[Dinamarca]]",null],["DMAb","[[Dominica]]",null],["DNKb","[[Dinamarca]]",null],["DOMb","[[República Dominicana]]",null],["DZAb","[[Argélia]]",null],["ECUb","[[Equador]]",null],["EGYb","[[Egito]]",null],["EQGb","[[Guiné Equatorial]]",null],["ERIb","[[Eritreia]]",null],["ESAb","[[El Salvador]]",null],["ESPb","[[Espanha]]",null],["ESTb","[[Estónia]]",null],["ETHb","[[Etiópia]]",null],["EUAb","[[Estados Unidos]]",null],["FIJb","[[Fiji]]",null],["FINb","[[Finlândia]]",null],["FJIb","[[Fiji]]",null],["FRAb","[[França]]",null],["FSMb","[[Estados Federados da Micronésia]]",null],["GABb","[[Gabão]]",null],["GAMb","[[Gâmbia]]",null],["GBRb","[[Reino Unido]]",null],["GBSb","[[Guiné-Bissau]]",null],["GEOb","[[Geórgia]]",null],["GEQb","[[Guiné Equatorial]]",null],["GERb","[[Alemanha]]",null],["GHAb","[[Gana]]",null],["GINb","[[Guiné]]",null],["GMBb","[[Gâmbia]]",null],["GNBb","[[Guiné-Bissau]]",null],["GNQb","[[Guiné Equatorial]]",null],["GRCb","[[Grécia]]",null],["GRDb","[[Granada (país)|Granada]]",null],["GREb","[[Grécia]]",null],["GRNb","[[Granada (país)|Granada]]",null],["GTMb","[[Guatemala]]",null],["GUAb","[[Guatemala]]",null],["GUIb","[[Guiné]]",null],["GUYb","[[Guiana]]",null],["HAIb","[[Haiti]]",null],["HNDb","[[Honduras]]",null],["HOLb","[[Países Baixos]]",null],["HONb","[[Honduras]]",null],["HRVb","[[Croácia]]",null],["HTIb","[[Haiti]]",null],["HUNb","[[Hungria]]",null],["IDNb","[[Indonésia]]",null],["INAb","[[Indonésia]]",null],["INDb","[[Índia]]",null],["IRQb","[[Iraque]]",null],["ISLb","[[Islândia]]",null],["ISRb","[[Israel]]",null],["ITAb","[[Itália]]",null],["JAMb","[[Jamaica]]",null],["JAPb","[[Japão]]",null],["JORb","[[Jordânia]]",null],["JPNb","[[Japão]]",null],["KENb","[[Quénia|Quênia]]",null],["KGZb","[[Quirguistão]]",null],["KHMb","[[Camboja]]",null],["KIRb","[[Quiribáti]]",null],["KNAb","[[São Cristóvão e Neves]]",null],["KORb","[[Coreia do Sul]]",null],["KSAb","[[Arábia Saudita]]",null],["KUWb","[[Kuwait]]",null],["KWTb","[[Kuwait]]",null],["LAOb","[[Laos]]",null],["LATb","[[Letónia]]",null],["LBNb","[[Líbano]]",null],["LBRb","[[Libéria]]",null],["LBYb","[[Líbia]]",null],["LCAb","[[Santa Lúcia]]",null],["LESb","[[Lesoto]]",null],["LETb","[[Letónia]]",null],["LIBb","[[Líbano]]",null],["LIEb","[[Liechtenstein]]",null],["LITb","[[Lituânia]]",null],["LKAb","[[Sri Lanka]]",null],["LSOb","[[Lesoto]]",null],["LTUb","[[Lituânia]]",null],["LUXb","[[Luxemburgo]]",null],["LVAb","[[Letónia]]",null],["MADb","[[Madagáscar]]",null],["MARb","[[Marrocos]]",null],["MASb","[[Malásia]]",null],["MAWb","[[Malawi]]",null],["MCOb","[[Mónaco]]",null],["MDAb","[[Moldávia]]",null],["MDGb","[[Madagáscar]]",null],["MDVb","[[Maldivas]]",null],["MEXb","[[México]]",null],["MGLb","[[Mongólia]]",null],["MHLb","[[Ilhas Marshall]]",null],["MKDb","[[Macedónia do Norte|Macedônia do Norte]]",null],["MLIb","[[Mali]]",null],["MLTb","[[Malta]]",null],["MMRb","[[Myanmar]]",null],["MNEb","[[Montenegro]]",null],["MNGb","[[Mongólia]]",null],["MONb","[[Mónaco]]",null],["MOZb","[[Moçambique]]",null],["MRIb","[[Maurícia|Ilhas Maurícias]]",null],["MRTb","[[Mauritânia]]",null],["MTNb","[[Mauritânia]]",null],["MUSb","[[Maurícia|Ilhas Maurícias]]",null],["MWIb","[[Malawi]]",null],["MYAb","[[Myanmar]]",null],["MYSb","[[Malásia]]",null],["NAMb","[[Namíbia]]",null],["NCAb","[[Nicarágua]]",null],["NEDb","[[Países Baixos]]",null],["NEPb","[[Nepal]]",null],["NERb","[[Níger]]",null],["NGAb","[[Nigéria]]",null],["NGRb","[[Nigéria]]",null],["NICb","[[Nicarágua]]",null],["NIGb","[[Níger]]",null],["NLDb","[[Países Baixos]]",null],["NORb","[[Noruega]]",null],["NPLb","[[Nepal]]",null],["NRUb","[[Nauru]]",null],["NZLb","[[Nova Zelândia]]",null],["OMAb","[[Omã]]",null],["OMNb","[[Omã]]",null],["PAKb","[[Paquistão]]",null],["PANb","[[Panamá]]",null],["PARb","[[Paraguai]]",null],["PERb","[[Peru]]",null],["PHIb","[[Filipinas]]",null],["PHLb","[[Filipinas]]",null],["PLWb","[[Palau]]",null],["PNGb","[[Papua-Nova Guiné]]",null],["POLb","[[Polónia]]",null],["PORb","[[Portugal]]",null],["PRCb","[[China]]",null],["PRKb","[[Coreia do Norte]]",null],["PRTb","[[Portugal]]",null],["PRYb","[[Paraguai]]",null],["PSEb","[[Estado da Palestina|Palestina]]",null],["QATb","[[Catar]]",null],["ROMb","[[Romênia|Roménia]]",null],["ROUb","[[Romênia|Roménia]]",null],["RSAb","[[África do Sul]]",null],["RUSb","[[Rússia]]",null],["RWAb","[[Ruanda]]",null],["SAMb","[[Samoa]]",null],["SAUb","[[Arábia Saudita]]",null],["SDNb","[[Sudão]]",null],["SENb","[[Senegal]]",null],["SERb","[[Sérvia]]",null],["SEYb","[[Seicheles]]",null],["SGPb","[[Singapura]]",null],["SINb","[[Singapura]]",null],["SKNb","[[São Cristóvão e Neves]]",null],["SLBb","[[Ilhas Salomão]]",null],["SLEb","[[Serra Leoa]]",null],["SLOb","[[Eslovénia|Eslovênia]]",null],["SLVb","[[El Salvador]]",null],["SMRb","[[San Marino]]",null],["SOLb","[[Ilhas Salomão]]",null],["SOMb","[[Somália]]",null],["SPAb","[[Espanha]]",null],["SRBb","[[Sérvia]]",null],["SRIb","[[Sri Lanka]]",null],["SSDb","[[Sudão do Sul]]",null],["SSUb","[[Sudão do Sul]]",null],["STPb","[[São Tomé e Príncipe]]",null],["SUDb","[[Sudão]]",null],["SUEb","[[Suécia]]",null],["SUIb","[[Suíça]]",null],["SURb","[[Suriname]]",null],["SVKb","[[Eslováquia]]",null],["SVNb","[[Eslovénia|Eslovênia]]",null],["SWEb","[[Suécia]]",null],["SWIb","[[Suíça]]",null],["SWZb","[[Essuatíni]]",null],["SYCb","[[Seicheles]]",null],["SYRb","[[Síria]]",null],["TANb","[[Tanzânia]]",null],["TCDb","[[Chade]]",null],["TGAb","[[Tonga]]",null],["TGOb","[[Togo]]",null],["THAb","[[Tailândia]]",null],["TJKb","[[Tajiquistão]]",null],["TKMb","[[Turquemenistão]]",null],["TLSb","[[Timor-Leste]]",null],["TOGb","[[Togo]]",null],["TONb","[[Tonga]]",null],["TRIb","[[Trindade e Tobago|Trinidad e Tobago]]",null],["TTOb","[[Trindade e Tobago|Trinidad e Tobago]]",null],["TURb","[[Turquia]]",null],["TUVb","[[Tuvalu]]",null],["TZAb","[[Tanzânia]]",null],["UAEb","[[Emirados Árabes Unidos]]",null],["UGAb","[[Uganda]]",null],["UKb","[[Reino Unido]]",null],["UKRb","[[Ucrânia]]",null],["URUb","[[Uruguai]]",null],["URYb","[[Uruguai]]",null],["USAb","[[Estados Unidos]]",null],["UZBb","[[Uzbequistão]]",null],["VANb","[[Vanuatu]]",null],["VATb","[[Vaticano]]",null],["VCTb","[[São Vicente e Granadinas]]",null],["VENb","[[Venezuela]]",null],["VIEb","[[Vietname]]",null],["VINb","[[São Vicente e Granadinas]]",null],["VNMb","[[Vietname]]",null],["VUTb","[[Vanuatu]]",null],["WSMb","[[Samoa]]",null],["YEMb","[[Iémen|Iêmen]]",null],["ZAFb","[[África do Sul]]",null],["ZAMb","[[Zâmbia]]",null],["ZIMb","[[Zimbabwe]]",null],["ZMBb","[[Zâmbia]]",null],["ZWEb","[[Zimbabwe]]",null]]};
// Locate the matching close of an opaque block quotation. Contents of an
// inner literal tag or comment cannot change the nesting of the quotation.
function v2237BlockquoteEnd(source, start, literalTags) {
    let depth = 1;
    for (let offset = start; (offset = source.indexOf('<', offset)) >= 0;) {
        if (source.startsWith('<!--', offset)) {
            const closing = source.indexOf('-->', offset + 4);
            if (closing < 0) return null;
            offset = closing + 3;
            continue;
        }
        const tag = e.v24SyntaxTag(source, offset);
        offset = tag ? tag.end : offset + 1;
        if (!tag) continue;
        if (tag.name === 'blockquote') {
            if (!tag.close && !tag.self) depth++;
            if (tag.close && !tag.self && !tag.typo && !tag.attrs.trim() && --depth === 0) return offset;
            continue;
        }
        if (tag.close || tag.self || !literalTags.has(tag.name)) continue;
        const closer = new RegExp('<\\s*\\/\\s*' + tag.name + '\\s*>', 'gi');
        closer.lastIndex = offset;
        if (!closer.test(source)) return null;
        offset = closer.lastIndex;
    }
    return null;
}

// Colunas-lista forwards its second argument as wikitext. Reuse the existing
// edition conversion for literal list items after the bibliography is wrapped.
function v2237ColumnEdition(source, node, context, raw, cfg, readEdition, columns) {
    const { parsedTemplate, v219OriginalTemplateHeaderAllowed, v219IndexedSyntaxContext } = e;
    if (cfg.citations === false || cfg.automaticParameterNames === false ||
        node.size && node.size !== 2 || node.end - node.start > 131072 ||
        context.protected.some(range => range.start < node.end && node.start < range.end)) return null;
    if (!v219OriginalTemplateHeaderAllowed(parsedTemplate(raw).parts[0])) return null;
    const edition = readEdition(raw, cfg);
    if (!edition) return null;

    const lineStart = source.lastIndexOf('\n', node.start - 1) + 1;
    const lineEnd = source.indexOf('\n', node.end);
    if (!/^\*[ \t]*$/.test(source.slice(lineStart, node.start)) ||
        source.slice(node.end, lineEnd < 0 ? source.length : lineEnd).trim()) return null;

    const state = v219IndexedSyntaxContext(context.view, node.start);
    if (!state || state.templates.length !== 1 || state.html.length || state.tables.length ||
        state.links.length || state.external.length) return null;
    const start = state.templates[0].start;
    if (!columns.has(start)) columns.set(start, v2238BibliographyColumnOwner(source, start, context));
    const owner = columns.get(start);
    if (!owner || node.start < owner.start || node.end > owner.end) return null;

    return { start:node.start, end:node.end, text:edition.text, count:edition.count,
        kind:'native-citation-call', witness:{ before:raw, steps:[{
            name:'native-edition', before:raw, after:edition.text, count:edition.count, witness:edition.witness,
        }], owner:{ title:'Colunas-lista', oldid:69474033, argument:2, sourceHash:owner.hash } } };
}

function v2237ReferenceCallEdits(source, cfg, readBible, readCitation, readEdition) {
    const edition = /(?:\||\s)(?:edição|edicao|edition|ed)\s*=\s*[1-9]\d{0,2}(?:st|nd|rd|th)\b/i;
    if (!/\{\{\s*(?:(?:Predefinição|Template)\s*:\s*)?(?:[Cc]itation|[Bb]ibleverse|[Cc]itar [Bb]íblia)\b/.test(source) &&
        !edition.test(source) && !source.includes('John Piper (theologian)')) return [];

    const { parsedTemplate, v219OriginalTemplateHeaderAllowed, v2217ReferenceOwnerContext, v2217ReferenceLiteralCall } = e;
    const context = v2217ReferenceOwnerContext(source), edits = [], columns = new Map();
    let refsByCitationStart;
    for (const node of context.nodes) {
        const raw = source.slice(node.start, node.end);
        if (!['citation', 'bibleverse', 'citar bíblia'].includes(parsedTemplate(raw).name) &&
            !edition.test(raw) && !raw.includes('John Piper (theologian)')) continue;
        const call = v2217ReferenceLiteralCall(source, node, context);
        if (!call) {
            let edit = v2237ColumnEdition(source, node, context, raw, cfg, readEdition, columns);
            if (!edit && edition.test(raw) && cfg.citations !== false && cfg.automaticParameterNames !== false &&
                node.depth === 0 && v219OriginalTemplateHeaderAllowed(parsedTemplate(raw).parts[0])) {
                if (!refsByCitationStart) {
                    refsByCitationStart = new Map();
                    for (const ref of v24SyntaxReferences(source).refs) {
                        if (!ref.body || !ref.close) continue;
                        const start = ref.close.start - ref.body.trimStart().length;
                        refsByCitationStart.set(start, ref);
                    }
                }
                const ref = refsByCitationStart.get(node.start);
                const fix = v2238IndependentLiteralCitation(source, node, ref, context, cfg) && readEdition(raw, cfg);
                if (fix) {
                    edit = { start:node.start, end:node.end, text:fix.text, count:fix.count,
                        kind:'native-citation-call', witness:{ before:raw, steps:[{
                            name:'native-edition', before:raw, after:fix.text, count:fix.count, witness:fix.witness,
                        }] } };
                }
            }
            if (edit) edits.push(edit);
            continue;
        }
        const bible = cfg.citations !== false && cfg.multilingual !== false ? readBible(call.raw) : null;
        const citation = bible ? null : readCitation(call.raw, cfg);
        const repair = bible || citation;
        if (!repair || repair.text === call.raw) continue;
        edits.push({ start:node.start, end:node.end, text:repair.text, count:repair.count || 1,
            kind:bible ? 'native-bible-reference' : 'native-citation-call',
            witness:bible?.witness || { steps:citation.steps, before:call.raw } });
    }
    return edits.filter(edit => !edits.some(other => other !== edit &&
        other.start < edit.end && edit.start < other.end));
}

// Native template revisions for literal calls in a reference footer.
const V2237_REFERENCE_NAVIGATION = new Map([
    ['Blink-182', 73027690],
    ['Elementos da Natureza', 68935432],
    ['Matemática industrial e aplicada', 72463091],
    ['Studio Ghibli', 70857393],
    ['Tópicos da China', 69350033],
    ['Sistemas de medição', 68951469],
    ['Transportes da China', 73600598],
    ['Metros do mundo', 72090619],
    ['Metros do Mundo', 72090619],
    ['Amália Rodrigues', 71318683],
    ['Fernando Meirelles', 72798309],
    ['GPB de Cinema de melhor filme', 73120824],
    ['Prêmio de Melhor Filme do Festival de Cinema de Havana', 63885168],
    ['Satellite Award de Melhor Filme Estrangeiro', 71921206],
    ['Prémio Satellite de melhor filme estrangeiro', 71921206],
    ['Representantes do Brasil para o Oscar de melhor filme internacional', 73285739],
    ['Super Nintendo Entertainment System', 68780298],
    ['Consoles de jogos eletrônicos (quinta geração)', 68779997],
    ['Consoles da Nintendo', 71620461],
    ['PlayStation', 68780354],
    ['Playstation (console)', 69705250],
    ['Capitais da Suécia', 67434471],
    ['Cidades do condado de Estocolmo', 58229611],
    ['Comunas do condado de Estocolmo', 58229611],
    ['Cidades Globais', 73029586],
    ['Cidades globais', 73029586],
    ['Capitais da Europa', 64410563],
    ['Capitais dos Estados Membros da União Europeia', 68614156],
    ['Capitais dos Estados-membros da União Europeia', 68614156],
    ['Capitais Europeias da Cultura', 69044281],
    ['Capitais Europeias do Desporto', 69044185],
    ['Cidades sede dos Jogos Olímpicos de Verão', 72678323],
    ['Atrações turísticas de Estocolmo', 67844550],
    ['Atrações turísticas da Suécia', 69258115],
    ['Turismo na Suécia', 69258115],
]);

const V2237_REFERENCE_LAYOUT_ALIASES = new Map([['Dividir em colunas', 'Div col'], ['Ref begin', 'InícioRef']]);
const V2237_REFERENCE_EMPTY = new Set(['-fim', 'Dividir em colunas fim', 'Artigo destacado',
    'Controle de autoridade', 'Controlo de autoria', 'Limpar']);
const V2237_REFERENCE_FIELDS = new Set(['ISBN', 'Link', 'Commons category', 'Wikisource', 'Wikilivros',
    'Correlatos em barra', 'IMDb nome', 'IMDB name', 'Zh', 'Lang-zh']);

function v2237ReferenceVisibleWeatherNote(source, nodes, note) {
    if (note.depth !== 1) return false;
    const owner = nodes.find(node => node.size === 2 && node.depth === 0 &&
        node.start < note.start && note.end < node.end);
    if (!owner || v22222NoteTitle(source.slice(owner.start, owner.end)) !== 'Weather box') return false;
    // Weather box 73464124 renders location in the table header.
    const offset = owner.start + 2;
    const parts = v24SyntaxParts(source.slice(offset, owner.end - 2));
    const locations = parts?.slice(1).filter(part => /^[ \t\r\n]*location[ \t]*=/.test(part.text));
    if (locations?.length !== 1) return false;
    const location = locations[0];
    const valueStart = offset + location.start + location.text.indexOf('=') + 1;
    const valueEnd = offset + location.end;
    return note.start >= valueStart && note.end <= valueEnd &&
        /^[^\[\]{}<>|\r\n]+$/u.test(source.slice(valueStart, note.start).trim()) &&
        !source.slice(note.end, valueEnd).trim();
}

function v2237ReferenceLayoutContract(raw, title) {
    // Correlatos 70692962 ignores a leading empty positional field.
    if (title === 'Correlatos') {
        const visibleCall = raw.replace(/^(\{\{[^|{}]+)\|[ \t\r\n]*\|/, '$1|');
        return v222ReferenceHeadingFreeCorrelatos(visibleCall) || null;
    }
    if (title === 'Bloco de navegação') {
        // The native wrapper transcludes each supplied position as a title.
        const fields = v2221LayoutFields(raw)?.fields;
        return fields?.length > 0 && fields.length <= 30 &&
            fields.every(({key, value}, index) => key === String(index + 1) &&
                V2237_REFERENCE_NAVIGATION.has(value.trim())) || null;
    }
    const alias = V2237_REFERENCE_LAYOUT_ALIASES.get(title);
    if (!alias && !V2237_REFERENCE_FIELDS.has(title) && !V2237_REFERENCE_EMPTY.has(title) &&
        !V2237_REFERENCE_NAVIGATION.has(title)) return null;
    if (alias) {
        const fields = v2221LayoutFields(raw);
        if (!fields) return null;
        // The native redirects forward parameters unchanged.
        const allowed = V2236_REFERENCE_LAYOUT.get(alias);
        return fields.fields.every(field => allowed.includes(field.key) &&
            /^(?:\d{1,3}(?:\.\d{1,2})?(?:px|em|rem|%)?|yes|no|sim|não|nao|s|n|true|false)?$/i.test(field.value.trim())) || null;
    }
    const call = v2221LayoutFields(raw);
    if (!call) return null;
    const fields = call.fields;
    if (V2237_REFERENCE_NAVIGATION.has(title) ||
        V2237_REFERENCE_EMPTY.has(title)) {
        return fields.length === 0 || null;
    }
    if (title === 'ISBN') {
        return fields.length === 1 && fields[0].key === '1' && /^[0-9Xx -]{10,24}$/.test(fields[0].value.trim()) || null;
    }
    if (title === 'Link') {
        // Link 72099361 uses the supplied URL as an external link. Only
        // literal URL, language, title and site fields enter this contract.
        const allowed = ['1', '2', '3', '4', 'idioma', 'url', 'título', 'titulo', 'descrição', 'descricao'];
        const url = fields.filter(field => ['2', 'url'].includes(field.key) && field.value.trim());
        if (url.length !== 1 || !/^https?:\/\/[^\s{}<>\[\]]+$/i.test(url[0].value.trim())) return null;
        return fields.every(field => allowed.includes(field.key) &&
            !/[{}<>\[\]\r\n]|\x7e{3}|__/.test(field.value.trim())) || null;
    }
    if (title === 'Commons category' || title === 'Wikisource' || title === 'Wikilivros' ||
        title === 'Correlatos em barra' || title === 'IMDb nome' || title === 'IMDB name') {
        if (!fields.length) return true;
        if (title === 'Correlatos em barra') {
            return fields.every(field => ['título', 'titulo', 'commons', 'commonscat', 'wikidata', 'wikiquote', 'wikisource',
                'wikilivros', 'wikcionario', 'wikcionário', 'wikinews', 'wikivoyage', 'wikispecies',
                'wikiversidade'].includes(field.key) && !/[{}<>\[\]\r\n]|\x7e{3}|__/.test(field.value.trim())) || null;
        }
        if (title === 'IMDb nome' || title === 'IMDB name') {
            return fields.every(field => ['1','2','id','nome','name'].includes(field.key) &&
                !/[{}<>\[\]\r\n]|\x7e{3}|__/.test(field.value.trim())) || null;
        }
        return fields.every(field => ['1', '2'].includes(field.key) &&
            !/[{}<>\[\]\r\n]|\x7e{3}|__/.test(field.value.trim())) || null;
    }
    if (title === 'Zh' || title === 'Lang-zh') {
        return fields.every(field => ['1','2','3','s','t','p','c','first','links'].includes(field.key) &&
            !/[{}<>\[\]\r\n]|\x7e{3}|__/.test(field.value.trim())) || null;
    }
    return null;
}


// Literal flags in the infobox fields that display a place name.
const V2237_FLAG_BIO_FIELDS = new Set(['nacionalidade', 'cidadania', 'local_nascimento', 'nascimento_local',
    'nascimento_país', 'local_morte', 'morte_local', 'local_falecimento', 'país_de_residência', 'pais_de_residencia']);
const V2237_FLAG_BIO_BOXES = new Set(['info/biografia','info/biografia/lua','info/cientista',
    'info/ator','info/escritor','info/político','info/titular de cargo','info/jornalista','info/autor']);
const V2237_FLAG_LITERAL_FIELDS = new Map([
    // Exact field readers examined in the native template source.
    ['info/filme', ['país']],                       // 73333197
    ['info/televisão', ['país']],                  // 73536009
    ['info/empresa', ['sede', 'local']],           // 73533125
    ['info/organização', ['sede']],                // 73533140
    ['info/ilha', ['país', 'países']],             // 72370863
    ['info/rio', ['país', 'país1', 'países', 'país_bacia', 'países_bacia']],  // 71962339
    ['info/lago', ['país', 'pais', 'países', 'paises']], // 66055013
    ['info/montanha', ['país', 'pais', 'países', 'paises', 'Países']],      // 73036070
    // Country of birth or death. National representation fields and flags
    // in sports statistics retain their separate scope.
    ['info/futebolista', ['nascimento_país', 'paisnatal', 'morte_país', 'paisdamorte']], // 73340185
]);
const V2237_FLAG_ICON_READERS = new Set(['Flagicon', 'ÍconeBandeira', 'Flagdeco']);
const V2237_FLAG_NATIVE_BANDEIRA = new Map(V2237_FLAG_NATIVE_DATA.bandeira);
const V2237_FLAG_SUFFIXED_ICONS = new Map(V2237_FLAG_NATIVE_DATA.suffixedIcons.map(([name, text]) => [name, text]));

const v23WikidataFlagFields = ['nacionalidade', 'cidadania', 'nascimento_local', 'local_nascimento',
    'morte_local', 'local_morte', 'local_falecimento', 'residência'];
function v2237FlagFields(source, box, cfg, prior) {
    if (box.name === 'info/biografia/wikidata') return v222FlagCivilian(source, box, cfg) ? v23WikidataFlagFields : null;
    const verified = V2237_FLAG_LITERAL_FIELDS.get(box.name);
    if (verified) return verified;
    if (!v222FlagCivilian(source, box, cfg)) return null;
    return V2237_FLAG_BIO_BOXES.has(box.name) ? [...V2237_FLAG_BIO_FIELDS] : prior;
}

function v2237FlagNativeField(box, field) {
    if (box.name === 'info/biografia/wikidata') return v23WikidataFlagFields.includes(field.key);
    return V2237_FLAG_LITERAL_FIELDS.get(box.name)?.includes(field.key) ||
        ['info/biografia','info/cientista'].includes(box.name) && V2237_FLAG_BIO_FIELDS.has(field.key);
}

function v2237FlagCall(raw, catalog) {
    const key = v222FlagKey(raw);
    if (!key) return null;
    const original = catalog.get(key);
    if (original) return { key, text: original, icon: false };
    const [header, arg] = key.slice(2, -2).split('|');
    const mappedIcon = V2237_FLAG_SUFFIXED_ICONS.get(header);
    if (arg === undefined) return mappedIcon ? { key, text: mappedIcon, icon: true } : null;
    const country = catalog.get("\u007b\u007bFlagcountry|" + arg + '}}');
    if (!country) return null;
    if (V2237_FLAG_ICON_READERS.has(header)) return { key, text: country, icon: true };
    if (header === 'Bandeira') {
        const checked = V2237_FLAG_NATIVE_BANDEIRA.get(arg);
        return checked === country ? { key, text: checked, icon: true } : null;
    }
    if (header === 'Bandeira2') {
        const sameLabel = catalog.get("\u007b\u007bFlag|" + arg + '}}');
        const link = sameLabel && /^\[\[([^|\]#]+)(?:\|([^|\]#]+))?\]\]$/.exec(sameLabel);
        if (link) return { key, text: link[2] || link[1], icon: false };
    }
    return null;
}

function v2237FlagValue(value, view, nodes, catalog) {
    if (!nodes.length || nodes.length > 16) return [];
    const edits = [];
    for (const node of nodes) {
        const match = v2237FlagCall(value.slice(node.start, node.end), catalog);
        if (!match) return [];
        edits.push({ start: node.start, end: node.end, ...match });
    }
    if (view.slice(0, edits[0].start).trim()) return [];
    const last = edits.at(-1);
    const rest = view.slice(last.end).trim();
    if (rest && edits.length === 1 && last.icon) {
        const base = /^\[\[([^\[\]|#]+)(?:\|[^\[\]|#]+)?\]\]$/.exec(last.text);
        const same = /^(?:\[\[[^\[\]#]+\]\][ \t]*[,;][ \t]*)?\[\[([^\[\]|#]+)(?:\|[^\[\]|#]+)?\]\]$/.exec(rest);
        const actualLink = /^[ \t]*(?=\[\[)/.exec(value.slice(last.end));
        if (actualLink && base && same && base[1].replaceAll('_',' ') === same[1].replaceAll('_',' ')) {
            return [{...last, end:last.end + actualLink[0].length, text:''}];
        }
    }
    if (rest) return [];
    for (let n = 1; n < edits.length; n++) {
        const sep = view.slice(edits[n-1].end, edits[n].start);
        if (!/^[ \t\r\n]*(?:,|;|\/|<br\s*\/?>| [Ee] )[ \t\r\n]*$/.test(sep)) return [];
    }
    return edits;
}


function v2238IndependentLiteralCitation(source, node, ref, context, cfg) {
    // The global name guard stays in force for identity edits. This local
    // fallback only changes fields inside a single citation.
    if (!ref?.valid || !ref.close || ref.container || ref.group || node.depth !== 0 ||
        (node.size && node.size !== 2) || node.end - node.start > 131072 ||
        ref.body.trim() !== source.slice(node.start, node.end)) return false;
    const keys = Object.keys(ref.attrs);
    if (keys.length && (keys.length !== 1 || keys[0] !== 'name' || !cfg || cfg.sectionOnly ||
        !v2239LiteralReferenceName(ref.attrs.name) ||
        !v2239LiteralNamedReferenceOwners(source, context).has(ref.start))) return false;

    // Quoted attributes are outside the citation. A quoted body or a quote
    // crossing a citation boundary still prevents edits.
    const spanStart = keys.length ? node.start : ref.start;
    const spanEnd = keys.length ? node.end : ref.end;
    if (context.protected.some(range => range.start < spanEnd && spanStart < range.end &&
        (range.start <= node.start || node.end <= range.end))) return false;
    const owner = v219IndexedSyntaxContext(context.view, node.start) || v24SyntaxContext(context.view, node.start);
    return owner.html.length === 1 && owner.html[0].name === 'ref' && owner.html[0].start === ref.start &&
        ['templates', 'tables', 'links', 'external'].every(key => !owner[key].length);
}
function v2238BibliographyColumnOwner(source, start, context) {
    const { v2216LayoutStandalone, v24SyntaxParts, v219OriginalTemplateHeaderAllowed,
        v215SameTemplateTitle, v2216LayoutList, v24SyntaxHash } = e;
    const parent = context.nodes.find(candidate => candidate.start === start);
    if (!parent || parent.size && parent.size !== 2 ||
        !v2216LayoutStandalone(source, parent, context.view)) return null;
    const column = source.slice(parent.start, parent.end);
    const parts = v24SyntaxParts(column.slice(2, -2));
    if (!parts || parts.length !== 3 || !v219OriginalTemplateHeaderAllowed(parts[0].text) ||
        !v215SameTemplateTitle(parts[0].text, 'Colunas-lista') ||
        !/^[ \t]*[1-5][ \t]*$/.test(parts[1].text) || !/^2=\r?\n/.test(parts[2].text)) return null;
    const list = parts[2].text.slice(2);
    if (!v2216LayoutList(list)) return null;
    const bodyStart = parent.start + 2 + parts[2].start + 2;
    return { start:bodyStart, end:bodyStart + list.length, hash:v24SyntaxHash(column) };
}
function v2238TalkIndentPlan(source, cfg = {}) {
    const edits = [];
    if (!v2221LayoutScope(source, cfg, true) || cfg.auxiliaryTemplates === false ||
        !/^[ \t]*\{\{/m.test(source)) return v222EditsPlan(source, edits);
    const prefix = source.slice(0, 65536);
    const byStart = new Map(v24SyntaxTemplates(prefix).nodes.filter(node => node.depth === 0 && node.size === 2)
        .map(node => [node.start, node]));
    let cursor = 0;
    while (cursor < prefix.length) {
        const gap = /^[ \t\r\n]*/.exec(prefix.slice(cursor))[0];
        const begin = cursor + gap.length;
        const node = byStart.get(begin);
        if (!node) break;
        const raw = source.slice(node.start, node.end);
        if (/[<>]|\{\{\{|\x7e{3}/.test(raw) || !v2221LayoutFields(raw)) break;
        const kind = v2221LayoutTalkKind(raw) || (v2222TalkProjectOwner(raw) ? 'projects' : null);
        if (!kind || kind === 'translation' && !v2222CountTalkTranslationIdentity(raw)) break;
        const endLine = /^[ \t]*(?:\r?\n|$)/.exec(source.slice(node.end));
        if (!endLine) break;
        const lineStart = source.lastIndexOf('\n', begin - 1) + 1;
        if (lineStart < begin && /^[ \t]+$/.test(source.slice(lineStart, begin))) {
            edits.push(v2221LayoutEdit(lineStart, begin, '', 'v2238-talk-banner-indent', 1,
                { kind, bannerPreserved: true }));
        }
        cursor = node.end + endLine[0].length;
    }
    return v222EditsPlan(source, edits);
}
function v2238TalkIndentProof(before, after, plan, cfg = {}) {
    return v222PlanProof(before, after, plan, cfg, v2238TalkIndentPlan);
}
function v2238TalkPortalTail(source, portals) {
    if (!portals.length || source.slice(portals.at(-1).end).trim() ||
        portals.slice(1).some((portal, index) => source.slice(portals[index].end, portal.start).trim())) return -1;
    const first = portals[0].start;
    return first - /[ \t\r\n]*$/.exec(source.slice(0, first))[0].length;
}
const V2238_UNIVERSITY_TOPIC = ['Educação', 66910265];
const V2238_WIKIDATA_PORTALS = new Map([
    ['Info/Universidade/Wikidata', [69288441, ...V2238_UNIVERSITY_TOPIC]],
    ['Info/Filme/Wikidata', [73366083, 'Cinema', 67101661]],
    ['Info/Jornal/Wikidata', [56158925, 'Jornalismo', 65719633]],
    ['Info/Aeroporto/Wikidata', [71456942, 'Aviação', 69245888]],
    ['Info/Rio/Wikidata', [65665083, 'Geografia', 65693086]],
    ['Info/Empresa/Wikidata', [60995866, 'Empresas', 65747509]],
    ['Info/Rede de televisão/Wikidata', [59569432, 'Televisão', 65724310]],
    ['Info/Software/Wikidata', [73041150, 'Tecnologias de informação', 73555049]],
    ['Info/Obra de arte/Wikidata', [70912094, 'Arte', 73489637]],
    ['Info/Museu/Wikidata', [73366055, 'Cultura', 69016723]],
    ['Info/Livro/Wikidata', [59579623, 'Literatura', 66665262]],
    ['Info/Jogo eletrônico/Wikidata', [53655140, 'Jogos eletrônicos', 65724327]],
    ['Info/Biblioteca/Wikidata', [67170431, 'Cultura', 69016723]],
    ['Info/Teatro/Wikidata', [62320656, 'Teatro', 65724405]],
    ['Info/Montanha/Wikidata', [56850557, 'Geografia', 65693086]],
    ['Info/Animal/Wikidata', [59728731, 'Biologia', 72960309]],
    ['Info/Parque/Wikidata', [63747227, 'Geografia', 65693086]],
    ['Info/Lago/Wikidata', [64068456, 'Geografia', 65693086]],
]);
const V2238_UNIVERSITY_COUNTRIES = new Map([
    ['Universidades da China', [38417729, 'China', 73597229]],
    ['Universidades da Alemanha', [34502993, 'Alemanha', 67878884]],
    ['Universidades da Argentina', [38417685, 'Argentina', 65724364]],
    ['Universidades da Espanha', [34884969, 'Espanha', 66420365]],
    ['Universidades da França', [34905975, 'França', 65685510]],
    ['Universidades da Itália', [34905538, 'Itália', 65686682]],
    ['Universidades da Rússia', [65511879, 'Rússia', 65686712]],
    ['Universidades de Portugal', [68414153, 'Portugal', 72053526]],
    ['Universidades do Brasil', [45793675, 'Brasil', 69918407]],
    ['Universidades do Canadá', [44192030, 'Canadá', 62639848]],
    ['Universidades do Japão', [39153898, 'Japão', 65724337]],
    ['Universidades do México', [44192027, 'México', 65724345]],
    ['Universidades do Reino Unido', [34975005, 'Reino Unido', 65686705]],
    ['Universidades dos Estados Unidos', [35530761, 'Estados Unidos', 66328192]],
]);
function v2238PortalEvidence(source, cfg, top) {
    const candidates = [];
    if (/\[\[\s*(?:Categoria|Category)\s*:\s*(?:Educação na China|Economia da China)\s*(?:\||\]\])/i.test(source) &&
        !/^(?:lista|listas|anexo)(?:[ _:]|$)/i.test(cfg.pageTitle || '')) {
        for (const category of v222InferenceCategories(source)) {
            const topic = category.title === 'Educação na China' ? 'Educação' :
                category.title === 'Economia da China' ? 'Negócios e economia' : null;
            if (topic) {
                candidates.push({ portal: topic, kind: 'native-direct-subject-category', owner: category.title });
                candidates.push({ portal: 'China', kind: 'native-direct-country-category', owner: category.title });
            }
        }
    }
    if (!/\/Wikidata|(?:Universidades|Aeroportos|Museus)[ _]/i.test(source) ||
        /^(?:lista|listas|anexo)(?:[ _:]|$)/i.test(cfg.pageTitle || '')) return candidates;

    const lead = top.map(node => ({ node, box: v2221InfoboxRead(source.slice(node.start, node.end)) }));
    if (lead.some(({ box }) => /^(?:Desambig|Desambiguação|Desambiguar|Disambig|Disambiguation)$/.test(box?.title || ''))) {
        return candidates;
    }
    const boxes = lead.filter(({ box }) => /^(?:Info(?:\/|$)|Infobox(?:[\s/]|$))/.test(box?.title || ''));
    if (boxes.length > 1) return candidates;
    const principal = boxes[0];
    const boxTitle = principal?.box.title;
    const contract = V2238_WIKIDATA_PORTALS.get(boxTitle);
    const explicitUniversityName = boxTitle === 'Info/Universidade/Wikidata' && principal.box.fields.length === 1 &&
        principal.box.fields[0].key === 'nome' && /^[\p{L}\p{N} .,'’()&–-]{2,180}$/u.test(principal.box.fields[0].value.trim());
    const contradictedUniversity = boxTitle === 'Info/Universidade/Wikidata' &&
        /^(?:é|foi|era)\s+(?:(?:um|uma|o|a)\s+)?(?:filme|romance|aplicativ[oa]|software|satélite)(?=[ \t.,;:]|$)/iu.test(v222InferenceOpening(source));
    if (contract && !contradictedUniversity && (!principal.box.fields.length || explicitUniversityName) &&
        v2239PortalLeadPosition(source, lead, principal.node)) {
        const [revision, portal, portalRevision] = contract;
        candidates.push({ portal, kind: 'native-wikidata-box-theme', owner: boxTitle, revision, portalRevision });
    }

    if (!/\[\[\s*(?:Categoria|Category)\s*:\s*(?:Universidades|Aeroportos|Museus)[ _]/i.test(source)) {
        return candidates;
    }
    const categories = new Map();
    const categoryBox = V2239_INSTITUTION_BOX_ALIASES.get(boxTitle) || boxTitle;
    for (const category of v222InferenceCategories(source)) {
        const mapping = V2239_INSTITUTION_CATEGORIES.get(category.title);
        if (!mapping) continue;
        const box = mapping.family[1];
        if (!categoryBox || categoryBox === box || categoryBox === box + '/Wikidata') categories.set(category.title, mapping);
    }
    const families = new Set(Array.from(categories.values(), mapping => mapping.family[0]));
    if (families.size !== 1) return candidates;

    const [[owner, { family, revision, country, countryRevision }]] = categories;
    candidates.push({ portal: family[2], kind: 'native-institution-category-theme', owner, revision, portalRevision: family[3] });
    if (categories.size === 1) {
        candidates.push({ portal: country, kind: 'native-institution-category-country', owner, revision, portalRevision: countryRevision });
    }
    return candidates;
}
const V2239_INSTITUTION_FAMILIES = [
    ['Aeroportos', 'Info/Aeroporto', 'Aviação', 69245888],
    ['Museus', 'Info/Museu', 'Cultura', 69016723],
    ['Universidades', 'Info/Universidade', 'Educação', 66910265],
];
const V2239_INSTITUTION_BOX_ALIASES = new Map([['Info/Aeroporto2', 'Info/Aeroporto']]);
const V2239_INSTITUTION_COUNTRIES = [
    ['da Alemanha', 'Alemanha', 67878884, 43176312, 37464286],
    ['da Argentina', 'Argentina', 65724364, 34750136, 37464205],
    ['da Austrália', 'Austrália', 67883787, 38350688, 37464214, 35197292],
    ['da Bélgica', 'Bélgica', 69187923, 42691592, 37464246, 35235567],
    ['da China', 'China', 73597229, 34750202, 37464211],
    ['da Coreia do Sul', 'Coreia do Sul', 65778795, 34750222, 49871343, 36779044],
    ['da Dinamarca', 'Dinamarca', 65685504, 34750256, 37464304, 35213470],
    ['da Espanha', 'Espanha', 66420365, 34590874, 37464369],
    ['da Finlândia', 'Finlândia', 67861985, 34750290, 37464316, 35200680],
    ['da França', 'França', 65685510, 34503597, 37464241],
    ['da Índia', 'Índia', 65719593, 38076603, 37464419, 44192094],
    ['da Itália', 'Itália', 65686682, 34750377, 37464307],
    ['da Noruega', 'Noruega', 69770381, 34590891, 37464276, 35233823],
    ['da Nova Zelândia', 'Nova Zelândia', 65747298, 34590890, 37464309, 38417752],
    ['da Rússia', 'Rússia', 65686712, 47340817, 37464230],
    ['da Suécia', 'Suécia', 69770473, 34590871, 37464288, 44192049],
    ['da Suíça', 'Suíça', 66951897, 34590872, 37464271, 35234567],
    ['de Angola', 'Angola', 65693105, 34750596, 37464208, 39934118],
    ['de Moçambique', 'Moçambique', 65718777, 42734491, 40952275, 65314549],
    ['de Portugal', 'Portugal', 72053526, 68839182, 60456395],
    ['do Brasil', 'Brasil', 69918407, 45138926, 69854597],
    ['do Canadá', 'Canadá', 62639848, 34489050, 37464217],
    ['do Japão', 'Japão', 65724337, 38075846, 37464361],
    ['do México', 'México', 65724345, 38348855, 37464347],
    ['do Reino Unido', 'Reino Unido', 65686705, 34521259, 37464244],
    ['dos Estados Unidos', 'Estados Unidos', 66328192, 34751027, 37464220],
    ['dos Países Baixos', 'Países Baixos', 69187926, 34751041, 37464416, 35232617],
];
const V2239_INSTITUTION_CATEGORIES = new Map([
    ...Array.from(V2238_UNIVERSITY_COUNTRIES, ([title, [revision, country, countryRevision]]) =>
        [title, { family: V2239_INSTITUTION_FAMILIES[2], revision, country, countryRevision }]),
    ...V2239_INSTITUTION_COUNTRIES.flatMap(([suffix, country, countryRevision, ...revisions]) =>
        V2239_INSTITUTION_FAMILIES.flatMap((family, index) => {
            const revision = revisions[index];
            return revision ? [[family[0] + ' ' + suffix, { family, revision, country, countryRevision }]] : [];
        })),
]);
const V2239_INFOBOX_LEAD_NOTICES = new Set(['Ver desambig', 'Distinguir', 'Sobre', 'Em construção', 'Sem fontes']);
function v2239PortalLeadPosition(source, lead, principal) {
    let previousEnd = 0;
    for (const { node, box } of lead) {
        if (node.start >= principal.start) break;
        const gap = source.slice(previousEnd, node.start).replace(/<!--[\s\S]*?-->/g, '');
        if (!V2239_INFOBOX_LEAD_NOTICES.has(box?.title) || gap.trim() || (previousEnd && !gap.includes('\n'))) return false;
        previousEnd = node.end;
    }
    const gap = source.slice(previousEnd, principal.start).replace(/<!--[\s\S]*?-->/g, '');
    return !gap.trim() && (!previousEnd || gap.includes('\n'));
}
const v2239NamedReferenceOwners = new WeakMap();
function v2239LiteralReferenceName(name) {
    return /^[A-Za-z_][A-Za-z0-9_.:-]{0,79}$/.test(name) && !/^(?:FOOTNOTE|cite[-_]?note)/i.test(name);
}
function v2239TopLevelReference(view, at) {
    const owner = v219IndexedSyntaxContext(view, at) || v24SyntaxContext(view, at);
    return ['templates', 'html', 'tables', 'links', 'external'].every(key => !owner[key].length);
}
function v2239LiteralNamedReferenceOwners(source, context) {
    if (v2239NamedReferenceOwners.has(context)) return v2239NamedReferenceOwners.get(context);
    const accepted = new Set();
    v2239NamedReferenceOwners.set(context, accepted);

    // Use the native activation view, so a second definition in a quoted
    // passage still counts. Commented and nowiki examples are inert.
    const { v219NativeReferenceObserver, v219NativeCitationStateInterface, v2111ReferenceFreeTemplate } = e;
    const observed = v219NativeReferenceObserver(source,true);
    const parsed = v24SyntaxTemplates(observed.view);
    if (observed.unclosed.length || observed.empties.length || parsed.unclosed.length ||
        /\{\{\{|[\uE000-\uF8FF]/.test(observed.view)) return accepted;
    const reviewedNotes = new Set();
    for (const helper of observed.helpers) {
        // In this proof a native note may emit an anonymous reference. Its
        // only supplied argument must be the positional note body.
        if (helper.helperKind !== 'note' || ![57056787, 68628864, 68628877].includes(helper.nativeOldid) ||
            helper.fields?.length !== 1 || helper.fields[0].key !== '1' ||
            helper.calls?.length !== 1 || helper.calls[0].value || !helper.calls[0].body) return accepted;
        reviewedNotes.add(helper.start);
    }
    for (const node of parsed.nodes) {
        const raw = source.slice(node.start, node.end);
        if (node.size !== 2 || !(reviewedNotes.has(node.start) ||
            /^\{\{[ \t]*(?:[Rr]eferências|[Nn]otas e referências)[ \t]*\}\}$/.test(raw) ||
            v219NativeCitationStateInterface(raw) || v2111ReferenceFreeTemplate(raw))) return accepted;
    }

    const bindings = new Map();
    for (const ref of observed.refs) {
        const attrs = ref.attrs;
        // An escaped name or dynamic attribute could denote the same native
        // key. The conservative branch avoids guessing an alias.
        if (!attrs || Object.keys(attrs).some(key => key !== 'name' && key !== 'group') ||
            Object.values(attrs).some(value => value.trim() !== value || /[&{}\[\]<>|\s]/.test(value))) return accepted;
        if (!attrs.name) continue;
        const binding = bindings.get(attrs.name) || { definitions: [], uses: 0, blocked: false };
        bindings.set(attrs.name, binding);
        if (!ref.valid || ref.container || ref.group || !v2239TopLevelReference(observed.view, ref.start)) {
            binding.blocked = true;
        } else if (ref.body === null) {
            binding.uses++;
        } else {
            binding.definitions.push(ref.start);
        }
    }
    for (const [name, binding] of bindings) {
        if (v2239LiteralReferenceName(name) && !binding.blocked && binding.definitions.length === 1 && binding.uses) {
            accepted.add(binding.definitions[0]);
        }
    }
    return accepted;
}
function v2239ReferenceDefaultTitleEdits(source, cfg, previous) {
    const pattern = /^(\{\{[Rr]eferências\|Referências\}\})[ \t]*\r?$/gm;
    if (!pattern.test(source) || !v2221ReferenceScope(source, cfg) ||
        cfg.headings === false || cfg.automaticReferenceCollectorHeadings === false) return [];
    pattern.lastIndex = 0;
    const codeBlocks = e.v219MarkdownLiteralRanges(source);
    const edits = [];
    for (const match of source.matchAll(pattern)) {
        const start = match.index;
        const end = start + match[1].length;
        if (previous.some(edit => edit.start < end && start < edit.end) ||
            codeBlocks.some(range => range.start < end && start < range.end) ||
            !v2221ReferenceOutside(source, start, end)) continue;
        // Native Referências uses the same H2, title and default Cite group
        // when its first positional argument is omitted.
        edits.push({ start, end, text: "\u007b\u007bReferências}}", count: 1,
            kind: 'reference-default-title', proof: { nativeTemplateOldid: 63785697, title: 'Referências' } });
    }
    return edits;
}
const V2239_REFERENCE_OVERLAPS = new WeakMap();
function v2239ReferenceOverlaps(ranges, start, end) {
    if (ranges.length < 32) return ranges.some(range => range.start < end && start < range.end);
    let index = V2239_REFERENCE_OVERLAPS.get(ranges);
    if (!index) {
        const sorted = ranges.slice().sort((first, second) => first.start - second.start);
        const starts = new Uint32Array(sorted.length), furthestEnds = new Uint32Array(sorted.length);
        let furthest = 0;
        for (const [position, range] of sorted.entries()) {
            starts[position] = range.start;
            furthest = Math.max(furthest, range.end);
            furthestEnds[position] = furthest;
        }
        index = { starts, furthestEnds };
        V2239_REFERENCE_OVERLAPS.set(ranges, index);
    }
    const { starts, furthestEnds } = index;
    let low = 0, high = starts.length;
    while (low < high) {
        const middle = Math.floor((low + high) / 2);
        if (starts[middle] < end) low = middle + 1;
        else high = middle;
    }
    return low > 0 && start < furthestEnds[low - 1];
}
async function v2239OptionalRead(task, request, timeout = 6000) {
    task.preflightRequests ||= [];
    let rejectStop;
    const stopped = new Promise((resolve, reject) => { rejectStop = reject; });
    const pending = {
        abort() {
            rejectStop(new Error('Consulta encerrada.'));
            try { request.abort?.(); } catch {}
        }
    };
    task.preflightRequests.push(pending);
    const timer = root.setTimeout(pending.abort, timeout);
    try {
        const result = await Promise.race([request, stopped]);
        task.guard();
        return result;
    } finally {
        root.clearTimeout(timer);
        task.preflightRequests = task.preflightRequests.filter(item => item !== pending);
    }
}
const V2239_UNIVERSITY_FIELDS_NATIVE = {
    revision: 72732061,
    sha256: '6386a4a75e0674f11cab2bfa1c08f2ab4cc597df6f11218ba37097aa4c1c70b4',
};
const V2239_UNIVERSITY_FIELDS = [
    ['língua_nativa', 'nome_nativo_ling', ['nome_nativo_ling']],
    ['nome_anterior', 'nomes_anteriores', ['nomes_anteriores']],
    ['corpo_docente', 'docentes', ['Professores', 'professores', 'n_professores', 'docentes']],
    ['doutorado', 'estud_doutorado', ['doutoramento', 'estud_doutorado']],
    ['rótulo_livre', 'etiqueta_livre', ['etiqueta_livre']],
].map(([source, target, conflicts]) => ({
    owner: 'Info/Universidade', source, target, conflicts, native: V2239_UNIVERSITY_FIELDS_NATIVE,
}));

// Native reader revisions checked in both the template source and unsaved rendering.
const v23NativeFieldPins = {
    'Info/Biografia/Wikidata': [73365969, '56e47c2e7fd12e1e0dee4a10f407fe83eca80df24190a9d4f5fb9da3a80c5918'],
    'Info/Biografia': [73545992, '581555b4eec4ef57289dffa7a015a145f09d73b35adc686e40bbcf2ba80ffbf8'],
    'Info/Titular de cargo': [72581852, '595b3670500abe76a116717727be7af1020354ca3df87387b088cb5a562dda28'],
    'Info/Taxonomia': [73483333, '1b5407486c3b952afbaeb13aee4dd27a87c5bb5b6c697269695a6a1b554ba1cb'],
    'Info/Língua': [73132007, '925c82916f53bff323428d79f827db1af3e84ed92e21a93f10817aa0de51762a'],
    'Info/Localidade dos Estados Unidos': [73552892, '8402c85ac7c7e6407a01fbcfc9b2d38e067d3ba3927407de786ee0be59e666e0'],
    'Info/Empresa': [73533125, '2e3908d02c6654138f8a1b340de6fedf5b92727e26899d94cf3686a22e2b7564'],
    'Info/Telescópio': [53745871, 'b5cdb7c6fea5756354cd792badd116b2943e83ddd557d02bee537b2ed01564b3'],
};
const v23NativeKeyRows = {
    'Info/Biografia/Wikidata': [['sepultamento', 'sepultura', 'resting_place'], ['resting_place', 'sepultura', 'sepultamento']],
    'Info/Biografia': [['workplaces', 'instituicoes_trabalho', 'instituições', 'institutions']],
    'Info/Cientista': [['workplaces', 'instituicoes_trabalho', 'instituições', 'institutions']],
    'Info/Taxonomia': [['status-system', 'sistema_estado', 'status_system'], ['status-ref', 'estado_ref', 'status_ref']],
    'Info/Língua': [['family', 'família']],
    'Info/Localidade dos Estados Unidos': [['mayor', 'prefeito', 'prefeita']],
    'Info/Empresa': [['sítio', 'site', 'website', 'homepage', 'pagina', 'página']],
    'Info/Telescópio': [['distância focal', 'distância_focal']],
};
function v2239FocusedKeyRules(owner, fields, rules) {
    const prior = v23PriorFocusedKeyRules(owner, fields, rules);
    const pin = v23NativeFieldPins[owner === 'Info/Cientista' ? 'Info/Biografia' : owner];
    if (!pin) return prior;
    const rows = (v23NativeKeyRows[owner] || []).slice();
    if (owner === 'Info/Titular de cargo') {
        for (const field of fields) {
            const vice = /^vice-título([2-8])$/.exec(field.key);
            if (vice) rows.push([field.key, 'vice_título' + vice[1]]);
        }
    }
    const fresh = [];
    for (const [source, target, ...conflicts] of rows) {
        const value = fields.find(field => !field.positional && field.key === source)?.value;
        if (!value?.trim() || !v2222InfoboxSafeValue(value) || /<\s*ref\b/i.test(value)) continue;
        if (owner === 'Info/Empresa' && (!/^(?:https?:\/\/|\[https?:\/\/|\{\{URL\|https?:\/\/)/i.test(value.trim()) ||
            /\r|\n/.test(value.trim()))) continue;
        fresh.push({ owner, source, target, conflicts: [target, ...conflicts], native: { revision: pin[0], sha256: pin[1] } });
    }
    return fresh.length ? prior.concat(fresh) : prior;
}

// Each row uses the exact language, source family, and destination fields demonstrated in preview.
// Unknown populated fields, colliding destination keys and opaque programs keep the whole call.
const v23ForeignBoxRows = new Map([
    ['Infobox company', ['en', 'Info/Empresa', {
        name: 'nome', native_name: 'nome_nativo', former_name: 'nome_anterior', industry: 'indústria',
        founded: 'fundação', founder: 'fundador', owner: 'proprietário', parent: 'empresa_mae',
        subsidiaries: 'subsidiárias', website: 'site'
    }]],
    ['Infobox software', ['en', 'Info/Software', {
        name: 'nome', developer: 'desenvolvedor', author: 'autor', released: 'lançamento',
        latest_release_version: 'última_versão', programming_language: 'linguagem', operating_system: 'sistema_operativo',
        repo: 'repositório', website: 'website'
    }]],
    ['Infobox settlement', ['en', 'Info/Assentamento', {
        name: 'nome', settlement_type: 'assentamento_tipo', native_name: 'nome_nativo', other_name: 'outro_nome',
        area_land_km2: 'área_terra_km2', area_water_km2: 'área_água_km2', area_total_km2: 'área_total_km2',
        population_total: 'população_total', population_as_of: 'população_em'
    }]],
    ["Infobox Cours d'eau", ['fr', 'Info/Rio', {
        nom: 'nome', longueur: 'comprimento_n', bassin: 'área_bacia_n', 'bassin collecteur': 'bacia',
        débit: 'débito_n', source: 'nascente', confluence: 'foz'
    }]],
    ['Ficha de película', ['es', 'Info/Filme', {
        título: 'nome', 'título original': 'título-or', dirección: 'direção', guion: 'roteiro',
        montaje: 'edição', fotografía: 'cinematografia', productora: 'companhia_produtora',
        año: 'ano', estreno: 'lançamento'
    }]],
    ['Infobox Cinéma (film)', ['fr', 'Info/Filme', {
        titre: 'nome', 'titre original': 'título-or', réalisation: 'direção', scénario: 'roteiro',
        production: 'companhia_produtora', sortie: 'lançamento', durée: 'duração'
    }]],
    ['Infobox Film', ['de', 'Info/Filme', {
        Originaltitel: 'título-or', Produktionsland: 'país', Originalsprache: 'idioma',
        Erscheinungsjahr: 'ano', Länge: 'duração', Regie: 'direção', Drehbuch: 'roteiro',
        Produzent: 'produção', Produktionsunternehmen: 'companhia_produtora'
    }]],
]);
const v23ForeignBoxNumeric = new Set([
    'área_terra_km2', 'área_água_km2', 'área_total_km2', 'população_total', 'população_em',
    'comprimento_n', 'área_bacia_n', 'débito_n', 'ano', 'duração'
]);

// Destinations were checked in reader previews before admitting this subset.
// A missing populated counterpart or competing alias keeps the entire source call.
v23ForeignBoxRows.set('Infobox programming language', ['en', 'Info/Linguagem de programação', {
    name:'nome', paradigms:'paradigma', typing:'tipagem', designer:'designers',
    'influenced by':'influenciada_por', influenced_by:'influenciada_por', influenced:'influenciou',
    website:'website', license:'licença', released:'data_do_lançamento', 'latest release date':'ultima_data',
}]); // 70682031
v23ForeignBoxRows.set('Infobox website', ['en', 'Info/Sítio', {
    name:'nome', website:'url', founder:'fundador', launched:'data_lançamento', website_type:'gênero',
    owner:'proprietário',
}]); // 71891649
v23ForeignBoxRows.set('Infobox book', ['en', 'Info/Livro', {
    name:'nome', original_title:'título_original', author:'autor', publisher:'editora',
    publication_date:'lançamento', pages:'páginas', editor:'editor', media_type:'formato',
}]); // 73335923

function v23ForeignBoxRead(raw, cfg) {
    if (cfg.multilingual === false || cfg.automaticParameterNames === false || cfg.infoboxes === false ||
        /<\s*ref\b|#cite_(?:ref|note)|<!--/.test(raw)) return null;
    const parsed = v2221InfoboxRead(raw);
    const contract = parsed && v23ForeignBoxRows.get(parsed.title);
    if (!contract || !parsed.fields.length || parsed.fields.length > 40) return null;
    const [wiki, owner, names] = contract;
    if (cfg.v2221InfoboxSourceWiki && cfg.v2221InfoboxSourceWiki !== wiki) return null;
    const knownTargets = new Set(Object.values(names));
    const translated = new Set();
    const fields = [];
    let count = 1;
    for (const field of parsed.fields) {
        if (field.positional) return null;
        const translatedKey = Object.hasOwn(names, field.key) ? names[field.key] : field.key;
        const value = field.value.trim();
        if (!knownTargets.has(translatedKey) || translated.has(translatedKey) ||
            !v2222InfoboxSafeValue(value) || v23ForeignBoxNumeric.has(translatedKey) &&
            value && !/^[0-9]+(?:\.[0-9]+)?$/.test(value)) return null;
        translated.add(translatedKey);
        fields.push([translatedKey, field.value]);
        if (translatedKey !== field.key) count++;
    }
    if (wiki === 'de') {
        // In the German reader Originaltitel identifies the film when no alternative title was supplied.
        const title = fields.find(([key]) => key === 'título-or')?.[1];
        if (!title?.trim()) return null;
        fields.unshift(['nome', title]);
        count++;
    } else if (!fields.some(([key, value]) => key === 'nome' && value.trim())) return null;
    if (count < 2) return null;
    const eol = raw.includes('\r\n') ? '\r\n' : '\n';
    const width = Math.max(22, ...fields.map(([key]) => key.length + 1));
    const text = '{{' + owner + eol + fields.map(([key, value]) =>
        '|' + key.padEnd(width) + '=' + v2221FocusedInfoboxSpacingValue(value) + eol).join('') + '}}';
    return { text, count };
}

function v23PriorFocusedKeyRules(owner, fields, rules) {
    if (owner !== 'Info/Universidade') return rules;
    const selected = V2239_UNIVERSITY_FIELDS.filter(rule => {
        const value = fields.find(field => !field.positional && field.key === rule.source)?.value.trim();
        if (!value) return false;
        if (rule.source !== 'língua_nativa') return true;
        const name = fields.find(field => !field.positional && field.key === 'nome_nativo');
        return !!name?.value.trim() && /^[a-z]{2,3}(?:-[A-Za-z]{4})?(?:-(?:[A-Za-z]{2}|[0-9]{3}))?$/.test(value);
    });
    return selected.length ? rules.concat(selected) : rules;
}


function v23ArticleDraftTitle(cfg) {
    if (cfg.namespaceNumber !== 2 || typeof cfg.pageTitle !== 'string' ||
        cfg.sectionOnly || cfg.section != null && cfg.section !== '' ||
        cfg.discussionPage || cfg.pageRedirect || cfg.pageDisambiguation ||
        cfg.contentModel && cfg.contentModel !== 'wikitext' ||
        cfg.model && cfg.model !== 'wikitext' ||
        cfg.contentModel !== 'wikitext' && cfg.model !== 'wikitext' ||
        cfg.templateDefinition === true) return null;
    const title = cfg.pageTitle.replace(/_/g, ' ');
    const page = /^(?:Usuário(?:\(a\))?|Usuária|User):[^/:{}\[\]<>|\r\n]+\/([^/{}\[\]<>|\r\n]+)(?:\/|$)/iu.exec(title);
    if (!page || /\.(?:js|css|json|lua|mjs|cjs|ts)(?:\/|$)/i.test(title) ||
        /\/(?:Predefinição|Template|Módulo|Module)(?::|\/|$)/iu.test(title)) return null;
    const label = page[1].trim();
    return {title, named: /^(?:Testes?|Rascunhos?|Sandbox|Páginas? de testes?)$/iu.test(label)};
}

// Cache only the last exact source consulted by the batch of source-bound
// readers. Both classification and its protected syntax stay tied to it.
let v23DraftLastSource, v23DraftLastKind;
function v23DraftSourceKind(source) {
    if (source === v23DraftLastSource) return v23DraftLastKind;
    const view = et(source);
    let kind;
    if (/<\/?(?:noinclude|includeonly|onlyinclude)\b/i.test(view) ||
        /\{\{\{(?![ \t]*![ \t]*\}\})/.test(view) || /~{3,5}/.test(view) || hn(source, {discussionPage: true}).length ||
        /^\s*#(?:redirect|redirecionamento|redirecionar)\b/i.test(view) ||
        /^\s*\{\{\s*(?:desambig|desambiguação|disambig)(?=[|}])/iu.test(view)) {
        kind = 'protected';
    } else {
        kind = v23ArticleDraftEvidence(source) ? 'article' : 'generic';
    }
    v23DraftLastSource = source;
    v23DraftLastKind = kind;
    return kind;
}


function v23ArticleDraftEvidence(source) {
    if (!/'''|\{\{\s*(?:info(?:\/|\s*[|}])|infobox\b|infocaixa\b)/i.test(source)) return false;
    const shield = t(source, true);
    const refs = z(shield.view);
    const view = s(shield.view, refs);
    const heading = /^={2,6}[ \t]*([^=\r\n][^\r\n]*?)={2,6}[ \t]*\r?$/m;
    const leadEnd = view.search(heading);
    const lead = leadEnd < 0 ? view : view.slice(0, leadEnd);
    const nodes = b(lead).nodes.filter(node => node.size === 2 && node.depth === 0 &&
        v222InferenceTop(source, node.start));
    const prose = s(lead, nodes).replace(/\[\[[ \t]*(?:Categoria|Category):[^\[\]\r\n]+\]\]/gi, '');
    const hasLeadSentence = /^[ \t]*(?:''')?[\p{L}\d][^\r\n]{10,}[.!?](?:[ \t]*$|[ \t])/mu.test(prose);
    const known = new Set(['Info/Biografia/Wikidata', 'Info/Universidade/Wikidata']);
    const hasBox = nodes.some(node => {
        const literal = source.slice(node.start, node.end);
        const box = v2221InfoboxRead(literal);
        return box && /^(?:Info\/|Infobox[ _])/i.test(box.title) &&
            (known.has(box.title) || v2221FocusedOwner(literal) || V2238_WIKIDATA_PORTALS.has(box.title));
    });
    if (hasBox && hasLeadSentence) return true;

    const opening = v222InferenceOpening(leadEnd < 0 ? source : source.slice(0, leadEnd));
    const subjectSentence = /^\p{L}[^\r\n]{10,}[.!?](?:[ \t]|$)/u.test(opening);
    if (!/^(?:é|foi|era|são|foram|nasceu|funciona|designa|constitui)[ \t]+\p{L}/iu.test(opening) &&
        !subjectSentence) return false;
    const articleHeading = /^={2,6}[ \t]*(?:História|Biografia|Carreira|Origem|Características|Referências|Bibliografia|Ligações externas|Ver também)[ \t]*={2,6}[ \t]*\r?$/gimu;
    return [...view.matchAll(articleHeading)].some(match => v222InferenceTop(source, match.index)) ||
        refs.some(ref => ref.body?.trim() && v222InferenceTop(source, ref.start));
}

function v23ArticleDraftContext(cfg, source) {
    const page = v23ArticleDraftTitle(cfg);
    if (!page) return false;
    if (typeof source !== 'string') return page.named;
    if (source.length > 4194304) return false;
    const kind = v23DraftSourceKind(source);
    return kind === 'article' || (page.named && kind === 'generic');
}

function v23DraftPortalScope(source, cfg) {
    const page = v23ArticleDraftTitle(cfg);
    return !!page && typeof source === 'string' && source.length <= 4194304 &&
        v23DraftSourceKind(source) === 'article' &&
        !/\/(?:lista|listas|anexo)(?:[ _:/]|$)/iu.test(page.title) &&
        !/(?:^|\n)[ \t]*'''(?:lista|listas|anexo)(?:[ _:]|')/iu.test(source);
}

function v2239ReadDestinations(mw, task, titles, type, optionalRead) {
    const api = new mw.Api({ ajax: { timeout: 6000 } });
    return optionalRead(task, api.get({
        action: 'query',
        formatversion: 2,
        redirects: true,
        titles: titles.join('|'),
        ...(type === 'file' && { prop: 'imageinfo', iiprop: 'url' }),
    }));
}
function v2239DestinationPages(response) {
    const query = response?.query;
    if (!Array.isArray(query?.pages)) return null;
    const aliases = new Map();
    for (const row of [...(query.normalized || []), ...(query.redirects || [])]) {
        if (typeof row.from !== 'string' || typeof row.to !== 'string' || aliases.has(row.from)) return null;
        aliases.set(row.from, row.to);
    }
    const pages = new Map();
    for (const page of query.pages) {
        if (typeof page?.title !== 'string') return null;
        pages.set(page.title, pages.has(page.title) ? null : page);
    }
    return title => {
        const seen = new Set();
        while (aliases.has(title)) {
            if (seen.has(title) || seen.size >= 8) return null;
            seen.add(title);
            title = aliases.get(title);
        }
        return pages.get(title);
    };
}
function v2239FileDestination(page) {
    if (!page || page.ns !== 6 || page.invalid === true ||
        !['local', 'shared'].includes(page.imagerepository) || !Array.isArray(page.imageinfo)) return false;
    return page.imageinfo.some(item => {
        if (!item || item.badfile === true || typeof item.url !== 'string' || !/^https?:\/\//.test(item.url)) return false;
        try {
            const url = new URL(item.url);
            return ['https:', 'http:'].includes(url.protocol) && !!url.hostname && !url.username && !url.password;
        } catch {
            return false;
        }
    });
}
function v2239RequestFileOrigin(request) {
    try {
        const url = new URL(request.target);
        return (url.hostname === 'pt.wikipedia.org' && /^\/wiki\/(?:File|Ficheiro|Arquivo):/u.test(url.pathname)) ||
            (url.hostname === 'commons.wikimedia.org' && /^\/wiki\/File:/u.test(url.pathname));
    } catch {
        return false;
    }
}
async function v2239DestinationResults(root, mw, task, titles, type, cache, optionalRead) {
    const unique = [...new Set(titles)];
    const results = new Map();
    const unresolved = [];
    for (const title of unique) {
        const previous = cache.get(title);
        if (previous && Date.now() - previous.time < 120000) results.set(title, previous.proof);
        else unresolved.push(title);
    }
    for (let offset = 0; offset < unresolved.length; offset += 40) {
        task.guard();
        const batch = unresolved.slice(offset, offset + 40);
        try {
            const response = await v2239ReadDestinations(mw, task, batch, type, optionalRead);
            task.guard();
            const resolve = v2239DestinationPages(response);
            if (!resolve) continue;
            let responseSha256;
            if (type === 'file') {
                if (!root.crypto?.subtle || !root.TextEncoder) continue;
                const raw = new root.TextEncoder().encode(JSON.stringify(response));
                const sum = await root.crypto.subtle.digest('SHA-256', raw);
                task.guard();
                responseSha256 = [...new Uint8Array(sum)].map(byte => byte.toString(16).padStart(2, '0')).join('');
            }
            for (const title of batch) {
                const page = resolve(title);
                if (!page) continue;
                const proof = type === 'portal'
                    ? page.ns === 100 && page.invalid !== true && page.missing !== true &&
                        Number.isSafeInteger(page.pageid) && page.pageid > 0
                    : v2239FileDestination(page) && {
                        repository: page.imagerepository, canonicalTitle: page.title, responseSha256,
                    };
                if (cache.size >= 512) cache.delete(cache.keys().next().value);
                cache.set(title, { time: Date.now(), proof });
                results.set(title, proof);
            }
        } catch {
            task.guard();
        }
    }
    return results;
}
async function v2239IndependentPreflight(root, mw, task, cfg, portals, requests, optionalRead, caches) {
    const eligible = requests.filter(v2239RequestFileOrigin);
    const [portalProofs, fileProofs] = await Promise.all([
        v2239DestinationResults(root, mw, task, portals.map(portal => 'Portal:' + portal), 'portal', caches.portals, optionalRead),
        v2239DestinationResults(root, mw, task, eligible.map(file => 'Ficheiro:' + file.fileName), 'file', caches.files, optionalRead),
    ]);
    task.guard();
    cfg.v2212PortalAvailability.exists = portals.filter(portal => portalProofs.get('Portal:' + portal) === true);
    for (const file of eligible) {
        const proof = fileProofs.get('Ficheiro:' + file.fileName);
        if (proof) cfg.v2212VerifiedFiles.push({
            sourceHash: cfg.v2212OriginalDraftHash, target: file.target, fileName: file.fileName,
            available: true, method: 'imageinfo', ...proof,
        });
    }
    return cfg;
}

// These names were compared inside Portal3; page redirects alone are insufficient.
const v23PortalDisplayIdentities = new Map([
    ['biografia', 'biografias'], ['biographies', 'biografias'],
    ['ciência da computação', 'tecnologias de informação'], ['computação', 'tecnologias de informação'],
    ['transporte', 'transportes'], ['alimentação', 'alimentos'], ['taiuã', 'taiwan'], ['islão', 'islã'],
    ['história militar', 'guerra'], ['videojogos', 'jogos eletrônicos'], ['games', 'jogos eletrônicos'],
    ['vietname', 'vietnã'], ['trem', 'trens'], ['ferrovia', 'trens'], ['comboio', 'trens'], ['comboios', 'trens'],
    ['música clássica', 'j-music'], ['usa', 'estados unidos'], ['video games', 'jogos eletrônicos'],
    ['wwii', 'segunda guerra mundial'], ['ww2', 'segunda guerra mundial'], ['surfing', 'surfe'],
    ['canada', 'canadá'], ['belarus', 'bielorrússia'], ['moldova', 'moldávia'],
    ['virginia', 'virgínia'], ['pennsylvania', 'pensilvânia'], ['florida', 'flórida']
]);
const v23InactivePortalAliases = new Map([
    ['Biografías', 'Biografias'], ['Biographie', 'Biografias'], ['Biografien', 'Biografias'],
    ['Biografies', 'Biografias'], ['Biografie', 'Biografias'], ['Puerto Rico', 'Porto Rico'],
    ['España', 'Espanha'], ['Fútbol', 'Futebol'], ['Deportes', 'Desportos'], ['Aviación', 'Aviação'],
    ['US', 'Estados Unidos'], ['U.S.A.', 'Estados Unidos'], ['Meio ambiente', 'Ambiente']
]);
function v23NativePortalName(value) {
    return String(value).trim().normalize('NFC').toLocaleLowerCase('pt');
}
function v23PortalAlias(value, aliases) {
    const name = v23NativePortalName(value);
    if (v23PortalDisplayIdentities.has(name)) return null;
    return v23InactivePortalAliases.get(value) || (Object.hasOwn(aliases, value) ? aliases[value] :
        (Object.hasOwn(aliases, name) ? aliases[name] : null));
}
const v23PortalAliasTargets = new Set(v23InactivePortalAliases.values());
function v23PortalAliasTarget(value) {
    return v23PortalAliasTargets.has(value);
}
function v23PortalDisplayIdentity(value) {
    return v23PortalDisplayIdentities.get(v23NativePortalName(value)) || $(value);
}


const v24CategoryRules = [
    ['Mantos de gelo', 'Manto de gelo', 'science-geography', 35081218],
    ['Sistemas dinâmicos', 'Sistema dinâmico', 'science-mathematics', 40526569],
    ['Tratados de livre-comércio', 'Tratado de livre-comércio', 'treaties', 59116434],
    ['Lagos endorreicos', 'Lago endorreico', 'geography', 41452607],
    ['Lagos salgados', 'Lago salgado', 'geography', 34907385],
    ['Reprodutores de mídia', 'Reprodutor de mídia', 'software', 46911653],
].map(([target, topicTitle, profileId, revision]) => ({
    targetCategory: 'Categoria:' + target, profileId, revision,
    criterionHash: f('v24-category-class:' + target + ':' + topicTitle + ':' + revision),
    automatic: { property: 'P31', topicTitle, subjectKind: 'non-human' },
}));
const v24CategoryRuleByHash = new Map(v24CategoryRules.map(rule => [rule.criterionHash, rule]));

function v24CriterionTopics(body, contract, revision) {
    if (!contract.revision) return v222CategoryProducerCriterionTopics(body, contract);
    return contract.revision === revision && body.trim() ?
        [v222InferenceTitle(contract.automatic.topicTitle)] : [];
}

const v24CategoryRepairs = new Map([
    ['Aplicações de inteligêcia artificial', ['Aplicações de inteligência artificial']],
    ['Faculdades de direito do Brasil', ['Faculdades de direito no Brasil']],
    ['Sindicatos de empregadores dao Brasil', ['Sindicatos de empregadores do Brasil']],
    ['Banda desenhada do Brasil', ['Histórias em quadrinhos do Brasil', 56951562]],
]);

function v24CategoryHiddenTitle(title) {
    return /^!(?:CS1 [a-z]{2,3}-fontes em língua \([a-z]{2,3}\)|Esboços maiores que [1-9][0-9]* bytes|Esboços sobre [^!|<>]+)$/iu.test(title);
}

function v24CategoryState(source, cfg, rows) {
    const nonThematicCategories = [], thematicCategories = [];
    for (const row of rows) {
        if (typeof row?.category !== 'string') return null;
        const title = v222InferenceTitle(row.category);
        if (row.hidden === true && v24CategoryHiddenTitle(title)) nonThematicCategories.push(title);
        else if (v231CategoryBannerTracker(row) && v231CategoryBannerEdits(source, cfg).length) {
            nonThematicCategories.push(title);
        } else if (!row.hidden && !row.missing && /^(?:Nascidos|Mortos) em [1-9][0-9]{0,3}$/.test(title)) {
            thematicCategories.push(title);
        } else return null;
    }
    return { nonThematicCategories, thematicCategories };
}

function v24CategoryPlacementSafe(source, edit) {
    return v222InferenceTop(source, edit.start) && v222InferenceTop(source, source.length);
}

function v24CategoryRepairRows(source) {
    if (![...v24CategoryRepairs.keys()].some(title => source.includes(title) || source.includes(title.replaceAll(' ', '_')))) return [];
    const rows = v222InferenceCategories(source);
    return rows.filter(row => {
        const repair = v24CategoryRepairs.get(row.title);
        if (!repair || rows.filter(other => other.title === row.title || other.title === repair[0]).length !== 1) return false;
        const lineStart = source.lastIndexOf('\n', row.start - 1) + 1;
        const after = source.indexOf('\n', row.end);
        return !source.slice(lineStart, row.start).trim() &&
            !source.slice(row.end, after < 0 ? source.length : after).trim() &&
            !/[{}<>\[\]]/.test(row.raw.slice(2, -2));
    });
}

function v24CategoryRepairEdits(source, cfg) {
    const proof = cfg.v24TaxonomyEvidence;
    if (!proof?.repairs?.length || proof.sourceHash !== f(source) || proof.pageTitle !== cfg.pageTitle) return [];
    return v24CategoryRepairRows(source).flatMap(row => {
        const target = v24CategoryRepairs.get(row.title)[0];
        if (!proof.repairs.some(pair => pair[0] === row.title && pair[1] === target)) return [];
        const text = row.raw.replace(/^(\[\[[ \t]*(?:Categoria|Category)[ \t]*:[ \t]*)[^\[\]|]+/i, '$1' + target);
        return [{ start: row.start, end: row.end, text, kind: 'v24-category-name', count: 1 }];
    });
}

function v24EarlyCategoryPlan(source, cfg) {
    return v2222Plan(source, 'v24-category-source', (source, cfg) => {
        if (!v222InferenceScope(source, cfg) || cfg.categories === false || cfg.endMatter === false ||
            cfg.model && cfg.model !== 'wikitext') return [];
        const additions = v222InferenceCategoryEdits(source, cfg);
        const repairs = v24CategoryRepairEdits(source, cfg);
        const proof = cfg.v231CategoryBannerProof;
        const obsolete = additions.length > 0 ||
            proof?.pageTitle === cfg.pageTitle && proof?.sourceHash === f(source) &&
            typeof proof.category === 'string' && proof.category.startsWith('Categoria:');
        return additions.concat(repairs, obsolete ? v231CategoryBannerEdits(source, cfg) : []);
    }, cfg);
}

function v24EarlyCategoryProof(before, after, plan, cfg) {
    return v2222PlanProof(before, after, plan, cfg, v24EarlyCategoryPlan);
}

const v24PortalOwners = new Map([
    ['Info/Universidade/Wikidata', ['qid', /^universidade\b/iu,
        new Set(['Q3918', 'Q23002054', 'Q875538', 'Q98658352', 'Q16077796']), 'Educação', new Set(['Q43229'])]],
    ['Monumento', ['wikidata', /^s[ií]tio arqueol[oó]gico\b/iu, new Set(['Q839954']), 'Arqueologia', new Set(['Q10300916'])]],
    ['Info/Objeto/Wikidata', ['qid', /^(?:foguete|veículo lançador|veículo de lançamento)\b/iu,
        new Set(['Q110055303']), 'Exploração espacial']],
]);
const v24PortalCountries = new Map([
    ['Q148', 'China'], ['Q258', 'África do Sul'], ['Q794', 'Irão'], ['Q41', 'Grécia'],
]);
const v24VerifiedPortalAliases = new Map([
    ['Computação', 'Tecnologias de informação'],
    ['Ciência da computação', 'Tecnologias de informação'],
    ['Transportes', 'Transporte'],
]);

function v24PortalOwner(source, cfg) {
    if (!v222InferenceScope(source, cfg) || cfg.portals === false || cfg.endMatter === false ||
        cfg.automaticTopicPortals === false || !cfg.pageTitle ||
        !/\{\{[ \t]*(?:info[ /_](?:universidade|objeto)[ /_]wikidata|monumento)[\s|}]/i.test(source)) return null;
    const view = v222InferenceView(source);
    const heading = view.search(/^==/m);
    const lead = r(view).nodes.filter(node => node.depth === 0 &&
        (heading < 0 || node.start < heading) && v222InferenceTop(source, node.start)).map(node => ({
        node, box: v2221InfoboxRead(source.slice(node.start, node.end)),
    }));
    const boxes = lead.filter(item => /^Info\//i.test(item.box?.title || '') || v24PortalOwners.has(item.box?.title));
    if (boxes.length !== 1) return null;
    const { node, box } = boxes[0];
    const contract = v24PortalOwners.get(box.title);
    if (!contract || !v2239PortalLeadPosition(source, lead, node)) return null;
    const ids = box.fields.filter(field => /^(?:qid|wikidata|id)$/.test(field.key));
    if (ids.length > 1 || ids.length && (ids[0].key !== contract[0] || !/^Q[1-9]\d*$/.test(ids[0].value.trim()))) return null;
    const title = v222InferenceTitle(cfg.pageTitle);
    const opening = source.slice(node.end, Math.min(source.length, node.end + 1200))
        .replace(/^(?:\s*\[\[(?:ficheiro|imagem|file|image):[^\n]+\]\][ \t]*\r?\n)*/i, '');
    const description = /^[\s]*'''([^'{\[\]\n]+)'''(?:[ \t]+\([^\n]{1,260}\))?[ \t]+(?:é|foi)[ \t]+(?:um[ \t]+|uma[ \t]+)?([^\n]+)/u.exec(opening);
    if (!description || v222InferenceTitle(description[1]) !== title) return null;
    const definition = description[2].replace(/^\[\[([^\]|]+)(?:\|([^\]]+))?\]\]/u, (_, target, label) => label || target);
    if (!contract[1].test(definition) || /\b(?:fictíci[oa]|ficciona[li]|imaginári[oa])\b/iu.test(definition.slice(0, 160))) return null;
    return { box, id: ids[0]?.value.trim() || '', contract, definition };
}

function v24PortalEntityValues(entity, property) {
    const claims = v222CategoryProducerValues(entity, property);
    if (!claims || claims.rows.some(claim => Object.keys(claim.qualifiers || {}).length)) return [];
    return claims.values;
}

function v24PortalCountryMatches(country, owner, source) {
    const compatible = name => name === country || country === 'Irão' && name === 'Irã';
    const countryField = owner.box.fields.filter(field => /^(?:país|pais)$/.test(field.key) && field.value.trim());
    if (countryField.length > 1) return false;
    if (countryField.length) {
        const value = countryField[0].value.trim();
        const link = /^\[\[([^#|\]]+)\]\]$/.exec(value);
        return compatible(v222InferenceTitle(link?.[1] || value));
    }
    return [...owner.definition.matchAll(/\[\[([^#|\]]+)(?:\|[^\]]+)?\]\]/g)].some(match =>
        compatible(v222InferenceTitle(match[1]))) ||
        v222InferenceCategories(source).some(row => {
            const match = /^(?:Universidades|Sítios arqueológicos) (?:da|do|de) (.+)$/u.exec(row.title);
            return !!match && compatible(match[1]);
        });
}

async function v24ReadPortalEvidence(source, cfg, api, sourceHash) {
    const owner = v24PortalOwner(source, cfg);
    if (!owner) return null;
    const query = await v222CategoryProducerRead('ptwiki', { action: 'query', titles: cfg.pageTitle,
        prop: 'pageprops', ppprop: 'wikibase_item|disambiguation' }, api, sourceHash);
    const page = v222CategoryProducerPage(query?.query, cfg.pageTitle, 0);
    const id = page?.pageprops?.wikibase_item;
    if (!/^Q[1-9]\d*$/.test(id || '') || owner.id && owner.id !== id || page.redirect) return null;
    const data = await v222CategoryProducerRead('wikidata', { action: 'wbgetentities', ids: id,
        props: 'claims|sitelinks', sitefilter: 'ptwiki' }, api, sourceHash);
    const entity = data?.entities?.[id];
    if (entity?.id !== id || entity.missing !== undefined || entity.sitelinks?.ptwiki?.title !== page.title) return null;
    const types = v24PortalEntityValues(entity, 'P31');
    const documentedChineseSite = owner.box.title === 'Monumento' &&
        types.includes('Q10300916') && v222InferenceCategories(source).some(row => row.title === 'Sítios arqueológicos da China');
    if (!(documentedChineseSite || types.some(type => owner.contract[2].has(type))) ||
        types.some(type => !owner.contract[2].has(type) && !owner.contract[4]?.has(type))) return null;
    const proposed = [owner.contract[3]];
    const countries = v24PortalEntityValues(entity, 'P17');
    const country = countries.length === 1 && v24PortalCountries.get(countries[0]);
    if (country && v24PortalCountryMatches(country, owner, source)) proposed.push(country);
    const result = await v222CategoryProducerRead('ptwiki', { action: 'query',
        titles: proposed.map(portal => 'Portal:' + portal).join('|'), prop: 'info', redirects: 1 }, api, sourceHash);
    const portals = proposed.filter(portal => v222CategoryProducerPage(result?.query, 'Portal:' + portal, 100));
    return portals.length ? { id, owner: owner.box.title, portals } : null;
}

function v24PortalCandidates(source, cfg) {
    const proof = cfg.v24TaxonomyEvidence, portal = proof?.portal;
    if (!portal?.portals?.length || proof.pageTitle !== cfg.pageTitle ||
        proof.sourceHash !== (cfg.v2212OriginalDraftHash || f(source))) return [];
    const owner = v24PortalOwner(source, cfg);
    if (!owner || owner.box.title !== portal.owner || owner.id && owner.id !== portal.id) return [];
    return portal.portals.filter(value => value === owner.contract[3] || v24PortalCountryMatches(value, owner, source))
        .map(portal => ({ portal, kind: 'v24-native-entity', owner: owner.box.title }));
}

function v24MilitaryCountry(value) {
    const raw = value.trim();
    if (!/^\{\{[^{}\n]+\}\}$/.test(raw)) return [];
    const flag = v2237FlagCall(raw, cr);
    const target = flag && /^\[\[([^|#\]]+)(?:\|[^\]]+)?\]\]$/.exec(flag.text);
    return target ? [target[1]] : [];
}

async function v222PrepareCategoryEvidence(source, options = {}, api = {}) {
    const clean = { ...options };
    delete clean.v24TaxonomyEvidence;
    const cfg = await v24PrepareEarlierCategoryEvidence(source, clean, api);
    if (!v222InferenceScope(source, cfg) || !cfg.pageTitle || cfg.endMatter === false ||
        cfg.model && cfg.model !== 'wikitext') return cfg;
    const repairs = cfg.categories === false ? [] : v24CategoryRepairRows(source);
    if (!repairs.length && !v24PortalOwner(source, cfg)) return cfg;
    const sourceHash = f(source);
    const evidence = { sourceHash, pageTitle: cfg.pageTitle, repairs: [], portal: null };
    try {
        if (repairs.length) {
            const titles = [...new Set(repairs.flatMap(row => [row.title, v24CategoryRepairs.get(row.title)[0]]))];
            const data = await v222CategoryProducerRead('ptwiki', { action: 'query',
                titles: titles.map(title => 'Categoria:' + title).join('|'), prop: 'info|pageprops|revisions|templates',
                ppprop: 'hiddencat|disambiguation', rvprop: 'ids|content', rvslots: 'main', tllimit: 'max',
                tltemplates: 'Predefinição:Redirecionamento de categoria|Predefinição:Categoria ambígua|Predefinição:Categoria contêiner',
            }, api, sourceHash);
            if (!data?.continue && Array.isArray(data?.query?.pages)) {
                for (const row of repairs) {
                    const [target, redirectRevision] = v24CategoryRepairs.get(row.title);
                    const old = data.query.pages.find(item => item.ns === 14 && item.title === 'Categoria:' + row.title);
                    const next = v222CategoryProducerPage(data.query, 'Categoria:' + target, 14);
                    const redirectBody = redirectRevision && old?.revisions?.[0]?.revid === redirectRevision &&
                        v222CategoryProducerBody(old);
                    const exactRedirect = redirectBody &&
                        /^\{\{\s*[Rr]edirecionamento de categoria\s*\|\s*([^{}|\n]+?)\s*\}\}/u.exec(redirectBody.trim())?.[1] === target;
                    if (next?.title === 'Categoria:' + target && !next.redirect && !next.templates?.length &&
                        !Object.hasOwn(next.pageprops || {}, 'hiddencat') &&
                        (redirectRevision ? exactRedirect : old?.missing === true)) evidence.repairs.push([row.title, target]);
                }
            }
        }
    } catch {
        v222CategoryProducerGuard(api);
    }
    try {
        evidence.portal = await v24ReadPortalEvidence(source, cfg, api, sourceHash);
    } catch {
        v222CategoryProducerGuard(api);
    }
    if (evidence.portal) {
        const prior = cfg.v2212PortalAvailability;
        const exists = prior?.sourceHash === sourceHash && Array.isArray(prior.exists) ? prior.exists : [];
        cfg.v2212OriginalDraftHash = sourceHash;
        cfg.v2212PortalAvailability = { sourceHash, exists: [...new Set(exists.concat(evidence.portal.portals))] };
        cfg.v2212PortalProofRequired = true;
    }
    if (evidence.repairs.length || evidence.portal) cfg.v24TaxonomyEvidence = evidence;
    return cfg;
}

const Vr={v24EarlyCategoryPlan,v24EarlyCategoryProof,v24MilitaryCountry,v23PortalAlias,v23PortalAliasTarget,v23PortalDisplayIdentity,v23DraftPortalScope,v22391ProjectKey,v22391ProjectSlotRepair,v22391ProjectPut,v2239CountryRows:Object.freeze([['Andorra','AD',"AD|Andorra|Andorre|Андорра|אנדורה|أندورا|อ\u0e31นดอร\u0e4cรา|アンドラ|安道尔|安道爾|안도라"],['Emirados Árabes Unidos','AE',"AE|Arabiemiirikunnat|Birleşik Arap Emirlikleri|Các Tiểu Vương quốc Ả Rập Thống nhất|De Forenede Arabiske Emirater|De forente arabiske emirater|Dei sameinte arabiske emirata|Emirados Árabes Unidos|Emiratele Arabe Unite|Emirati Arabi Uniti|Emiratos Árabes Unidos|Förenade Arabemiraten|United Arab Emirates|Vereinigte Arabische Emirate|Verenigde Arabische Emiraten|Émirats arabes unis|ОАЭ|Обʼєднані Арабські Емірати|איחוד האמירויות הערביות|الإمارات العربية المتحدة|สหร\u0e31ฐอาหร\u0e31บเอม\u0e34เรตส\u0e4c|アラブ首長国連邦|阿拉伯联合酋长国|阿拉伯聯合大公國|아랍에미리트"],['Afeganistão','AF',"AF|Afeganistão|Afganistan|Afganistán|Afghanistan|Owganystan|Афганистан|Афганістан|אפגניסטן|أفغانستان|افغانستان|อ\u0e31ฟกาน\u0e34สถาน|アフガニスタン|阿富汗|아프가니스탄"],['Antígua e Barbuda','AG',"AG|Antigua & Barbuda|Antigua e Barbuda|Antigua en Barbuda|Antigua ja Barbuda|Antigua och Barbuda|Antigua og Barbuda|Antigua und Barbuda|Antigua ve Barbuda|Antigua và Barbuda|Antigua y Barbuda|Antigua și Barbuda|Antigua-et-Barbuda|Antígua e Barbuda|Антигуа и Барбуда|Антигуа і Барбуда|אנטיגואה וברבודה|أنتيغوا وبربودا|แอนต\u0e34กาและบาร\u0e4cบ\u0e39ดา|アンティグア・バーブーダ|安提瓜同巴布達|安提瓜和巴布达|앤티가 바부다"],['Albânia','AL',"AL|Albania|Albanie|Albanien|Albanië|Albânia|Arnavutluk|Shqipëri|Албания|Албанія|אלבניה|ألبانيا|แอลเบเน\u0e35ย|アルバニア|阿尔巴尼亚|阿爾巴尼亞|알바니아"],['Armênia','AM',"AM|Armenia|Armenien|Armenië|Arménia|Arménie|Armênia|Ermenistan|Армения|Вірменія|Հայաստան|ארמניה|أرمينيا|อาร\u0e4cเมเน\u0e35ย|アルメニア|亚美尼亚|亞美尼亞|아르메니아"],['Angola','AO','AGO|AO|Angola|Ангола|אנגולה|أنغولا|แองโกลา|アンゴラ|安哥拉|앙골라'],['Antártida','AQ',"AQ|Antarctica|Antarctique|Antarktika|Antarktis|Antartide|Antártida|Nam Cực|Антарктида|Антарктика|אנטארקטיקה|أنتاركتيكا|แอนตาร\u0e4cกต\u0e34กา|南极洲|南極|南極洲|남극 대륙"],['Argentina','AR',"AR|ARG|Argentiina|Argentina|Argentine|Argentinien|Argentinië|Arjantin|Аргентина|ארגנטינה|الأرجنتين|อาร\u0e4cเจนต\u0e34นา|アルゼンチン|阿根廷|아르헨티나"],['Áustria','AT',"AT|AUT|Austerrike|Austria|Austrija|Ausztria|Autriche|Avstrija|Avusturya|Itävalta|Oostenrijk|Áo|Áustria|Österreich|Österrike|Østerrike|Østrig|Австрия|Австрія|אוסטריה|النمسا|ออสเตร\u0e35ย|オーストリア|奥地利|奧地利|오스트리아"],['Austrália','AU',"AU|AUS|Australia|Australie|Australien|Australië|Austrália|Avustralya|Úc|Австралия|Австралія|אוסטרליה|أستراليا|ออสเตรเล\u0e35ย|オーストラリア|澳大利亚|澳洲|오스트레일리아"],['Azerbaijão','AZ',"AZ|Aserbaidschan|Aserbajdsjan|Azerbaidjan|Azerbaidžan|Azerbaigian|Azerbaijan|Azerbaijão|Azerbaiyán|Azerbajdzjan|Azerbaycan|Azerbaïdjan|Azerbeidzjan|Azərbaycan|Азербайджан|Азәрбајҹан|אזרבייג׳ן|أذربيجان|อาเซอร\u0e4cไบจาน|アゼルバイジャン|阿塞拜疆|아제르바이잔"],['Bósnia e Herzegovina','BA',"BA|Bosna i Hercegovina|Bosna-Hersek|Bosnia & Herzegovina|Bosnia ed Erzegovina|Bosnia ja Hertsegovina|Bosnia và Herzegovina|Bosnia y Herzegovina|Bosnia și Herțegovina|Bosnia-Hercegovina|Bosnie-Herzégovine|Bosnien och Hercegovina|Bosnien und Herzegowina|Bosnien-Hercegovina|Bosnië en Herzegovina|Bósnia e Herzegovina|Босна и Херцеговина|Босния и Герцеговина|Боснія і Герцеговина|בוסניה והרצגובינה|البوسنة والهرسك|บอสเน\u0e35ยและเฮอร\u0e4cเซโกว\u0e35นา|ボスニア・ヘルツェゴビナ|波斯尼亚和黑塞哥维那|波斯尼亞同黑塞哥維那|보스니아 헤르체고비나"],['Barbados','BB',"BB|Barbade|Barbados|Барбадос|ברבדוס|بربادوس|บาร\u0e4cเบโดส|バルバドス|巴巴多斯|巴貝多|바베이도스"],['Bangladesh','BD',"BD|Bangladeche|Bangladesch|Bangladesh|Bangladeş|Bangladés|Бангладеш|בנגלדש|بنغلاديش|ব\u09be\u0982ল\u09beদ\u09c7শ|บ\u0e31งกลาเทศ|バングラデシュ|孟加拉|孟加拉国|방글라데시"],['Bélgica','BE',"BE|BEL|Belgia|Belgien|Belgio|Belgique|Belgium|België|Belçika|Bélgica|Bỉ|Бельгия|Бельгія|בלגיה|بلجيكا|เบลเย\u0e35ยม|ベルギー|比利时|比利時|벨기에"],['Bulgária','BG',"BG|Bulgaria|Bulgarie|Bulgarien|Bulgarije|Bulgaristan|Bulgária|Болгария|Болгарія|България|בולגריה|بلغاريا|บ\u0e31ลแกเร\u0e35ย|ブルガリア|保加利亚|保加利亞|불가리아"],['Bahrein','BH',"BH|Bahrain|Bahrein|Bahreyn|Bahreïn|Barein|Baréin|Barém|Бахрейн|בחריין|البحرين|บาห\u0e4cเรน|バーレーン|巴林|바레인"],['Burundi','BI',"BI|Burundi|Uburundi|Бурунди|Бурунді|בורונדי|بوروندي|บ\u0e38ร\u0e38นด\u0e35|ブルンジ|布隆迪|蒲隆地|부룬디"],['Benim','BJ',"BJ|Benim|Benin|Benín|Bénin|Бенин|Бенін|בנין|بنين|เบน\u0e34น|ベナン|貝南|贝宁|베냉"],['Bermudas','BM',"BM|Bermuda|Bermudas|Bermudes|Бермудские о-ва|Бермудські Острови|ברמודה|برمودا|เบอร\u0e4cม\u0e34วดา|バミューダ|百慕大|百慕達|버뮤다"],['Brunei','BN',"BN|Brunei|Brunei Darussalam|Brunéi|Бруней|ברוניי|بروناي|บร\u0e39ไน|ブルネイ|文莱|汶萊|브루나이"],['Bolívia','BO',"BO|Bolivia|Bolivie|Bolivien|Bolivya|Bolívia|Боливия|Болівія|בוליביה|بوليفيا|โบล\u0e34เว\u0e35ย|ボリビア|玻利維亞|玻利维亚|볼리비아"],['Brasil','BR',"BR|BRA|Brasil|Brasile|Brasilia|Brasilien|Brazil|Brazile|Brazilia|Brazilië|Brezilya|Brésil|Бразилия|Бразилія|ברזיל|البرازيل|บราซ\u0e34ล|ブラジル|巴西|브라질"],['Bahamas','BS','BS|Baamas|Bahama|Bahamalar|Bahamas|Bahama’s|Багамські Острови|Багамы|איי בהאמה|جزر البهاما|บาฮามาส|バハマ|巴哈馬|巴哈马|바하마'],['Butão','BT',"BT|Bhoutan|Bhutan|Butan|Bután|Butão|Бутан|בהוטן|بوتان|ภ\u0e39ฏาน|འབ\u0fb2\u0f74ག|ブータン|不丹|부탄"],['Bielorrússia','BY',"BY|Belarus|Bielorrusia|Bielorrússia|Bielorussia|Biélorussie|Valko-Venäjä|Беларусь|Білорусь|בלארוס|بيلاروس|เบลาร\u0e38ส|ベラルーシ|白俄罗斯|白俄羅斯|벨라루스"],['Belize','BZ',"BZ|Belice|Belize|Белиз|Беліз|בליז|بليز|เบล\u0e35ซ|ベリーズ|伯利兹|貝里斯|벨리즈"],['Canadá','CA','CA|CAN|Canada|Canadá|Kanada|Канада|קנדה|كندا|แคนาดา|カナダ|加拿大|캐나다'],['República Democrática do Congo','CD',"CD|Congo - Kinshasa|Congo-Kinshasa|Kongo|Kongo - Kinshasa|Kongo - Kinşasa|Kongo-Kinshasa|Kongon demokraattinen tasavalta|Republíki ya Kongó Demokratíki|República Democrática del Congo|República Democrática do Congo|Конго - Киншаса|Конго – Кіншаса|קונגו - קינשאסה|الكونغو - كينشاسا|คองโก - ก\u0e34นชาซา|コンゴ民主共和国(キンシャサ)|刚果（金）|剛果（金夏沙）|콩고-킨샤사"],['República Centro-Africana','CF',"CF|Centraal-Afrikaanse Republiek|Central African Republic|Centralafrikanska republiken|Cộng hòa Trung Phi|Den Centralafrikanske Republik|Den sentralafrikanske republikk|Den sentralafrikanske republikken|Keski-Afrikan tasavalta|Ködörösêse tî Bêafrîka|Orta Afrika Cumhuriyeti|Repubblica Centrafricana|Republica Centrafricană|República Centro-Africana|República Centroafricana|République centrafricaine|Zentralafrikanische Republik|Центрально-Африканская Республика|Центральноафриканська Республіка|הרפובליקה המרכז-אפריקאית|جمهورية أفريقيا الوسطى|สาธารณร\u0e31ฐแอฟร\u0e34กากลาง|中央アフリカ共和国|中非共和国|中非共和國|중앙 아프리카 공화국"],['República do Congo','CG',"CG|Congo|Congo - Brazzaville|Congo-Brazzaville|Kongo - Brazavil|Kongo-Brazzaville|Kongon tasavalta|República do Congo|Конго - Браззавиль|Конго – Браззавіль|קונגו - ברזאויל|الكونغو - برازافيل|คองโก - บราซซาว\u0e34ล|コンゴ共和国(ブラザビル)|刚果（布）|剛果（布拉薩）|콩고-브라자빌"],['Suíça','CH',"CH|CHE|Elveția|SUI|Schweiz|Schwiiz|Suisse|Suiza|Suíça|Sveits|Sveitsi|Svizra|Svizzera|Switzerland|Thụy Sĩ|Zwitserland|İsviçre|Швейцария|Швейцарія|שווייץ|سويسرا|สว\u0e34ตเซอร\u0e4cแลนด\u0e4c|スイス|瑞士|스위스"],['Costa do Marfim','CI',"CI|Costa do Marfim|Costa d’Avorio|Côte d’Ivoire|Côte d’Ivoire (Costa do Marfim)|Elfenbeinskysten|Elfenbenskusten|Elfenbenskysten|Ivoorkust|Norsunluurannikko|Кот-дʼІвуар|Кот-д’Ивуар|חוף השנהב|ساحل العاج|โกตด\u0e34ว\u0e31วร\u0e4c|コートジボワール|科特迪瓦|象牙海岸|코트디부아르"],['Chile','CL',"CHL|CL|Chile|Chili|Cile|Şili|Чили|Чилі|צ׳ילה|تشيلي|ช\u0e34ล\u0e35|チリ|智利|칠레"],['Camarões','CM',"CM|Camarões|Cameroon|Cameroun|Camerun|Camerún|Kameroen|Kamerun|Камерун|קמרון|الكاميرون|แคเมอร\u0e39น|カメルーン|喀麥隆|喀麦隆|카메룬"],['China','CN',"CHN|CN|China|Chine|Cina|Cunghgoz|Kiina|Kina|PRC|Trung Quốc|Çin|Китай|Хятад|סין|الصين|جۇڭگو|จ\u0e35น|ར\u0f92\u0fb1་ནག|中华人民共和国|中国|中國|中華人民共和国|중국"],['Colômbia','CO',"CO|Colombia|Colombie|Columbia|Colômbia|Kolombiya|Kolumbia|Kolumbien|Колумбия|Колумбія|קולומביה|كولومبيا|โคลอมเบ\u0e35ย|コロンビア|哥伦比亚|哥倫比亞|콜롬비아"],['Costa Rica','CR',"CR|Costa Rica|Kosta Rika|Коста-Рика|קוסטה ריקה|كوستاريكا|คอสตาร\u0e34กา|コスタリカ|哥斯大黎加|哥斯达黎加|코스타리카"],['Cuba','CU',"CU|Cuba|Kuba|Kuuba|Küba|Куба|קובה|كوبا|ค\u0e34วบา|キューバ|古巴|쿠바"],['Cabo Verde','CV',"CPV|CV|Cabo Verde|Cap-Vert|Cape Verde|Capo Verde|Capul Verde|Kaapverdië|Kap Verde|Kapp Verde|Кабо-Верде|כף ורדה|الرأس الأخضر|เคปเว\u0e34ร\u0e4cด|カーボベルデ|佛得角|維德角|카보베르데"],['Chipre','CY',"CY|Chipre|Chypre|Cipro|Cipru|Cypern|Cyprus|Kypros|Kıbrıs|Síp|Zypern|Κύπρος|Кипр|Кіпр|קפריסין|قبرص|ไซปร\u0e31ส|キプロス|塞浦路斯|賽普勒斯|키프로스"],['Chéquia','CZ',"CZ|Cechia|Cehia|Chequia|Chéquia|Czechia|Séc|Tchéquia|Tchéquie|Tjeckien|Tjekkiet|Tschechien|Tsjechië|Tsjekkia|Tšekki|Çekya|Česko|Чехия|Чехія|צ׳כיה|التشيك|เช\u0e47ก|チェコ|捷克|체코"],['Alemanha','DE',"Alemanha|Alemania|Allemagne|Almanya|DE|DEU|Deutschland|Duitsland|GER|Germania|Germany|Saksa|Tyskland|Đức|Германия|Німеччина|גרמניה|ألمانيا|เยอรมน\u0e35|ドイツ|德国|德國|독일"],['Djibuti','DJ',"Cibuti|DJ|Djibouti|Djibuti|Dschibuti|Gibuti|Jibuti|Yibuti|Джибути|Джибуті|ג׳יבוטי|جيبوتي|จ\u0e34บ\u0e39ต\u0e35|ジブチ|吉布地|吉布提|지부티"],['Dinamarca','DK',"DK|DNK|Danemarca|Danemark|Danimarca|Danimarka|Danmark|Denemarken|Denmark|Dinamarca|Dänemark|Tanska|Đan Mạch|Дания|Данія|דנמרק|الدانمرك|เดนมาร\u0e4cก|デンマーク|丹麥|丹麦|덴마크"],['Dominica','DM',"DM|Dominica|Dominika|Dominique|Domínica|Доминика|Домініка|דומיניקה|دومينيكا|โดม\u0e34น\u0e34กา|ドミニカ国|多米尼克|도미니카"],['República Dominicana','DO',"Cộng hòa Dominica|DO|Den Dominikanske Republik|Den dominikanske republikk|Den dominikanske republikken|Dominicaanse Republiek|Dominican Republic|Dominik Cumhuriyeti|Dominikaaninen tasavalta|Dominikanische Republik|Dominikanska republiken|Repubblica Dominicana|Republica Dominicană|República Dominicana|République dominicaine|Доминиканская Республика|Домініканська Республіка|הרפובליקה הדומיניקנית|جمهورية الدومينيكان|สาธารณร\u0e31ฐโดม\u0e34น\u0e34ก\u0e31น|ドミニカ共和国|多明尼加共和國|多米尼加共和国|도미니카 공화국"],['Argélia','DZ',"Algeria|Algerie|Algerien|Algeriet|Algerije|Algérie|Argelia|Argélia|Cezayir|DZ|Алжир|אלג׳יריה|الجزائر|แอลจ\u0e35เร\u0e35ย|アルジェリア|阿尔及利亚|阿爾及利亞|알제리"],['Equador','EC',"EC|Ecuador|Ekvador|Equador|Équateur|Еквадор|Эквадор|אקוודור|الإكوادور|เอกวาดอร\u0e4c|エクアドル|厄瓜多|厄瓜多尔|에콰도르"],['Estônia','EE',"EE|Eesti|Estland|Estonia|Estonie|Estonya|Estónia|Estônia|Viro|Естонія|Эстония|אסטוניה|إستونيا|เอสโตเน\u0e35ย|エストニア|愛沙尼亞|爱沙尼亚|에스토니아"],['Egito','EG',"Ai Cập|EG|EGY|Egipt|Egipto|Egito|Egitto|Egypt|Egypte|Egypten|Egypti|Mısır|Ägypten|Égypte|Єгипет|Египет|מצרים|مصر|อ\u0e35ย\u0e34ปต\u0e4c|エジプト|埃及|이집트"],['Saara Ocidental','EH',"Batı Sahra|EH|Länsi-Sahara|Saara Ocidental|Sahara Occidentale|Sahara Occidentală|Sahara occidental|Sara Ocidental|Sáhara Occidental|Tây Sahara|Vest-Sahara|Vestsahara|Västsahara|Westelijke Sahara|Western Sahara|Westsahara|Западная Сахара|Західна Сахара|סהרה המערבית|الصحراء الغربية|ซาฮาราตะว\u0e31นตก|西サハラ|西撒哈拉|서사하라"],['Eritreia','ER',"ER|Eritre|Eritrea|Eritreea|Eritreia|Érythrée|Еритрея|Эритрея|אריתריאה|إريتريا|เอร\u0e34เทร\u0e35ย|ኤርትራ|エリトリア|厄利垂亞|厄立特里亚|에리트리아"],['Espanha','ES','ES|ESP|Espagne|Espainia|Espanha|Espanja|Espanya|España|Spagna|Spain|Spania|Spanien|Spanje|Tây Ban Nha|İspanya|Іспанія|Испания|ספרד|إسبانيا|สเปน|スペイン|西班牙|스페인'],['Etiópia','ET',"ET|Ethiopia|Ethiopië|Etiopia|Etiopien|Etiopía|Etiyopya|Etiópia|Äthiopien|Éthiopie|Ефіопія|Эфиопия|אתיופיה|إثيوبيا|เอธ\u0e34โอเป\u0e35ย|ኢትዮጵያ|エチオピア|埃塞俄比亚|衣索比亞|에티오피아"],['Finlândia','FI',"FI|FIN|Finland|Finlanda|Finlande|Finlandia|Finlandiya|Finlândia|Finnland|Phần Lan|Suomi|Финляндия|Фінляндія|פינלנד|فنلندا|ฟ\u0e34นแลนด\u0e4c|フィンランド|芬兰|芬蘭|핀란드"],['Fiji','FJ',"FJ|Fidji|Fidschi|Fidži|Figi|Fiji|Fiyi|Фиджи|Фіджі|פיג׳י|فيجي|ฟ\u0e34จ\u0e34|フィジー|斐济|斐濟|피지"],['Ilhas Malvinas','FK',"FK|Falkland Adaları|Falkland Islands|Falklandeilanden|Falklandinsaaret|Falklandinseln|Falklandsöarna|Falklandsøerne|Falklandsøyane|Falklandsøyene|Ilhas Falkland|Ilhas Malvinas|Insulele Falkland|Islas Malvinas|Isole Falkland|Quần đảo Falkland|Îles Malouines|Фолклендские о-ва|Фолклендські Острови|איי פוקלנד|جزر فوكلاند|หม\u0e39\u0e48เกาะฟอล\u0e4cกแลนด\u0e4c|フォークランド諸島|福克兰群岛|福克蘭群島|포클랜드 제도"],['Estados Federados da Micronésia','FM',"Estados Federados da Micronésia|FM|Micronesia|Micronezia|Micronésia|Micronésie|Mikronesia|Mikronesiaføderasjonen|Mikronesien|Mikronezya|Мікронезія|Федеративные Штаты Микронезии|מיקרונזיה|ميكرونيزيا|ไมโครน\u0e35เซ\u0e35ย|ミクロネシア連邦|密克罗尼西亚|密克羅尼西亞群島|미크로네시아"],['França','FR',"FR|FRA|France|Francia|Frankreich|Frankrig|Frankrijk|Frankrike|Fransa|França|Franța|Pháp|Ranska|Франция|Франція|צרפת|فرنسا|ฝร\u0e31\u0e48งเศส|フランス|法国|法國|프랑스"],['Gabão','GA','GA|Gabon|Gabun|Gabão|Gabón|Габон|גבון|الغابون|กาบอง|ガボン|加彭|加蓬|가봉'],['Reino Unido','GB',"An Rìoghachd Aonaichte|Birleşik Krallık|GB|GBR|Great Britain|Grã-Bretanha|Iso-Britannia|Regatul Unit|Regno Unito|Reino Unido|Royaume-Uni|Storbritannia|Storbritannien|U.K.|UK|United Kingdom|Vereinigtes Königreich|Verenigd Koninkrijk|Vương quốc Anh|Y Deyrnas Unedig|an Ríocht Aontaithe|Велика Британія|Великобритания|בריטניה|المملكة المتحدة|สหราชอาณาจ\u0e31กร|イギリス|英国|英國|영국"],['Granada','GD','GD|Granada|Grenada|Grenade|Гренада|גרנדה|غرينادا|เกรเนดา|グレナダ|格林纳达|格瑞那達|그레나다'],['Geórgia','GE',"GE|Georgia|Georgien|Georgië|Geórgia|Géorgie|Gürcistan|Грузия|Грузія|Гуырдзыстон|גאורגיה|جورجيا|จอร\u0e4cเจ\u0e35ย|საქართველო|ジョージア|格魯吉亞|格鲁吉亚|조지아"],['Gana','GH','GH|Gaana|Gana|Ghana|Ghana nutome|Гана|גאנה|غانا|กานา|ガーナ|加纳|迦納|가나'],['Gibraltar','GI',"Cebelitarık|GI|Gibilterra|Gibraltar|Гибралтар|Гібралтар|גיברלטר|جبل طارق|ย\u0e34บรอลตาร\u0e4c|ジブラルタル|直布罗陀|直布羅陀|지브롤터"],['Gâmbia','GM',"GM|Gambia|Gambie|Gambiya|Gâmbia|Гамбия|Гамбія|גמביה|غامبيا|แกมเบ\u0e35ย|ガンビア|冈比亚|甘比亞|감비아"],['Guiné','GN',"GN|Gine|Guinea|Guinee|Guineea|Guiné|Guinée|Гвинея|Гвінея|גינאה|غينيا|ก\u0e34น\u0e35|ギニア|几内亚|幾內亞|기니"],['Guiné Equatorial','GQ',"Ekvator Ginesi|Ekvatorial-Guinea|Ekvatorialguinea|Equatoriaal-Guinea|Equatorial Guinea|GQ|Guinea Ecuatorial|Guinea Equatoriale|Guinea Xích Đạo|Guineea Ecuatorială|Guiné Equatorial|Guinée équatoriale|Päiväntasaajan Guinea|Äquatorialguinea|Ækvatorialguinea|Екваторіальна Гвінея|Экваториальная Гвинея|גינאה המשוונית|غينيا الاستوائية|อ\u0e34เควทอเร\u0e35ยลก\u0e34น\u0e35|赤道ギニア|赤道几内亚|赤道幾內亞|적도 기니"],['Grécia','GR',"GR|Grecia|Greece|Grekland|Griechenland|Griekenland|Grækenland|Grèce|Grécia|Hellas|Hy Lạp|Kreikka|Yunanistan|Ελλάδα|Греция|Греція|יוון|اليونان|กร\u0e35ซ|ギリシャ|希腊|希臘|그리스"],['Guatemala','GT',"GT|Guatemala|Гватемала|גואטמלה|غواتيمالا|ก\u0e31วเตมาลา|グアテマラ|危地马拉|瓜地馬拉|과테말라"],['Guam','GU','GU|Guam|Guame|Гуам|גואם|غوام|กวม|グアム|关岛|關島|괌'],['Guiné-Bissau','GW',"GNB|GW|Gine-Bissau|Guinea-Bissau|Guinea-Bisáu|Guinee-Bissau|Guineea-Bissau|Guiné-Bissau|Guinée-Bissau|Гвинея-Бисау|Гвінея-Бісау|גינאה-ביסאו|غينيا بيساو|ก\u0e34น\u0e35-บ\u0e34สเซา|ギニアビサウ|几内亚比绍|幾內亞比索|기니비사우"],['Guiana','GY','GY|Guiana|Guyana|Гайана|Гаяна|גיאנה|غيانا|กายอานา|ガイアナ|圭亚那|蓋亞那|가이아나'],['Honduras','HN',"HN|Honduras|Гондурас|הונדורס|هندوراس|ฮอนด\u0e39ร\u0e31ส|ホンジュラス|宏都拉斯|洪都拉斯|온두라스"],['Croácia','HR',"Croacia|Croasia|Croatia|Croatie|Croazia|Croația|Croácia|HR|Hrvatska|Hırvatistan|Kroatia|Kroatien|Kroatië|Хорватия|Хорватія|קרואטיה|كرواتيا|โครเอเช\u0e35ย|クロアチア|克罗地亚|克羅埃西亞|크로아티아"],['Haiti','HT',"HT|Haiti|Haití|Haïti|Гаити|Гаїті|האיטי|هايتي|เฮต\u0e34|ハイチ|海地|아이티"],['Hungria','HU',"HU|Hongarije|Hongrie|Hungary|Hungria|Hungría|Macaristan|Magyarország|Ungaria|Ungarn|Ungern|Ungheria|Unkari|Венгрия|Угорщина|הונגריה|هنغاريا|ฮ\u0e31งการ\u0e35|ハンガリー|匈牙利|헝가리"],['Indonésia','ID',"Endonezya|ID|Indonesia|Indonesien|Indonesië|Indonezia|Indonésia|Indonésie|Індонезія|Индонезия|אינדונזיה|إندونيسيا|อ\u0e34นโดน\u0e35เซ\u0e35ย|インドネシア|印尼|印度尼西亚|인도네시아"],['Irlanda','IE',"IE|IRL|Ierland|Ireland|Irland|Irlanda|Irlande|Irlanti|Éire|İrlanda|Ірландія|Ирландия|אירלנד|أيرلندا|ไอร\u0e4cแลนด\u0e4c|アイルランド|愛爾蘭|爱尔兰|아일랜드"],['Israel','IL',"IL|ISR|Israel|Israele|Israël|İsrail|Ізраїль|Израиль|ישראל|إسرائيل|อ\u0e34สราเอล|イスラエル|以色列|이스라엘"],['Índia','IN',"Hindistan|IN|IND|Inde|India|Indien|Intia|Índia|Індія|Индия|הודו|الهند|بھارت|ڀارت|ہ\u0650ندوستان|भ\u093eरत|भ\u093eरत\u0903|ভ\u09beরত|ভ\u09beৰত|ਭ\u0a3eਰਤ|ભ\u0abeરત|ଭ\u0b3eରତ|இந\u0bcdத\u0bbfய\u0bbe|భ\u0c3eరతద\u0c47శ\u0c02|ಭ\u0cbeರತ|ഇന\u0d4dത\u0d4dയ|อ\u0e34นเด\u0e35ย|ᱤᱱᱰᱤᱭᱟ|Ấn Độ|インド|印度|인도"],['Iraque','IQ',"IQ|Irak|Iraq|Iraque|İraq|Ірак|Ирак|עיראק|العراق|عێراق|อ\u0e34ร\u0e31ก|イラク|伊拉克|이라크"],['Irão','IR',"IR|Iran|Irán|Irã|Irão|İran|Іран|Иран|איראן|إيران|ایران|อ\u0e34หร\u0e48าน|イラン|伊朗|이란"],['Islândia','IS',"IJsland|IS|Iceland|Island|Islanda|Islande|Islandia|Islanti|Islândia|Ísland|İzlanda|Ісландія|Исландия|איסלנד|آيسلندا|ไอซ\u0e4cแลนด\u0e4c|アイスランド|冰岛|冰島|아이슬란드"],['Itália','IT',"IT|ITA|Italia|Italie|Italien|Italië|Italy|Itália|İtalya|Італія|Италия|איטליה|إيطاليا|อ\u0e34ตาล\u0e35|イタリア|意大利|이탈리아"],['Jamaica','JM','Giamaica|JM|Jamaica|Jamaika|Jamaïque|Ямайка|ג׳מייקה|جامايكا|จาเมกา|ジャマイカ|牙买加|牙買加|자메이카'],['Jordânia','JO',"Giordania|Iordania|JO|Jordan|Jordania|Jordanie|Jordanien|Jordanië|Jordânia|Ürdün|Иордания|Йорданія|ירדן|الأردن|จอร\u0e4cแดน|ヨルダン|約旦|约旦|요르단"],['Japão','JP',"Giappone|JP|JPN|Japan|Japani|Japon|Japonia|Japonya|Japão|Japón|Nhật Bản|Япония|Японія|יפן|اليابان|ญ\u0e35\u0e48ป\u0e38\u0e48น|日本|일본"],['Quénia','KE','KE|Kenia|Kenya|Quénia|Quênia|Кения|Кенія|קניה|كينيا|เคนยา|ケニア|肯亞|肯尼亚|케냐'],['Quirguistão','KG',"KG|Kirghizistan|Kirghizstan|Kirgisia|Kirgisistan|Kirgizistan|Kirgizië|Kirguistán|Kyrgyzstan|Kârgâzstan|Kırgızistan|Quirguistão|Киргизия|Киргизстан|Кыргызстан|קירגיזסטן|قيرغيزستان|ค\u0e35ร\u0e4cก\u0e35ซสถาน|キルギス|吉尔吉斯斯坦|吉爾吉斯|키르기스스탄"],['Camboja','KH',"Cambodge|Cambodgia|Cambodia|Cambodja|Cambogia|Camboja|Camboya|Campuchia|KH|Kambodja|Kambodscha|Kambodsja|Kambodža|Kamboçya|Камбоджа|קמבודיה|كمبوديا|ก\u0e31มพ\u0e39ชา|កម\u17d2ព\u17bbជ\u17b6|カンボジア|柬埔寨|캄보디아"],['Comores','KM','Comoras|Comore|Comoren|Comorerne|Comores|Comoros|KM|Komorane|Komoren|Komorene|Komorerna|Komorit|Komorlar|Комори|Коморы|קומורו|جزر القمر|คอโมโรส|コモロ|科摩罗|葛摩|코모로'],['Coreia do Norte','KP',"Corea del Nord|Corea del Norte|Coreea de Nord|Coreia do Norte|Corée du Nord|KP|Kuzey Kore|Noord-Korea|Nord-Korea|Nordkorea|North Korea|PRK|Pohjois-Korea|Triều Tiên|КНДР|Північна Корея|קוריאה הצפונית|كوريا الشمالية|เกาหล\u0e35เหน\u0e37อ|北朝鮮|北韓|朝鲜|북한"],['Coreia do Sul','KR',"Corea del Sud|Corea del Sur|Coreea de Sud|Coreia do Sul|Corée du Sud|Etelä-Korea|Güney Kore|Hàn Quốc|KOR|KR|South Korea|Sydkorea|Sør-Korea|Südkorea|Zuid-Korea|Південна Корея|Республика Корея|קוריאה הדרומית|كوريا الجنوبية|เกาหล\u0e35ใต\u0e49|南韓|韓国|韩国|대한민국"],['Kuwait','KW',"KW|Koeweit|Koweit|Koweït|Kuveyt|Kuwait|Kuweit|Кувейт|כווית|الكويت|ค\u0e39เวต|クウェート|科威特|쿠웨이트"],['Cazaquistão','KZ',"Cazaquistão|KZ|Kasachstan|Kasakhstan|Kazachstan|Kazahstan|Kazajistán|Kazakhstan|Kazakistan|Kazakstan|Казахстан|Қазақстан|קזחסטן|كازاخستان|คาซ\u0e31คสถาน|カザフスタン|哈萨克斯坦|哈薩克|카자흐스탄"],['Laos','LA','LA|Laos|Lào|Лаос|לאוס|لاوس|ลาว|ລາວ|ラオス|老挝|老撾|라오스'],['Líbano','LB','LB|Lebanon|Li-băng|Liban|Libano|Libanon|Líbano|Lübnan|Ливан|Ліван|לבנון|لبنان|เลบานอน|レバノン|黎巴嫩|레바논'],['Santa Lúcia','LC',"LC|S:t Lucia|Saint Lucia|Sainte-Lucie|Santa Lucía|Santa Lúcia|Sfânta Lucia|St. Lucia|Сент-Люсия|Сент-Люсія|סנט לוסיה|سانت لوسيا|เซนต\u0e4cล\u0e39เซ\u0e35ย|セントルシア|圣卢西亚|聖露西亞|세인트루시아"],['Liechtenstein','LI',"LI|Liechtenstein|Listenstaine|Liächteschtäi|Лихтенштейн|Ліхтенштейн|ליכטנשטיין|ليختنشتاين|ล\u0e34กเตนสไตน\u0e4c|リヒテンシュタイン|列支敦士登|列支敦斯登|리히텐슈타인"],['Sri Lanka','LK',"LK|Sri Lanca|Sri Lanka|Шри-Ланка|Шрі-Ланка|סרי לנקה|سريلانكا|இலங\u0bcdக\u0bc8|ශ\u0dca‍ර\u0dd3 ල\u0d82ක\u0dcfව|ศร\u0e35ล\u0e31งกา|スリランカ|斯里兰卡|斯里蘭卡|스리랑카"],['Libéria','LR',"LR|Liberia|Liberya|Libéria|Либерия|Ліберія|ליבריה|ليبيريا|ไลบ\u0e35เร\u0e35ย|リベリア|利比里亚|賴比瑞亞|라이베리아"],['Lesoto','LS','LS|Lesotho|Lesoto|Лесото|לסוטו|ليسوتو|เลโซโท|レソト|莱索托|賴索托|레소토'],['Lituânia','LT',"LT|Liettua|Lietuva|Litauen|Lithuania|Litouwen|Lituania|Lituanie|Lituânia|Litva|Litvanya|Литва|ליטא|ليتوانيا|ล\u0e34ท\u0e31วเน\u0e35ย|リトアニア|立陶宛|리투아니아"],['Luxemburgo','LU',"LU|Lussemburgo|Luxembourg|Luxemburg|Luxemburgo|Lëtzebuerg|Lüksemburg|Люксембург|לוקסמבורג|لوكسمبورغ|ล\u0e31กเซมเบ\u0e34ร\u0e4cก|ルクセンブルク|卢森堡|盧森堡|룩셈부르크"],['Letónia','LV',"LV|Latvia|Latvija|Letland|Letonia|Letonya|Lettland|Lettonia|Lettonie|Letónia|Letônia|Латвия|Латвія|לטביה|لاتفيا|ล\u0e31ตเว\u0e35ย|ラトビア|拉脫維亞|拉脱维亚|라트비아"],['Líbia','LY',"LY|Libia|Libië|Libya|Libye|Libyen|Líbia|Ливия|Лівія|לוב|ليبيا|ล\u0e34เบ\u0e35ย|リビア|利比亚|利比亞|리비아"],['Marrocos','MA',"Fas|MA|Ma-rốc|Maroc|Marocco|Marocko|Marokko|Marrocos|Marruecos|Meṛṛuk|Morocco|Марокко|מרוקו|المغرب|โมร\u0e47อกโก|モロッコ|摩洛哥|모로코"],['Mónaco','MC','MC|Monaco|Monako|Mónaco|Mônaco|Монако|מונקו|موناكو|โมนาโก|モナコ|摩納哥|摩纳哥|모나코'],['Moldávia','MD','MD|Moldavia|Moldavie|Moldavien|Moldavië|Moldova|Moldávia|Republica Moldova|Republik Moldau|Молдова|מולדובה|مولدوفا|มอลโดวา|モルドバ|摩尔多瓦|摩爾多瓦|몰도바'],['Montenegro','ME','Crna Gora|Karadağ|ME|Montenegro|Monténégro|Muntenegru|Черногория|Чорногорія|מונטנגרו|الجبل الأسود|มอนเตเนโกร|モンテネグロ|蒙特內哥羅|黑山|몬테네그로'],['Ilhas Marshall','MH',"Ilhas Marshall|Insulele Marshall|Islas Marshall|Isole Marshall|MH|Marshall Adaları|Marshall Islands|Marshalleilanden|Marshallinsaaret|Marshallinseln|Marshallöarna|Marshalløerne|Marshalløyane|Marshalløyene|Quần đảo Marshall|Îles Marshall|Маршалловы о-ва|Маршаллові Острови|איי מרשל|جزر مارشال|หม\u0e39\u0e48เกาะมาร\u0e4cแชลล\u0e4c|マーシャル諸島|馬紹爾群島|马绍尔群岛|마셜 제도"],['Macedónia do Norte','MK',"Bắc Macedonia|Kuzey Makedonya|MK|Macedonia de Nord|Macedonia del Nord|Macedonia del Norte|Macedónia do Norte|Macedônia do Norte|Macédoine du Nord|Maqedonia e Veriut|Noord-Macedonië|Nord-Makedonia|Nordmakedonien|Nordmazedonien|North Macedonia|Pohjois-Makedonia|Північна Македонія|Северна Македонија|Северная Македония|מקדוניה הצפונית|مقدونيا الشمالية|มาซ\u0e34โดเน\u0e35ยเหน\u0e37อ|北マケドニア|北馬其頓|北马其顿|북마케도니아"],['Mali','ML',"ML|Mali|Мали|Малі|מאלי|مالي|มาล\u0e35|マリ|馬利|马里|말리"],['Myanmar','MM',"MM|Mianmar (Birmânia)|Myanmar|Myanmar (Birma)|Myanmar (Birmania)|Myanmar (Birmanie)|Myanmar (Burma)|Myanmar (Miến Điện)|Мʼянма (Бірма)|Мьянма (Бирма)|מיאנמר (בורמה)|ميانمار (بورما)|เม\u0e35ยนมา (พม\u0e48า)|မ\u103cန\u103aမ\u102c|ミャンマー (ビルマ)|緬甸|缅甸|미얀마"],['Mongólia','MN',"MN|Mongolei|Mongolia|Mongolie|Mongoliet|Mongolië|Mongólia|Moğolistan|Mông Cổ|Монгол|Монголия|Монголія|מונגוליה|منغوليا|มองโกเล\u0e35ย|モンゴル|蒙古|몽골"],['Mauritânia','MR',"MR|Mauretanien|Mauritania|Mauritanie|Mauritanië|Mauritânia|Moritanya|Мавритания|Мавританія|מאוריטניה|موريتانيا|มอร\u0e34เตเน\u0e35ย|モーリタニア|毛里塔尼亚|茅利塔尼亞|모리타니"],['Malta','MT','MT|Malta|Malte|Мальта|מלטה|مالطا|มอลตา|マルタ|馬爾他|马耳他|몰타'],['Maurícia','MU',"MU|Maurice|Mauricio|Mauritius|Maurícia|Maurício|Маврикий|Маврикій|מאוריציוס|موريشيوس|มอร\u0e34เช\u0e35ยส|モーリシャス|模里西斯|毛里求斯|모리셔스"],['Maldivas','MV',"MV|Maldivane|Maldivas|Maldive|Maldiven|Maldivene|Maldiverna|Maldiverne|Maldives|Maldivler|Malediivit|Malediven|Мальдивы|Мальдіви|האיים המלדיביים|جزر المالديف|ม\u0e31ลด\u0e35ฟส\u0e4c|モルディブ|馬爾地夫|马尔代夫|몰디브"],['México','MX',"MEX|MX|Meksika|Meksiko|Messico|Mexic|Mexico|Mexiko|Mexique|México|Мексика|מקסיקו|المكسيك|เม\u0e47กซ\u0e34โก|メキシコ|墨西哥|멕시코"],['Malásia','MY',"MY|Malaisie|Malasia|Malaysia|Maleisië|Malesia|Malezya|Malásia|Малайзия|Малайзія|מלזיה|ماليزيا|มาเลเซ\u0e35ย|マレーシア|馬來西亞|马来西亚|말레이시아"],['Moçambique','MZ',"MOZ|MZ|Mosambik|Mozambic|Mozambico|Mozambik|Mozambique|Moçambique|Мозамбик|Мозамбік|מוזמביק|موزمبيق|โมซ\u0e31มบ\u0e34ก|モザンビーク|莫三比克|莫桑比克|모잠비크"],['Namíbia','NA',"NA|Namibia|Namibie|Namibië|Namibya|Namíbia|Намибия|Намібія|נמיביה|ناميبيا|นาม\u0e34เบ\u0e35ย|ナミビア|納米比亞|纳米比亚|나미비아"],['Níger','NE',"NE|Niger|Nijer|Níger|Нигер|Нігер|ניז׳ר|النيجر|ไนเจอร\u0e4c|ニジェール|尼日|尼日尔|니제르"],['Nigéria','NG',"NG|Nigeria|Nigéria|Nijerya|Nàìjíríà|Нигерия|Нігерія|ניגריה|نيجيريا|ไนจ\u0e35เร\u0e35ย|ナイジェリア|奈及利亞|尼日利亚|나이지리아"],['Nicarágua','NI',"NI|Nicaragua|Nicarágua|Nikaragua|Никарагуа|Нікарагуа|ניקרגואה|نيكاراغوا|น\u0e34การาก\u0e31ว|ニカラグア|尼加拉瓜|니카라과"],['Países Baixos','NL',"Alankomaat|Holanda|Hollanda|Hà Lan|NL|NLD|Nederland|Nederlandene|Nederlân|Nederländerna|Netherlands|Niederlande|Paesi Bassi|Pays-Bas|Países Baixos|Países Bajos|Țările de Jos|Нидерланды|Нідерланди|הולנד|هولندا|เนเธอร\u0e4cแลนด\u0e4c|オランダ|荷兰|荷蘭|네덜란드"],['Noruega','NO',"NO|NOR|Na Uy|Noorwegen|Noreg|Norga|Norge|Norja|Noruega|Norvegia|Norveç|Norvège|Norway|Norwegen|Норвегия|Норвегія|נורווגיה|النرويج|นอร\u0e4cเวย\u0e4c|ノルウェー|挪威|노르웨이"],['Nepal','NP',"NP|Nepal|Népal|Непал|נפאל|نيبال|न\u0947प\u093eल|เนปาล|ネパール|尼泊尔|尼泊爾|네팔"],['Nauru','NR',"NR|Nauru|Науру|נאורו|ناورو|นาอ\u0e39ร\u0e39|ナウル|瑙鲁|諾魯|나우루"],['Nova Zelândia','NZ',"Aotearoa|NZ|NZL|Neuseeland|New Zealand|Nieuw-Zeeland|Noua Zeelandă|Nouvelle-Zélande|Nova Zelândia|Nueva Zelanda|Nuova Zelanda|Nya Zeeland|Uusi-Seelanti|Yeni Zelanda|Нова Зеландія|Новая Зеландия|ניו זילנד|نيوزيلندا|น\u0e34วซ\u0e35แลนด\u0e4c|ニュージーランド|新西兰|新西蘭|뉴질랜드"],['Omã','OM',"OM|Oman|Omán|Omã|Umman|Оман|עומאן|ع\u064fمان|โอมาน|オマーン|阿曼|阿曼王國|오만"],['Panamá','PA','PA|Panama|Panamá|Панама|פנמה|بنما|ปานามา|パナマ|巴拿馬|巴拿马|파나마'],['Peru','PE',"PE|Peru|Perù|Perú|Pérou|Перу|פרו|بيرو|เปร\u0e39|ペルー|秘魯|秘鲁|페루"],['Papua-Nova Guiné','PG',"PG|Papoea-Nieuw-Guinea|Papouasie-Nouvelle-Guinée|Papua New Guinea|Papua Nuova Guinea|Papua Ny Guinea|Papua Ny-Guinea|Papua Nya Guinea|Papua Yeni Gine|Papua-Neuguinea|Papua-Noua Guinee|Papua-Nova Guiné|Papua-Uusi-Guinea|Papúa Nueva Guinea|Папуа — Новая Гвинея|Папуа-Нова Гвінея|פפואה גינאה החדשה|بابوا غينيا الجديدة|ปาป\u0e31วน\u0e34วก\u0e34น\u0e35|パプアニューギニア|巴布亚新几内亚|巴布亞紐幾內亞|파푸아뉴기니"],['Filipinas','PH',"Filipijnen|Filipinas|Filipine|Filipinler|Filippiinit|Filippinane|Filippine|Filippinene|Filippinerna|Filippinerne|PH|Philippinen|Philippines|Pilipinas|Филиппины|Філіппіни|הפיליפינים|الفلبين|ฟ\u0e34ล\u0e34ปป\u0e34นส\u0e4c|フィリピン|菲律宾|菲律賓|필리핀"],['Paquistão','PK',"PK|Pakistan|Pakistán|Paquistão|Пакистан|פקיסטן|باكستان|پاکستان|ปาก\u0e35สถาน|パキスタン|巴基斯坦|파키스탄"],['Polónia','PL',"Ba Lan|Lenkija|PL|POL|Poland|Polen|Pologne|Polonia|Polonya|Polska|Polónia|Polônia|Puola|Польша|Польща|פולין|بولندا|โปแลนด\u0e4c|ポーランド|波兰|波蘭|폴란드"],['Porto Rico','PR',"PR|Porto Rico|Porto Riko|Portorico|Puerto Rico|Пуерто-Рико|Пуэрто-Рико|פוארטו ריקו|بورتوريكو|เปอร\u0e4cโตร\u0e34โก|プエルトリコ|波多黎各|푸에르토리코"],['Palestina','PS',"De palæstinensiske områder|Det palestinske området|Filistin Bölgeleri|Lãnh thổ Palestine|PS|Palestiinalaisalue|Palestijnse gebieden|Palestina|Palestinian Territories|Palestinska territorierna|Palästinensische Autonomiegebiete|Teritoriile Palestiniene|Territoires palestiniens|Territori Palestinesi|Territorios Palestinos|Territórios palestinianos|Territórios palestinos|Палестинские территории|Палестинські території|השטחים הפלסטיניים|الأراضي الفلسطينية|ด\u0e34นแดนปาเลสไตน\u0e4c|パレスチナ自治区|巴勒斯坦自治區|巴勒斯坦领土|팔레스타인 지구"],['Portugal','PT',"Bồ Đào Nha|POR|PRT|PT|Portekiz|Portogallo|Portugal|Portugali|Portugalia|Португалия|Португалія|פורטוגל|البرتغال|โปรต\u0e38เกส|ポルトガル|葡萄牙|포르투갈"],['Palau','PW','PW|Palaos|Palau|Палау|פלאו|بالاو|ปาเลา|パラオ|帕劳|帛琉|팔라우'],['Paraguai','PY',"PY|Paraguai|Paraguay|Парагвай|פרגוואי|باراغواي|ปารากว\u0e31ย|パラグアイ|巴拉圭|파라과이"],['Catar','QA',"Catar|Katar|QA|Qatar|Катар|קטאר|قطر|กาตาร\u0e4c|カタール|卡塔尔|卡達|카타르"],['Reunião','RE',"La Réunion|RE|Reunion|Reunião|Reunión|Riunione|Réunion|Реюньйон|Реюньон|ראוניון|روينيون|เรอ\u0e39น\u0e35ยง|レユニオン|留尼旺|留尼汪|레위니옹"],['Roménia','RO',"RO|Roemenië|Romania|Romanya|România|Roménia|Romênia|Roumanie|Rumanía|Rumänien|Rumænien|Румунія|Румыния|רומניה|رومانيا|โรมาเน\u0e35ย|ルーマニア|罗马尼亚|羅馬尼亞|루마니아"],['Sérvia','RS',"RS|Serbia|Serbie|Serbien|Servië|Srbija|Srbsko|Szerbia|Sérvia|Sırbistan|Сербия|Сербія|Србија|סרביה|صربيا|เซอร\u0e4cเบ\u0e35ย|セルビア|塞尔维亚|塞爾維亞|세르비아"],['Rússia','RU',"Nga|RU|RUS|Rusia|Rusland|Russia|Russie|Russland|Rusya|Ryssland|Rússia|Venäjä|Арассыыйа|Ород Улас|Росси|Российская Федерация|Россия|Россия Федерациязы|Росія|Русија|Рәсәй|רוסיה|روسيا|ร\u0e31สเซ\u0e35ย|ロシア|俄罗斯|俄羅斯|러시아"],['Ruanda','RW',"RW|Ruanda|Rwanda|U Rwanda|Руанда|רואנדה|رواندا|รว\u0e31นดา|ルワンダ|卢旺达|盧安達|르완다"],['Arábia Saudita','SA',"Arabia Saudita|Arabia Saudită|Arabia Saudí|Arabie saoudite|Arábia Saudita|SA|Saoedi-Arabië|Saudi Arabia|Saudi-Arabia|Saudi-Arabien|Saudiarabien|Suudi Arabistan|Саудовская Аравия|Саудівська Аравія|ערב הסעודית|المملكة العربية السعودية|ซาอ\u0e38ด\u0e35อาระเบ\u0e35ย|Ả Rập Xê-út|サウジアラビア|沙特阿拉伯|사우디아라비아"],['Ilhas Salomão','SB',"Ilhas Salomão|Insulele Solomon|Islas Salomón|Isole Salomone|Quần đảo Solomon|SB|Salomonen|Salomonsaaret|Salomonseilanden|Salomonöarna|Salomonøerne|Salomonøyane|Salomonøyene|Solomon Adaları|Solomon Islands|Îles Salomon|Соломоновы о-ва|Соломонові Острови|איי שלמה|جزر سليمان|หม\u0e39\u0e48เกาะโซโลมอน|ソロモン諸島|所罗门群岛|索羅門群島|솔로몬 제도"],['Seicheles','SC',"SC|Seicheles|Seychellane|Seychellen|Seychellene|Seychellerna|Seychellerne|Seychelles|Seychellit|Seyşeller|Сейшельские о-ва|Сейшельські Острови|איי סיישל|سيشل|เซเชลส\u0e4c|セーシェル|塞席爾|塞舌尔|세이셸"],['Sudão','SD',"SD|Soedan|Soudan|Sudan|Sudán|Sudão|Судан|סודן|السودان|ซ\u0e39ดาน|スーダン|苏丹|蘇丹|수단"],['Suécia','SE',"Ruotsi|SE|SWE|Schweden|Suecia|Suedia|Suède|Suécia|Sverige|Svezia|Sweden|Thụy Điển|Zweden|İsveç|Швеция|Швеція|שוודיה|السويد|สว\u0e35เดน|スウェーデン|瑞典|스웨덴"],['Singapura','SG',"SG|Singapore|Singapour|Singapur|Singapura|Сингапур|Сінгапур|סינגפור|سنغافورة|ச\u0bbfங\u0bcdகப\u0bcdப\u0bc2ர\u0bcd|ส\u0e34งคโปร\u0e4c|シンガポール|新加坡|싱가포르"],['Eslovénia','SI',"Eslovenia|Eslovénia|Eslovênia|SI|Slovenia|Slovenien|Slovenija|Slovenië|Slovenya|Slovénie|Slowenien|Zlovenia|Словения|Словенія|סלובניה|سلوفينيا|สโลว\u0e35เน\u0e35ย|スロベニア|斯洛文尼亚|斯洛維尼亞|슬로베니아"],['Eslováquia','SK',"Eslovaquia|Eslováquia|SK|Slovacchia|Slovacia|Slovakia|Slovakien|Slovakiet|Slovakya|Slovaquie|Slovensko|Slowakei|Slowakije|Словакия|Словаччина|סלובקיה|سلوفاكيا|สโลวะเก\u0e35ย|スロバキア|斯洛伐克|슬로바키아"],['Serra Leoa','SL',"SL|Serra Leoa|Sierra Leona|Sierra Leone|Сьерра-Леоне|Сьєрра-Леоне|סיירה לאון|سيراليون|เซ\u0e35ยร\u0e4cราล\u0e35โอน|シエラレオネ|塞拉利昂|獅子山|시에라리온"],['San Marino','SM',"SM|Saint-Marin|San Marino|São Marinho|Сан-Марино|סן מרינו|سان مارينو|ซานมาร\u0e34โน|サンマリノ|圣马力诺|聖馬利諾|산마리노"],['Senegal','SN',"SN|Senegaal|Senegal|Sénégal|Сенегал|סנגל|السنغال|เซเนก\u0e31ล|セネガル|塞內加爾|塞内加尔|세네갈"],['Somália','SO',"SO|Somali|Somalia|Somalie|Somalië|Somália|Soomaaliya|Сомали|Сомалі|סומליה|الصومال|โซมาเล\u0e35ย|ソマリア|索馬利亞|索马里|소말리아"],['Suriname','SR',"SR|Surinam|Suriname|Суринам|סורינאם|سورينام|ซ\u0e39ร\u0e34นาเม|スリナム|苏里南|蘇利南|수리남"],['Sudão do Sul','SS',"Etelä-Sudan|Güney Sudan|Nam Sudan|SS|Soudan du Sud|South Sudan|Sud Sudan|Sudanul de Sud|Sudán del Sur|Sudão do Sul|Sydsudan|Sør-Sudan|Südsudan|Zuid-Soedan|Південний Судан|Южный Судан|דרום סודן|جنوب السودان|ซ\u0e39ดานใต\u0e49|南スーダン|南苏丹|南蘇丹|남수단"],['São Tomé e Príncipe','ST',"ST|STP|Santo Tomé y Príncipe|Sao Tome ve Principe|Sao Tomé en Principe|Sao Tomé-et-Principe|São Tomé & Príncipe|São Tomé e Príncipe|São Tomé ja Príncipe|São Tomé och Príncipe|São Tomé og Príncipe|São Tomé und Príncipe|São Tomé và Príncipe|São Tomé și Príncipe|Сан-Томе и Принсипи|Сан-Томе і Принсіпі|סאו טומה ופרינסיפה|ساو تومي وبرينسيبي|เซาต\u0e39เมและปร\u0e34นซ\u0e34ป\u0e35|サントメ・プリンシペ|圣多美和普林西比|聖多美同普林西比|상투메 프린시페"],['El Salvador','SV',"El Salvador|SV|Salvador|Сальвадор|אל סלבדור|السلفادور|เอลซ\u0e31ลวาดอร\u0e4c|エルサルバドル|萨尔瓦多|薩爾瓦多|엘살바도르"],['Síria','SY',"SY|Siria|Suriye|Syria|Syrie|Syrien|Syrië|Syyria|Síria|Сирия|Сирія|סוריה|سوريا|ซ\u0e35เร\u0e35ย|シリア|叙利亚|敘利亞|시리아"],['Essuatíni','SZ',"Essuatíni|Esuatini|Esvatini|Eswatini|SZ|Есватіні|Эсватини|אסוואטיני|إسواتيني|เอสวาต\u0e35น\u0e35|エスワティニ|史瓦濟蘭|斯威士兰|에스와티니"],['Chade','TD','Chad|Chade|Ciad|TD|Tchad|Tschad|Tsjaad|Tsjad|Tšad|Çad|Чад|צ׳אד|تشاد|ชาด|チャド|乍得|查德|차드'],['Togo','TG','TG|Togo|Того|טוגו|توغو|โตโก|トーゴ|多哥|토고'],['Tailândia','TH','TH|Tailandia|Tailândia|Tayland|Thailand|Thailanda|Thailandia|Thaimaa|Thaïlande|Thái Lan|Таиланд|Таїланд|תאילנד|تايلاند|ไทย|タイ|泰国|泰國|태국'],['Tajiquistão','TJ',"TJ|Tacikistan|Tadjikistan|Tadjiquistão|Tadschikistan|Tadsjikistan|Tadzjikistan|Tadžikistan|Tagikistan|Tajikistan|Tajiquistão|Tayikistán|Таджикистан|Тоҷикистон|טג׳יקיסטן|طاجيكستان|ทาจ\u0e34ก\u0e34สถาน|タジキスタン|塔吉克|塔吉克斯坦|타지키스탄"],['Timor-Leste','TL',"Aust-Timor|Itä-Timor|Oost-Timor|TL|TLS|Timor Est|Timor oriental|Timor-Leste|Östtimor|Øst-Timor|Восточный Тимор|Тимор-Лешті|טימור-לסטה|تيمور - ليشتي|ต\u0e34มอร\u0e4c-เลสเต|东帝汶|東ティモール|東帝汶|동티모르"],['Turquemenistão','TM',"TM|Turcomenistão|Turkmenistan|Turkmenistán|Turkménistan|Turquemenistão|Türkmenistan|Туркменистан|Туркменістан|טורקמניסטן|تركمانستان|เต\u0e34ร\u0e4cกเมน\u0e34สถาน|トルクメニスタン|土库曼斯坦|土庫曼|투르크메니스탄"],['Tunísia','TN',"TN|Tunesien|Tunesië|Tunisia|Tunisie|Tunisien|Tunus|Tunísia|Túnez|Тунис|Туніс|תוניסיה|تونس|ต\u0e39น\u0e34เซ\u0e35ย|チュニジア|突尼斯|突尼西亞|튀니지"],['Tonga','TO','TO|Tonga|Тонга|טונגה|تونغا|ตองกา|トンガ|東加|汤加|통가'],['Turquia','TR',"TR|Thổ Nhĩ Kỳ|Turchia|Turcia|Turkiet|Turkije|Turkki|Turquia|Turquie|Turquía|Tyrkia|Tyrkiet|Türkei|Türkiye|Туреччина|Турция|טורקיה|تركيا|ต\u0e38รก\u0e35|トルコ|土耳其|튀르키예"],['Trindade e Tobago','TT',"TT|Trindade e Tobago|Trinidad & Tobago|Trinidad e Tobago|Trinidad en Tobago|Trinidad ja Tobago|Trinidad och Tobago|Trinidad og Tobago|Trinidad und Tobago|Trinidad ve Tobago|Trinidad và Tobago|Trinidad y Tobago|Trinidad și Tobago|Trinité-et-Tobago|Тринидад и Тобаго|Тринідад і Тобаго|טרינידד וטובגו|ترينيداد وتوباغو|ตร\u0e34น\u0e34แดดและโตเบโก|トリニダード・トバゴ|千里達同多巴哥|特立尼达和多巴哥|트리니다드 토바고"],['Tuvalu','TV',"TV|Tuvalu|Тувалу|טובאלו|توفالو|ต\u0e39วาล\u0e39|ツバル|吐瓦魯|图瓦卢|투발루"],['Taiwan','TW',"TW|Taiwan|Taiwán|Tayvan|Taïwan|Đài Loan|Тайвань|טייוואן|تايوان|ไต\u0e49หว\u0e31น|台湾|台灣|대만"],['Tanzânia','TZ',"TZ|Tansania|Tanzania|Tanzanie|Tanzanya|Tanzânia|Танзания|Танзанія|טנזניה|تنزانيا|แทนซาเน\u0e35ย|タンザニア|坦尚尼亞|坦桑尼亚|탄자니아"],['Ucrânia','UA',"Oekraïne|UA|UKR|Ucraina|Ucrania|Ucrânia|Ukraina|Ukraine|Ukrayna|Украина|Україна|אוקראינה|أوكرانيا|ย\u0e39เครน|ウクライナ|乌克兰|烏克蘭|우크라이나"],['Uganda','UG',"Oeganda|Ouganda|UG|Uganda|Уганда|אוגנדה|أوغندا|ย\u0e39ก\u0e31นดา|ウガンダ|乌干达|烏干達|우간다"],['Estados Unidos','US',"Amerika Birleşik Devletleri|Estados Unidos|Estados Unidos da América|Hoa Kỳ|Statele Unite ale Americii|Stati Uniti|U.S.|U.S.A.|US|USA|United States|United States of America|Vereinigte Staaten|Verenigde Staten|Yhdysvallat|États-Unis|ʻAmelika Hui Pū ʻIa|Соединенные Штаты|Сполучені Штати|ארצות הברית|الولايات المتحدة|สหร\u0e31ฐอเมร\u0e34กา|アメリカ合衆国|美国|美國|미국"],['Uruguai','UY',"UY|Uruguai|Uruguay|Уругвай|אורוגוואי|أورغواي|อ\u0e38ร\u0e38กว\u0e31ย|ウルグアイ|乌拉圭|烏拉圭|우루과이"],['Usbequistão','UZ',"Oezbekistan|Ouzbékistan|Oʻzbekiston|UZ|Usbekistan|Usbequistão|Uzbekistan|Uzbekistán|Uzbequistão|Özbekistan|Ўзбекистон|Узбекистан|אוזבקיסטן|أوزبكستان|อ\u0e38ซเบก\u0e34สถาน|ウズベキスタン|乌兹别克斯坦|烏茲別克|우즈베키스탄"],['Vaticano','VA',"Cidade do Vaticano|Città del Vaticano|Ciudad del Vaticano|Statul Cetății Vaticanului|Thành Vatican|VA|Vaticaanstad|Vatican City|Vaticano|Vatikaani|Vatikan|Vatikanstadt|Vatikanstaten|État de la Cité du Vatican|Ватикан|הוותיקן|الفاتيكان|นครวาต\u0e34ก\u0e31น|バチカン市国|梵蒂冈|梵蒂岡|바티칸 시국"],['São Vicente e Granadinas','VC',"S:t Vincent och Grenadinerna|Saint Vincent e Grenadine|Saint Vincent en de Grenadines|Saint Vincent ja Grenadiinit|Saint Vincent og Grenadinerne|Saint Vincent ve Grenadinler|Saint Vincent și Grenadinele|Saint-Vincent-et-les Grenadines|San Vicente y las Granadinas|St. Vincent & Grenadines|St. Vincent og Grenadinane|St. Vincent og Grenadinene|St. Vincent und die Grenadinen|St. Vincent và Grenadines|São Vicente e Granadinas|VC|Сент-Винсент и Гренадины|Сент-Вінсент і Гренадіни|סנט וינסנט והגרנדינים|سانت فنسنت وجزر غرينادين|เซนต\u0e4cว\u0e34นเซนต\u0e4cและเกรนาด\u0e35นส\u0e4c|セントビンセント及びグレナディーン諸島|圣文森特和格林纳丁斯|聖文森特同格林納丁斯|세인트빈센트그레나딘"],['Venezuela','VE',"VE|Venezuela|Венесуела|Венесуэла|ונצואלה|فنزويلا|เวเนซ\u0e38เอลา|ベネズエラ|委內瑞拉|委内瑞拉|베네수엘라"],['Vietnã','VN',"VN|Vietnam|Vietname|Vietnã|Viêt Nam|Việt Nam|Вʼєтнам|Вьетнам|וייטנאם|فيتنام|เว\u0e35ยดนาม|ベトナム|越南|베트남"],['Vanuatu','VU',"VU|Vanuatu|Вануату|ונואטו|فانواتو|วาน\u0e39อาต\u0e39|バヌアツ|瓦努阿图|萬那杜|바누아투"],['Samoa','WS',"Samoa|WS|Самоа|סמואה|ساموا|ซาม\u0e31ว|サモア|萨摩亚|薩摩亞|사모아"],['Iémen','YE','Iémen|Iêmen|Jemen|YE|Yemen|Yémen|Ємен|Йемен|תימן|اليمن|เยเมน|イエメン|也門|也门|예멘'],['África do Sul','ZA',"Aforika Borwa|Africa de Sud|Afrika Borwa|Afrique du Sud|EMzantsi Afrika|Etelä-Afrikka|Güney Afrika|Nam Phi|South Africa|Sudafrica|Sudáfrica|Suid-Afrika|Sydafrika|Sør-Afrika|Südafrika|ZA|ZAF|Zuid-Afrika|iNingizimu Afrika|África do Sul|Південно-Африканська Республіка|Южно-Африканская Республика|דרום אפריקה|جنوب أفريقيا|แอฟร\u0e34กาใต\u0e49|南アフリカ|南非|남아프리카"],['Zâmbia','ZM',"Sambia|ZM|Zambia|Zambie|Zambiya|Zâmbia|Замбия|Замбія|זמביה|زامبيا|แซมเบ\u0e35ย|ザンビア|尚比亞|赞比亚|잠비아"]]),v2239IndependentPreflight,v23ArticleDraftContext,v2239OptionalRead,v2238TalkIndentPlan,v2238TalkIndentProof,v2237BlockquoteEnd,v2237ReferenceCallEdits,v2234CopyReferenceRead,v2233RetainedComponents,v223BiographyPlan,v223BiographyProof,v223ArchiveLocalPlan,v223ArchiveLocalProof,v223CaptionPlan,v223CaptionProof,v223ArchiveAddress,v223ArchiveInventory,v223ArchiveCitation,v223ArchiveCandidates,v223ArchiveRun,v223ArchiveApply,v223ArchiveUndo,v223MountArchive,v222CategoryProducerGuard:v222CategoryProducerGuard,v222CategoryProducerReferenceUrls:v222CategoryProducerReferenceUrls,v222CategoryProducerValues:v222CategoryProducerValues,v222CategoryProducerPage:v222CategoryProducerPage,v222CategoryProducerBody:v222CategoryProducerBody,v222CategoryProducerDefinitionView:v222CategoryProducerDefinitionView,v222CategoryProducerCriterionTopics:v222CategoryProducerCriterionTopics,v222CategoryProducerCriterion:v222CategoryProducerCriterion,v222CategoryProducerRead:v222CategoryProducerRead,v222CategoryProducerAnchors:v222CategoryProducerAnchors,v222CategoryProducerNativeState:v222CategoryProducerNativeState,v222CategoryProducerSubjectIdentity:v222CategoryProducerSubjectIdentity,v222CategoryProducerContradictions:v222CategoryProducerContradictions,v222PrepareCategoryEvidence:v222PrepareCategoryEvidence,v222Scope:v222Scope,v222Fields:v222Fields,v2222PreviousOwnerEditsPlan:v2222PreviousOwnerEditsPlan,v222EditsPlan:v222EditsPlan,v222PlanProof:v222PlanProof,v222Protected:v222Protected,v222CitationRoles:v222CitationRoles,v222CitationKeyTarget:v222CitationKeyTarget,v222CitationRepairTarget:v222CitationRepairTarget,v222CitationUnique:v222CitationUnique,v222CitationTargetAccepted:v222CitationTargetAccepted,v222CitationDateLiteral:v222CitationDateLiteral,v222CitationURLLiteral:v222CitationURLLiteral,v222CitationPageLocator:v222CitationPageLocator,v222CitationStateIntent:v222CitationStateIntent,v222OpaqueCitationHeaderPlan:v222OpaqueCitationHeaderPlan,v222OpaqueCitationHeaderProof:v222OpaqueCitationHeaderProof,v222OpaqueCitationHeaderProjection:v222OpaqueCitationHeaderProjection,v222CitationBareAutonameCertificate:v222CitationBareAutonameCertificate,v222CitationLanguageDateBinding:v222CitationLanguageDateBinding,v222CitationValue:v222CitationValue,v222CitationsPlan:v222CitationsPlan,v222CitationsProof:v222CitationsProof,v222AuditOptionsSnapshot:v222AuditOptionsSnapshot,v222AuditPolicyKey:v222AuditPolicyKey,v222WithOriginalAuditContext:v222WithOriginalAuditContext,v222AuditProjectionResult:v222AuditProjectionResult,v222OriginalReferenceBindingGuard:v222OriginalReferenceBindingGuard,v222CoreStages:v222CoreStages,v222CorePrefix:v222CorePrefix,v222CoreProjection:v222CoreProjection,v222RetainedAdjustments:v222RetainedAdjustments,v222Catalog:v222Catalog,v222InferenceEmpty:v222InferenceEmpty,v222InferenceTitle:v222InferenceTitle,v222InferenceScope:v222InferenceScope,v222InferenceView:v222InferenceView,v222InferenceTop:v222InferenceTop,v222InferenceCategories:v222InferenceCategories,v222InferenceOpening:v222InferenceOpening,v222InferenceSubjectConflict:v222InferenceSubjectConflict,v222InferenceFooterPoint:v222InferenceFooterPoint,v222InferenceCountryCovered:v222InferenceCountryCovered,v222InferenceHasLink:v222InferenceHasLink,v222InferencePortalIdentity:v222InferencePortalIdentity,v222InferencePortalAvailable:v222InferencePortalAvailable,v222InferencePortalRequests:v222InferencePortalRequests,v222InferencePortalEdits:v222InferencePortalEdits,v222CategoryContractData:v222CategoryContractData,v222CategoryAutomaticTargets:v222CategoryAutomaticTargets,v222CategoryContracts:v222CategoryContracts,v222InferenceReferenceUrls:v222InferenceReferenceUrls,v222InferenceExactReference:v222InferenceExactReference,v222CategoryContextValid:v222CategoryContextValid,v222InferenceActiveAnchor:v222InferenceActiveAnchor,v222CategoryScientificAnchor:v222CategoryScientificAnchor,v222CategoryBirthAnchor:v222CategoryBirthAnchor,v222CategoryEvidenceValid:v222CategoryEvidenceValid,v222InferenceCategoryEdits:v222InferenceCategoryEdits,v222InferencePlan:v222InferencePlan,v222InferenceProof:v222InferenceProof,v222FlagKey:v222FlagKey,v222FlagCivilian:v222FlagCivilian,v222FlagPlan:v222FlagPlan,v222FlagProof:v222FlagProof,v222InfoboxSizeMigration:v222InfoboxSizeMigration,v222InfoboxPlan:v222InfoboxPlan,v222InfoboxProof:v222InfoboxProof,v222MagicIdentity:v222MagicIdentity,v222MagicEnglishHeader:v222MagicEnglishHeader,v222NativeMagicRow:v222NativeMagicRow,v222NativeLinkNodes:v222NativeLinkNodes,v222NativeNamespacePrefix:v222NativeNamespacePrefix,v222NativeImageOption:v222NativeImageOption,v222NativeSyntaxPlan:v222NativeSyntaxPlan,v222NativeSyntaxProof:v222NativeSyntaxProof,v222ReferenceScope:v222ReferenceScope,v222ReferenceOutside:v222ReferenceOutside,v222ReferenceEdits:v222ReferenceEdits,v222ReferenceHeadingFreeCorrelatos:v222ReferenceHeadingFreeCorrelatos,v222ReferenceManualOwner:v222ReferenceManualOwner,v222ReferenceAttributeFields:v222ReferenceAttributeFields,v222ReferenceAttributeEdits:v222ReferenceAttributeEdits,v222ReferenceKnownProducers:v222ReferenceKnownProducers,v222ReferenceOrphanEdits:v222ReferenceOrphanEdits,v222ReferenceComparableBody:v222ReferenceComparableBody,v222ReferenceOuterWhitespaceEdits:v222ReferenceOuterWhitespaceEdits,v222ReferenceHeading:v222ReferenceHeading,v222ReferenceCollectorRows:v222ReferenceCollectorRows,v222ReferenceCollectorContract:v222ReferenceCollectorContract,v222ReferenceCollectorEdits:v222ReferenceCollectorEdits,v222ReferenceSpacingEdits:v222ReferenceSpacingEdits,v222ReferenceShortCallEdits:v222ReferenceShortCallEdits,v222ReferenceProseSpacingEdits:v222ReferenceProseSpacingEdits,v222ReferenceSubplan:v222ReferenceSubplan,v222ReferenceSubproof:v222ReferenceSubproof,v222ReferenceAttributesPlan:v222ReferenceAttributesPlan,v222ReferenceAttributesProof:v222ReferenceAttributesProof,v222ReferenceDedupPlan:v222ReferenceDedupPlan,v222ReferenceDedupProof:v222ReferenceDedupProof,v222ReferenceOrphansPlan:v222ReferenceOrphansPlan,v222ReferenceOrphansProof:v222ReferenceOrphansProof,v222ReferenceCollectorsPlan:v222ReferenceCollectorsPlan,v222ReferenceCollectorsProof:v222ReferenceCollectorsProof,v222ReferenceCollectorSpacingPlan:v222ReferenceCollectorSpacingPlan,v222ReferenceCollectorSpacingProof:v222ReferenceCollectorSpacingProof,v222ReferenceShortGapPlan:v222ReferenceShortGapPlan,v222ReferenceShortGapProof:v222ReferenceShortGapProof,v222ReferenceProseSpacingPlan:v222ReferenceProseSpacingPlan,v222ReferenceProseSpacingProof:v222ReferenceProseSpacingProof,v222ReferencePlan:v222ReferencePlan,v222ReferenceProof:v222ReferenceProof,v222ReferenceBindingSites:v222ReferenceBindingSites,v222ReferenceBindingRead:v222ReferenceBindingRead,v222ReferenceBindingVariants:v222ReferenceBindingVariants,v222ReferenceBindingFallback:v222ReferenceBindingFallback,v222ReferenceBindingFallbackProof:v222ReferenceBindingFallbackProof,v222RawNamedDefinitionAudit:v222RawNamedDefinitionAudit,v222StructureScope:v222StructureScope,v222StructureContext:v222StructureContext,v222StructurePlainOwner:v222StructurePlainOwner,v222StructureEdit:v222StructureEdit,v222StructureCategoryEdits:v222StructureCategoryEdits,v222StructureEmptyBulletEdits:v222StructureEmptyBulletEdits,v222StructureListBreakEdits:v222StructureListBreakEdits,v222StructureFullwidthImageEdits:v222StructureFullwidthImageEdits,v222StructureHtmlCloseEdits:v222StructureHtmlCloseEdits,v222StructureUrlValue:v222StructureUrlValue,v222StructureProtocolEdits:v222StructureProtocolEdits,v222StructureYouTubeEdits:v222StructureYouTubeEdits,v222StructureIsbnValid:v222StructureIsbnValid,v222StructureCopiedIsbnEdits:v222StructureCopiedIsbnEdits,v222StructureHtmlHeadingEdits:v222StructureHtmlHeadingEdits,v222StructurePercentTarget:v222StructurePercentTarget,v222StructurePercentLinkEdits:v222StructurePercentLinkEdits,v222StructureTemplatePrefixEdits:v222StructureTemplatePrefixEdits,v222StructureHeadingAliasEdits:v222StructureHeadingAliasEdits,v222StructureSimpleListBlock:v222StructureSimpleListBlock,v222StructureBlankListEdits:v222StructureBlankListEdits,v222StructureSubplan:v222StructureSubplan,v222StructureSubproof:v222StructureSubproof,v222StructureTemplatePrefixPlan:v222StructureTemplatePrefixPlan,v222StructureTemplatePrefixProof:v222StructureTemplatePrefixProof,v222StructureHtmlClosuresPlan:v222StructureHtmlClosuresPlan,v222StructureHtmlClosuresProof:v222StructureHtmlClosuresProof,v222StructureHtmlHeadingsPlan:v222StructureHtmlHeadingsPlan,v222StructureHtmlHeadingsProof:v222StructureHtmlHeadingsProof,v222StructureHeadingAliasesPlan:v222StructureHeadingAliasesPlan,v222StructureHeadingAliasesProof:v222StructureHeadingAliasesProof,v222StructureGalleryBulletPlan:v222StructureGalleryBulletPlan,v222StructureGalleryBulletProof:v222StructureGalleryBulletProof,v222StructureListBreaksPlan:v222StructureListBreaksPlan,v222StructureListBreaksProof:v222StructureListBreaksProof,v222StructureBlankListGapsPlan:v222StructureBlankListGapsPlan,v222StructureBlankListGapsProof:v222StructureBlankListGapsProof,v222StructureImageDimensionsPlan:v222StructureImageDimensionsPlan,v222StructureImageDimensionsProof:v222StructureImageDimensionsProof,v222StructureUrlProtocolPlan:v222StructureUrlProtocolPlan,v222StructureUrlProtocolProof:v222StructureUrlProtocolProof,v222StructurePercentLinksPlan:v222StructurePercentLinksPlan,v222StructurePercentLinksProof:v222StructurePercentLinksProof,v222StructureYouTubePlan:v222StructureYouTubePlan,v222StructureYouTubeProof:v222StructureYouTubeProof,v222StructureCopiedIsbnPlan:v222StructureCopiedIsbnPlan,v222StructureCopiedIsbnProof:v222StructureCopiedIsbnProof,v222StructureCategoriesPlan:v222StructureCategoriesPlan,v222StructureCategoriesProof:v222StructureCategoriesProof,v222StructurePlan:v222StructurePlan,v222StructureProof:v222StructureProof,v222TalkFooterScope:v222TalkFooterScope,v222TalkMetadataKind:v222TalkMetadataKind,v222TalkUnknownQualityEdits:v222TalkUnknownQualityEdits,v222TalkHeaderNodes:v222TalkHeaderNodes,v222TalkOrderEdits:v222TalkOrderEdits,v222FooterAuthority:v222FooterAuthority,v222FooterNodes:v222FooterNodes,v222FooterAuthorityEdits:v222FooterAuthorityEdits,v222FooterTailSafe:v222FooterTailSafe,v222FooterOrderEdits:v222FooterOrderEdits,v222FooterDuplicateAuthorityEdits:v222FooterDuplicateAuthorityEdits,v222FooterSisterEdits:v222FooterSisterEdits,v222FooterEmptyExternalHeadingEdits:v222FooterEmptyExternalHeadingEdits,v222TalkFooterPlan:v222TalkFooterPlan,v222TalkFooterProof:v222TalkFooterProof,v2222PreviousOwnerCitationEditsPlan:v2222PreviousOwnerCitationEditsPlan,v2221CitationEditsPlan:v2221CitationEditsPlan,v2221CitationPreferredKey:v2221CitationPreferredKey,v2221CitationRepairKey:v2221CitationRepairKey,v2221CitationFieldsPlan:v2221CitationFieldsPlan,v2221CitationFieldsProof:v2221CitationFieldsProof,v2221ISBNValid:v2221ISBNValid,v2221ISSNValid:v2221ISSNValid,v2221CitationAccessReader:v2221CitationAccessReader,v2221CitationLanguageList:v2221CitationLanguageList,v2221CitationURLUnwrap:v2221CitationURLUnwrap,v2221CitationLiteralValue:v2221CitationLiteralValue,v2221CitationValuesPlan:v2221CitationValuesPlan,v2221CitationValuesProof:v2221CitationValuesProof,v2221CitationLanguagesPlan:v2221CitationLanguagesPlan,v2221CitationLanguagesProof:v2221CitationLanguagesProof,v2221CitationRoleAt:v2221CitationRoleAt,v2221CitationStructuredFieldsPlan:v2221CitationStructuredFieldsPlan,v2221CitationStructuredFieldsProof:v2221CitationStructuredFieldsProof,v2221CitationHeaderEquivalent:v2221CitationHeaderEquivalent,v2221CitationHeadersPlan:v2221CitationHeadersPlan,v2221CitationHeadersProof:v2221CitationHeadersProof,v2221CitationEmptyCallsPlan:v2221CitationEmptyCallsPlan,v2221CitationEmptyCallsProof:v2221CitationEmptyCallsProof,v2221NativeTagIntent:v2221NativeTagIntent,v2221FileNameQuoteEnd:v2221FileNameQuoteEnd,v2221ClosingProseQuote:v2221ClosingProseQuote,v2221FocusedScope:v2221FocusedScope,v2221FocusedOwner:v2221FocusedOwner,v2221FocusedNodes:v2221FocusedNodes,v2221FocusedInfoboxSpacingValue:v2221FocusedInfoboxSpacingValue,v2221FocusedValueView:v2221FocusedValueView,v2221FocusedInfoboxFormat:v2221FocusedInfoboxFormat,v2221FocusedBiographyConflict:v2221FocusedBiographyConflict,v2221FocusedAlbumConflict:v2221FocusedAlbumConflict,v2221FocusedPersonOwner:v2221FocusedPersonOwner,v2221FocusedOccupation:v2221FocusedOccupation,v2221FocusedImdbRetained:v2221FocusedImdbRetained,v2221FocusedInfoboxTransform:v2221FocusedInfoboxTransform,v2221FocusedInfoboxPlan:v2221FocusedInfoboxPlan,v2221FocusedInfoboxProof:v2221FocusedInfoboxProof,v2221FocusedPortalCandidates:v2221FocusedPortalCandidates,v2221FocusedPortalRequests:v2221FocusedPortalRequests,v2221FocusedPortalsPlan:v2221FocusedPortalsPlan,v2221FocusedPortalsProof:v2221FocusedPortalsProof,v2221FocusedReferenceRedirect:v2221FocusedReferenceRedirect,v2221FocusedBranchTruth:v2221FocusedBranchTruth,v2221FocusedReferenceKeyParity:v2221FocusedReferenceKeyParity,v2221FocusedReferenceConsumer:v2221FocusedReferenceConsumer,v2221FocusedCaptionKeyRepair:v2221FocusedCaptionKeyRepair,v2221FocusedNativeMapping:v2221FocusedNativeMapping,v2221FocusedReferenceActivation:v2221FocusedReferenceActivation,v2222PreviousFocusedActivatedReferenceAllows:v2222PreviousFocusedActivatedReferenceAllows,v2221FocusedActivatedReferenceAllows:v2221FocusedActivatedReferenceAllows,v2221FocusedReferencePrerequisitePlan:v2221FocusedReferencePrerequisitePlan,v2221FocusedReferencePrerequisiteProof:v2221FocusedReferencePrerequisiteProof,v2221FocusedBiographyInventorySource:v2221FocusedBiographyInventorySource,v2221DescriptionPrefixPlan:v2221DescriptionPrefixPlan,v2221DescriptionPrefixProof:v2221DescriptionPrefixProof,v2221ApprovedObsoleteRemovalPlan:v2221ApprovedObsoleteRemovalPlan,v2221ApprovedObsoleteRemovalProof:v2221ApprovedObsoleteRemovalProof,v2221FocusedPortalMaskCoherent:v2221FocusedPortalMaskCoherent,v2221InfoboxPipelineCatalog:v2221InfoboxPipelineCatalog,v2221InfoboxPipelineNodes:v2221InfoboxPipelineNodes,v2221InfoboxPipelineHeaders:v2221InfoboxPipelineHeaders,v2221InfoboxPipelineContext:v2221InfoboxPipelineContext,v2221InfoboxGoverned:v2221InfoboxGoverned,v2221InfoboxPipelinePlan:v2221InfoboxPipelinePlan,v2221InfoboxPipelineProof:v2221InfoboxPipelineProof,v2221InfoboxNetworkDeadline:v2221InfoboxNetworkDeadline,v2221InfoboxDigest:v2221InfoboxDigest,v2221InfoboxReadData:v2221InfoboxReadData,v2221PrepareInfoboxEvidence:v2221PrepareInfoboxEvidence,v2221InfoboxManifestValidate:v2221InfoboxManifestValidate,v2221InfoboxPreflightShard:v2221InfoboxPreflightShard,v2221InfoboxPreflightFetch:v2221InfoboxPreflightFetch,v2221InfoboxPreflight:v2221InfoboxPreflight,v2221InfoboxTrim:v2221InfoboxTrim,v2221InfoboxOwn:v2221InfoboxOwn,v2221InfoboxClone:v2221InfoboxClone,v2221InfoboxCanonical:v2221InfoboxCanonical,v2221InfoboxTitle:v2221InfoboxTitle,v2221InfoboxTagAt:v2221InfoboxTagAt,v2221InfoboxExtensionEnd:v2221InfoboxExtensionEnd,v2221InfoboxRead:v2221InfoboxRead,v2221InfoboxPin:v2221InfoboxPin,v2221InfoboxSamePin:v2221InfoboxSamePin,v2221InfoboxReaderComplete:v2221InfoboxReaderComplete,v2221InfoboxRole:v2221InfoboxRole,v2221InfoboxForeignEvidence:v2221InfoboxForeignEvidence,v2221InfoboxInputEvidence:v2221InfoboxInputEvidence,v2221InfoboxRecordErrors:v2221InfoboxRecordErrors,v2221InfoboxCatalogValidate:v2221InfoboxCatalogValidate,v2221InfoboxFreeze:v2221InfoboxFreeze,v2221InfoboxRegistryPrepare:v2221InfoboxRegistryPrepare,v2221InfoboxResolveNative:v2221InfoboxResolveNative,v2221InfoboxResolve:v2221InfoboxResolve,v2221InfoboxValue:v2221InfoboxValue,v2221InfoboxCompoundValue:v2221InfoboxCompoundValue,v2221InfoboxLiteralNonempty:v2221InfoboxLiteralNonempty,v2221InfoboxPreconditions:v2221InfoboxPreconditions,v2221InfoboxCandidate:v2221InfoboxCandidate,v2221InfoboxMigrate:v2221InfoboxMigrate,v2221InfoboxProof:v2221InfoboxProof,v2221LayoutScope:v2221LayoutScope,v2221LayoutNewline:v2221LayoutNewline,v2221LayoutCloneContextState:v2221LayoutCloneContextState,v2221LayoutTrimReadCache:v2221LayoutTrimReadCache,v2221LayoutContext:v2221LayoutContext,v2221LayoutOutside:v2221LayoutOutside,v2221LayoutReadCacheStatus:v2221LayoutReadCacheStatus,v2221LayoutHeader:v2221LayoutHeader,v2221LayoutNamed:v2221LayoutNamed,v2221LayoutFields:v2221LayoutFields,v2221LayoutEdit:v2221LayoutEdit,v2221LayoutWholeLine:v2221LayoutWholeLine,v2221LayoutLoose:v2221LayoutLoose,v2221LayoutRemove:v2221LayoutRemove,v2221LayoutSections:v2221LayoutSections,v2221LayoutList:v2221LayoutList,v2221LayoutListPartition:v2221LayoutListPartition,v2221LayoutHeadingList:v2221LayoutHeadingList,v2221LayoutSeeAlsoGaps:v2221LayoutSeeAlsoGaps,v2221LayoutResourceColumn:v2221LayoutResourceColumn,v2221LayoutColumnsBody:v2221LayoutColumnsBody,v2221LayoutProseColumns:v2221LayoutProseColumns,v2221LayoutColumnsEdits:v2221LayoutColumnsEdits,v2221LayoutHeadingColumns:v2221LayoutHeadingColumns,v2221LayoutSister:v2221LayoutSister,v2221LayoutMovableSister:v2221LayoutMovableSister,v2221LayoutSisterCrossingKnown:v2221LayoutSisterCrossingKnown,v2221LayoutValidPortugueseAuthority:v2221LayoutValidPortugueseAuthority,v2221LayoutAuthorityCall:v2221LayoutAuthorityCall,v2221LayoutFooterKind:v2221LayoutFooterKind,v2221LayoutPortalPresence:v2221LayoutPortalPresence,v2221LayoutPortalFooter:v2221LayoutPortalFooter,v2221LayoutBibliographyEdits:v2221LayoutBibliographyEdits,v2221LayoutSisterEdits:v2221LayoutSisterEdits,v2221LayoutUnprovedCategory:v2221LayoutUnprovedCategory,v2221LayoutAuthorityTaxonGap:v2221LayoutAuthorityTaxonGap,v2221LayoutPortalEdits:v2221LayoutPortalEdits,v2221LayoutAuthorityEdits:v2221LayoutAuthorityEdits,v2221LayoutStubEdits:v2221LayoutStubEdits,v2221LayoutProfile:v2221LayoutProfile,v2221LayoutCategoryItems:v2221LayoutCategoryItems,v2221LayoutSort:v2221LayoutSort,v2221LayoutGeneralCoord:v2221LayoutGeneralCoord,v2221LayoutCategoryGapEdits:v2221LayoutCategoryGapEdits,v2221LayoutFooterEdits:v2221LayoutFooterEdits,v2221LayoutWhitespaceEdits:v2221LayoutWhitespaceEdits,v2221LayoutTalkKind:v2221LayoutTalkKind,v2221LayoutTalkProject:v2221LayoutTalkProject,v2221LayoutTalkProjectText:v2221LayoutTalkProjectText,v2221LayoutTalkTranslation:v2221LayoutTalkTranslation,v2221LayoutTalkEdits:v2221LayoutTalkEdits,v2221LayoutSubplan:v2221LayoutSubplan,v2221LayoutSubproof:v2221LayoutSubproof,v24FiniteStructurePlan,v24FiniteStructureProof,v2221LayoutPlan:v2221LayoutPlan,v2221LayoutProof:v2221LayoutProof,v2221LayoutColumnsPlan:v2221LayoutColumnsPlan,v2221LayoutColumnsProof:v2221LayoutColumnsProof,v2221LayoutBibliographyPlan:v2221LayoutBibliographyPlan,v2221LayoutBibliographyProof:v2221LayoutBibliographyProof,v2221LayoutSistersPlan:v2221LayoutSistersPlan,v2221LayoutSistersProof:v2221LayoutSistersProof,v2221LayoutPortalsPlan:v2221LayoutPortalsPlan,v2221LayoutPortalsProof:v2221LayoutPortalsProof,v2221LayoutAuthorityPlan:v2221LayoutAuthorityPlan,v2221LayoutAuthorityProof:v2221LayoutAuthorityProof,v2221LayoutStubsPlan:v2221LayoutStubsPlan,v2221LayoutStubsProof:v2221LayoutStubsProof,v2221LayoutFooterPlan:v2221LayoutFooterPlan,v2221LayoutFooterProof:v2221LayoutFooterProof,v2221LayoutWhitespacePlan:v2221LayoutWhitespacePlan,v2221LayoutWhitespaceProof:v2221LayoutWhitespaceProof,v2221LayoutTalkPlan:v2221LayoutTalkPlan,v2221LayoutTalkProof:v2221LayoutTalkProof,v2221CitationEmptyPartsPrerequisitePlan:v2221CitationEmptyPartsPrerequisitePlan,v2221CitationEmptyPartsPrerequisiteProof:v2221CitationEmptyPartsPrerequisiteProof,v2221CitationMonthYearPrerequisitePlan:v2221CitationMonthYearPrerequisitePlan,v2221CitationMonthYearPrerequisiteProof:v2221CitationMonthYearPrerequisiteProof,v2221CitationTypedTargetAllowed:v2221CitationTypedTargetAllowed,v2221CitationLiteralBankContext:v2221CitationLiteralBankContext,v2221CitationLiteralBankCall:v2221CitationLiteralBankCall,v2221CitationTypedPlan:v2221CitationTypedPlan,v2221CitationTypedProof:v2221CitationTypedProof,v2221CitationTypedAnchorBinding:v2221CitationTypedAnchorBinding,v2221CitationTypedRetentionAlternatives:v2221CitationTypedRetentionAlternatives,v2221ReferenceScope:v2221ReferenceScope,v2221ReferenceIdentity:v2221ReferenceIdentity,v2221ReferenceKey:v2221ReferenceKey,v2221ReferenceOutside:v2221ReferenceOutside,v2221ReferenceAttrs:v2221ReferenceAttrs,v2221ReferenceAttributeEdits:v2221ReferenceAttributeEdits,v2221ReferenceBank:v2221ReferenceBank,v2221ReferenceDescriptor:v2221ReferenceDescriptor,v2221ReferenceNativeRow:v2221ReferenceNativeRow,v2221ReferenceInnerCollector:v2221ReferenceInnerCollector,v2221ReferenceRows:v2221ReferenceRows,v2221ReferenceBankAliasEdits:v2221ReferenceBankAliasEdits,v2221ReferenceHeadingChain:v2221ReferenceHeadingChain,v2221ReferenceHeadingTargeted:v2221ReferenceHeadingTargeted,v2221ReferenceIsolationEdits:v2221ReferenceIsolationEdits,v2221ReferenceClosed:v2221ReferenceClosed,v2221ReferenceOpaqueConsumers:v2221ReferenceOpaqueConsumers,v2221ReferenceGroupEdits:v2221ReferenceGroupEdits,v2221ReferenceCustomOwner:v2221ReferenceCustomOwner,v2221ReferenceLegacyManualOwner:v2221ReferenceLegacyManualOwner,v2221ReferenceCollectorText:v2221ReferenceCollectorText,v2221ReferenceCombinable:v2221ReferenceCombinable,v2221ReferenceCollectorOperationCount:v2221ReferenceCollectorOperationCount,v2221ReferenceCollectorEdits:v2221ReferenceCollectorEdits,v2221ReferenceSpacingEdits:v2221ReferenceSpacingEdits,v2221ReferenceBodyKey:v2221ReferenceBodyKey,v2221ReferenceLegacyColumnValue:v2221ReferenceLegacyColumnValue,v2221ReferenceLegacyColumnsAllowed:v2221ReferenceLegacyColumnsAllowed,v2221ReferenceOffsiteURLCall:v2221ReferenceOffsiteURLCall,v2221ReferenceRekeyGraphView:v2221ReferenceRekeyGraphView,v2221ReferenceRekeyClosed:v2221ReferenceRekeyClosed,v2221ReferenceAliasProofAllows:v2221ReferenceAliasProofAllows,v2221ReferenceDefinitionEdits:v2221ReferenceDefinitionEdits,v2221ReferenceWellFormedOwners:v2221ReferenceWellFormedOwners,v2221ReferenceOwnerClosureEdits:v2221ReferenceOwnerClosureEdits,v2221ReferenceOrphanEdits:v2221ReferenceOrphanEdits,v2221ReferenceNamesEdits:v2221ReferenceNamesEdits,v2221ReferenceNumericNamesEdits:v2221ReferenceNumericNamesEdits,v2221ReferenceSyntaxEdits:v2221ReferenceSyntaxEdits,v2221ReferencePunctuationEdits:v2221ReferencePunctuationEdits,v2221ReferenceSubplan:v2221ReferenceSubplan,v2221ReferenceSubproof:v2221ReferenceSubproof,v2221ReferenceAttributesPlan:v2221ReferenceAttributesPlan,v2221ReferenceAttributesProof:v2221ReferenceAttributesProof,v2221ReferenceBankAliasPlan:v2221ReferenceBankAliasPlan,v2221ReferenceBankAliasProof:v2221ReferenceBankAliasProof,v2221ReferenceSyntaxPlan:v2221ReferenceSyntaxPlan,v2221ReferenceSyntaxProof:v2221ReferenceSyntaxProof,v2221ReferenceIsolationPlan:v2221ReferenceIsolationPlan,v2221ReferenceIsolationProof:v2221ReferenceIsolationProof,v2221ReferenceGroupsPlan:v2221ReferenceGroupsPlan,v2221ReferenceGroupsProof:v2221ReferenceGroupsProof,v2221ReferenceCollectorsPlan:v2221ReferenceCollectorsPlan,v2221ReferenceCollectorsProof:v2221ReferenceCollectorsProof,v2221ReferenceDefinitionsPlan:v2221ReferenceDefinitionsPlan,v2221ReferenceDefinitionsProof:v2221ReferenceDefinitionsProof,v2221ReferenceOrphansPlan:v2221ReferenceOrphansPlan,v2221ReferenceOrphansProof:v2221ReferenceOrphansProof,v2221ReferenceOwnerClosurePlan:v2221ReferenceOwnerClosurePlan,v2221ReferenceOwnerClosureProof:v2221ReferenceOwnerClosureProof,v2221ReferenceNamesPlan:v2221ReferenceNamesPlan,v2221ReferenceNamesProof:v2221ReferenceNamesProof,v2221ReferenceNumericNamesPlan:v2221ReferenceNumericNamesPlan,v2221ReferenceNumericNamesProof:v2221ReferenceNumericNamesProof,v2221ReferencePunctuationPlan:v2221ReferencePunctuationPlan,v2221ReferencePunctuationProof:v2221ReferencePunctuationProof,v2221ReferenceSpacingPlan:v2221ReferenceSpacingPlan,v2221ReferenceSpacingProof:v2221ReferenceSpacingProof,v2221ReferencePlan:v2221ReferencePlan,v2221ReferenceProof:v2221ReferenceProof,v2221PrepareTalkEvidence:v2221PrepareTalkEvidence,v2221TalkLeadingPortals:v2221TalkLeadingPortals,v2221TalkMarkerTopics:v2221TalkMarkerTopics,v2221TalkAdditionsPlan:v2221TalkAdditionsPlan,v2221TalkAdditionsProof:v2221TalkAdditionsProof,v2221ExistingObsoleteOwnerResult:v2221ExistingObsoleteOwnerResult,v2222CitationEndpointPair:v2222CitationEndpointPair,v2222CitationEndpointCount:v2222CitationEndpointCount,v2222CitationScope:v2222CitationScope,v2222CitationUnpairedRootQuote:v2222CitationUnpairedRootQuote,v2222CitationOpaqueQuoteView:v2222CitationOpaqueQuoteView,v2222CitationReferenceQuoteContext:v2222CitationReferenceQuoteContext,v2222CitationOwnerContext:v2222CitationOwnerContext,v2222CitationCoupledStateEdits:v2222CitationCoupledStateEdits,v2222CitationContext:v2222CitationContext,v2222CitationKey:v2222CitationKey,v2222CitationRolesForRepair:v2222CitationRolesForRepair,v2222CitationDateIdentity:v2222CitationDateIdentity,v2222CitationFieldsPlan:v2222CitationFieldsPlan,v2222CitationFieldsProof:v2222CitationFieldsProof,v2222CitationStatePlan:v2222CitationStatePlan,v2222CitationStateProof:v2222CitationStateProof,v2222CitationISSN:v2222CitationISSN,v2222CitationIdentifierTypography:v2222CitationIdentifierTypography,v2222CitationArxiv:v2222CitationArxiv,v2222CitationLiteralURL:v2222CitationLiteralURL,v2222CitationPageList:v2222CitationPageList,v2222CitationGoogleBooks:v2222CitationGoogleBooks,v2222CitationValue:v2222CitationValue,v2222CitationValuesPlan:v2222CitationValuesPlan,v2222CitationValuesProof:v2222CitationValuesProof,v2222CitationLanguagesPlan:v2222CitationLanguagesPlan,v2222CitationLanguagesProof:v2222CitationLanguagesProof,v2222CitationSingleRef:v2222CitationSingleRef,v2222CitationStructuredPlan:v2222CitationStructuredPlan,v2222CitationStructuredProof:v2222CitationStructuredProof,v2222CitationAPODDate:v2222CitationAPODDate,v2222CitationImport:v2222CitationImport,v2222CitationImportCount:v2222CitationImportCount,v2222CitationHeadersPlan:v2222CitationHeadersPlan,v2222CitationHeadersProof:v2222CitationHeadersProof,v2222CitationOwnerScope:v2222CitationOwnerScope,v2222CitationStateOwners:v2222CitationStateOwners,v2222CitationOpaqueField:v2222CitationOpaqueField,v2222CitationOpaqueTree:v2222CitationOpaqueTree,v2222CitationOwnerEdits:v2222CitationOwnerEdits,v2222CitationActualFieldsEquivalent:v2222CitationActualFieldsEquivalent,v2222CitationStateAdmission:v2222CitationStateAdmission,v2222CitationStateRetentionWitness:v2222CitationStateRetentionWitness,v2222CitationStateRetentionContext:v2222CitationStateRetentionContext,v2222CitationSourceInterfaceRead:v2222CitationSourceInterfaceRead,v2222CitationSourceInterfaceProof:v2222CitationSourceInterfaceProof,v2222CitationOriginalAuditFrame:v2222CitationOriginalAuditFrame,v2222NonWikitext:v2222NonWikitext,v2222ContextProtected:v2222ContextProtected,v2222ParserFunctionEdits:v2222ParserFunctionEdits,v2222NativeDateDelimiterEdits:v2222NativeDateDelimiterEdits,v2222ContextEdits:v2222ContextEdits,v2222ContextPlan:v2222ContextPlan,v2222ContextProof:v2222ContextProof,v2222HeadingNativeColourView:v2222HeadingNativeColourView,v2222CountHeadingRemainder:v2222CountHeadingRemainder,v2222CountOutside:v2222CountOutside,v2222CountReadContext:v2222CountReadContext,v2222CountReadFields:v2222CountReadFields,v2222CountCitationFields:v2222CountCitationFields,v2222CountNSRWSource:v2222CountNSRWSource,v2222CountNSRWImportPair:v2222CountNSRWImportPair,v2222CountOwnerKey:v2222CountOwnerKey,v2222CountOwnerFingerprints:v2222CountOwnerFingerprints,v2222CountIndependentOwners:v2222CountIndependentOwners,v2222CountCollectorFields:v2222CountCollectorFields,v2222CountAdjacentDuplicateProjection:v2222CountAdjacentDuplicateProjection,v2222CountMetadataFamily:v2222CountMetadataFamily,v2222CountStandalone:v2222CountStandalone,v2222CountRemovedLines:v2222CountRemovedLines,v2222CountFamilyKept:v2222CountFamilyKept,v2222CountMetadataFamilyProjection:v2222CountMetadataFamilyProjection,v2222CountListSections:v2222CountListSections,v2222CountLineMargins:v2222CountLineMargins,v2222CountPartition:v2222CountPartition,v2222CountLcs:v2222CountLcs,v2222CountMovedOwners:v2222CountMovedOwners,v2222FinalSourceCount:v2222FinalSourceCount,v2222CountTemplateFields:v2222CountTemplateFields,v2222FinalLexicalDiff:v2222FinalLexicalDiff,v2222CountColumnShells:v2222CountColumnShells,v2222CountColumnProjection:v2222CountColumnProjection,v2222CountReferencePunctuation:v2222CountReferencePunctuation,v2222CountReferenceKey:v2222CountReferenceKey,v2222CountCitationTailProjection:v2222CountCitationTailProjection,v2222CountBankBody:v2222CountBankBody,v2222CountReferenceBankShells:v2222CountReferenceBankShells,v2222CountReferenceBankProjection:v2222CountReferenceBankProjection,v2222CountReferenceBodyIdentities:v2222CountReferenceBodyIdentities,v2222CountReferenceBodyFrame:v2222CountReferenceBodyFrame,v2222CountReferenceBodyParts:v2222CountReferenceBodyParts,v2222CountReferenceBodyPair:v2222CountReferenceBodyPair,v2222CountReferenceBodiesProjection:v2222CountReferenceBodiesProjection,v2222CountDeadMarkerProjection:v2222CountDeadMarkerProjection,v2222CountReferenceHelperScope:v2222CountReferenceHelperScope,v2222CountReferenceFamilyEndpoints:v2222CountReferenceFamilyEndpoints,v2222CountReferenceFamilyBody:v2222CountReferenceFamilyBody,v2222CountReferenceRenameProjection:v2222CountReferenceRenameProjection,v2222CountReferenceFirstDefinitionProjection:v2222CountReferenceFirstDefinitionProjection,v2222CountReferenceFamiliesProjection:v2222CountReferenceFamiliesProjection,v2222CountReferenceNamesProjection:v2222CountReferenceNamesProjection,v2222CountAdjacentReferenceProjection:v2222CountAdjacentReferenceProjection,v2222CountReferenceReuseProjection:v2222CountReferenceReuseProjection,v2222CountISBNProjection:v2222CountISBNProjection,v2222InfoboxCountFields:v2222InfoboxCountFields,v2222InfoboxCountPrincipalPersonBox:v2222InfoboxCountPrincipalPersonBox,v2222InfoboxCountLeadReferenceBindings:v2222InfoboxCountLeadReferenceBindings,v2222InfoboxCountLeadProjection:v2222InfoboxCountLeadProjection,v2222InfoboxScope:v2222InfoboxScope,v2222InfoboxUnique:v2222InfoboxUnique,v2222InfoboxCanonicalOwner:v2222InfoboxCanonicalOwner,v2222InfoboxPin:v2222InfoboxPin,v2222InfoboxProgramView:v2222InfoboxProgramView,v2222InfoboxSafeValue:v2222InfoboxSafeValue,v2222InfoboxKnownProgram:v2222InfoboxKnownProgram,v2222InfoboxReadDate:v2222InfoboxReadDate,v2222InfoboxForeignValue:v2222InfoboxForeignValue,v2222InfoboxForeignCandidate:v2222InfoboxForeignCandidate,v2222InfoboxForeignPlan:v2222InfoboxForeignPlan,v2222InfoboxForeignFootball:v2222InfoboxForeignFootball,v2222InfoboxFormat:v2222InfoboxFormat,v2222InfoboxReferenceRenderers:v2222InfoboxReferenceRenderers,v2222InfoboxForeignReferenceGuard:v2222InfoboxForeignReferenceGuard,v2222InfoboxForeignStructuralGuard:v2222InfoboxForeignStructuralGuard,v2222InfoboxLegacyReferenceProof:v2222InfoboxLegacyReferenceProof,v2222InfoboxLegacyMapAllowed:v2222InfoboxLegacyMapAllowed,v2222InfoboxNativeCall:v2222InfoboxNativeCall,v2222InfoboxModuleSafe:v2222InfoboxModuleSafe,v2222InfoboxNativePlan:v2222InfoboxNativePlan,v2222InfoboxGenderPlan:v2222InfoboxGenderPlan,v2222InfoboxCareerCall:v2222InfoboxCareerCall,v2222InfoboxCareerPlan:v2222InfoboxCareerPlan,v2222InfoboxRunwayPlan:v2222InfoboxRunwayPlan,v2222InfoboxImdbPlan:v2222InfoboxImdbPlan,v2222InfoboxPlan:v2222InfoboxPlan,v2222InfoboxProof:v2222InfoboxProof,v2222LayoutCountSealedHtml:v2222LayoutCountSealedHtml,v2222LayoutCountOwnerAlias:v2222LayoutCountOwnerAlias,v2222LayoutCountOwnerContentFingerprints:v2222LayoutCountOwnerContentFingerprints,v2222LayoutCountFooterSection:v2222LayoutCountFooterSection,v2222LayoutCountColumnSectionIdentity:v2222LayoutCountColumnSectionIdentity,v2222LayoutCountWitnessedColumnsProjection:v2222LayoutCountWitnessedColumnsProjection,v2222LayoutCountSplitColumnsProjection:v2222LayoutCountSplitColumnsProjection,v2222LayoutCountLinks:v2222LayoutCountLinks,v2222LayoutCountTableScopes:v2222LayoutCountTableScopes,v2222LayoutCountProjection:v2222LayoutCountProjection,v2222LayoutCountExternalCloseProjection:v2222LayoutCountExternalCloseProjection,v2222LayoutCountContextSource:v2222LayoutCountContextSource,v2222LayoutCountBibliographyProjection:v2222LayoutCountBibliographyProjection,v2222LayoutCountInternalCloseProjection:v2222LayoutCountInternalCloseProjection,v2222LayoutCountImageIndentProjection:v2222LayoutCountImageIndentProjection,v2222LayoutCountTitleMetadata:v2222LayoutCountTitleMetadata,v2222LayoutCountFooterMetadata:v2222LayoutCountFooterMetadata,v2222FocusedStubRows:v2222FocusedStubRows,v2222CountryCovered:v2222CountryCovered,v2222CategoryAutomatic:v2222CategoryAutomatic,v2222CategoryCriterionTopics:v2222CategoryCriterionTopics,v2222PublicationDateAllowed:v2222PublicationDateAllowed,v2222PublicationSourceAllowed:v2222PublicationSourceAllowed,v2222CategoryPublicationProof:v2222CategoryPublicationProof,v2222CategoryPublicationValid:v2222CategoryPublicationValid,v2222Plan:v2222Plan,v2222PlanProof:v2222PlanProof,v2222CommentView:v2222CommentView,v2222LayoutLoose:v2222LayoutLoose,v2222LayoutStubEdits:v2222LayoutStubEdits,v2222LayoutPortalEdits:v2222LayoutPortalEdits,v2222LayoutSister:v2222LayoutSister,v2222LayoutMovableSister:v2222LayoutMovableSister,v2222LayoutInlineSisterEdits:v2222LayoutInlineSisterEdits,v2222LayoutSisterCrossingKnown:v2222LayoutSisterCrossingKnown,v2222LayoutCompositeEdits:v2222LayoutCompositeEdits,v2222LayoutHeadingEdits:v2222LayoutHeadingEdits,v2222LayoutEdits:v2222LayoutEdits,v2222LayoutPlan:v2222LayoutPlan,v2222LayoutProof:v2222LayoutProof,v2222LayoutComponentPlan:v2222LayoutComponentPlan,v2222LayoutHeadingPlan:v2222LayoutHeadingPlan,v2222LayoutHeadingProof:v2222LayoutHeadingProof,v2222LayoutInlinePlan:v2222LayoutInlinePlan,v2222LayoutInlineProof:v2222LayoutInlineProof,v2222LayoutCompositePlan:v2222LayoutCompositePlan,v2222LayoutCompositeProof:v2222LayoutCompositeProof,v2222SpellingSubjectNames:v2222SpellingSubjectNames,v2222SpellingMetalinguisticSpans:v2222SpellingMetalinguisticSpans,v2222ProseEdits:v2222ProseEdits,v2222ProsePlan:v2222ProsePlan,v2222ProseProof:v2222ProseProof,v2222ReferenceLiteralBotMetadata:v2222ReferenceLiteralBotMetadata,v2222ReferenceDeadLinkRetentionContext:v2222ReferenceDeadLinkRetentionContext,v2222CitationRetentionContext:v2222CitationRetentionContext,v2222ReferenceDeadLinkLegacyEdits:v2222ReferenceDeadLinkLegacyEdits,v2222PreviousReferenceInfoboxActivation:v2222PreviousReferenceInfoboxActivation,v2222ReferenceInfoboxAllows:v2222ReferenceInfoboxAllows,v2222ReferenceInfoboxPlan:v2222ReferenceInfoboxPlan,v2222ReferenceInfoboxProof:v2222ReferenceInfoboxProof,v2222ReferenceLegacyBioActivation:v2222ReferenceLegacyBioActivation,v2222ReferenceInfoboxActivation:v2222ReferenceInfoboxActivation,v2222ReferenceLinkPrerequisitePlan:v2222ReferenceLinkPrerequisitePlan,v2222ReferenceLinkPrerequisiteProof:v2222ReferenceLinkPrerequisiteProof,v2222ReferenceSyntaxPlan:v2222ReferenceSyntaxPlan,v2222ReferenceSyntaxProof:v2222ReferenceSyntaxProof,v2222ReferenceCollectorPlan:v2222ReferenceCollectorPlan,v2222ReferenceCollectorProof:v2222ReferenceCollectorProof,v2222ReferenceDeadLinkPlan:v2222ReferenceDeadLinkPlan,v2222ReferenceDeadLinkProof:v2222ReferenceDeadLinkProof,v2222ReferenceBiblePlan:v2222ReferenceBiblePlan,v2222ReferenceBibleProof:v2222ReferenceBibleProof,v2222TalkFamily:v2222TalkFamily,v2222TalkProjectOwner:v2222TalkProjectOwner,v2222TalkProjectDisplayName:v2222TalkProjectDisplayName,v2222TalkUncollectedProjectOwner:v2222TalkUncollectedProjectOwner,v2222TalkArticleHeaderEdits:v2222TalkArticleHeaderEdits,v2222TalkArticleHeaderPlan:v2222TalkArticleHeaderPlan,v2222TalkArticleHeaderProof:v2222TalkArticleHeaderProof,v2222TalkLoose:v2222TalkLoose,v2222TalkParts:v2222TalkParts,v2222TalkOldReviewDate:v2222TalkOldReviewDate,v2222TalkProjectPrerequisite:v2222TalkProjectPrerequisite,v2222TalkRevision:v2222TalkRevision,v2222TalkLegacyProject:v2222TalkLegacyProject,v2222TalkTranslation:v2222TalkTranslation,v2222TalkEdits:v2222TalkEdits,v2222TalkPlan:v2222TalkPlan,v2222TalkProof:v2222TalkProof,v2222TalkSummaryState:v2222TalkSummaryState,v2222DiscussionSummary:v2222DiscussionSummary,v2222JournalLeaves:v2222JournalLeaves,v2222RememberOperations:v2222RememberOperations,v2222JournalCount:v2222JournalCount,v2222CountTalkState:v2222CountTalkState,v2222CountTalkProjection:v2222CountTalkProjection,v2222CountTalkLcs:v2222CountTalkLcs,v2222CountTalkTranslationIdentity:v2222CountTalkTranslationIdentity,v2222CountTalkFields:v2222CountTalkFields,v2222CountTalkMergeProjects:v2222CountTalkMergeProjects,v2222TalkEndpointCount:v2222TalkEndpointCount,v2222AtomicJournalCount:v2222AtomicJournalCount,v2222RetainedMetadata:v2222RetainedMetadata,v2222FinalCountJob:v2222FinalCountJob,v2222EndpointCount:v2222EndpointCount};return Vr}};root.RevisaWikiRulesV222=e;if(typeof module==='object'&&module.exports)module.exports=e})(typeof window==='undefined'?globalThis:window);
