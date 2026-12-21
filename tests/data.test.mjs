import {test} from 'node:test'
import assert from 'node:assert/strict'
import {estimate,makeBrief,briefText,services} from '../src/data.js'
test('project and monthly pricing are separate',()=>assert.deepEqual(estimate(['web','care','store','apps']),{oneTime:500,monthly:200,custom:1}))
test('duplicate ids do not double charge',()=>assert.deepEqual(estimate(['web','web','unknown']),{oneTime:500,monthly:0,custom:0}))
test('brief uses only selected service names and valid totals',()=>{const b=makeBrief({name:' Test ',business:' Studio ',email:' test@site.com ',goal:' Build a store ',timeline:'Flexible'},['commerce','care'],1700000000000);assert.equal(b.name,'Test');assert.deepEqual(b.services,['E-commerce','Website maintenance']);assert.equal(b.estimate.custom,1);assert.match(briefText(b),/not a proposal or invoice/);assert.match(briefText(b),/Custom work requires a quote/)})
test('service IDs are unique',()=>assert.equal(new Set(services.map(s=>s.id)).size,services.length))
