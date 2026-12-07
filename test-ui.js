const {JSDOM}=require('jsdom'),fs=require('fs'),assert=require('assert');
const errs=[];
const html=fs.existsSync('index.html')?'index.html':'vocab-fsrs.html';
const dom=new JSDOM(fs.readFileSync(html,'utf8'),{runScripts:'dangerously',url:'http://localhost/',beforeParse(w){w.addEventListener('error',e=>errs.push(e.message||String(e)));w.confirm=()=>true;w.alert=()=>{};}});
const w=dom.window,d=w.document;
const k=key=>d.dispatchEvent(new w.KeyboardEvent('keydown',{key,code:key===' '?'Space':key==='Enter'?'Enter':'',bubbles:true}));
function saved(){const raw=JSON.parse(w.localStorage.getItem('vocabFsrs.v1'));if(raw&&raw.decks){const id=raw.deck||'vocab';return Object.assign({root:raw,deck:id},raw.decks[id]);}return raw;}
function fail(msg){throw new Error(msg+(errs.length?' | JS errors: '+errs.join('; '):''));}

// --- flashcards ---
console.log('due/new',d.getElementById('due').textContent,d.getElementById('new').textContent,'word:',d.querySelector('.word').textContent);
k(' ');console.log('buttons',[...d.querySelectorAll('.r')].map(b=>b.textContent).join(' | '));
k('3');const s=saved();console.log('cards saved',Object.keys(s.cards).length,'new now',d.getElementById('new').textContent,'next',d.querySelector('.word').textContent);
if(errs.length||Object.keys(s.cards).length!==1)fail('FAIL first review '+errs);
if(!s.log[0]||s.log[0].m!=='flip'||!s.log[0].t||!s.log[0].w)fail('log missing mode/timestamp/card');
console.log('UI OK');

// --- multiple choice ---
const sel=d.getElementById('mode');
for(const m of ['mc','rev']){
 sel.value=m;sel.dispatchEvent(new w.Event('change'));
 const ops=[...d.querySelectorAll('.opt')];
 const target=d.querySelector(m==='mc'?'.word':'.q').textContent.replace(' 🔊','');
 const W=w.eval('WORDS'),item=W.find(x=>m==='mc'?x[0]===target:x[2]===target);
 const wrong=ops.findIndex(b=>!b.textContent.includes(m==='mc'?item[2]:item[0]));
 console.log(m,'opts',ops.length,'q:',target.slice(0,40));k(String(wrong+1));
 const c=saved().cards[item[0]];
 console.log(' result:',d.querySelector('.res').textContent,'| ok highlighted:',!!d.querySelector('.opt.ok'),'| example shown:',!!d.querySelector('.back li'),'| card state',c.state,'due in',w.eval('FSRS').fmt(c.due-Date.now()));
 if(ops.length!==4||!d.querySelector('.res').textContent.includes('Again')||errs.length)fail('MC FAIL '+m);
 const last=saved().log.slice(-1)[0];
 if(last.m!==m||last.g!==1)fail('log mode/rating for '+m);
 k(' ');
}
sel.value='mc';sel.dispatchEvent(new w.Event('change'));
const t=d.querySelector('.word').textContent.replace(' 🔊','');
const it=w.eval('WORDS').find(x=>x[0]===t);
const ci=[...d.querySelectorAll('.opt')].findIndex(b=>b.textContent.includes(it[2]));
k(String(ci+1));console.log('correct ->',d.querySelector('.res').textContent);
if(!d.querySelector('.res').textContent.includes('Correct'))fail('correct MC FAIL');
console.log('MC OK');

// --- stats view after reviews ---
const before=saved();
assert(before.log.length>=4,'expected several review log entries, got '+before.log.length);
const tab=d.getElementById('tabStats');
if(!tab)fail('missing Stats tab');
tab.click();
if(d.body.classList.contains('on-stats')===false)fail('body missing on-stats');
if(d.getElementById('study').hidden!==true||d.getElementById('statsView').hidden!==true&&false){}
if(d.getElementById('statsView').hidden)fail('stats view still hidden');
if(d.getElementById('study').hidden!==true)fail('study view still visible');

