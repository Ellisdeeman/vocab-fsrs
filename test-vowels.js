const assert=require('assert');
const {CV_COLORS,CV_CARDS,CV_ANSWER,cvColor,pickColorChoices,pickWordChoices,pickSameChoices,pickVowelQ}=require('./vowels.js');

const expected={
  Meet:"GREEN TEA",Fish:"SILVER PIN",Name:"GRAY DAY",Bread:"RED PEPPER",Class:"BLACK CAT",
  Shop:"OLIVE SOCK",Phone:"ROSE BOAT",School:"BLUE MOON",Good:"WOODEN HOOK",Bus:"MUSTARD CUP",
  First:"PURPLE SHIRT",Four:"ORANGE DOOR",Night:"WHITE TIE",Now:"BROWN COW",Choice:"TURQUOISE TOY"
};

assert.equal(CV_CARDS.length,15,'15 practice words');
assert.equal(CV_COLORS.length,17,'15 practice colors + AUBURN DOG + CAR STAR');
assert(CV_COLORS.some(c=>c.phrase==='AUBURN DOG'&&!c.sheet));
assert(CV_COLORS.some(c=>c.phrase==='CAR STAR'&&!c.sheet));

for(const [word,phrase] of Object.entries(expected)){
  const card=CV_CARDS.find(c=>c.word===word);
  assert(card, 'missing card '+word);
  assert.equal(card.phrase,phrase, word+' should be '+phrase+' (got '+card.phrase+')');
  assert.equal(CV_ANSWER[word],phrase);
  const col=cvColor(phrase);
  assert(col, 'unknown color '+phrase);
  assert.equal(col.sheet,word);
  assert.equal(col.ipa,card.ipa);
  assert(card.stress&&card.stress[1], word+' needs a highlighted vowel');
  assert.equal((card.stress[0]+card.stress[1]+card.stress[2]).toLowerCase(), word.toLowerCase(), 'stress parts should rebuild '+word);
  assert(card.extras.length>=4&&card.extras.length<=6, word+' extras should be 4-6, got '+card.extras.length);
}

// extra bank: unique across colors, no sheet-word collisions, no self-duplicates
const seen=new Map();
const sheet=new Set(CV_CARDS.map(c=>c.word.toLowerCase()));
for(const c of CV_CARDS){
  const local=new Set();
  for(const e of c.extras){
    assert(!local.has(e), 'duplicate extra '+e+' in '+c.word);
    local.add(e);
    assert(!sheet.has(e.toLowerCase()), 'extra "'+e+'" is also a sheet word');
    if(seen.has(e.toLowerCase())) throw new Error('extra "'+e+'" appears under both '+seen.get(e.toLowerCase())+' and '+c.phrase);
    seen.set(e.toLowerCase(), c.phrase);
  }
}

// sampled choice sets
for(const card of CV_CARDS){
  for(let i=0;i<60;i++){
    const cols=pickColorChoices(card.phrase,4);
    assert.equal(cols.length,4);
    assert.equal(cols.filter(p=>p===card.phrase).length,1,'right color must appear once: '+cols);
    assert.equal(new Set(cols).size,4,'duplicate color choices '+cols);

    const words=pickWordChoices(card.word,4);
    assert.equal(words.filter(w=>w===card.word).length,1);
    assert.equal(new Set(words).size,4);

    const same=pickSameChoices(card,4);
    assert.equal(same.choices.length,4);
    assert.equal(same.choices.filter(x=>x===same.answer).length,1);
    assert(card.extras.includes(same.answer), 'same-sound answer must be from this color bank');
    const others=same.choices.filter(x=>x!==same.answer);
    for(const d of others){
      assert(!card.extras.includes(d), 'same-sound distractor "'+d+'" also has '+card.phrase);
      const owner=CV_CARDS.find(c=>c.extras.includes(d));
      assert(owner&&owner.word!==card.word, 'bad same-sound distractor '+d);
    }
    assert.equal(new Set(same.choices).size,4,'duplicate same-sound choices');

    for(const mode of ['vowel-color','vowel-word','vowel-same']){
      const q=pickVowelQ(mode,card);
      assert.equal(q.choices.length,4);
      assert.equal(q.choices.filter(x=>x===q.answer).length,1, mode+' '+card.word+' '+q.choices);
    }
  }
}

console.log('VOWEL DATA OK —',CV_CARDS.length,'sheet words,',CV_COLORS.length,'chart colors,',seen.size,'extra examples');

// --- migrate legacy localStorage and keep vocab cards ---
const {JSDOM}=require('jsdom'),fs=require('fs');
const errs=[];
const legacy={cards:{advantage:{state:1,step:1,S:3,D:5.2,due:Date.now()+864e5,last:1,reps:2,lapses:0}},log:[{w:'advantage',g:3,t:Date.now(),s:0,m:'flip'}],newLimit:20,newDay:'legacy',newDone:1};
const dom=new JSDOM(fs.readFileSync('index.html','utf8'),{runScripts:'dangerously',url:'http://localhost/',beforeParse(win){
  win.localStorage.setItem('vocabFsrs.v1',JSON.stringify(legacy));
  win.addEventListener('error',e=>errs.push(e.message||String(e)));
  win.confirm=()=>true;win.alert=()=>{};
}});
if(errs.length)throw new Error('JS errors on migrate: '+errs);
const raw=JSON.parse(dom.window.localStorage.getItem('vocabFsrs.v1'));
assert(raw.decks&&raw.decks.vocab&&raw.decks.vowels&&raw.decks.stress,'migrated shape should have all three decks');
assert.equal(raw.deck,'vocab');
assert.equal(raw.decks.vocab.cards.advantage.reps,2);
assert.equal(raw.decks.vocab.log.length,1);
assert.equal(raw.decks.vocab.newLimit,20);
assert.deepEqual(raw.decks.vowels.cards,{});
assert.equal(raw.decks.vowels.log.length,0);
assert.deepEqual(raw.decks.stress.cards,{});
assert.equal(dom.window.document.getElementById('due').textContent,'0');
assert.equal(dom.window.document.getElementById('new').textContent,'20'); // daily cap (migrated newLimit 20); advantage already seen
assert.equal(dom.window.document.getElementById('sSeen').textContent,'1');
console.log('VOWEL MIGRATE OK — legacy vocab kept, newLimit 20 honored, 1 seen');
