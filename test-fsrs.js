const F=require('./fsrs.js'),a=require('assert');let now=Date.now();
let c=F.newCard();console.log('new preview',F.preview(c,now).map(F.fmt));
c=F.schedule(c,3,now).card;now=c.due;console.log('learning preview',F.preview(c,now).map(F.fmt));
c=F.schedule(c,3,now).card;a.equal(c.state,2);console.log('graduated ivl',F.fmt(c.due-now));
for(let i=0;i<4;i++){now=c.due;const p=F.preview(c,now);console.log('review',i,p.map(F.fmt));a(p[0]<p[1]&&p[1]<p[2]&&p[2]<p[3]);c=F.schedule(c,3,now).card;}
now=c.due;const S=c.S;const l=F.schedule(c,1,now).card;a(l.S<S&&l.state===3&&l.lapses===1);console.log('lapse S',S.toFixed(1),'->',l.S.toFixed(2));
console.log('FSRS OK');
