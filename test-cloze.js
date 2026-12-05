const assert=require('assert');
const WORDS=require('./words.js');
const {LEX,CLOZES,clozePool,pickCloze,allForms,lexWords}=require('./cloze.js');

const cards=WORDS.map(w=>w[0]);
const byCard={};
CLOZES.forEach(c=>{(byCard[c.card]=byCard[c.card]||[]).push(c);});

for(const card of cards){
  const n=(byCard[card]||[]).length;
  assert(n>=3, card+' has only '+n+' cloze(s)');
  assert(LEX[card], 'missing LEX for '+card);
}
assert.equal(Object.keys(byCard).filter(k=>!cards.includes(k)).length,0,'unknown cloze cards');

const wordRe=w=>new RegExp('(^|[^A-Za-z])'+w.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'([^A-Za-z]|$)','i');

// Pattern-based ambiguity: if a sentence matches a pattern, the listed other word
// (when it shares the form and belongs to another card) must be banned.
const RISK=[
  {re:/\bin my ____\b/i, words:['mind','opinion']},
  {re:/\bchanged? (my|your|his|her|their) ____\b/i, words:['mind','opinion']},
  {re:/\bclean ____\b/i, words:['energy','technology']},
  {re:/\blocal ____\b/i, words:['culture','environment']},
  {re:/\b____ (the )?(play|song|dance|concert)\b/i, words:['show','perform']},
  {re:/\b____ (hope|peace|freedom)\b/i, words:['represent','show']},
  {re:/\ba ____ of products\b/i, words:['symbol','brand']},
];

const issues=[];
for(const c of CLOZES){
  const id=c.card+' :: '+c.s;
  if((c.s.match(/____/g)||[]).length!==1)issues.push('need exactly one blank: '+id);
  if(!c.ans||!c.form)issues.push('missing ans/form: '+id);
  const forms=allForms(c.card).map(x=>x.toLowerCase());
  if(!forms.includes(c.ans.toLowerCase()))issues.push('ans not in LEX for card: '+c.ans+' — '+id);
  const inForm=lexWords(c.card,c.form).map(x=>x.toLowerCase());
  if(!inForm.includes(c.ans.toLowerCase()))issues.push('ans not listed under form '+c.form+': '+id);

  const prompt=c.s.replace('____',' ');
  if(wordRe(c.ans).test(prompt))issues.push('answer leaks in prompt: '+id);
  for(const f of new Set(forms)){
    if(f.length<3)continue;
    if(wordRe(f).test(prompt))issues.push('same-card form "'+f+'" leaks in prompt: '+id);
  }

  const pool=clozePool(c);
  const words=pool.map(p=>p.word.toLowerCase());
  if(words.includes(c.ans.toLowerCase()))issues.push('answer is in distractor pool: '+id);
  if(words.length<3)issues.push('distractor pool < 3 ('+words.length+': '+words.join(', ')+'): '+id);
  for(const f of forms){
    if(words.includes(f.toLowerCase()))issues.push('same-card form '+f+' in pool: '+id);
  }
  for(const b of (c.ban||[])){
    if(words.includes(b.toLowerCase()))issues.push('banned "'+b+'" still in pool: '+id);
  }
  for(const rule of RISK){
    if(!rule.re.test(c.s))continue;
    const ans=c.ans.toLowerCase();
    for(const w of rule.words){
      if(w===ans)continue;
      if(words.includes(w) && !(c.ban||[]).map(x=>x.toLowerCase()).includes(w)){
        issues.push('pattern risk: "'+w+'" should be banned in: '+id);
      }
    }
  }
}

if(issues.length){
  console.error(issues.join('\n'));
  throw new Error(issues.length+' cloze data issues');
}

// Sample many random choice sets: the answer must never appear in the distractor list,
// banned words and same-card (e.g. increase vs decrease) forms must never be offered.
let samples=0;
for(const c of CLOZES){
  for(let i=0;i<80;i++){
    const p=pickCloze(c.card);
    if(p.item.s!==c.s)continue;
    samples++;
    const labels=p.choices.map(x=>x.toLowerCase());
    const ans=p.ans.toLowerCase();
    assert.equal(labels.length,4,'need 4 choices: '+c.s);
    assert.equal(labels.filter(x=>x===ans).length,1,'answer should appear once: '+c.s+' -> '+p.choices);
    const distractors=labels.filter(x=>x!==ans);
    assert.equal(distractors.length,3,c.s);
    assert(!distractors.includes(ans),'answer in distractor list: '+c.s+' -> '+p.choices);
    for(const b of (c.ban||[])){
      assert(!distractors.includes(b.toLowerCase()),'banned "'+b+'" appeared as a choice for: '+c.s);
    }
    for(const f of allForms(c.card)){
      if(f.toLowerCase()===ans)continue;
      assert(!distractors.includes(f.toLowerCase()),'paired/same-card form "'+f+'" offered with "'+c.ans+'": '+c.s);
    }
  }
}

for(const card of cards){
  for(let i=0;i<20;i++){
    const p=pickCloze(card);
    assert(!p.choices.includes('—'),'not enough distractors for '+card+' / '+p.item.s);
    assert.equal(new Set(p.choices.map(x=>x.toLowerCase())).size,4,'duplicate choices for '+card+': '+p.choices);
  }
}

console.log('CLOZE DATA OK —',CLOZES.length,'sentences across',cards.length,'cards; clean sampled choice sets:',samples);
