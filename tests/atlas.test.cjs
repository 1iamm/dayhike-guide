// Run with node tests/atlas.test.cjs. These checks mirror the script order in both entrypoints.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');
const repo = path.resolve(__dirname, '..');
const counts = [316,29,33,39,83,23,75,31,3];
for (const page of ['holidays.html','trails.html']) {
  const html = fs.readFileSync(path.join(repo,page),'utf8');
  const scripts = [...html.matchAll(/<script src="([^"?]+).*?"><\/script>/g)].map(x=>x[1]);
  const scope = vm.createContext({
    document:{addEventListener(){},getElementById(){return null}},
    location:{pathname:'/dayhike-guide/'+page,search:''},history:{state:null},
    localStorage:{getItem(key){return (key==='dayhike.routes'||key==='dayhike.holidays')?'[1]':'[]'}},
    URL,URLSearchParams,console
  });
  for (const file of scripts) {
    const source = fs.readFileSync(path.join(repo,file),'utf8');
    vm.runInContext(source,scope,{filename:file});
  }
  const run = code=>vm.runInContext(code,scope);
  assert.equal(run('new Set(routes.map(s=>s.key)).size'),316);
  assert.deepEqual(Array.from(run('stages.map(([d])=>routes.filter(s=>belongs(s,d)).length)')),counts);
  assert.equal(run('favorites.join(",")'),'w1,h1');
  assert.equal(run("hashKey('1')"),page==='trails.html'?'w1':'h1');
  assert.equal(run("routes.filter(s=>belongs(s,'near')).length"),76);
  assert.equal(run("routes.filter(s=>belongs(s,'long')).length"),240);
  assert.equal(run("routes.filter(s=>belongs(s,'2')&&s.multi).length"),7);
  assert.equal(run("routes.filter(s=>belongs(s,'2')&&!s.multi).length"),26);
  assert.equal(run("routes.filter(s=>matchesRoute(s,{...empty(),hours:480})).length"),11);
  assert.equal(run("routes.filter(s=>belongs(s,'1')&&matchesRoute(s,targetState('1',{...empty(),days:'2',kind:'both'}))).length"),29);
  assert.equal(run("routes.filter(s=>belongs(s,'2')&&matchesRoute(s,targetState('2',{...empty(),days:'1',hours:'480'}))).length"),33);
  assert.equal(run("routes.filter(s=>belongs(s,'3-5')).length"),108);
  assert.equal(run("routes.filter(s=>matchesRoute(s,{...empty(),query:'黎阳老街'})).length"),1);
  assert.equal(run("routes.filter(s=>matchesRoute(s,{...empty(),region:'国外'})).length"),134);
  assert.equal(run("routes.filter(s=>matchesRoute(s,{...empty(),walk:'multi'})).some(s=>s.days===1)"),false);
  assert.equal(run("guide().includes('评分')"),true);
  assert.ok(run("planTimes(indexed.get('w11'),'08:00',90)").includes('13:40–16:10'));
  for(const s of run('routes')){
    scope.entry=s;
    const html=run('card(entry)+routeBody(entry,0)+tableView([entry])');
    assert.ok(!/undefined|NaN|javascript:/.test(html),s.key);
    assert.ok(s.low>0&&s.high>=s.low&&s.months&&s.videos.length&&s.photos.length,s.key);
    assert.ok(html.includes(s.nearby[0])&&html.includes('实拍视频')&&html.includes('人均'),s.key);
    assert.ok(run('hashKey(new URLSearchParams(routeUrl(entry,true).split("#")[1]).get("open"))===entry.key'),s.key);
    if(s.near){
      assert.equal(s.planDays.length,s.days,s.key);
      assert.ok(s.budget.length>=3&&s.door[1]>=s.door[0]&&s.maxH>0,s.key);
      assert.ok(html.includes('data-gear'),s.key);
    }
    for(const pic of s.photos){
      assert.ok(fs.existsSync(path.join(repo,pic.path)),pic.path);
      assert.ok(pic.page.startsWith('https://'),pic.page);
    }
  }
  console.log(page+' passed 316 detail views, media, budgets, day filters, bookmarks and deep links.');
}
