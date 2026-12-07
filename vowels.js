// Color Vowel® practice (American English). Names follow Taylor & Thompson.
// Sheet words are the 15-item practice table. AUBURN DOG and CAR STAR are
// additional chart colors (used as color distractors and in the reference chart).
const CV_COLORS=[
  {id:"green",phrase:"GREEN TEA",ipa:"i",hex:"#1f8a4c",sheet:"Meet"},
  {id:"silver",phrase:"SILVER PIN",ipa:"ɪ",hex:"#8b919c",sheet:"Fish"},
  {id:"gray",phrase:"GRAY DAY",ipa:"eɪ",hex:"#7b8c9e",sheet:"Name"},
  {id:"red",phrase:"RED PEPPER",ipa:"ɛ",hex:"#d32f2f",sheet:"Bread"},
  {id:"black",phrase:"BLACK CAT",ipa:"æ",hex:"#2a2a2a",sheet:"Class"},
  {id:"olive",phrase:"OLIVE SOCK",ipa:"ɑ",hex:"#6b8e23",sheet:"Shop"},
  {id:"auburn",phrase:"AUBURN DOG",ipa:"ɔ",hex:"#8b3a2a",sheet:null,extras:["dog","thought","walk","long","coffee","daughter"]},
  {id:"rose",phrase:"ROSE BOAT",ipa:"oʊ",hex:"#c45c7a",sheet:"Phone"},
  {id:"blue",phrase:"BLUE MOON",ipa:"u",hex:"#2a6edb",sheet:"School"},
  {id:"wooden",phrase:"WOODEN HOOK",ipa:"ʊ",hex:"#a67c52",sheet:"Good"},
  {id:"mustard",phrase:"MUSTARD CUP",ipa:"ʌ",hex:"#d4a017",sheet:"Bus"},
  {id:"purple",phrase:"PURPLE SHIRT",ipa:"ɝ",hex:"#7b3fa0",sheet:"First"},
  {id:"orange",phrase:"ORANGE DOOR",ipa:"ɔr",hex:"#e07020",sheet:"Four"},
  {id:"white",phrase:"WHITE TIE",ipa:"aɪ",hex:"#f4f4f4",sheet:"Night"},
  {id:"brown",phrase:"BROWN COW",ipa:"aʊ",hex:"#8b5a2b",sheet:"Now"},
  {id:"turquoise",phrase:"TURQUOISE TOY",ipa:"ɔɪ",hex:"#1f9e99",sheet:"Choice"},
  {id:"car",phrase:"CAR STAR",ipa:"ɑr",hex:"#c49a2a",sheet:null,extras:["car","star","far","park","hard","start"]}
];

