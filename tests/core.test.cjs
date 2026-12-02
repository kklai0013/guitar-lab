const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const html=fs.readFileSync(path.join(__dirname,'../index.html'),'utf8');
const script=html.match(/<script>([\s\S]*?)<\/script>/)[1];
new vm.Script(script);
const end=script.lastIndexOf(';(function app(');
assert(end>0,'core boundary');const env={window:{}};
vm.runInNewContext(script.slice(0,end+1),env);
const C=env.window.GL;
let pitchTests=0,worst=0,voicings=0;
for(const sr of [44100,48000,96000])for(const f of [55,82.4069,110,164.8138,261.6256,329.6276,440,880]){
 const a=Float32Array.from({length:8192},(_,i)=>.20*Math.sin(2*Math.PI*f*i/sr)+.13*Math.sin(4*Math.PI*f*i/sr)+.06*Math.sin(6*Math.PI*f*i/sr));
 const p=C.pitch(a,sr),err=p?Math.abs(1200*Math.log2(p.f/f)):999;
 assert(err<5,'pitch '+sr+' '+f+': '+err);worst=Math.max(worst,err);pitchTests++;
}
assert.equal(C.pitch(new Float32Array(8192),48000),null);
for(const t of Object.values(C.presets))for(let root=0;root<12;root++)for(const [id,_,ints] of C.types){
 const shapes=C.chordShapes(t,root,ints,{count:Math.max(3,ints.length),limit:5});
 assert(shapes.length>0,id+' root '+root);
 for(const s of shapes){assert.equal([...new Set(s.pitches.map(n=>C.pc(n-root)))].sort((a,b)=>a-b).join(','),[...ints].sort((a,b)=>a-b).join(','));assert.equal(s.bassInt,C.pc(Math.min(...s.pitches)-root));voicings++;}
}
const dim=C.aliases([4,10,2,7]).map(a=>a.name);assert(dim.includes('Em7♭5')&&dim.includes('Gm6'));
const run=C.scaleRun(C.presets.fourths,4,[0,2,3,5,7,8,10],1,7,24);
assert.equal(run.path.map(([s,f])=>C.presets.fourths[s]+f-run.base).join(','),'0,2,3,5,7,8,10,12');
for(let r=0;r<12;r++){
 for(const [ints,kind] of [[[0,4,8],'aug'],[[0,3,6,9],'dim7']]){
  for(let i=0;i<ints.length;i++)for(const delta of kind==='aug'?[-1,1]:[-1]){
   const changed=ints.map((v,j)=>v+r+(i===j?delta:0));
   assert(C.aliases(changed).some(a=>a.id===(kind==='dim7'?'7':delta>0?'m':'')));
  }
 }
}
console.log({pitchTests,worstCents:worst,voicings,alias:'pass',scale:'pass',symmetry:'pass'});