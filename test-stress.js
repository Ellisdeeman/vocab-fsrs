const assert=require('assert');
const {ST_CARDS,ST_ANSWER,ST_EXTRAS,ST_PATTERNS,formCap,correctForm,patLabel,patsFor,pickStressQ}=require('./stress.js');

const practice=["Student","Computer","English","Restaurant","Breakfast","November","Together","Hospital","Remember","Beautiful"];
const bonus=["Table","Begin","Banana"];
assert.equal(ST_CARDS.length,13);
assert.deepEqual(ST_CARDS.filter(c=>!c.guide).map(c=>c.word),practice);
assert.deepEqual(ST_CARDS.filter(c=>c.guide).map(c=>c.word),bonus);

const expectPat={Student:"Oo",Computer:"oOo",English:"Oo",Restaurant:"Ooo",Breakfast:"Oo",November:"oOo",Together:"oOo",Hospital:"Ooo",Remember:"oOo",Beautiful:"Ooo",Table:"Oo",Begin:"oO",Banana:"oOo"};

for(const c of ST_CARDS){
  assert.equal(correctForm(c),ST_ANSWER[c.word], c.word+' form');
  assert.equal(c.pattern,expectPat[c.word], c.word+' pattern');
  assert.equal(c.syl.length,ST_PATTERNS[c.pattern].n, c.word+' syllable count');
  assert.equal(c.stress,ST_PATTERNS[c.pattern].stress, c.word+' stress index');
  assert.equal(c.syl.join('').toLowerCase(),c.word.toLowerCase(), c.word+' syllables should rebuild the word');
  if(c.word==='Restaurant')assert.deepEqual(c.syl,['res','tau','rant']);
  assert(c.extras.length>=3&&c.extras.length<=5, c.word+' extras 3-5');
  c.extras.forEach(e=>assert(!ST_CARDS.some(x=>x.word.toLowerCase()===e.toLowerCase()), 'extra '+e+' collides with a card'));
}

// extras unique across patterns and no overlap
const seen=new Map();
for(const [p,words] of Object.entries(ST_EXTRAS)){
  assert(words.length>=3&&words.length<=5,p+' extras');
  for(const w of words){
    assert(!seen.has(w), 'extra '+w+' in two patterns');
    seen.set(w,p);
  }
}

// sampled questions: exactly one correct option
for(const card of ST_CARDS){
  for(let i=0;i<50;i++){
    const syl=pickStressQ('stress-syl',card);
    assert.equal(syl.choices.length,card.syl.length, card.word+' syl options');
    assert.equal(syl.choices.filter(x=>x===syl.answer).length,1, 'syl unique '+card.word+' '+syl.choices);
    assert.equal(new Set(syl.choices).size,syl.choices.length);
    assert.equal(syl.answer,ST_ANSWER[card.word]);
    syl.choices.forEach(ch=>{
      const caps=ch.split('-').filter(s=>s===s.toUpperCase());
      assert.equal(caps.length,1,'each option capitalizes exactly one syllable: '+ch);
    });

    const pat=pickStressQ('stress-pat',card);
    const want=patsFor(card).length;
    assert.equal(pat.choices.length,want, card.word+' pattern options');
    assert.equal(pat.choices.filter(x=>x===pat.answer).length,1, 'pat unique '+card.word+' '+pat.choices);
    assert.equal(pat.answer,patLabel(card.pattern));
    // no 2-syllable pattern offered for 3-syllable words and vice versa
    for(const lab of pat.choices){
      const id=Object.keys(ST_PATTERNS).find(k=>patLabel(k)===lab);
      assert.equal(ST_PATTERNS[id].n,card.syl.length,'pattern syllable count '+lab+' for '+card.word);
    }

    const same=pickStressQ('stress-same',card);
    assert.equal(same.choices.length,4);
    assert.equal(same.choices.filter(x=>x===same.answer).length,1);
    assert(card.extras.includes(same.answer));
    const hits=same.choices.filter(w=>card.extras.includes(w));
    assert.equal(hits.length,1,'same-pattern must have exactly one right extra: '+same.choices+' for '+card.word);
    assert.equal(new Set(same.choices).size,4);
  }
}

console.log('STRESS DATA OK —',ST_CARDS.length,'cards (',practice.length,'practice +',bonus.length,'guide),',seen.size,'extras');

// migration: v2 vocab+vowels progress kept, stress deck added empty
const {JSDOM}=require('jsdom'),fs=require('fs');
function boot(store){
  const errs=[];
  const dom=new JSDOM(fs.readFileSync('index.html','utf8'),{runScripts:'dangerously',url:'http://localhost/',beforeParse(win){
    win.localStorage.setItem('vocabFsrs.v1',JSON.stringify(store));
    win.addEventListener('error',e=>errs.push(e.message||String(e)));
    win.confirm=()=>true;win.alert=()=>{};
  }});
  if(errs.length)throw new Error('JS errors: '+errs);
  return {raw:JSON.parse(dom.window.localStorage.getItem('vocabFsrs.v1')),d:dom.window.document,w:dom.window};
}

const v2={v:2,deck:'vowels',decks:{
  vocab:{cards:{advantage:{state:1,step:0,S:3,D:5,due:1,last:1,reps:2,lapses:0}},log:[{w:'advantage',g:3,t:1,s:0,m:'flip'}],newLimit:30,newDay:'',newDone:0},
  vowels:{cards:{Meet:{state:1,step:0,S:1,D:5,due:1,last:1,reps:1,lapses:0}},log:[{w:'Meet',g:3,t:1,s:0,m:'vowel-color'}],newLimit:15,newDay:'',newDone:0}
}};
const {raw}=boot(v2);
assert(raw.decks.vocab&&raw.decks.vowels&&raw.decks.stress,'three decks after migrate');
assert.equal(raw.deck,'vowels','current deck preserved');
assert.equal(raw.decks.vocab.cards.advantage.reps,2);
assert.equal(raw.decks.vowels.cards.Meet.reps,1);
assert.equal(raw.decks.vowels.log.length,1);
assert.deepEqual(raw.decks.stress.cards,{});
assert.equal(raw.decks.stress.log.length,0);
console.log('STRESS MIGRATE OK — vocab and vowels kept, empty stress deck added');