const CV_CARDS=[
  {word:"Meet",phrase:"GREEN TEA",ipa:"i",stress:["M","ee","t"],extras:["see","team","sleep","people","eat","leave"]},
  {word:"Fish",phrase:"SILVER PIN",ipa:"ɪ",stress:["F","i","sh"],extras:["sit","big","win","little","give","kitchen"]},
  {word:"Name",phrase:"GRAY DAY",ipa:"eɪ",stress:["N","a","me"],extras:["say","wait","late","play","eight","they"]},
  {word:"Bread",phrase:"RED PEPPER",ipa:"ɛ",stress:["Br","ea","d"],extras:["bed","head","said","friend","yes","get"]},
  {word:"Class",phrase:"BLACK CAT",ipa:"æ",stress:["Cl","a","ss"],extras:["cat","hat","bag","laugh","apple","map"]},
  {word:"Shop",phrase:"OLIVE SOCK",ipa:"ɑ",stress:["Sh","o","p"],extras:["stop","hot","father","box","job","rock"]},
  {word:"Phone",phrase:"ROSE BOAT",ipa:"oʊ",stress:["Ph","o","ne"],extras:["go","home","coat","show","know","open"]},
  {word:"School",phrase:"BLUE MOON",ipa:"u",stress:["Sch","oo","l"],extras:["food","blue","too","who","group","move"]},
  {word:"Good",phrase:"WOODEN HOOK",ipa:"ʊ",stress:["G","oo","d"],extras:["book","look","put","could","full","push"]},
  {word:"Bus",phrase:"MUSTARD CUP",ipa:"ʌ",stress:["B","u","s"],extras:["cup","love","some","sun","come","young"]},
  {word:"First",phrase:"PURPLE SHIRT",ipa:"ɝ",stress:["F","ir","st"],extras:["her","word","learn","bird","work","early"]},
  {word:"Four",phrase:"ORANGE DOOR",ipa:"ɔr",stress:["F","our",""],extras:["more","door","store","war","sport","before"]},
  {word:"Night",phrase:"WHITE TIE",ipa:"aɪ",stress:["N","igh","t"],extras:["my","time","like","high","buy","light"]},
  {word:"Now",phrase:"BROWN COW",ipa:"aʊ",stress:["N","ow",""],extras:["how","out","house","down","sound","mouth"]},
  {word:"Choice",phrase:"TURQUOISE TOY",ipa:"ɔɪ",stress:["Ch","oi","ce"],extras:["boy","join","voice","oil","enjoy","point"]}
];

const CV_ANSWER={Meet:"GREEN TEA",Fish:"SILVER PIN",Name:"GRAY DAY",Bread:"RED PEPPER",Class:"BLACK CAT",Shop:"OLIVE SOCK",Phone:"ROSE BOAT",School:"BLUE MOON",Good:"WOODEN HOOK",Bus:"MUSTARD CUP",First:"PURPLE SHIRT",Four:"ORANGE DOOR",Night:"WHITE TIE",Now:"BROWN COW",Choice:"TURQUOISE TOY"};

function cvShuffle(a,rnd){rnd=rnd||Math.random;a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(rnd()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
function cvColor(phrase){return CV_COLORS.find(c=>c.phrase===phrase);}
function cvCard(word){return CV_CARDS.find(c=>c.word===word);}

function pickColorChoices(phrase,n,rnd){
  n=n||4;
  const all=CV_COLORS.map(c=>c.phrase).filter(p=>p!==phrase);
  return cvShuffle([phrase].concat(cvShuffle(all,rnd).slice(0,n-1)),rnd);
}
function pickWordChoices(word,n,rnd){
  n=n||4;
  const all=CV_CARDS.map(c=>c.word).filter(w=>w!==word);
  return cvShuffle([word].concat(cvShuffle(all,rnd).slice(0,n-1)),rnd);
}
function pickSameChoices(card,n,rnd){
  n=n||4;
  const answer=cvShuffle(card.extras,rnd)[0];
  const pool=CV_CARDS.filter(c=>c.word!==card.word).flatMap(c=>c.extras);
  const dist=cvShuffle(pool,rnd).slice(0,n-1);
  return{answer,choices:cvShuffle([answer].concat(dist),rnd)};
}
function pickVowelQ(mode,card,rnd){
  if(mode==='vowel-word'){
    const choices=pickWordChoices(card.word,4,rnd);
    return{kind:'word',prompt:card.phrase,color:card.phrase,answer:card.word,choices};
  }
  if(mode==='vowel-same'){
    const s=pickSameChoices(card,4,rnd);
    return{kind:'same',prompt:card.word,color:card.phrase,answer:s.answer,choices:s.choices};
  }
  const choices=pickColorChoices(card.phrase,4,rnd);
  return{kind:'color',prompt:card.word,color:card.phrase,answer:card.phrase,choices};
}

const VOWELS={CV_COLORS,CV_CARDS,CV_ANSWER,cvColor,cvCard,pickColorChoices,pickWordChoices,pickSameChoices,pickVowelQ,cvShuffle};
if(typeof module!=='undefined')module.exports=VOWELS;
