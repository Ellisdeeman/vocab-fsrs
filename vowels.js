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
  {id:"auburn",name:"Auburn",phrase:"AUBURN DOG",ipa:"ɔ",hex:"#8b3a2a",sheet:null,extras:["dog","thought","walk","long","coffee","daughter"]},
  {id:"rose",name:"Rose",phrase:"ROSE BOAT",ipa:"oʊ",hex:"#c45c7a",sheet:"Phone"},
  {id:"blue",name:"Blue",phrase:"BLUE MOON",ipa:"u",hex:"#2a6edb",sheet:"School"},
  {id:"wooden",name:"Wooden",phrase:"WOODEN HOOK",ipa:"ʊ",hex:"#a67c52",sheet:"Good"},
  {id:"mustard",name:"Mustard",phrase:"MUSTARD CUP",ipa:"ʌ",hex:"#d4a017",sheet:"Bus"},
  {id:"purple",name:"Purple",phrase:"PURPLE SHIRT",ipa:"ɝ",hex:"#7b3fa0",sheet:"First"},
  {id:"orange",name:"Orange",phrase:"ORANGE DOOR",ipa:"ɔr",hex:"#e07020",sheet:"Four"},
  {id:"white",name:"White",phrase:"WHITE TIE",ipa:"aɪ",hex:"#f4f4f4",sheet:"Night"},
  {id:"brown",name:"Brown",phrase:"BROWN COW",ipa:"aʊ",hex:"#8b5a2b",sheet:"Now"},
  {id:"turquoise",name:"Turquoise",phrase:"TURQUOISE TOY",ipa:"ɔɪ",hex:"#1f9e99",sheet:"Choice"},
  {id:"car",name:"Star",phrase:"CAR STAR",ipa:"ɑr",hex:"#c49a2a",sheet:null,extras:["car","star","far","park","hard","start"],noChoice:true}
];

