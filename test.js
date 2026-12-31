const assert=require('node:assert/strict'),fs=require('node:fs'),M=require('./model');
const raw=fs.readFileSync(__dirname+'/demo.csv','utf8'), rows=M.parseCSV(raw),summary=M.summarize(rows),tree=M.train(rows);
assert.equal(summary.count,40);assert.equal(summary.stations,10);assert(rows.every(x=>x.source==='SYNTHETIC'));
for(const severity of [2,6])for(let rakes=1;rakes<=30;rakes++){const x=M.predict(tree,{rakes,severity});assert(Number.isFinite(x)&&x>=0)}
assert.throws(()=>M.predict(tree,{rakes:0,severity:2}));assert.throws(()=>M.parseCSV(raw.replace('SYNTHETIC','PRIVATE')));
const embedded=fs.readFileSync(__dirname+'/synthetic.html','utf8').match(/<script id="data" type="text\/plain">([\s\S]*?)<\/script>/)[1].trim();assert.equal(embedded,raw.trim());
console.log('PASS: 40 synthetic records, 10 fictional stations, 60 valid inference inputs, invalid inputs rejected, embedded data matches fixture.');