const total=+d.getElementById('stTotal').textContent;
const todayN=+d.getElementById('stToday').textContent;
const streak=+d.getElementById('stStreak').textContent;
const nNew=+d.getElementById('stNew').textContent;
const nLearn=+d.getElementById('stLearn').textContent;
const nReview=+d.getElementById('stReview').textContent;
const nRelearn=+d.getElementById('stRelearn').textContent;
console.log('overview total',total,'today',todayN,'streak',streak,'states',nNew,nLearn,nReview,nRelearn,'retention',d.getElementById('stRetention').textContent);
if(total!==before.log.length)fail('total reviews mismatch: '+total+' vs '+before.log.length);
if(todayN!==before.log.length)fail('reviews today should equal all logs in this fresh session');
if(streak<1)fail('streak should be at least 1');
if(nNew+nLearn+nReview+nRelearn!==30)fail('state counts should sum to 30, got '+(nNew+nLearn+nReview+nRelearn));
if(nNew===30)fail('expected some cards to have been studied');
if(+d.getElementById('stDueToday').textContent<0)fail('due today missing');

const svg=d.querySelector('#reviewChart svg.chart');
if(!svg)fail('missing review chart svg');
const bars=[...svg.querySelectorAll('rect')];
if(bars.length!==30)fail('expected 30 day bars, got '+bars.length);
const lit=bars.filter(r=>+r.getAttribute('height')>0 && +r.getAttribute('opacity')>0.5);
if(!lit.length)fail('chart has no reviews plotted');
console.log('chart bars',bars.length,'with reviews',lit.length);

const table=d.getElementById('wordTable');
if(!table)fail('missing word table');
const wrows=[...table.querySelectorAll('tr.wrow')];
if(wrows.length!==30)fail('expected 30 word rows, got '+wrows.length);

// reviewed words appear first (weakest / learning) and show Learning + a review count
const reviewed=new Set(before.log.map(l=>l.w));
const firstReviewedRow=wrows.find(tr=>reviewed.has(tr.dataset.w));
if(!firstReviewedRow)fail('no reviewed word in table');
if(!firstReviewedRow.querySelector('.badge'))fail('missing mastery badge');
const badge=firstReviewedRow.querySelector('.badge').textContent;
if(!['New','Learning','Shaky','Familiar','Strong','Mastered'].includes(badge))fail('unexpected mastery '+badge);
if(!firstReviewedRow.querySelector('.bar i'))fail('missing mastery bar');
const cells=[...firstReviewedRow.children].map(td=>td.textContent);
console.log('sample row',firstReviewedRow.dataset.w,cells.join(' | '));
// reviews column should be > 0 for a reviewed word
if(!cells.some(t=>/^\d+$/.test(t.trim())&&+t.trim()>0))fail('reviewed word should show a review count');

// default sort: New/unseen should not all be above learning? weakest first — New rank 0, so New comes first.
// That's correct (weakest first). A Learning card should appear after New, before any empty...
const badges=wrows.map(tr=>tr.querySelector('.badge').textContent);
const rank={New:0,Learning:1,Shaky:2,Familiar:3,Strong:4,Mastered:5};
let prev=-1,sorted=true;
for(const b of badges){if(rank[b]<prev)sorted=false;prev=Math.max(prev,rank[b]);}
if(!sorted)fail('default sort is not weakest-first (mastery rank): '+[...new Set(badges)].join(','));
console.log('mastery order', [...new Set(badges)].join(' → '));

// expand a reviewed word
firstReviewedRow.click();
const detail=d.querySelector('tr.detail-row .detail');
if(!detail)fail('tapping a word did not open detail');
if(!detail.querySelector('.def')||!detail.querySelector('li'))fail('detail missing definition or examples');
const hist=detail.querySelectorAll('.hist li');
if(!hist.length)fail('detail missing review history');
console.log('detail',firstReviewedRow.dataset.w,'hist',hist.length,'def',detail.querySelector('.def').textContent.slice(0,50));

