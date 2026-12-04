const {JSDOM}=require('jsdom'),fs=require('fs');const errs=[];
const dom=new JSDOM(fs.readFileSync('index.html','utf8'),{runScripts:'dangerously',url:'http://localhost/',beforeParse(w){w.addEventListener('error',e=>errs.push(e.message));w.confirm=()=>true;}});
const w=dom.window,d=w.document;const k=key=>d.dispatchEvent(new w.KeyboardEvent('keydown',{key,code:key===' '?'Space':'',bubbles:true}));
console.log('due/new',d.getElementById('due').textContent,d.getElementById('new').textContent,'word:',d.querySelector('.word').textContent);
k(' ');console.log('buttons',[...d.querySelectorAll('.r')].map(b=>b.textContent).join(' | '));
k('3');const s=JSON.parse(w.localStorage.getItem('vocabFsrs.v1'));console.log('cards saved',Object.keys(s.cards).length,'new now',d.getElementById('new').textContent,'next',d.querySelector('.word').textContent);
if(errs.length||Object.keys(s.cards).length!==1)throw new Error('FAIL '+errs);console.log('UI OK');
// multiple choice
const sel=d.getElementById('mode');for(const m of ['mc','rev']){sel.value=m;sel.dispatchEvent(new w.Event('change'));
 const ops=[...d.querySelectorAll('.opt')];const target=d.querySelector(m==='mc'?'.word':'.q').textContent.replace(' 🔊','');
 const W=w.eval('WORDS'),item=W.find(x=>m==='mc'?x[0]===target:x[2]===target);
 const wrong=ops.findIndex(b=>!b.textContent.includes(m==='mc'?item[2]:item[0]));
 console.log(m,'opts',ops.length,'q:',target.slice(0,40));k(String(wrong+1));
 const c=JSON.parse(w.localStorage.getItem('vocabFsrs.v1')).cards[item[0]];
 console.log(' result:',d.querySelector('.res').textContent,'| ok highlighted:',!!d.querySelector('.opt.ok'),'| example shown:',!!d.querySelector('.back li'),'| card state',c.state,'due in',w.eval('FSRS').fmt(c.due-Date.now()));
 if(ops.length!==4||!d.querySelector('.res').textContent.includes('Again')||errs.length)throw new Error('MC FAIL '+errs);
 k(' ');}
// correct answer -> Good/Easy
sel.value='mc';sel.dispatchEvent(new w.Event('change'));const t=d.querySelector('.word').textContent.replace(' 🔊','');const it=w.eval('WORDS').find(x=>x[0]===t);
const ci=[...d.querySelectorAll('.opt')].findIndex(b=>b.textContent.includes(it[2]));k(String(ci+1));console.log('correct ->',d.querySelector('.res').textContent);
if(!d.querySelector('.res').textContent.includes('Correct'))throw 'FAIL';console.log('MC OK');
