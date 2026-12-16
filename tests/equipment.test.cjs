// Run with node tests/equipment.test.cjs. Load scripts in the same order as the website.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');
const repo = path.resolve(__dirname, '..');
const html = fs.readFileSync(path.join(repo, 'index.html'), 'utf8');
const storage = new Map();
function loadGuide() {
  const elements = new Map();
  const get = key => {
    if (!elements.has(key)) elements.set(key, {
      innerHTML: '', value: '', dataset: {}, open: false,
      classList: {add(){}, remove(){}, toggle(){}},
      addEventListener(){}, querySelectorAll:()=>[], scrollIntoView(){}
    });
    return elements.get(key);
  };
  const scope = vm.createContext({
    assert, console, innerWidth: 1280, setTimeout(){}, clearTimeout(){},
    document: {querySelector:get, querySelectorAll:()=>[], addEventListener(){}, body:get('body')},
    localStorage: {getItem:k=>storage.get(k)??null, setItem:(k,v)=>storage.set(k,v)},
    location: {hash:''}, window: {scrollTo(){},addEventListener(){}}
  });
  for (const [,file] of html.matchAll(/<script src="([^"?]+).*?"><\/script>/g)) {
    vm.runInContext(fs.readFileSync(path.join(repo,file),'utf8'), scope, {filename:file});
  }
  return code => vm.runInContext(code,scope);
}
const run = loadGuide();
run(`
  const all = Array.from({length:30}, (_,c)=>c);
  assert.equal(products.length,924);
  assert.equal(byCat.length,all.length);
  assert.equal(new Set(ids).size,all.length);
  assert.equal(prepGroups.flatMap(g=>g[1]).length,27);
  assert.deepEqual(categoryGroups.flatMap(g=>g[1]).sort((a,b)=>a-b),all);
  assert.deepEqual(owned,[]);
  assert.deepEqual(cart,[]);
  for (const [i,p] of products.entries()) {
    assert.equal(p.id,i);
    assert.ok(p.name && p.spec && p.pro && p.con && p.price>0 && p.basis, String(i));
    assert.ok(p.url.startsWith('https://'),p.name);
    assert.ok(p.pics.every(url=>url.startsWith('https://')),p.name);
    assert.doesNotMatch(tutorial(p.cat,i),/undefined|NaN/,p.name);
  }
  assert.equal(brandByID.length,products.length);
  assert.equal(new Set(brandByID).size,brandList.length);
  for(const p of products){
    const [brand,place,source]=brandEntry(p);
    assert.ok(brand&&place&& (place==='待核实'||source.startsWith('https://')),p.name);
    const m=makeEntry(p);
    if(m)assert.ok(m[0]&&m[2]&&m[3].length&&m[3].every(u=>u.startsWith('https://')),p.name);
    assert.doesNotMatch(originEvidence(p)+originPair(p),/undefined|NaN/,p.name);
    assert.equal(labeledPlaces(p).length>0,hasManufacturingLabel(p));
  }
  assert.equal(products.filter(p=>originText(p)!=='待核实').length,876);
  assert.equal(products.filter(hasManufacturingLabel).length,71);
  assert.ok(originMatch(products[69],'thermos 502','保温杯','德国','有对应标注','马来西亚'));
  assert.equal(originText(products[65]),originText(products[69]));
  assert.equal(madeText(products[65]),'未核实');
  assert.equal(originText(products[92]),'待核实');
  assert.match(originPair(products[3]),/本款未核实/);
  assert.match(madeText(products[16]),/标注不一/);
  assert.equal(labeledPlaces(products[46]).length,4);
  assert.ok(!originMatch(products[3],'','','','','中国'));
  assert.ok(!originMatch(products[16],'','','','','中国'));
  location.hash='#origins-packs';
  fromHash();
  assert.equal(($('#originRows').innerHTML.match(/class="orig-row"/g)||[]).length,54);
  $('#originReset').onclick();
  assert.equal($('#originRows').innerHTML.match(/class="orig-row"/g).length,924);
  $('#originFind').value='FFX-502';
  $('#originFind').oninput();
  assert.match($('#originRows').innerHTML,/马来西亚/);
  $('#originReset').onclick();
  location.hash='';
  for (const [c,items] of byCat.entries()) {
    assert.equal(items.length,c===0?54:30);
    assert.deepEqual(levels.map((_,j)=>items.filter(p=>p.level===j).length),c===0?[18,18,18]:[10,10,10]);
    for (mode of ['guide','compare','lessons']) {
      cat=c;
      draw();
      assert.ok(root.innerHTML.includes(names[c]),mode+' '+names[c]);
      if(mode!=='lessons')assert.ok(root.innerHTML.includes('data-origin-cat="'+c+'"'));
      assert.doesNotMatch(root.innerHTML,/undefined|NaN/,mode+' '+names[c]);
    }
  }
  for (mode of ['order','supplies','notes','prepare','sources','origins','where']) {
    draw();
    assert.doesNotMatch(root.innerHTML,/undefined|NaN/,mode);
  }
  assert.equal(new Set(products.map(p=>p.url)).size,924);
  assert.equal(new Set(products.map(p=>p.cat+'-'+p.name)).size,924);
  for (const c of [0,1,2,7,23]) {
    const added=byCat[c].filter(p=>p.id>=270);
    assert.equal(new Set(added.map(p=>p.pro)).size,added.length);
    assert.equal(new Set(added.map(p=>p.con)).size,added.length);
  }
  assert.ok(byCat[0].every(p=>p.spec.match(/[0-9]+L/i)));
  mode='guide';cat=0;filter=-1;draw();
  for(const band of [1,2,3,4,5]){
    packSize=band;draw();const expected=byCat[0].filter(p=>packBand(p)===band);
    assert.ok(expected.length>0);
    assert.ok(expected.includes(packPick(band)));
    assert.ok(root.innerHTML.includes(packPick(band).name));
    location.hash=gearHash();fromHash();assert.equal(packSize,band);
    assert.ok(expected.every(p=>delta(p).includes('容量段')));
    assert.equal(root.innerHTML.match(/class="product"/g).length,expected.length);
  }
  packSize=0;selectedBrand='';filter=-1;
  assert.equal(marketPrices.length,11);
  assert.equal(channelAdvice.length,30);
  assert.equal(chapters.length,18);
  for(const c of chapters){
    assert.ok(ids.includes(c[5]), c[5]);
    assert.ok(lessonRef(c.at(-2)).startsWith('https://'),c[0]);
  }
  assert.equal(landed(320,24.9,2,5.4,0,0).total.toFixed(2),'268.92');
  assert.equal(landed(320,24.9,2,5.4,0,60).delta.toFixed(2),'-8.92');
  assert.equal(landed(320,24.9,0,5.4,0,0),null);
  assert.equal(landed(320,24.9,1,0,0,0),null);
  for(const p of products){
    assert.ok(score(p)>0&&score(p)<=5,p.name);
    assert.doesNotMatch(detailSpecs(p),/undefined|NaN/,p.name);
  }
  for(chapter=-1;chapter<chapters.length;chapter++){
    fieldGuide();
    assert.doesNotMatch(root.innerHTML,/undefined|NaN/);
  }
  mode='order';
  assert.equal(scenarios.length,4);
  for (scene=0;scene<scenarios.length;scene++) {
    const sequence=scenarios[scene][3].flat();
    assert.deepEqual([...sequence].sort((a,b)=>a-b),all);
    for (const opt of [0,1,2]) {
      assert.deepEqual(orderItems(3,opt).map(i=>products[i].cat),sequence);
      assert.equal(orderItems(0,opt).length,scenarios[scene][3][0].length);
    }
    assert.ok(sum(orderItems(0,1))<=sum(orderItems(0)));
    assert.ok(sum(orderItems(0))<=sum(orderItems(0,2)));
  }
  scene=0;
  assert.deepEqual([1,0,2].map(opt=>sum(orderItems(0,opt))),[1084.39,1613.80,5441.80]);
  setOwn(23);
  assert.equal(sum(orderItems(0)),1313.90);
  setOwn(23);
  toggle(3);
  toggle(2);
  assert.deepEqual(cart,[2]);
  assert.ok(orderItems(0,2).includes(2));
  setOwn(0);
  assert.deepEqual(cart,[]);
  toggle(3);
  assert.deepEqual(owned,[]);
  setOwn(21);
`);
const reload = loadGuide();
reload('assert.deepEqual(owned,[21]);assert.deepEqual(cart,[3]);assert.equal(orderItems(3).length,29)');
console.log('Equipment passed: 924 models, 30 categories, four scenarios, three budgets, tutorials and saved choices.');