// sort by word
const wordTh=[...table.querySelectorAll('th')].find(th=>th.dataset.k==='word');
wordTh.click();
const names=[...d.querySelectorAll('#wordTable tr.wrow')].map(tr=>tr.dataset.w);
const expected=[...names].sort((a,b)=>b.localeCompare(a)); // first click on word uses dir -1 (Z-A)
if(names.join()!==expected.join()){
 // allow A-Z as well if dir flipped
 const az=[...names].sort((a,b)=>a.localeCompare(b));
 if(names.join()!==az.join())fail('sort by word failed: '+names.slice(0,5));
}
console.log('sorted by word, first',names[0],'last',names[names.length-1]);

// back to study
d.getElementById('tabStudy').click();
if(d.getElementById('study').hidden)fail('did not return to study');
if(!d.getElementById('statsView').hidden)fail('stats still visible');
if(d.body.classList.contains('on-stats'))fail('on-stats class leftover');

if(errs.length)fail('JS errors after stats');
console.log('STATS OK');

// --- fill in the blank ---
sel.value='cloze';sel.dispatchEvent(new w.Event('change'));
if(!d.querySelector('#mode option[value="cloze"]'))fail('missing Fill in the blank mode');
const sent=d.querySelector('.cloze-s');
if(!sent)fail('cloze sentence missing');
if(!sent.querySelector('.gap'))fail('sentence has no blank');
if(sent.textContent.includes('____'))fail('raw ____ left in the rendered sentence');
const cops=[...d.querySelectorAll('.opt')];
if(cops.length!==4)fail('cloze should have 4 choices, got '+cops.length);
const clozeAns=w.eval('cloze.ans');
const clozeCard=w.eval('cur[0]');
const clozePrompt=w.eval('cloze.prompt');
if(!clozeAns||!clozePrompt.includes('____'))fail('cloze state incomplete');
console.log('cloze q:',clozePrompt,'ans:',clozeAns,'choices:',cops.map(b=>b.textContent.trim()).join(' | '));
if(!cops.some(b=>b.textContent.includes(clozeAns)))fail('correct word not among choices');
const cWrong=cops.findIndex(b=>!b.textContent.includes(clozeAns));
k(String(cWrong+1));
const cRes=d.querySelector('.res');
if(!cRes||!cRes.textContent.includes('Again'))fail('wrong cloze should count as Again: '+(cRes&&cRes.textContent));
const filled=d.querySelector('#clozeS mark.fill');
if(!filled)fail('answered cloze should highlight the filled word');
if(filled.textContent.toLowerCase()!==clozeAns.toLowerCase())fail('highlighted word mismatch: '+filled.textContent);
if(d.querySelector('#clozeS .gap'))fail('blank still visible after answering');
if(!d.querySelector('.back .def'))fail('definition missing after cloze answer');
const clog=saved().log.slice(-1)[0];
if(clog.m!=='cloze'||clog.w!==clozeCard||clog.g!==1)fail('log should be cloze/Again: '+JSON.stringify(clog));
console.log('cloze wrong ->',cRes.textContent,'| filled:',filled.textContent,'| def shown');
k(' ');

// correct answer
sel.value='cloze';sel.dispatchEvent(new w.Event('change'));
const ans2=w.eval('cloze.ans');
const ci2=[...d.querySelectorAll('.opt')].findIndex(b=>b.textContent.includes(ans2));
k(String(ci2+1));
const res2=d.querySelector('.res');
if(!res2||!res2.textContent.includes('Correct'))fail('correct cloze failed: '+(res2&&res2.textContent));
if(!d.querySelector('mark.fill'))fail('correct cloze missing highlight');
const clog2=saved().log.slice(-1)[0];
if(clog2.m!=='cloze'||clog2.g<2)fail('correct cloze log: '+JSON.stringify(clog2));
console.log('cloze correct ->',res2.textContent,'grade',clog2.g);
console.log('CLOZE UI OK');

