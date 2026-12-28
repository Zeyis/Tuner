import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
const script=readFileSync(new URL('../index.html',import.meta.url),'utf8')
const section=(a,b)=>script.slice(script.indexOf(a),script.indexOf(b,script.indexOf(a)))
function engine(fetch){
 const nodes={songs:{replaceChildren(){this.results=[]}},message:{}}
 const library=[['Nutshell','Alice in Chains',1]]
 return new Function('nodes','fetch','$','library','entry',[
  section('const norm=', 'try{current='),
  section('function appleCover','function artwork'),
  section('const clean=s=>','function list()'),
  section('let meter=null','function reset()'),
  'let revision=0,pending;return {nodes,ranked,lookup,cancelLookup,smoothPitch}'
 ].join('\n'))(nodes,fetch,id=>nodes[id],library,(s,node)=>node.results.push(s[1]))
}
test('match either order, accents, punctuation, by, and prefer studio versions',()=>{
 const {ranked}=engine()
 const studio=['Black','Pearl Jam']
 const items=[['Black','Pearl Jam Tribute Band'],['Black (Live)','Pearl Jam'],['Black','Karaoke'],studio,studio]
 for(const q of ['black','black pearl jam','pearl jam black','black by pearl jam']){
  assert.equal(ranked(items,q)[0],studio)
 }
 assert.equal(ranked(items,'black').length,4)
 assert.equal(ranked([['Déjà Vu','Beyoncé']], 'beyonce deja vu').length,1)
 assert.equal(ranked([["Don't Stop","Fleetwood Mac"]],'dont stop fleetwood mac').length,1)
})
test('ignore octave spikes and short gaps, follow sustained changes, reset on silence',()=>{
 const {smoothPitch:f}=engine()
 assert.equal(f(440,0),440)
 assert.equal(f(440,33),440)
 assert.equal(f(880,66),440)
 assert.equal(f(0,99),null)
 assert.equal(f(440,132),440)
 f(220,165);f(220,198);f(220,231)
 assert.ok(Math.abs(f(220,264)-220)<1)
 assert.equal(f(0,500),0)
 assert.equal(f(110,533),110)
})
test('include the second catalog after a cover and discard stale responses',async()=>{
 for(const stale of [false,true]){
  let release
  const wait=new Promise(resolve=>release=resolve)
  const app=engine(async url=>{
   if(url.includes('itunes'))return {ok:true,json:()=>({results:[{trackName:'Black',artistName:'Pearl Jam Tribute'}]})}
   await wait
   return {ok:true,json:()=>({recordings:[{title:'Black','artist-credit':[{name:'Pearl Jam'}]}]})}
  })
  const done=app.lookup('black',0)
  await new Promise(resolve=>setImmediate(resolve))
  assert.deepEqual(app.nodes.songs.results,['Pearl Jam Tribute'])
  if(stale)app.cancelLookup()
  release();await done
  assert.equal(app.nodes.songs.results[0],stale?'Pearl Jam Tribute':'Pearl Jam')
 }
})
