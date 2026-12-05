const assert=require('assert');
const {gradeTyped,normalizeTyped,levenshtein}=require('./cloze.js');

assert.equal(normalizeTyped('  Affected!! '), 'affected');
assert.equal(normalizeTyped('Under  PRESSURE.'), 'under pressure');
assert.equal(levenshtein('affected','affectd'),1);
assert.equal(levenshtein('under pressure','under presure'),1);
assert.equal(levenshtein('show','show'),0);

const affect={ans:'affected',card:'affect'};
const show={ans:'show',card:'show'};
const phrase={ans:'under pressure',card:'under pressure'};
const inv={ans:'invent',card:'invent / invention'};

function g(raw,item,opt){return gradeTyped(raw,item,opt||{seconds:10});}

// exact, case/punct, speed
let r=g('Affected!',affect,{seconds:3});
assert.deepEqual([r.ok,r.g,r.kind],[true,4,'exact'],r);
r=g(' affected. ',affect,{seconds:10});
assert.deepEqual([r.ok,r.g,r.kind],[true,3,'exact'],r);
r=g('affected',affect,{seconds:25});
assert.deepEqual([r.ok,r.g,r.kind],[true,2,'exact'],r);

// typo: lev 1 and length >= 5 → Hard
r=g('affectd',affect);
assert.deepEqual([r.ok,r.g,r.kind],[true,2,'typo'],r);
assert(r.msg.includes('affected')&&/spell/i.test(r.msg),r.msg);
r=g('under presure',phrase);
assert.deepEqual([r.ok,r.g,r.kind],[true,2,'typo'],r);

// short words: no typo forgiveness
r=g('shw',show);
assert.equal(r.kind,'wrong');assert.equal(r.ok,false);assert.equal(r.g,1);

// wrong form
r=g('affect',affect);
assert.deepEqual([r.ok,r.g,r.kind],[false,1,'form'],r);
assert(/form/i.test(r.msg)&&r.msg.includes('affected'),r.msg);
r=g('invention',inv);
assert.equal(r.kind,'form');assert.equal(r.g,1);

// typo of another form still counts as wrong form
r=g('afect',affect); // affect with typo, not affected
assert.equal(r.kind,'form',r);

// wrong / empty
r=g('banana',affect);
assert.deepEqual([r.ok,r.g,r.kind],[false,1,'wrong'],r);
r=g('   ',affect);
assert.deepEqual([r.ok,r.g,r.kind],[false,1,'empty'],r);
r=g('under pressure',phrase,{seconds:4});
assert.deepEqual([r.ok,r.g,r.kind],[true,4,'exact'],r);

// hint caps at Hard
r=g('affected',affect,{hintUsed:true,seconds:2});
assert.deepEqual([r.ok,r.g,r.kind],[true,2,'exact'],r);
r=g('affectd',affect,{hintUsed:true,seconds:2});
assert.equal(r.g,2);assert.equal(r.kind,'typo');
r=g('nope',affect,{hintUsed:true,seconds:2});
assert.equal(r.g,1);assert.equal(r.kind,'wrong');

console.log('TYPED GRADE OK');