// --- typed fill-in-the-blank ---
function startTyped(card, ans, sentence){
  const code='cur=WORDS.find(x=>x[0]==='+JSON.stringify(card)+');mode="typed";cloze={item:{card:'+JSON.stringify(card)+',ans:'+JSON.stringify(ans)+',s:'+JSON.stringify(sentence)+',form:"x"},ans:'+JSON.stringify(ans)+',prompt:'+JSON.stringify(sentence)+',choices:[]};picked=-1;flipped=false;typedHint=false;typedText="";typedInfo=null;t0=Date.now();render();';
  w.eval(code);
  if(!d.getElementById('typedIn'))fail('startTyped did not render input for '+ans+' (cur='+w.eval('cur && cur[0]')+')');
}
function typeWord(s){
  const inp=d.getElementById('typedIn');
  if(!inp)fail('typed input missing');
  inp.value=s;
  inp.dispatchEvent(new w.KeyboardEvent('keydown',{key:'Enter',code:'Enter',bubbles:true}));
}
function assertTypedFeedback(kind, expect){
  const res=d.querySelector('.res');
  const fill=d.querySelector('#clozeS mark.fill');
  const def=d.querySelector('.back .def');
  if(!res)fail('no result for '+kind);
  if(!fill)fail('no highlighted word for '+kind);
  if(!def)fail('no definition for '+kind);
  for(const t of expect){if(!res.textContent.includes(t))fail(kind+' result missing "'+t+'": '+res.textContent);}
  const last=saved().log.slice(-1)[0];
  if(last.m!=='typed')fail(kind+' log mode is '+last.m);
  return {res:res.textContent,last,fill:fill.textContent,guess:d.querySelector('.guess')&&d.querySelector('.guess').textContent};
}

sel.value='typed';sel.dispatchEvent(new w.Event('change'));
if(!d.querySelector('#mode option[value="typed"]'))fail('missing advanced typed mode');
if(!d.getElementById('typedIn'))fail('typed mode did not render an input');
if(d.querySelectorAll('.opt').length)fail('typed mode should have no multiple-choice options');
const tin=d.getElementById('typedIn');
['autocomplete','autocorrect','autocapitalize'].forEach(attr=>{
  if((tin.getAttribute(attr)||'').toLowerCase()!=='off')fail(attr+' should be off');
});
if(tin.getAttribute('spellcheck')!=='false')fail('spellcheck should be false');
if(!d.querySelector('.gap'))fail('typed sentence missing blank');
if(!d.getElementById('typedHint')||!d.getElementById('typedIdk'))fail('missing hint or I don’t know');
console.log('typed chrome ok, sentence:',d.querySelector('.cloze-s').textContent.slice(0,60));

// correct
startTyped('affect','affected','The heavy rain ____ the number of shoppers at the outdoor market.');
typeWord('Affected!');
let out=assertTypedFeedback('correct',['Correct','Easy']);
if(out.last.g!==4)fail('fast exact should be Easy, got '+out.last.g);
if(out.fill.toLowerCase()!=='affected')fail('highlight '+out.fill);
console.log('typed correct ->',out.res);

// typo
k(' ');
startTyped('affect','affected','The heavy rain ____ the number of shoppers at the outdoor market.');
typeWord('affectd');
out=assertTypedFeedback('typo',['Check spelling','affected','Hard']);
if(out.last.g!==2)fail('typo should be Hard, got '+out.last.g);
if((out.guess||'').toLowerCase()!=='affectd')fail('typo should show what was typed: '+out.guess);
console.log('typed typo ->',out.res);

// wrong form
k(' ');
startTyped('affect','affected','The heavy rain ____ the number of shoppers at the outdoor market.');
typeWord('affect');
out=assertTypedFeedback('form',['form','affected','Again']);
if(out.last.g!==1)fail('wrong form should be Again, got '+out.last.g);
if((out.guess||'').toLowerCase()!=='affect')fail('form should show typed guess: '+out.guess);
console.log('typed wrong form ->',out.res);

