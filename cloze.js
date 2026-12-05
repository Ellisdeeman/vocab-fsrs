// Dedicated fill-in-the-blank sentences (not the flashcard examples).
// Each item: card, form, ans (exact inflection), s (sentence with ____), optional ban, optional cap.
const LEX={
  "advantage":{"n-sg":"advantage","n-pl":"advantages"},
  "advertising":{"n-mass":"advertising"},
  "affect":{"v":"affect","v-3sg":"affects","v-ed":"affected","v-ing":"affecting"},
  "behavior":{"n-sg":"behavior","n-pl":"behaviors","n-mass":"behavior"},
  "brand":{"n-sg":"brand","n-pl":"brands"},
  "clear":{"adj-pred":"clear","adj-attr":"clear","pre-n":"clear"},
  "connect":{"v":"connect","v-3sg":"connects","v-ed":"connected","v-ing":"connecting"},
  "consider":{"v":"consider","v-3sg":"considers","v-ed":"considered","v-ing":"considering"},
  "consumer":{"n-sg":"consumer","n-pl":"consumers"},
  "culture":{"n-sg":"culture","n-pl":"cultures","n-mass":"culture"},
  "encourage":{"v":"encourage","v-3sg":"encourages","v-ed":"encouraged","v-ing":"encouraging"},
  "energy":{"n-mass":"energy"},
  "environment":{"n-sg":"environment","n-pl":"environments"},
  "increase / decrease":{"v":["increase","decrease"],"v-3sg":["increases","decreases"],"v-ed":["increased","decreased"],"v-ing":["increasing","decreasing"],"n-sg":["increase","decrease"]},
  "invent / invention":{"v":"invent","v-3sg":"invents","v-ed":"invented","v-ing":"inventing","n-sg":"invention","n-pl":"inventions"},
  "mind":{"n-sg":"mind","n-pl":"minds"},
  "opinion":{"n-sg":"opinion","n-pl":"opinions"},
  "perform / performance":{"v":"perform","v-3sg":"performs","v-ed":"performed","v-ing":"performing","n-sg":"performance","n-pl":"performances"},
  "replace":{"v":"replace","v-3sg":"replaces","v-ed":"replaced","v-ing":"replacing"},
  "represent":{"v":"represent","v-3sg":"represents","v-ed":"represented","v-ing":"representing"},
  "research / study":{"v":["research","study"],"v-3sg":["researches","studies"],"v-ed":["researched","studied"],"v-ing":["researching","studying"],"n-mass":"research","n-sg":"study","n-pl":"studies"},
  "researcher":{"n-sg":"researcher","n-pl":"researchers"},
  "several":{"pre-n":"several"},
  "show":{"v":"show","v-3sg":"shows","v-ed":"showed","v-ing":"showing"},
  "specific":{"adj-pred":"specific","adj-attr":"specific","pre-n":"specific"},
  "symbol":{"n-sg":"symbol","n-pl":"symbols"},
  "technology":{"n-mass":"technology"},
  "traditional":{"adj-pred":"traditional","adj-attr":"traditional","pre-n":"traditional"},
  "under pressure":{"pred":"under pressure"},
  "unusual":{"adj-pred":"unusual","adj-attr":"unusual","pre-n":"unusual"}
};
const CLOZES=[
  {card:"advantage",form:"n-sg",ans:"advantage",s:"Living close to the office is a real ____ because you do not lose hours on the train."},
  {card:"advantage",form:"n-sg",ans:"advantage",s:"One ____ of paying with a phone is that you do not have to carry cash."},
  {card:"advantage",form:"n-sg",ans:"advantage",s:"A company that answers complaints quickly has an obvious ____ over slower rivals."},

  {card:"advertising",form:"n-mass",ans:"advertising",s:"Colorful posters and short videos were part of the store's ____ for the new phone."},
  {card:"advertising",form:"n-mass",ans:"advertising",s:"Many people skip the ____ at the start of a video so they can watch the program sooner."},
  {card:"advertising",form:"n-mass",ans:"advertising",s:"Good ____ can make a product feel familiar even before you have tried it."},

  {card:"affect",form:"v",ans:"affect",s:"Late nights can ____ your mood the next morning."},
  {card:"affect",form:"v-ed",ans:"affected",s:"The heavy rain ____ the number of shoppers at the outdoor market."},
  {card:"affect",form:"v-ing",ans:"affecting",s:"Scientists are studying how ads are ____ children's sleep."},

  {card:"behavior",form:"n-sg",ans:"behavior",s:"Researchers filmed shoppers to study their ____ near the candy shelf."},
  {card:"behavior",form:"n-sg",ans:"behavior",s:"The teacher praised the class for their kind ____ during the trip."},
  {card:"behavior",form:"n-sg",ans:"behavior",s:"A dog's ____ can change when it is scared or excited.",ban:["mind"]},

  {card:"brand",form:"n-sg",ans:"brand",s:"She always buys the same ____ of soap because she trusts it."},
  {card:"brand",form:"n-sg",ans:"brand",s:"A strong ____, like a well-known name on a shoe, can make a simple product feel special.",ban:["symbol"]},
  {card:"brand",form:"n-sg",ans:"brand",s:"After the scandal, many customers stopped supporting the ____ that made the unsafe product.",ban:["environment","culture"]},

  {card:"clear",form:"adj-attr",ans:"clear",s:"The teacher's voice was loud and ____, so every word reached the back of the room."},
  {card:"clear",form:"adj-pred",ans:"clear",s:"The diagram made the instructions ____ even for beginners."},
  {card:"clear",form:"adj-pred",ans:"clear",s:"It became ____ that the ad was aimed at teenagers, not adults."},

  {card:"connect",form:"v",ans:"connect",s:"You can ____ the speaker to your phone with a short cable."},
  {card:"connect",form:"v",ans:"connect",s:"Many people ____ the color green with nature and health."},
  {card:"connect",form:"v-3sg",ans:"connects",s:"The new bike path ____ the school to the library."},

  {card:"consider",form:"v",ans:"consider",s:"You should ____ the total cost, not just the price on the tag.",ban:["show"]},
  {card:"consider",form:"v",ans:"consider",s:"Many shoppers ____ this phone the best one for the money."},
  {card:"consider",form:"v-ing",ans:"considering",s:"She is ____ a move to a quieter city, but she has not decided yet."},

  {card:"consumer",form:"n-sg",ans:"consumer",s:"A careful ____ reads the label before putting food in the cart."},
  {card:"consumer",form:"n-pl",ans:"consumers",s:"The new law was written to protect ____ from ads that are not honest."},
  {card:"consumer",form:"n-pl",ans:"consumers",s:"Young ____ often discover new products through videos, not TV ads."},

  {card:"culture",form:"n-sg",ans:"culture",s:"Food, music, and holidays are all important parts of a country's ____."},
  {card:"culture",form:"n-sg",ans:"culture",s:"The company changed the colors in the ad so it would fit the local ____.",ban:["environment"]},
  {card:"culture",form:"n-sg",ans:"culture",s:"Traveling is one way to learn about a ____ that is different from your own.",ban:["environment"]},

  {card:"encourage",form:"v",ans:"encourage",s:"Low prices ____ people to try a product they have never bought."},
  {card:"encourage",form:"v-ed",ans:"encouraged",s:"My coach ____ me to try again after I lost the first game."},
  {card:"encourage",form:"v",ans:"encourage",s:"Good teachers ____ shy students by praising small successes."},

  {card:"energy",form:"n-mass",ans:"energy",s:"After lunch, the children still had enough ____ to run around the park."},
  {card:"energy",form:"n-mass",ans:"energy",s:"Wind and sun can be used to produce clean ____ for homes and schools.",ban:["technology"]},
  {card:"energy",form:"n-mass",ans:"energy",s:"I have little ____ in the evening if I stay up too late."},

  {card:"environment",form:"n-sg",ans:"environment",s:"Throwing plastic into the ocean is harmful to the ____ and to the animals that live there."},
  {card:"environment",form:"n-sg",ans:"environment",s:"A quiet ____ makes it easier to finish your homework.",ban:["mind"]},
  {card:"environment",form:"n-sg",ans:"environment",s:"Factories that spill chemicals into rivers damage the ____."},

  {card:"increase / decrease",form:"v",ans:"increase",s:"After the popular ad appeared, sales began to ____ almost immediately."},
  {card:"increase / decrease",form:"n-sg",ans:"decrease",s:"There was a sharp ____ in complaints after the company improved its service."},
  {card:"increase / decrease",form:"v",ans:"increase",s:"The price of fresh fruit may ____ in winter, when less of it is grown."},
  {card:"increase / decrease",form:"v",ans:"decrease",s:"Fewer tourists came this year, so hotel bookings began to ____."},

  {card:"invent / invention",form:"v",ans:"invent",s:"The lab hopes to ____ a battery that lasts much longer than today's models.",ban:["show"]},
  {card:"invent / invention",form:"n-sg",ans:"invention",s:"The light bulb is often named as a famous ____."},
  {card:"invent / invention",form:"v",ans:"invent",s:"Who did the company hire to ____ a new kind of sports shoe?"},
  {card:"invent / invention",form:"n-sg",ans:"invention",s:"Her ____ made it possible to clean water with a small, cheap tool.",ban:["study"]},

  {card:"mind",form:"n-sg",ans:"mind",s:"The tune from the ad stayed in her ____ for the rest of the day."},
  {card:"mind",form:"n-sg",ans:"mind",s:"He could not make up his ____ about which laptop to buy."},
  {card:"mind",form:"n-sg",ans:"mind",s:"A good night's sleep can help your ____ feel sharp in the morning.",ban:["energy"]},

  {card:"opinion",form:"n-sg",ans:"opinion",s:"Customers were asked to share an honest ____ about the new flavor."},
  {card:"opinion",form:"n-sg",ans:"opinion",s:"Everyone at the meeting was invited to give an ____ on the new logo."},
  {card:"opinion",form:"n-sg",ans:"opinion",s:"You do not have to agree, but I would like to hear your ____.",ban:["mind"]},

  {card:"perform / performance",form:"v",ans:"perform",s:"The new laptop can ____ well even when many apps are open."},
  {card:"perform / performance",form:"n-sg",ans:"performance",s:"Her ____ on the final exam was the best in the class."},
  {card:"perform / performance",form:"v",ans:"perform",s:"The actors will ____ the play twice on Saturday.",ban:["show"]},
  {card:"perform / performance",form:"n-sg",ans:"performance",s:"Fans were disappointed by the team's poor ____ in the second half."},

  {card:"replace",form:"v",ans:"replace",s:"I need to ____ the battery in the remote because it has run out."},
  {card:"replace",form:"v-ed",ans:"replaced",s:"In some warehouses, robots have ____ workers who used to lift heavy boxes."},
  {card:"replace",form:"v",ans:"replace",s:"If this mug breaks, we can ____ it with one from the same set."},

  {card:"represent",form:"v",ans:"represent",s:"On many flags, a star can ____ hope or freedom.",ban:["show"]},
  {card:"represent",form:"v",ans:"represent",s:"She was chosen to ____ her school at the science fair.",ban:["show"]},
  {card:"represent",form:"v",ans:"represent",s:"The dove on the poster is meant to ____ peace.",ban:["show"]},

  {card:"research / study",form:"n-mass",ans:"research",s:"Recent ____ shows that short ads are easier to remember than long ones.",ban:["advertising"]},
  {card:"research / study",form:"v",ans:"study",s:"The class will ____ the history of the city in the library this week."},
  {card:"research / study",form:"n-sg",ans:"study",s:"A new ____ of 800 shoppers found that most people compare prices on their phones."},
  {card:"research / study",form:"v",ans:"study",s:"Scientists ____ how sleep affects memory in a lab across the street."},

  {card:"researcher",form:"n-sg",ans:"researcher",s:"The ____ spent a year talking to families about how they shop for food."},
  {card:"researcher",form:"n-pl",ans:"researchers",s:"A group of ____ compared two ads to see which one people remembered."},
  {card:"researcher",form:"n-sg",ans:"researcher",s:"She works as a ____ at a university that studies public health."},

  {card:"several",form:"pre-n",ans:"several",s:"I asked ____ people for advice, but I did not need a large group.",ban:["specific"]},
  {card:"several",form:"pre-n",ans:"several",s:"The company tested the product in ____ cities, not across the whole country.",ban:["specific"]},
  {card:"several",form:"pre-n",ans:"several",s:"____ students asked the same question, but it was not the whole class.",ban:["specific"],cap:1},

  {card:"show",form:"v",ans:"show",s:"Can you ____ me how to turn off the notifications?"},
  {card:"show",form:"v",ans:"show",s:"The results ____ that most teenagers prefer short videos to TV ads."},
  {card:"show",form:"v",ans:"show",s:"The map will ____ the shortest way to the museum.",ban:["represent"]},

  {card:"specific",form:"adj-attr",ans:"specific",s:"Please give a ____ time, not just “sometime in the afternoon.”"},
  {card:"specific",form:"adj-attr",ans:"specific",s:"The message was written for a ____ group of shoppers: new parents."},
  {card:"specific",form:"adj-attr",ans:"specific",s:"The form asks for a ____ date, like May 3, not just the month."},

  {card:"symbol",form:"n-sg",ans:"symbol",s:"A heart is a well-known ____ of love in many countries."},
  {card:"symbol",form:"n-sg",ans:"symbol",s:"The green leaf on the label is a ____ of products that are better for nature.",ban:["brand"]},
  {card:"symbol",form:"n-sg",ans:"symbol",s:"Some people wear a ring as a ____ of a promise they have made."},

  {card:"technology",form:"n-mass",ans:"technology",s:"New ____ has made it easier to pay for things with a phone."},
  {card:"technology",form:"n-mass",ans:"technology",s:"The school is using more ____ in class, including tablets and short videos."},
  {card:"technology",form:"n-mass",ans:"technology",s:"Some older customers feel nervous about ____ they have never used before."},

  {card:"traditional",form:"adj-attr",ans:"traditional",s:"The family served a ____ meal that their grandparents used to cook."},
  {card:"traditional",form:"adj-attr",ans:"traditional",s:"____ paper ads in newspapers are less common than they were twenty years ago.",cap:1},
  {card:"traditional",form:"adj-attr",ans:"traditional",s:"They wore ____ clothes for the festival, just as people in their town have done for years."},

  {card:"under pressure",form:"pred",ans:"under pressure",s:"As the deadline got closer, the whole team started to feel ____, and a few people talked faster than usual.",ban:["unusual"]},
  {card:"under pressure",form:"pred",ans:"under pressure",s:"Shoppers are often ____ in the last hour of a big sale, so they buy faster than they planned.",ban:["unusual"]},
  {card:"under pressure",form:"pred",ans:"under pressure",s:"She does not like making big decisions when she is ____."},

  {card:"unusual",form:"adj-pred",ans:"unusual",s:"It is ____ to see so much snow here in May."},
  {card:"unusual",form:"adj-pred",ans:"unusual",s:"The ad was memorable because the colors and music were so ____."},
  {card:"unusual",form:"adj-attr",ans:"unusual",s:"The store used one ____ idea for its window display: a room made entirely of boxes."}
];
// under pressure uses predicative complements; include the four adjectives in that pool
LEX["clear"].pred="clear";
LEX["specific"].pred="specific";
LEX["traditional"].pred="traditional";
LEX["unusual"].pred="unusual";

