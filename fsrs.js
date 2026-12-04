// FSRS-5 core (default published weights)
const FSRS=(function(){
const W=[0.40255,1.18385,3.173,15.69105,7.1949,0.5345,1.4604,0.0046,1.54575,0.1192,1.01925,1.9395,0.11,0.29605,2.2698,0.2315,2.9898,0.51655,0.6621];
const DECAY=-0.5,FACTOR=19/81,MIN=60e3,DAY=864e5;
const LSTEPS=[1,10],RSTEPS=[10];
const clampD=d=>Math.min(10,Math.max(1,d));
const R=(t,S)=>Math.pow(1+FACTOR*t/S,DECAY);
const ivl=(S,ret,max)=>Math.min(max,Math.max(1,Math.round(S/FACTOR*(Math.pow(ret,1/DECAY)-1))));
const S0=g=>Math.max(0.1,W[g-1]);
const D0=g=>clampD(W[4]-Math.exp(W[5]*(g-1))+1);
function nextD(D,g){const dd=-W[6]*(g-3);const d2=D+dd*(10-D)/9;return clampD(W[7]*D0(4)+(1-W[7])*d2);}
function sRecall(D,S,r,g){return S*(Math.exp(W[8])*(11-D)*Math.pow(S,-W[9])*(Math.exp(W[10]*(1-r))-1)*(g===2?W[15]:1)*(g===4?W[16]:1)+1);}
function sForget(D,S,r){return Math.min(S,W[11]*Math.pow(D,-W[12])*(Math.pow(S+1,W[13])-1)*Math.exp(W[14]*(1-r)));}
function sShort(S,g){return S*Math.exp(W[17]*(g-3+W[18]));}
function newCard(){return{state:0,step:0,S:0,D:0,due:0,last:0,reps:0,lapses:0};}
// returns {card, ivlMs, label}
function schedule(c0,g,now,opt){
 opt=opt||{};const ret=opt.retention||0.9,max=opt.maxIvl||36500;
 const c={...c0};c.reps++;let ms;
 const toReview=()=>{c.state=2;c.step=0;const d=ivl(c.S,ret,max);ms=d*DAY;return d;};
 if(c.state===0){c.S=S0(g);c.D=D0(g);c.state=1;c.step=0;
   if(g===1)ms=LSTEPS[0]*MIN;else if(g===2)ms=6*MIN;else if(g===3){c.step=1;ms=LSTEPS[1]*MIN;}else toReview();
 }else{
  const elapsed=c.last?(now-c.last)/DAY:0;
  if(c.state===1||c.state===3){
   c.S=sShort(c.S,g);c.D=nextD(c.D,g);
   const steps=c.state===1?LSTEPS:RSTEPS;
   if(g===1){c.step=0;ms=steps[0]*MIN;}
   else if(g===2){ms=(c.step===0&&steps.length>1?(steps[0]+steps[1])/2:steps[c.step])*MIN;}
   else if(g===3){if(c.step+1<steps.length){c.step++;ms=steps[c.step]*MIN;}else toReview();}
   else toReview();
  }else{
   const r=R(Math.max(0,elapsed),c.S);const D=c.D;
   c.D=nextD(D,g);
   if(g===1){c.S=sForget(D,c.S,r);c.lapses++;c.state=3;c.step=0;ms=RSTEPS[0]*MIN;}
   else{
    const sH=sRecall(D,c.S,r,2),sG=sRecall(D,c.S,r,3),sE=sRecall(D,c.S,r,4);
    let h=ivl(sH,ret,max),gd=ivl(sG,ret,max),e=ivl(sE,ret,max);
    h=Math.min(h,gd);gd=Math.max(gd,h+1);e=Math.max(e,gd+1);
    c.S=g===2?sH:g===3?sG:sE;ms=(g===2?h:g===3?gd:e)*DAY;
   }
  }
 }
 c.last=now;c.due=now+ms;return{card:c,ms};
}
function preview(c,now,opt){return[1,2,3,4].map(g=>schedule(c,g,now,opt).ms);}
function fmt(ms){const m=ms/MIN;if(m<60)return Math.round(m)+'m';const h=m/60;if(h<24)return Math.round(h)+'h';const d=ms/DAY;if(d<30)return Math.round(d)+'d';if(d<365)return(d/30).toFixed(1).replace('.0','')+'mo';return(d/365).toFixed(1).replace('.0','')+'y';}
return{W,newCard,schedule,preview,fmt,R,DAY,MIN};
})();
if(typeof module!=='undefined')module.exports=FSRS;