// wrong
k(' ');
startTyped('affect','affected','The heavy rain ____ the number of shoppers at the outdoor market.');
typeWord('banana');
out=assertTypedFeedback('wrong',['affected','Again']);
if(out.last.g!==1)fail('wrong should be Again');
if((out.guess||'')!=='banana')fail('wrong should show banana, got '+out.guess);
console.log('typed wrong ->',out.res);

// hint caps grade at Hard
k(' ');
startTyped('affect','affected','The heavy rain ____ the number of shoppers at the outdoor market.');
d.getElementById('typedHint').click();
const hint=d.getElementById('hintLine');
if(!hint||!/a/i.test(hint.textContent))fail('hint should reveal first letter: '+(hint&&hint.textContent));
if(!d.getElementById('typedIn'))fail('hint should keep the input');
typeWord('affected');
out=assertTypedFeedback('hint',['Hard']);
if(out.last.g!==2)fail('hint + correct should be Hard max, got '+out.last.g);
if(out.res.includes('Easy'))fail('hint should not be Easy: '+out.res);
console.log('typed hint ->',out.res,hint.textContent);

// I don't know
k(' ');
startTyped('show','show','Can you ____ me how to turn off the notifications?');
d.getElementById('typedIdk').click();
out=assertTypedFeedback('idk',['show','Again']);
if(out.last.g!==1)fail('I don’t know should be Again');
console.log('typed idk ->',out.res);

if(errs.length)fail('JS errors after typed tests');
console.log('TYPED UI OK');


// --- Color Vowel deck ---
const vocabLog=saved().log.length;
const vocabCards=Object.keys(saved().cards).length;
const vowBtn=[...d.querySelectorAll('#decks [data-deck]')].find(b=>b.dataset.deck==='vowels');
if(!vowBtn)fail('missing Color Vowels deck switcher');
vowBtn.click();
if(d.getElementById('appTitle').textContent.indexOf('Color Vowel')<0)fail('title should switch: '+d.getElementById('appTitle').textContent);
if(d.getElementById('tabChart').hidden)fail('Chart tab should show on Color Vowels');
if(+d.getElementById('new').textContent!==15)fail('expected 15 new vowel cards, got '+d.getElementById('new').textContent);
if(!d.getElementById('mode').querySelector('option[value="vowel-color"]'))fail('default vowel modes missing');
if(d.getElementById('mode').value!=='vowel-color')fail('default vowel mode should be word → color');
if(d.querySelectorAll('.opt').length!==4)fail('vowel MC should have 4 options');
if(!d.querySelector('.swatch'))fail('color options need a swatch');
if(!d.querySelector('.cv-tip')||!/Focus on the sound/i.test(d.querySelector('.cv-tip').textContent))fail('missing sound-not-spelling reminder');
const vq=w.eval('vowelQ');
const prompt=d.querySelector('#cvPrompt').textContent.replace(' 🔊','').trim();
if(prompt!==vq.promptWord)fail('prompt should be the quiz word, got '+prompt+' vs '+vq.promptWord);
const card=w.eval('CV_CARDS').find(c=>c.word===vq.sheet);
if(!card)fail('FSRS card should be a sheet word: '+vq.sheet);
const colorOpts=[...d.querySelectorAll('.opt')].map(b=>b.textContent.replace(/^\s*\d+\s*/,'').trim());
if(colorOpts.some(o=>/\s/.test(o)))fail('color choices should be one word, got '+colorOpts);
if(colorOpts.some(o=>o==='CAR STAR'||o==='Star'||o==='Car'))fail('CAR STAR should not be a color choice: '+colorOpts);
if(colorOpts.filter(o=>o===vq.answer).length!==1)fail('exactly one correct color, got '+colorOpts);
console.log('vowel word→color',prompt,'→',vq.answer,'('+card.phrase+') opts',colorOpts.join(' | '));

