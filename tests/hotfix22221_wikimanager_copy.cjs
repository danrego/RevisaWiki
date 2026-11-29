'use strict';
// Only the current release identity changes; actual clipboard/button assertions are reused.
const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto'),assert=require('node:assert/strict'),Module=require('node:module');
const file=path.resolve(__dirname,'v2222/browser_wikimanager_copy.cjs'),source=fs.readFileSync(file,'utf8');
assert.equal(crypto.createHash('sha256').update(source).digest('hex'),'35c6684b505cb020bb16c97920a328971eeeb9ce406bcef4522c84d18647ac63');
const loaded=new Module(file,module);loaded.filename=file;loaded.paths=Module._nodeModulePaths(path.dirname(file));loaded._compile(source.replaceAll("'2.22.2'","'2.22.2.1'"),file);
