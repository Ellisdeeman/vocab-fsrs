// Color Vowel® practice (American English). Names follow Taylor & Thompson.
// Sheet words are the 15-item practice table. AUBURN DOG and CAR STAR stay
// on the reference chart; CAR STAR is not used as a multiple-choice color
// (Car is not a color name). Color *choices* use the one-word name only;
// the full key phrase is reserved for feedback, the chart, and speech.
const CV_COLORS=[
  {id:"green",name:"Green",phrase:"GREEN TEA",ipa:"i",hex:"#1f8a4c",sheet:"Meet"},
  {id:"silver",name:"Silver",phrase:"SILVER PIN",ipa:"ɪ",hex:"#8b919c",sheet:"Fish"},
  {id:"gray",name:"Gray",phrase:"GRAY DAY",ipa:"eɪ",hex:"#7b8c9e",sheet:"Name"},
  {id:"red",name:"Red",phrase:"RED PEPPER",ipa:"ɛ",hex:"#d32f2f",sheet:"Bread"},
  {id:"black",name:"Black",phrase:"BLACK CAT",ipa:"æ",hex:"#2a2a2a",sheet:"Class"},
  {id:"olive",name:"Olive",phrase:"OLIVE SOCK",ipa:"ɑ",hex:"#6b8e23",sheet:"Shop"},
  {id:"auburn",name:"Auburn",phrase:"AUBURN DOG",ipa:"ɔ",hex:"#8b3a2a",sheet:null,extras:["dog","thought","walk","long","coffee","daughter","talk","law","saw","call","caught","bought","author","autumn","song","off"]},
  {id:"rose",name:"Rose",phrase:"ROSE BOAT",ipa:"oʊ",hex:"#c45c7a",sheet:"Phone"},
  {id:"blue",name:"Blue",phrase:"BLUE MOON",ipa:"u",hex:"#2a6edb",sheet:"School"},
  {id:"wooden",name:"Wooden",phrase:"WOODEN HOOK",ipa:"ʊ",hex:"#a67c52",sheet:"Good"},
  {id:"mustard",name:"Mustard",phrase:"MUSTARD CUP",ipa:"ʌ",hex:"#d4a017",sheet:"Bus"},
  {id:"purple",name:"Purple",phrase:"PURPLE SHIRT",ipa:"ɝ",hex:"#7b3fa0",sheet:"First"},
  {id:"orange",name:"Orange",phrase:"ORANGE DOOR",ipa:"ɔr",hex:"#e07020",sheet:"Four"},
  {id:"white",name:"White",phrase:"WHITE TIE",ipa:"aɪ",hex:"#f4f4f4",sheet:"Night"},
  {id:"brown",name:"Brown",phrase:"BROWN COW",ipa:"aʊ",hex:"#8b5a2b",sheet:"Now"},
  {id:"turquoise",name:"Turquoise",phrase:"TURQUOISE TOY",ipa:"ɔɪ",hex:"#1f9e99",sheet:"Choice"},
  {id:"car",name:"Star",phrase:"CAR STAR",ipa:"ɑr",hex:"#c49a2a",sheet:null,extras:["car","star","far","park","hard","start","dark","part","heart","art","farm","yard","arm","large","mark","smart"],noChoice:true}
];