const wrong=colorOpts.findIndex(o=>o!==vq.answer);
k(String(wrong+1));
const vres=d.querySelector('.res');
if(!vres||!vres.textContent.includes('Again'))fail('wrong color should be Again: '+(vres&&vres.textContent));
if(!d.querySelector('mark.vow'))fail('stressed vowel should be highlighted');
if(!d.querySelector('.cv-phrase')||!d.querySelector('.cv-phrase').textContent.includes(card.phrase))fail('key phrase missing after answer');
if(!d.querySelector('.cv-ipa')||!d.querySelector('.cv-ipa').textContent.includes(card.ipa))fail('IPA missing');
if(!d.querySelector('.cv-back #spk'))fail('speak button missing after vowel answer');
const vlog=saved();
if(vlog.deck!=='vowels')fail('saved deck should be vowels, got '+vlog.deck);
if(!vlog.cards[vq.sheet]||vlog.log.slice(-1)[0].m!=='vowel-color'||vlog.log.slice(-1)[0].g!==1)fail('vowel log: '+JSON.stringify(vlog.log.slice(-1)[0]));
if(vlog.root.decks.vocab.log.length!==vocabLog)fail('vocab log should be unchanged after vowel review');
console.log('vowel wrong ->',vres.textContent,'| highlight',d.querySelector('mark.vow').textContent);

k(' ');
// color → word
const modeSel=d.getElementById('mode');
modeSel.value='vowel-word';modeSel.dispatchEvent(new w.Event('change'));
const vq2=w.eval('vowelQ');
if(!d.querySelector('.cv-phrase'))fail('color→word should show the color name');
const colorPrompt=d.querySelector('#cvPrompt').textContent.trim();
if(colorPrompt!==vq2.colorName)fail('color prompt should be the one-word name, got '+colorPrompt);
if(/\s/.test(colorPrompt))fail('color prompt should be one word: '+colorPrompt);
if(d.querySelector('#cvPrompt').textContent.includes(vq2.phrase))fail('full phrase should wait until after the answer');
const wordOpts=[...d.querySelectorAll('.opt')].map(b=>b.textContent.replace(/^\s*\d+\s*/,'').trim());
if(wordOpts.filter(o=>o===vq2.answer).length!==1)fail('exactly one correct word, got '+wordOpts);
const wi=wordOpts.indexOf(vq2.answer);
k(String(wi+1));
if(!d.querySelector('.res').textContent.includes('Correct'))fail('correct color→word failed: '+d.querySelector('.res').textContent);
if(!d.querySelector('.cv-back .cv-phrase')||!d.querySelector('.cv-back .cv-phrase').textContent.includes(vq2.phrase))fail('full phrase missing after color→word');
if(saved().log.slice(-1)[0].m!=='vowel-word')fail('log mode vowel-word');
if(!saved().cards[vq2.sheet])fail('color→word should still schedule the sheet word '+vq2.sheet);
console.log('vowel color→word',colorPrompt,'->',vq2.answer,d.querySelector('.res').textContent);
k(' ');

// same sound
modeSel.value='vowel-same';modeSel.dispatchEvent(new w.Event('change'));
const vq3=w.eval('vowelQ');
const sameWord=d.querySelector('#cvPrompt').textContent.replace(' 🔊','').trim();
if(sameWord!==vq3.promptWord)fail('same-sound prompt mismatch: '+sameWord+' vs '+vq3.promptWord);
const sameCard=w.eval('CV_CARDS').find(c=>c.word===vq3.sheet);
const sameOpts=[...d.querySelectorAll('.opt')].map(b=>b.textContent.replace(/^\s*\d+\s*/,'').trim());
const bank=[sameCard.word].concat(sameCard.extras);
const hits=sameOpts.filter(o=>bank.includes(o));
if(hits.length!==1)fail('same-sound should have exactly one right word, got '+hits+' in '+sameOpts);
k(String(sameOpts.indexOf(hits[0])+1));
if(!d.querySelector('.res').textContent.includes('Correct'))fail('same-sound correct failed');
if(saved().log.slice(-1)[0].m!=='vowel-same')fail('log mode vowel-same');
console.log('vowel same-sound',sameWord,'->',hits[0],d.querySelector('.res').textContent);

