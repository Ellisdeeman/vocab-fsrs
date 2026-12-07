const assert=require('assert');
const {CV_COLORS,CV_CARDS,CV_ANSWER,cvColor,colorName,choiceColors,bankWords,wordColor,pickColorChoices,pickWordChoices,pickSameChoices,pickVowelQ,CV_LAST}=require('./vowels.js');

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
  assert(card.extras.length>=15, word+' extras should be at least 15, got '+card.extras.length);
  assert.equal(colorName(phrase), CV_COLORS.find(c=>c.phrase===phrase).name);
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

// one-word color labels; CAR STAR is chart-only
const NAMES=choiceColors().map(c=>c.name);
assert.equal(NAMES.length,16,'15 practice colors + Auburn, no Car/Star');
assert(NAMES.includes('Wooden')&&NAMES.includes('Mustard')&&NAMES.includes('Turquoise')&&NAMES.includes('Auburn'));
assert(!NAMES.includes('Star')&&!NAMES.includes('Car'));
assert.equal(colorName('GREEN TEA'),'Green');
assert.equal(colorName('WOODEN HOOK'),'Wooden');
assert.equal(colorName('MUSTARD CUP'),'Mustard');
assert.equal(colorName('CAR STAR'),'Star'); // chart only
for(const n of NAMES)assert(!n.includes(' '), 'color name must be one word: '+n);

// extra bank also unique vs auburn/car extras
for(const col of CV_COLORS){
  if(!col.extras)continue;
  for(const e of col.extras){
    assert(!sheet.has(e.toLowerCase()), 'chart extra "'+e+'" is a sheet word');
    if(seen.has(e.toLowerCase())&&!col.sheet) throw new Error('chart extra "'+e+'" also used as a practice extra');
    if(!col.sheet){
      assert(!seen.has(e.toLowerCase()), 'chart extra "'+e+'" is already used');
      seen.set(e.toLowerCase(), col.phrase);
    }
  }
}

// every practice and chart word maps to exactly one color
const wordMap=new Map();
function claim(word,phrase,src){
  const k=word.toLowerCase();
  if(wordMap.has(k)&&wordMap.get(k)!==phrase) throw new Error('word "'+word+'" maps to both '+wordMap.get(k)+' and '+phrase+' ('+src+')');
  wordMap.set(k,phrase);
  assert.equal(wordColor(word),phrase,'wordColor('+word+') should be '+phrase+' got '+wordColor(word));
}
for(const c of CV_CARDS){
  claim(c.word,c.phrase,'sheet');
  for(const e of c.extras)claim(e,c.phrase,c.word+' extras');
}
for(const col of CV_COLORS){
  if(!col.extras)continue;
  for(const e of col.extras)claim(e,col.phrase,col.phrase+' extras');
}
assert(wordMap.size>=15*16,'expected a large unique word pool, got '+wordMap.size);

function assertOneCorrect(choices,answer,label){
  assert.equal(choices.length,4,label+' length '+choices);
  assert.equal(choices.filter(x=>x===answer).length,1,label+' needs exactly one correct: '+choices);
  assert.equal(new Set(choices.map(x=>x.toLowerCase())).size,4,'duplicate choices '+label+': '+choices);
}
function assertVariedWords(card,choices,answer,label){
  const dist=choices.filter(x=>x!==answer);
  const vowels=[];
  for(const d of dist){
    const phrase=wordColor(d);
    assert(phrase, label+' unknown distractor '+d);
    assert.notEqual(phrase,card.phrase,label+' distractor "'+d+'" shares the answer vowel '+card.phrase);
    vowels.push(phrase);
  }
  assert.equal(new Set(vowels).size,vowels.length,label+' two distractors share a vowel: '+dist+' -> '+vowels);
}