const CV_CARDS=[
  {word:"Meet",phrase:"GREEN TEA",ipa:"i",stress:["M","ee","t"],extras:["see","team","sleep","people","eat","leave","these","feel","need","keep","cheap","speak","three","please","easy","week"]},
  {word:"Fish",phrase:"SILVER PIN",ipa:"ɪ",stress:["F","i","sh"],extras:["sit","big","win","little","give","kitchen","this","rich","six","milk","think","which","city","busy","build","women"]},
  {word:"Name",phrase:"GRAY DAY",ipa:"eɪ",stress:["N","a","me"],extras:["say","wait","late","play","eight","they","made","same","day","way","take","make","great","change","place","rain"]},
  {word:"Bread",phrase:"RED PEPPER",ipa:"ɛ",stress:["Br","ea","d"],extras:["bed","head","said","friend","yes","get","went","left","ten","men","when","next","help","well","tell","best"]},
  {word:"Class",phrase:"BLACK CAT",ipa:"æ",stress:["Cl","a","ss"],extras:["cat","hat","bag","laugh","apple","map","sad","back","that","have","man","hand","land","thank","family","happen"]},
  {word:"Shop",phrase:"OLIVE SOCK",ipa:"ɑ",stress:["Sh","o","p"],extras:["stop","hot","father","box","job","rock","pot","clock","top","not","lot","possible","doctor","problem","college","common"]},
  {word:"Phone",phrase:"ROSE BOAT",ipa:"oʊ",stress:["Ph","o","ne"],extras:["go","home","coat","show","know","open","both","road","most","over","only","old","hope","though","cold","told"]},
  {word:"School",phrase:"BLUE MOON",ipa:"u",stress:["Sch","oo","l"],extras:["food","soon","too","who","group","move","true","room","two","do","through","moon","cool","pool","rule","truth"]},
  {word:"Good",phrase:"WOODEN HOOK",ipa:"ʊ",stress:["G","oo","d"],extras:["book","look","put","could","full","push","took","should","would","cook","hook","wood","foot","sugar","woman","pull"]},
  {word:"Bus",phrase:"MUSTARD CUP",ipa:"ʌ",stress:["B","u","s"],extras:["cup","love","some","sun","come","young","does","run","but","up","one","much","just","under","other","mother"]},
  {word:"First",phrase:"PURPLE SHIRT",ipa:"ɝ",stress:["F","ir","st"],extras:["her","word","learn","bird","work","early","earth","turn","girl","world","hurt","heard","serve","certain","person","church"]},
  {word:"Four",phrase:"ORANGE DOOR",ipa:"ɔr",stress:["F","our",""],extras:["more","door","store","war","sport","before","floor","short","born","morning","corner","order","important","course","horse","north"]},
  {word:"Night",phrase:"WHITE TIE",ipa:"aɪ",stress:["N","igh","t"],extras:["my","time","like","high","buy","light","right","fine","why","try","sky","nice","life","while","find","kind"]},
  {word:"Now",phrase:"BROWN COW",ipa:"aʊ",stress:["N","ow",""],extras:["how","out","house","down","sound","mouth","town","cloud","about","around","found","ground","count","mountain","thousand","south"]},
  {word:"Choice",phrase:"TURQUOISE TOY",ipa:"ɔɪ",stress:["Ch","oi","ce"],extras:["boy","join","voice","oil","enjoy","point","noise","coin","toy","joy","boil","soil","avoid","employ","destroy","loyal"]}
];

const CV_ANSWER={Meet:"GREEN TEA",Fish:"SILVER PIN",Name:"GRAY DAY",Bread:"RED PEPPER",Class:"BLACK CAT",Shop:"OLIVE SOCK",Phone:"ROSE BOAT",School:"BLUE MOON",Good:"WOODEN HOOK",Bus:"MUSTARD CUP",First:"PURPLE SHIRT",Four:"ORANGE DOOR",Night:"WHITE TIE",Now:"BROWN COW",Choice:"TURQUOISE TOY"};

// Confusable vowel neighbors, used as occasional distractors.
const CV_NEIGHBORS={
  "GREEN TEA":["SILVER PIN"],
  "SILVER PIN":["GREEN TEA"],
  "GRAY DAY":["RED PEPPER","WHITE TIE"],
  "RED PEPPER":["BLACK CAT","MUSTARD CUP","GRAY DAY"],
  "BLACK CAT":["RED PEPPER","MUSTARD CUP"],
  "OLIVE SOCK":["AUBURN DOG","MUSTARD CUP"],
  "AUBURN DOG":["OLIVE SOCK","MUSTARD CUP","ORANGE DOOR"],
  "ROSE BOAT":["BLUE MOON","OLIVE SOCK"],
  "BLUE MOON":["WOODEN HOOK","ROSE BOAT"],
  "WOODEN HOOK":["BLUE MOON","MUSTARD CUP"],
  "MUSTARD CUP":["RED PEPPER","OLIVE SOCK","WOODEN HOOK"],
  "PURPLE SHIRT":["ORANGE DOOR"],
  "ORANGE DOOR":["PURPLE SHIRT","AUBURN DOG"],
  "WHITE TIE":["BROWN COW","GRAY DAY"],
  "BROWN COW":["WHITE TIE","TURQUOISE TOY"],
  "TURQUOISE TOY":["BROWN COW","ORANGE DOOR"]
};

const CV_LAST={};