// chart
d.getElementById('tabChart').click();
if(d.getElementById('chartView').hidden)fail('chart still hidden');
const cvCells=d.querySelectorAll('#cvGrid .cv-cell');
if(cvCells.length!==17)fail('chart should list 17 colors, got '+cvCells.length);
const phrases=[...cvCells].map(c=>c.dataset.phrase);
if(!phrases.includes('AUBURN DOG')||!phrases.includes('CAR STAR')||!phrases.includes('GREEN TEA'))fail('chart missing colors: '+phrases.slice(0,5));
if(!d.querySelector('#chartView mark.vow'))fail('chart should highlight sheet-word vowels');
console.log('chart colors',cvCells.length);

// back to vocab: progress intact
d.querySelector('#decks [data-deck="vocab"]').click();
if(d.getElementById('appTitle').textContent.indexOf('Be Sure You Know')<0)fail('did not return to vocab');
if(!d.getElementById('tabChart').hidden)fail('chart tab should hide on vocab');
const back=saved();
if(back.deck!=='vocab')fail('deck should be vocab');
if(Object.keys(back.cards).length!==vocabCards)fail('vocab cards changed: '+Object.keys(back.cards).length+' vs '+vocabCards);
if(back.log.length!==vocabLog)fail('vocab log changed');
if(!back.root.decks.vowels.log.length)fail('vowel progress should still be stored');
console.log('VOWEL UI OK — vocab preserved,',back.root.decks.vowels.log.length,'vowel reviews');


// --- Word Stress deck ---
const afterVowelVocab=saved();
const vLog=afterVowelVocab.root.decks.vowels.log.length;
const vbLog=afterVowelVocab.root.decks.vocab.log.length;
const stBtn=[...d.querySelectorAll('#decks [data-deck]')].find(b=>b.dataset.deck==='stress');
if(!stBtn)fail('missing Word Stress deck switcher');
stBtn.click();
if(d.getElementById('appTitle').textContent.indexOf('Word Stress')<0)fail('title should switch to Word Stress: '+d.getElementById('appTitle').textContent);
if(d.getElementById('tabChart').hidden)fail('Guide tab should show on Word Stress');
if(d.getElementById('tabChart').textContent.trim()!=='Guide')fail('tab label should be Guide, got '+d.getElementById('tabChart').textContent);
if(+d.getElementById('new').textContent!==13)fail('expected 13 new stress cards (10 practice + 3 guide), got '+d.getElementById('new').textContent);
if(d.getElementById('mode').value!=='stress-syl')fail('default stress mode should be which syllable');
const stWord=d.querySelector('#stPrompt').textContent.replace(' 🔊','').trim();
const stCard=w.eval('ST_CARDS').find(c=>c.word===stWord);
if(!stCard)fail('unknown stress prompt '+stWord);
const stOps=[...d.querySelectorAll('#study .opt')];
if(stOps.length!==stCard.syl.length)fail('syllable mode should have one option per syllable, got '+stOps.length+' for '+stWord);
const stRight=w.eval('correctForm')(stCard);
console.log('stress syl',stWord,'opts',stOps.map(b=>b.textContent.trim()).join(' | '),'ans',stRight);
if(!d.querySelector('#deckInfo')||d.getElementById('deckInfo').hidden)fail('guide examples panel should show');
const gtxt=d.getElementById('deckInfo').textContent;
if(!/TA-ble|TA/.test(gtxt)||!/GIN/.test(gtxt)||!/NA/.test(gtxt))fail('guide panel should include TA-ble, be-GIN, ba-NA-na: '+gtxt);
if(!/longer and louder/i.test(d.querySelector('.st-tip').textContent))fail('missing stress reminder');

