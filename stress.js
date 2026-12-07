// Word stress practice (American English). Syllable splits follow the
// study-guide table (restaurant = res-tau-rant, three syllables).
const ST_PATTERNS={
  Oo:{id:"Oo",dots:"●•",letters:"Oo",n:2,stress:0,name:"first syllable"},
  oO:{id:"oO",dots:"•●",letters:"oO",n:2,stress:1,name:"second syllable"},
  Ooo:{id:"Ooo",dots:"●••",letters:"Ooo",n:3,stress:0,name:"first syllable"},
  oOo:{id:"oOo",dots:"•●•",letters:"oOo",n:3,stress:1,name:"middle syllable"},
  ooO:{id:"ooO",dots:"••●",letters:"ooO",n:3,stress:2,name:"last syllable"}
};
const ST_EXTRAS={
  Oo:["teacher","window","paper","garden","happy"],
  oO:["today","about","decide","forget","because"],
  Ooo:["family","holiday","possible","excellent","yesterday"],
  oOo:["important","tomorrow","potato","another","opinion"]
};
const ST_CARDS=[
  {word:"Student",syl:["stu","dent"],stress:0,pattern:"Oo",guide:false},
  {word:"Computer",syl:["com","pu","ter"],stress:1,pattern:"oOo",guide:false},
  {word:"English",syl:["eng","lish"],stress:0,pattern:"Oo",guide:false},
  {word:"Restaurant",syl:["res","tau","rant"],stress:0,pattern:"Ooo",guide:false},
  {word:"Breakfast",syl:["break","fast"],stress:0,pattern:"Oo",guide:false},
  {word:"November",syl:["no","vem","ber"],stress:1,pattern:"oOo",guide:false},
  {word:"Together",syl:["to","geth","er"],stress:1,pattern:"oOo",guide:false},
  {word:"Hospital",syl:["hos","pi","tal"],stress:0,pattern:"Ooo",guide:false},
  {word:"Remember",syl:["re","mem","ber"],stress:1,pattern:"oOo",guide:false},
  {word:"Beautiful",syl:["beau","ti","ful"],stress:0,pattern:"Ooo",guide:false},
  {word:"Table",syl:["ta","ble"],stress:0,pattern:"Oo",guide:true},
  {word:"Begin",syl:["be","gin"],stress:1,pattern:"oO",guide:true},
  {word:"Banana",syl:["ba","na","na"],stress:1,pattern:"oOo",guide:true}
];
ST_CARDS.forEach(c=>{c.extras=(ST_EXTRAS[c.pattern]||[]).slice();});

const ST_ANSWER={
  Student:"STU-dent",Computer:"com-PU-ter",English:"ENG-lish",Restaurant:"RES-tau-rant",
  Breakfast:"BREAK-fast",November:"no-VEM-ber",Together:"to-GETH-er",Hospital:"HOS-pi-tal",
  Remember:"re-MEM-ber",Beautiful:"BEAU-ti-ful",Table:"TA-ble",Begin:"be-GIN",Banana:"ba-NA-na"
};

function stShuffle(a,rnd){rnd=rnd||Math.random;a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(rnd()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
function formCap(card,which){return card.syl.map((s,i)=>i===which?s.toUpperCase():s.toLowerCase()).join('-');}
function correctForm(card){return formCap(card,card.stress);}
function patLabel(id){const p=ST_PATTERNS[id];return p.dots+'  '+p.letters;}
function patsFor(card){return card.syl.length===2?['Oo','oO']:['Ooo','oOo','ooO'];}

function pickStressQ(mode,card,rnd){
  if(mode==='stress-pat'){
    const pats=patsFor(card);
    const choices=stShuffle(pats.map(patLabel),rnd);
    return{kind:'pat',prompt:card.word,answer:patLabel(card.pattern),choices,card};
  }
  if(mode==='stress-same'){
    const answer=stShuffle(card.extras,rnd)[0];
    const pool=Object.entries(ST_EXTRAS).filter(([p])=>p!==card.pattern).flatMap(([,w])=>w);
    const dist=stShuffle(pool,rnd).slice(0,3);
    return{kind:'same',prompt:card.word,answer,choices:stShuffle([answer].concat(dist),rnd),card};
  }
  const choices=stShuffle(card.syl.map((_,i)=>formCap(card,i)),rnd);
  return{kind:'syl',prompt:card.word,answer:correctForm(card),choices,card};
}

const STRESS={ST_PATTERNS,ST_EXTRAS,ST_CARDS,ST_ANSWER,formCap,correctForm,patLabel,patsFor,pickStressQ,stShuffle};
if(typeof module!=='undefined')module.exports=STRESS;