const CONFUSABLES=[
  ["mind","opinion"],
  ["show","perform"],
  ["show","represent"],
  ["show","consider"],
  ["energy","technology"],
  ["advertising","research"],
  ["advertising","technology"],
  ["environment","culture"],
  ["environment","mind"],
  ["brand","symbol"],
  ["clear","specific"],
  ["several","specific"]
];

function lexWords(card,form){
  const f=(LEX[card]||{})[form];
  if(!f)return[];
  return(Array.isArray(f)?f:[f]).slice();
}
function allForms(card){
  const out=[];
  Object.values(LEX[card]||{}).forEach(v=>{(Array.isArray(v)?v:[v]).forEach(w=>out.push(w));});
  return out;
}
function norm(s){return String(s).toLowerCase();}
function sameWord(a,b){return norm(a)===norm(b);}
function clozePool(c){
  const ans=norm(c.ans),ban=new Set((c.ban||[]).map(norm));
  const same=new Set(allForms(c.card).map(norm));
  const out=[],seen=new Set();
  Object.keys(LEX).forEach(card=>{
    if(card===c.card)return;
    lexWords(card,c.form).forEach(word=>{
      const k=norm(word);
      if(k===ans||ban.has(k)||same.has(k)||seen.has(k))return;
      seen.add(k);out.push({card,word});
    });
  });
  return out;
}
function shuffle(a){a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
function capChoice(word,c){if(!(c.cap||/^\s*____/.test(c.s)))return word;return word.charAt(0).toUpperCase()+word.slice(1);}
function fillPrompt(s,word,html){const bit=html?'<mark class="fill">'+word+'</mark>':word;return s.replace('____',bit);}
function pickCloze(card,rng){
  const rnd=rng||Math.random;
  const sh=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(rnd()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
  const set=CLOZES.filter(c=>c.card===card);
  if(!set.length)throw new Error('no clozes for '+card);
  const item=set[Math.floor(rnd()*set.length)];
  const pool=sh(clozePool(item)).slice(0,3).map(x=>x.word);
  while(pool.length<3)pool.push('—');
  const ans=capChoice(item.ans,item);
  const choices=sh([ans].concat(pool.map(w=>capChoice(w,item))));
  return{item,choices,ans,prompt:item.s};
}


function normalizeTyped(s){
  return String(s||'').toLowerCase().replace(/[^a-z0-9\s]/g,' ').replace(/\s+/g,' ').trim();
}
function levenshtein(a,b){
  a=String(a);b=String(b);
  const m=a.length,n=b.length;
  if(!m)return n;if(!n)return m;
  const dp=Array.from({length:m+1},(_,i)=>i);
  for(let j=1;j<=n;j++){
    let prev=dp[0],tmp;dp[0]=j;
    for(let i=1;i<=m;i++){
      tmp=dp[i];
      dp[i]=a[i-1]===b[j-1]?prev:1+Math.min(prev,dp[i],dp[i-1]);
      prev=tmp;
    }
  }
  return dp[m];
}
function gradeTyped(raw,item,opt){
  opt=opt||{};
  const typed=normalizeTyped(raw), ans=normalizeTyped(item&&item.ans), card=item&&item.card, shown=(item&&item.ans)||ans;
  const hint=!!opt.hintUsed, sec=opt.seconds==null?10:+opt.seconds;
  const cap=g=>hint?Math.min(g,2):g;
  const speed=()=>cap(sec<6?4:sec>20?2:3);
  if(!typed)return{ok:false,g:1,kind:'empty',typed,ans:shown,msg:'The word is “'+shown+'”.'};
  if(typed===ans)return{ok:true,g:speed(),kind:'exact',typed,ans:shown,msg:'Correct'};
  if(ans.length>=5&&levenshtein(typed,ans)===1)
    return{ok:true,g:2,kind:'typo',typed,ans:shown,msg:'Check spelling: “'+shown+'”.'};
  const others=[...new Set(allForms(card).map(normalizeTyped))].filter(f=>f!==ans);
  for(const f of others){
    if(typed===f||(f.length>=5&&levenshtein(typed,f)===1))
      return{ok:false,g:1,kind:'form',typed,ans:shown,msg:'That’s the right word, but this sentence needs the form “'+shown+'”.'};
  }
  return{ok:false,g:1,kind:'wrong',typed,ans:shown,msg:'The word is “'+shown+'”.'};
}
const CLOZE={LEX,CLOZES,CONFUSABLES,clozePool,pickCloze,fillPrompt,capChoice,allForms,lexWords,normalizeTyped,levenshtein,gradeTyped};
if(typeof module!=='undefined')module.exports=CLOZE;
