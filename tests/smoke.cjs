const assert=require('node:assert/strict'), fs=require('node:fs'), vm=require('node:vm'), path=require('node:path');
const root=path.join(__dirname,'..'), elements=new Map();
function element(s){if(!elements.has(s)) elements.set(s,{innerHTML:'',textContent:'',style:{},classList:{contains:()=>false,remove(){},toggle(){}},setAttribute(){},addEventListener(){}});return elements.get(s)}
const context=vm.createContext({console,document:{querySelector:element,addEventListener(){}},window:{addEventListener(){}},location:{hash:'#dashboard'},localStorage:{getItem:()=>null,setItem(){}},setTimeout,clearTimeout});
for(const f of ['catalog.js','app.js'])vm.runInContext(fs.readFileSync(path.join(root,f),'utf8'),context,{filename:f});
const run=x=>vm.runInContext(x,context);
assert.equal(run('CATALOG.length'),57);assert.equal(run('new Set(CATALOG.map(c=>c.id)).size'),57);assert.equal(run('new Set(CATALOG.map(c=>c.domain)).size'),18);
assert.equal(run('stats().P'),57);assert.equal(run('stats().compliance'),null);assert.equal(run('stats().coverage'),0);
run("state.records.C01={...record(),status:'C',maturity:'5',evidence:'Ref. 1'};state.records.C02={...record(),status:'PC',maturity:'2',evidence:'Ref. 2',gap:'Cobertura'};state.records.C03={...record(),status:'NC',maturity:'0',gap:'Sin control',impact:'5',likelihood:'4'};state.records.C57={...record(),status:'NA',justification:'Sin cámaras'};");
assert.equal(run('stats().compliance'),33);assert.equal(run('stats().weighted'),50);assert.equal(run('stats().maturity'),47);assert.equal(run('stats().coverage'),7);assert.equal(run('stats().gaps'),2);assert.equal(run('gaps()[0].id'),'C03');assert.equal(run('riskLabel(get(CATALOG[2]))'),'Crítico');
assert.equal(run("normalize(JSON.parse(JSON.stringify(state))).records.C57.status"),'NA');assert.equal(run("normalize({schema:1,org:{},records:{C57:{status:'NA'}}}).records.C57.status"),'P');
assert.equal(run("csvCell('=2+2')"),"\x22'=2+2\x22");
assert.equal(run("esc('<img src=x>')"),'&lt;img src=x&gt;');
for(const v of ['dashboard','organization','controls','inventory','gaps','report','transfer','method']) {run("current='"+v+"';render()");assert.match(element('#main').innerHTML,/<h1>/);}
console.log('OK: 57 controles, 18 dominios; estados, ponderación, madurez, cobertura, priorización, importación defensiva, escape CSV/HTML y render de ocho vistas.');