function cvShuffle(a,rnd){rnd=rnd||Math.random;a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(rnd()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
function cvColor(key){if(!key)return;const k=String(key);return CV_COLORS.find(c=>c.phrase===k||c.name===k||c.id===k||c.name.toLowerCase()===k.toLowerCase());}
function cvCard(word){return CV_CARDS.find(c=>c.word===word);}
function colorName(key){const c=cvColor(key);return c?c.name:key;}
function choiceColors(){return CV_COLORS.filter(c=>!c.noChoice);}
function bankWords(card){return[card.word].concat(card.extras||[]);}
function wordsForPhrase(phrase){
  const card=CV_CARDS.find(c=>c.phrase===phrase);
  if(card)return bankWords(card);
  const col=cvColor(phrase);
  return(col&&col.extras)||[];
}
function wordColor(word){
  if(!word)return;
  const k=String(word).toLowerCase();
  for(const c of CV_CARDS){
    if(c.word.toLowerCase()===k||(c.extras||[]).some(e=>e.toLowerCase()===k))return c.phrase;
  }
  for(const c of CV_COLORS){
    if((c.extras||[]).some(e=>e.toLowerCase()===k))return c.phrase;
  }
}
function otherWords(card){
  const out=[];
  CV_CARDS.forEach(c=>{if(c.word!==card.word)out.push(...bankWords(c));});
  CV_COLORS.forEach(c=>{if(!c.sheet&&c.extras)out.push(...c.extras);});
  return out;
}
function neighborPhrases(phrase){return(CV_NEIGHBORS[phrase]||[]).filter(p=>p!==phrase);}
function distKey(choices,answer){return choices.filter(c=>c!==answer).map(x=>String(x).toLowerCase()).sort().join('|');}
function lower(w){return String(w).toLowerCase();}
function prevInfo(prev){
  if(!prev)return{distKey:null,answer:null,prompt:null,words:[]};
  if(typeof prev==='string')return{distKey:prev,answer:null,prompt:null,words:[]};
  return{distKey:prev.distKey||null,answer:prev.answer||null,prompt:prev.prompt||null,words:prev.words||[]};
}
function pickFresh(pool,rnd,avoid,recent){
  const avoidS=new Set((avoid||[]).map(lower));
  const recS=new Set((recent||[]).map(lower));
  const open=pool.filter(w=>!avoidS.has(lower(w)));
  const fresh=open.filter(w=>!recS.has(lower(w)));
  const src=fresh.length?fresh:(open.length?open:pool);
  if(!src||!src.length)return;
  return cvShuffle(src,rnd)[0];
}
function pickPrompt(card,rnd,recent){
  // About half the time use the sheet word; otherwise an extra from the bank.
  if((rnd||Math.random)()<0.5)return card.word;
  return pickFresh(card.extras,rnd,[],recent)||cvShuffle(card.extras,rnd)[0];
}
function pickMix(preferred,rest,n,rnd){
  const have=[],used=new Set();
  const take=w=>{const k=lower(w);if(used.has(k))return;used.add(k);have.push(w);};
  cvShuffle(preferred,rnd).forEach(w=>{if(have.length<Math.min(1,n))take(w);});
  cvShuffle(rest,rnd).forEach(w=>{if(have.length<n)take(w);});
  return have;
}
function withNewSet(build,prev,rnd,tries){
  return withNewPick(build,prev,rnd,{tries:tries});
}
function withNewPick(build,prev,rnd,flags){
  const p=prevInfo(prev);
  flags=flags||{};
  const tries=flags.tries||24;
  let last=null;
  for(let i=0;i<tries;i++){
    const r=build();
    r.distKey=distKey(r.choices,r.answer);
    last=r;
    if(p.distKey&&r.distKey===p.distKey)continue;
    if(flags.avoidAnswer&&p.answer&&lower(r.answer)===lower(p.answer))continue;
    if(flags.avoidPrompt&&p.prompt&&r.prompt&&lower(r.prompt)===lower(p.prompt))continue;
    return r;
  }
  return last;
}
function storeLast(key,rec){
  const prev=prevInfo(CV_LAST[key]);
  const add=[...(rec.choices||[])];
  if(rec.prompt)add.push(rec.prompt);
  if(rec.answer)add.push(rec.answer);
  CV_LAST[key]={distKey:rec.distKey,answer:rec.answer,prompt:rec.prompt||null,words:prev.words.concat(add).slice(-36)};
}

function pickColorPhrases(card,n,rnd){
  const neigh=neighborPhrases(card.phrase).filter(p=>wordsForPhrase(p).length);
  const rest=CV_COLORS.map(c=>c.phrase).filter(p=>p!==card.phrase&&!neigh.includes(p)&&wordsForPhrase(p).length);
  const picked=[];
  if(neigh.length&&(rnd||Math.random)()<0.75)picked.push(cvShuffle(neigh,rnd)[0]);
  cvShuffle(rest.concat(neigh.filter(p=>!picked.includes(p))),rnd).forEach(p=>{if(picked.length<n)picked.push(p);});
  return picked;
}
function pickWordDistractors(card,n,rnd,avoid,recent){
  const colors=pickColorPhrases(card,n,rnd);
  const dist=[];
  const used=new Set((avoid||[]).map(lower));
  const usedP=new Set();
  for(const p of colors){
    const w=pickFresh(wordsForPhrase(p),rnd,[...used],recent);
    if(!w)continue;
    dist.push(w);
    used.add(lower(w));
    usedP.add(p);
  }
  if(dist.length<n){
    const more=otherWords(card).filter(w=>!used.has(lower(w))&&!usedP.has(wordColor(w)));
    for(const w of cvShuffle(more,rnd)){
      if(dist.length>=n)break;
      dist.push(w);
      used.add(lower(w));
      usedP.add(wordColor(w));
    }
  }
  return dist.slice(0,n);
}

function pickColorChoices(card,n,rnd,prev){
  n=n||4;
  const answer=colorName(card.phrase);
  const neigh=neighborPhrases(card.phrase).map(colorName).filter(nm=>nm!==answer);
  const rest=choiceColors().map(c=>c.name).filter(nm=>nm!==answer&&!neigh.includes(nm));
  return withNewSet(()=>{
    const dist=pickMix(neigh,rest,n-1,rnd);
    return{answer,choices:cvShuffle([answer].concat(dist),rnd)};
  },prev,rnd);
}
function pickWordChoices(card,n,rnd,prev){
  n=n||4;
  const p=prevInfo(prev);
  return withNewPick(()=>{
    const answer=pickFresh(bankWords(card),rnd,p.answer?[p.answer]:[],p.words);
    const dist=pickWordDistractors(card,n-1,rnd,[answer],p.words);
    return{answer,choices:cvShuffle([answer].concat(dist),rnd)};
  },prev,rnd,{avoidAnswer:true});
}
function pickSameChoices(card,n,rnd,prev){
  n=n||4;
  const p=prevInfo(prev);
  return withNewPick(()=>{
    const prompt=pickFresh(bankWords(card),rnd,p.prompt?[p.prompt]:[],p.words);
    const answer=pickFresh(bankWords(card),rnd,[prompt].concat(p.answer?[p.answer]:[]),p.words);
    const dist=pickWordDistractors(card,n-1,rnd,[prompt,answer],p.words);
    return{prompt,answer,choices:cvShuffle([answer].concat(dist),rnd)};
  },prev,rnd,{avoidAnswer:true,avoidPrompt:true});
}

function pickVowelQ(mode,card,rnd){
  const key=mode+'|'+card.word;
  const prev=CV_LAST[key];
  if(mode==='vowel-word'){
    const w=pickWordChoices(card,4,rnd,prev);
    storeLast(key,w);
    return{kind:'word',prompt:colorName(card.phrase),promptWord:w.answer,color:card.phrase,colorName:colorName(card.phrase),answer:w.answer,choices:w.choices,sheet:card.word,phrase:card.phrase};
  }
  if(mode==='vowel-same'){
    const s=pickSameChoices(card,4,rnd,prev);
    storeLast(key,s);
    return{kind:'same',prompt:s.prompt,promptWord:s.prompt,color:card.phrase,colorName:colorName(card.phrase),answer:s.answer,choices:s.choices,sheet:card.word,phrase:card.phrase};
  }
  const c=pickColorChoices(card,4,rnd,prev);
  const promptWord=pickPrompt(card,rnd,prevInfo(prev).words);
  storeLast(key,Object.assign({},c,{prompt:promptWord,answer:c.answer}));
  return{kind:'color',prompt:promptWord,promptWord,color:card.phrase,colorName:c.answer,answer:c.answer,choices:c.choices,sheet:card.word,phrase:card.phrase};
}

const VOWELS={CV_COLORS,CV_CARDS,CV_ANSWER,CV_NEIGHBORS,CV_LAST,cvColor,cvCard,colorName,choiceColors,bankWords,wordsForPhrase,wordColor,pickColorChoices,pickWordChoices,pickSameChoices,pickVowelQ,pickPrompt,cvShuffle,distKey};
if(typeof module!=='undefined')module.exports=VOWELS;
