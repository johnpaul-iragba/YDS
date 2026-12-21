import {test} from 'node:test'
import assert from 'node:assert/strict'
import {readFile,access} from 'node:fs/promises'
import {resolve} from 'node:path'
const projects=JSON.parse(await readFile(new URL('../src/projects.json',import.meta.url),'utf8'))
test('portfolio entries have unique URL-safe slugs and display metadata',()=>{assert.equal(projects.length,new Set(projects.map(p=>p.id)).size);for(const p of projects){assert.match(p.id,/^[a-z0-9][a-z0-9-]*$/);for(const k of ['name','category','status','summary','description','goal','solution','role'])assert(p[k],p.id+' missing '+k);if(p.url)assert.equal(new URL(p.url).protocol,'https:')}})
test('every portfolio image points to a shipped asset',async()=>{for(const p of projects)if(p.image){assert.match(p.image,/^\/images\/[A-Za-z0-9_.-]+$/);await access(resolve('public',p.image.slice(1)))}})
test('projects without screenshots specify a preview visual',()=>{for(const p of projects.filter(p=>!p.image))assert(p.visual,p.id+' missing preview visual')})