const CV_CARDS=[
  {word:"Meet",phrase:"GREEN TEA",ipa:"i",stress:["M","ee","t"],extras:["see","team","sleep","people","eat","leave","these","feel"]},
  {word:"Fish",phrase:"SILVER PIN",ipa:"ɪ",stress:["F","i","sh"],extras:["sit","big","win","little","give","kitchen","this","rich"]},
  {word:"Name",phrase:"GRAY DAY",ipa:"eɪ",stress:["N","a","me"],extras:["say","wait","late","play","eight","they","made","same"]},
  {word:"Bread",phrase:"RED PEPPER",ipa:"ɛ",stress:["Br","ea","d"],extras:["bed","head","said","friend","yes","get","went","left"]},
  {word:"Class",phrase:"BLACK CAT",ipa:"æ",stress:["Cl","a","ss"],extras:["cat","hat","bag","laugh","apple","map","sad","back"]},
  {word:"Shop",phrase:"OLIVE SOCK",ipa:"ɑ",stress:["Sh","o","p"],extras:["stop","hot","father","box","job","rock","pot","clock"]},
  {word:"Phone",phrase:"ROSE BOAT",ipa:"oʊ",stress:["Ph","o","ne"],extras:["go","home","coat","show","know","open","both","road"]},
  {word:"School",phrase:"BLUE MOON",ipa:"u",stress:["Sch","oo","l"],extras:["food","soon","too","who","group","move","true","room"]},
  {word:"Good",phrase:"WOODEN HOOK",ipa:"ʊ",stress:["G","oo","d"],extras:["book","look","put","could","full","push","took","should"]},
  {word:"Bus",phrase:"MUSTARD CUP",ipa:"ʌ",stress:["B","u","s"],extras:["cup","love","some","sun","come","young","does","run"]},
  {word:"First",phrase:"PURPLE SHIRT",ipa:"ɝ",stress:["F","ir","st"],extras:["her","word","learn","bird","work","early","earth","turn"]},
  {word:"Four",phrase:"ORANGE DOOR",ipa:"ɔr",stress:["F","our",""],extras:["more","door","store","war","sport","before","floor","short"]},
  {word:"Night",phrase:"WHITE TIE",ipa:"aɪ",stress:["N","igh","t"],extras:["my","time","like","high","buy","light","right","fine"]},
  {word:"Now",phrase:"BROWN COW",ipa:"aʊ",stress:["N","ow",""],extras:["how","out","house","down","sound","mouth","town","cloud"]},
  {word:"Choice",phrase:"TURQUOISE TOY",ipa:"ɔɪ",stress:["Ch","oi","ce"],extras:["boy","join","voice","oil","enjoy","point","noise","coin"]}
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
function otherWords(card){
  const out=[];
  CV_CARDS.forEach(c=>{if(c.word!==card.word)out.push(...bankWords(c));});
  CV_COLORS.forEach(c=>{if(!c.sheet&&c.extras)out.push(...c.extras);});
  return out;
}
function neighborPhrases(phrase){return(CV_NEIGHBORS[phrase]||[]).filter(p=>p!==phrase);}
function distKey(choices,answer){return choices.filter(c=>c!==answer).map(x=>String(x).toLowerCase()).sort().join('|');}
function pickPrompt(card,rnd){
  // About half the time use the sheet word; otherwise an extra from the bank.
  if((rnd||Math.random)()<0.5)return card.word;
  return cvShuffle(card.extras,rnd)[0];
}
function pickMix(preferred,rest,n,rnd){
  const have=[],used=new Set();
  const take=w=>{const k=String(w).toLowerCase();if(used.has(k))return;used.add(k);have.push(w);};
  cvShuffle(preferred,rnd).forEach(w=>{if(have.length<Math.min(1,n))take(w);});
  cvShuffle(rest,rnd).forEach(w=>{if(have.length<n)take(w);});
  return have;
}
function withNewSet(build,prev,rnd,tries){
  tries=tries||16;
  let last=null,key='';
  for(let i=0;i<tries;i++){
    const r=build();
    key=distKey(r.choices,r.answer);
    r.distKey=key;
    last=r;
    if(!prev||key!==prev)return r;
  }
  return last;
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
  const answerPool=bankWords(card);
  const neighW=neighborPhrases(card.phrase).flatMap(wordsForPhrase);
  const rest=otherWords(card).filter(w=>!neighW.includes(w));
  return withNewSet(()=>{
    const answer=cvShuffle(answerPool,rnd)[0];
    const dist=pickMix(neighW,rest,n-1,rnd);
    return{answer,choices:cvShuffle([answer].concat(dist),rnd)};
  },prev,rnd);
}
function pickSameChoices(card,n,rnd,prev){
  n=n||4;
  const promptPool=bankWords(card);
  const neighW=neighborPhrases(card.phrase).flatMap(wordsForPhrase);
  const rest=otherWords(card).filter(w=>!neighW.includes(w));
  return withNewSet(()=>{
    const pool=cvShuffle(promptPool,rnd);
    const prompt=pool[0], answer=pool[1]||pool[0];
    const dist=pickMix(neighW,rest,n-1,rnd).filter(w=>w.toLowerCase()!==answer.toLowerCase()&&w.toLowerCase()!==prompt.toLowerCase());
    while(dist.length<n-1){
      const extra=cvShuffle(rest,rnd).find(w=>!dist.includes(w)&&w!==answer&&w!==prompt);
      if(!extra)break;
      dist.push(extra);
    }
    return{prompt,answer,choices:cvShuffle([answer].concat(dist.slice(0,n-1)),rnd)};
  },prev,rnd);
}

function pickVowelQ(mode,card,rnd){
  const key=mode+'|'+card.word;
  const prev=CV_LAST[key];
  if(mode==='vowel-word'){
    const w=pickWordChoices(card,4,rnd,prev);
    CV_LAST[key]=w.distKey;
    return{kind:'word',prompt:colorName(card.phrase),promptWord:w.answer,color:card.phrase,colorName:colorName(card.phrase),answer:w.answer,choices:w.choices,sheet:card.word,phrase:card.phrase};
  }
  if(mode==='vowel-same'){
    const s=pickSameChoices(card,4,rnd,prev);
    CV_LAST[key]=s.distKey;
    return{kind:'same',prompt:s.prompt,promptWord:s.prompt,color:card.phrase,colorName:colorName(card.phrase),answer:s.answer,choices:s.choices,sheet:card.word,phrase:card.phrase};
  }
  const c=pickColorChoices(card,4,rnd,prev);
  const promptWord=pickPrompt(card,rnd);
  CV_LAST[key]=c.distKey;
  return{kind:'color',prompt:promptWord,promptWord,color:card.phrase,colorName:c.answer,answer:c.answer,choices:c.choices,sheet:card.word,phrase:card.phrase};
}

const VOWELS={CV_COLORS,CV_CARDS,CV_ANSWER,CV_NEIGHBORS,CV_LAST,cvColor,cvCard,colorName,choiceColors,bankWords,pickColorChoices,pickWordChoices,pickSameChoices,pickVowelQ,pickPrompt,cvShuffle,distKey};
if(typeof module!=='undefined')module.exports=VOWELS;