const stWrong=stOps.findIndex(b=>!b.textContent.includes(stRight));
k(String(stWrong+1));
if(!d.querySelector('.res')||!d.querySelector('.res').textContent.includes('Again'))fail('wrong syllable should be Again');
if(!d.querySelector('#stForm .st-hit'))fail('stressed syllable should be emphasized after answer');
const hit=d.querySelector('#stForm .st-hit').textContent;
if(hit!==stCard.syl[stCard.stress].toUpperCase())fail('highlighted syllable '+hit);
if(!d.querySelector('.st-dots'))fail('dot pattern missing after answer');
if(!d.querySelector('.back #spk'))fail('speak button missing');
const slog=saved();
if(slog.deck!=='stress')fail('deck should be stress');
if(slog.log.slice(-1)[0].m!=='stress-syl'||slog.log.slice(-1)[0].g!==1)fail('stress log '+JSON.stringify(slog.log.slice(-1)[0]));
if(slog.root.decks.vocab.log.length!==vbLog||slog.root.decks.vowels.log.length!==vLog)fail('other decks changed after stress review');
console.log('stress wrong ->',d.querySelector('.res').textContent,'| hit',hit);

k(' ');
const modeSel2=d.getElementById('mode');
modeSel2.value='stress-pat';modeSel2.dispatchEvent(new w.Event('change'));
const patWord=d.querySelector('#stPrompt').textContent.replace(' 🔊','').trim();
const patCard=w.eval('ST_CARDS').find(c=>c.word===patWord);
const patAns=w.eval('patLabel')(patCard.pattern);
const patOps=[...d.querySelectorAll('#study .opt')];
const wantN=patCard.syl.length===2?2:3;
if(patOps.length!==wantN)fail('pattern mode should have '+wantN+' options for '+patWord+', got '+patOps.length);
const pi=patOps.findIndex(b=>b.textContent.replace(/\s+/g,' ').includes(patCard.pattern));
if(pi<0)fail('correct pattern not listed for '+patWord+': '+patOps.map(b=>b.textContent).join(' | '));
k(String(pi+1));
if(!d.querySelector('.res').textContent.includes('Correct'))fail('correct pattern failed: '+d.querySelector('.res').textContent);
if(saved().log.slice(-1)[0].m!=='stress-pat')fail('log should be stress-pat');
console.log('stress pattern',patWord,'->',patAns,d.querySelector('.res').textContent);
k(' ');

modeSel2.value='stress-same';modeSel2.dispatchEvent(new w.Event('change'));
const smWord=d.querySelector('#stPrompt').textContent.replace(' 🔊','').trim();
const smCard=w.eval('ST_CARDS').find(c=>c.word===smWord);
const smOps=[...d.querySelectorAll('#study .opt')].map(b=>b.textContent.replace(/^\s*\d+\s*/,'').trim());
if(smOps.length!==4)fail('same-pattern should have 4 options, got '+smOps.length);
const smHits=smOps.filter(o=>smCard.extras.includes(o));
if(smHits.length!==1)fail('same-pattern should have exactly one right extra, got '+smHits+' in '+smOps);
k(String(smOps.indexOf(smHits[0])+1));
if(!d.querySelector('.res').textContent.includes('Correct'))fail('same-pattern correct failed');
if(saved().log.slice(-1)[0].m!=='stress-same')fail('log should be stress-same');
console.log('stress same',smWord,'->',smHits[0],d.querySelector('.res').textContent);

d.getElementById('tabChart').click();
if(d.getElementById('chartView').hidden)fail('guide still hidden');
if(!d.getElementById('stGuideEx'))fail('guide examples missing on Guide tab');
const gtab=d.getElementById('stGuideEx').textContent;
if(!/TA/.test(gtab)||!/GIN/.test(gtab)||!/NA/.test(gtab))fail('Guide tab should show TA-ble, be-GIN, ba-NA-na: '+gtab);
if(d.querySelectorAll('[data-pat]').length!==4)fail('guide should list 4 patterns');
console.log('stress guide ok');

d.querySelector('#decks [data-deck="vocab"]').click();
const back2=saved();
if(back2.deck!=='vocab')fail('did not return to vocab');
if(back2.root.decks.vocab.log.length!==vbLog)fail('vocab log changed');
if(back2.root.decks.vowels.log.length!==vLog)fail('vowel log changed');
if(!back2.root.decks.stress.log.length)fail('stress progress should still be stored');
console.log('STRESS UI OK — other decks preserved,',back2.root.decks.stress.log.length,'stress reviews');
