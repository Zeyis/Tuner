import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import vm from 'node:vm'
const script=readFileSync(new URL('../index.html',import.meta.url),'utf8').split('<script>')[1].split('</script>')[0]
function boot(){
 class E {
  children=[];style={};classList={toggle(){},add(){}};dataset={}
  append(...a){this.children.push(...a)}
  replaceChildren(){this.children=[]}
  click(){return this.onclick()}
  querySelector(){return new E()}
  removeAttribute(){}
  setAttribute(){}
  set innerHTML(html){this.html=html;for(const [,key] of html.matchAll(/ id=["']?([\w-]+)/g))nodes[key]=new E()}
 }
 const nodes={},get=id=>nodes[id]??=new E()
 const mem=new Map()
 const context=vm.createContext({window:{addEventListener(){},scrollTo(){}},document:{addEventListener(){},removeEventListener(){},querySelector:get,getElementById:get,createElement:()=>new E()},location:{hash:''},Image:E,fetch:async()=>{throw Error('offline')},performance,clearTimeout,setTimeout,clearInterval,setInterval,localStorage:{getItem:k=>mem.get(k),setItem:(k,v)=>mem.set(k,v)}})
 const run=src=>vm.runInContext(src,context)
 run(script)
 return {run,get,mem}
}
test('Tuner and Tabs are free. All other entry points require a song pass',()=>{
 const {get,run,mem}=boot()
 assert.equal(run('mode'),0)
 run("location.hash='#tabs';openPage()")
 assert.match(get('panel').html,/warmup/)
 for(const route of ['learn','guided','vocals','key','sing','ear','rhythm','song','frets','lead']){
 run("location.hash='#"+route+"';openPage()")
 assert.match(get('panel').html,/Practice pass/)
 }
 run("location.hash='#vocals';openPage()")
 get('unlock').click()
 assert.equal(mem.size,0)
 get('claim').click()
 assert.match(get('panel').html,/Voice studio/)
 assert.equal(run('allowed(library[1])'),false)
 run('Date.now=()=>1e15')
 assert.equal(run('allowed(current)'),false)
})
test('Vocal coaching uses a steady pitch, stops recording and respects reported strain',async()=>{
 const {run,get}=boot()
 run("location.hash='#vocals';openPage()")
 get('unlock').click();get('claim').click()
 run("$('mic').onclick=async()=>{stream=stream?null:{}}")
 await get('vActions').children[0].click()
 run('for(let i=0;i<6;i++)drillHear(220)')
 assert.match(get('response').textContent,/A3/)
 assert.equal(run('stream'),null)
 get('vActions').children[1].click()
 assert.match(get('goal').textContent,/break/)
 assert.equal(run('drillHear'),null)
 assert.equal(get('vActions').children.length,1)
})