// sampled choice sets
for(const card of CV_CARDS){
  for(const k of Object.keys(CV_LAST))delete CV_LAST[k];
  const colorSets=new Set(), wordSets=new Set(), sameSets=new Set();
  const colorPrompts=new Set(), wordAnswers=new Set(), sameAnswers=new Set(), samePrompts=new Set();
  let prevColor=null, prevWord=null, prevSame=null;
  for(let i=0;i<40;i++){
    const cols=pickColorChoices(card,4,undefined,prevColor);
    assertOneCorrect(cols.choices,cols.answer,card.word+' color');
    assert.equal(cols.answer,colorName(card.phrase));
    for(const c of cols.choices){
      assert(!c.includes(' '),'color choice must be one word: '+c);
      assert(c!=='Star'&&c!=='Car'&&c!=='CAR STAR','CAR STAR must not be a color option: '+cols.choices);
      assert(NAMES.includes(c),'unknown color choice '+c);
    }
    assert.notEqual(cols.distKey,prevColor,'repeated color distractors for '+card.word+': '+cols.distKey);
    colorSets.add(cols.distKey);
    prevColor=cols.distKey;

    const words=pickWordChoices(card,4,undefined,prevWord);
    assertOneCorrect(words.choices,words.answer,card.word+' word');
    assert(bankWords(card).includes(words.answer),'color→word answer must be from this bank');
    assertVariedWords(card,words.choices,words.answer,card.word+' word');
    if(prevWord){
      assert.notEqual(words.distKey,prevWord.distKey,'repeated word distractors for '+card.word);
      assert.notEqual(words.answer.toLowerCase(),prevWord.answer.toLowerCase(),'repeated correct word for '+card.word+': '+words.answer);
    }
    wordSets.add(words.distKey);
    wordAnswers.add(words.answer.toLowerCase());
    prevWord=words;

    const same=pickSameChoices(card,4,undefined,prevSame);
    assertOneCorrect(same.choices,same.answer,card.word+' same');
    assert(bankWords(card).includes(same.answer),'same-sound answer must be from this color bank');
    assert(bankWords(card).includes(same.prompt),'same-sound prompt must be from this color bank');
    assert.notEqual(same.prompt,same.answer,'same-sound prompt and answer should differ');
    assert(!same.choices.includes(same.prompt),'prompt should not also be a choice');
    assertVariedWords(card,same.choices,same.answer,card.word+' same');
    if(prevSame){
      assert.notEqual(same.distKey,prevSame.distKey,'repeated same-sound distractors for '+card.word);
      assert.notEqual(same.answer.toLowerCase(),prevSame.answer.toLowerCase(),'repeated same-sound answer for '+card.word+': '+same.answer);
      assert.notEqual(same.prompt.toLowerCase(),prevSame.prompt.toLowerCase(),'repeated same-sound prompt for '+card.word+': '+same.prompt);
    }
    sameSets.add(same.distKey);
    sameAnswers.add(same.answer.toLowerCase());
    samePrompts.add(same.prompt.toLowerCase());
    prevSame=same;

    for(const mode of ['vowel-color','vowel-word','vowel-same']){
      const q=pickVowelQ(mode,card);
      assertOneCorrect(q.choices,q.answer,mode+' '+card.word);
      assert.equal(q.sheet,card.word,'FSRS card stays the sheet word');
      assert.equal(q.phrase,card.phrase);
      assert.equal(q.colorName,colorName(card.phrase));
      if(mode==='vowel-color'){
        assert.equal(q.answer,colorName(card.phrase));
        assert(bankWords(card).includes(q.promptWord),mode+' prompt should be sheet or extra');
        colorPrompts.add(q.promptWord);
      }
      if(mode==='vowel-word'){
        assert.equal(q.prompt,colorName(card.phrase));
        assert(!q.prompt.includes(' '),'color prompt should be one word');
        assert(bankWords(card).includes(q.answer));
        assertVariedWords(card,q.choices,q.answer,mode+' '+card.word);
      }
      if(mode==='vowel-same'){
        assertVariedWords(card,q.choices,q.answer,mode+' '+card.word);
      }
    }
  }
  assert(colorSets.size>=3, card.word+' color distractor variety, got '+colorSets.size);
  assert(wordSets.size>=10, card.word+' word distractor variety, got '+wordSets.size);
  assert(sameSets.size>=10, card.word+' same-sound distractor variety, got '+sameSets.size);
  assert(colorPrompts.size>=3, card.word+' should quiz a mix of sheet + extras, got '+[...colorPrompts]);
  assert(colorPrompts.has(card.word), card.word+' should still appear as a prompt sometimes');
  assert(wordAnswers.size>=8, card.word+' color→word answers should vary, got '+[...wordAnswers]);
  assert(sameAnswers.size>=8, card.word+' same-sound answers should vary, got '+[...sameAnswers]);
  assert(samePrompts.size>=8, card.word+' same-sound prompts should vary, got '+[...samePrompts]);
}

console.log('VOWEL DATA OK —',CV_CARDS.length,'sheet words,',CV_COLORS.length,'chart colors,',seen.size,'extra examples,',wordMap.size,'unique bank words');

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
