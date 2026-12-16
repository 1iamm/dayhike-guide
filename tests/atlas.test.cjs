// Run with node tests/atlas.test.cjs. These checks mirror the script order in both entrypoints.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');
const repo = path.resolve(__dirname, '..');
const counts = [356,38,36,46,94,24,84,31,3];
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
  assert.equal(run('new Set(routes.map(s=>s.key)).size'),356);
  assert.deepEqual(Array.from(run('stages.map(([d])=>routes.filter(s=>belongs(s,d)).length)')),counts);
  assert.equal(run('favorites.join(",")'),'w1,h1');
  assert.equal(run("hashKey('1')"),page==='trails.html'?'w1':'h1');
  assert.equal(run("routes.filter(s=>belongs(s,'near')).length"),88);
  assert.equal(run("routes.filter(s=>belongs(s,'long')).length"),268);
  assert.equal(run("routes.filter(s=>belongs(s,'2')&&s.multi).length"),7);
  assert.equal(run("routes.filter(s=>belongs(s,'2')&&!s.multi).length"),29);
  assert.equal(run("routes.filter(s=>matchesRoute(s,{...empty(),hours:480})).length"),17);
  assert.equal(run("routes.filter(s=>belongs(s,'1')&&matchesRoute(s,targetState('1',{...empty(),days:'2',kind:'both'}))).length"),38);
  assert.equal(run("routes.filter(s=>belongs(s,'2')&&matchesRoute(s,targetState('2',{...empty(),days:'1',hours:'480'}))).length"),36);
  assert.equal(run("routes.filter(s=>belongs(s,'3-5')).length"),126);
  assert.equal(run("routes.filter(s=>matchesRoute(s,{...empty(),query:'黎阳老街'})).length"),1);
  assert.equal(run("routes.filter(s=>matchesRoute(s,{...empty(),region:'国外'})).length"),150);
  assert.equal(run("routes.filter(s=>matchesRoute(s,{...empty(),walk:'multi'})).some(s=>s.days===1)"),false);
  assert.equal(run("guide().includes('评分')"),true);
  assert.ok(run("planTimes(indexed.get('w11'),'08:00',90)").includes('13:40–16:10'));
  assert.equal(run("routes.filter(s=>matchesRoute(s,{...empty(),query:'本次新增'})).length"),40);
  assert.equal(run("routes.filter(s=>s.fresh&&cn(s)).length"),24);
  assert.deepEqual(Array.from(run("routes.filter(s=>s.near&&s.fresh&&s.days===2).map(s=>s.key)")),['w84','w85','w87']);
  assert.equal(run("indexed.get('w78').days"),1);
  assert.equal(run("indexed.get('w78').budget.some(([key])=>key==='住宿')"),false);
  assert.equal(run("indexed.get('w78').diff"),2);
  assert.equal(run("routes.filter(s=>matchesRoute(s,{...empty(),query:'有报团资料'})).length"),65);
  assert.equal(run("groupTrips.length"),75);
  assert.equal(run("groupTrips.filter(t=>matchesGroup(t,{tab:'周末'},'2028-01-01')&&t.date).length"),0);
  assert.equal(run("groupTrips.filter(t=>matchesGroup(t,{tab:'免费'},'2028-01-01')&&t.date).length"),0);
  assert.equal(run("new Set(groupTrips.flatMap(t=>[t.url,...t.options.map(x=>x[3])])).size"),145);
  assert.equal(run("new Set(groupTrips.map(t=>t.url)).size"),75);
  assert.equal(run("groupTrips.reduce((n,t)=>n+t.options.length,0)"),70);
  assert.equal(run("new Set(groupTrips.flatMap(allOrgs)).size"),17);
  assert.equal(run("groupTrips.filter(t=>matchesGroup(t,{tab:'近期待查'},'2026-12-16')).length"),18);
  assert.equal(run("groupTrips.filter(t=>matchesGroup(t,{tab:'近期待查'},'2028-01-01')).length"),0);
  assert.equal(run("groupTrips.filter(t=>matchesGroup(t,{route:'h61'},'2026-12-16')).length"),5);
  assert.equal(run("groupTrips.every(t=>t.refs.every(([key])=>indexed.has(key))&&t.url.startsWith('https://')&&t.options.every(x=>x[3].startsWith('https://')))"),true);
  assert.ok(run("groupTrips.filter(t=>matchesGroup(t,{text:'世纪',who:'闵北户外'},'2026-12-16')).length")>=5);
  for(const s of run('routes')){
    scope.entry=s;
    const html=run('card(entry)+routeBody(entry,0)+tableView([entry])');
    assert.ok(!/undefined|NaN|javascript:/.test(html),s.key);
    assert.ok(s.low>0&&s.high>=s.low&&s.months&&s.videos.length&&s.photos.length,s.key);
    assert.ok(html.includes(s.nearby[0])&&html.includes('实拍视频')&&html.includes('人均'),s.key);
    assert.ok(run('hashKey(new URLSearchParams(routeUrl(entry,true).split("#")[1]).get("open"))===entry.key'),s.key);
    if(s.near){
      assert.equal(s.planDays.length,s.days,s.key);
      if(s.days===1){
        assert.ok(!s.budget.some(([key])=>key==='住宿'),s.key);
        assert.ok(html.includes('当天往返，不计住宿')&&!html.includes('分摊住宿'),s.key);
      }
      assert.ok(s.budget.length>=3&&s.door[1]>=s.door[0]&&s.maxH>0,s.key);
      assert.ok(html.includes('data-gear'),s.key);
    }
    assert.ok(s.photos.length>=5&&s.photos.length<=30,s.key+' has '+s.photos.length+' trail images');
    assert.ok(s.townPhotos.length>=5&&s.townPhotos.length<=30,s.key+' has '+s.townPhotos.length+' local images');
    const allFrames=[...s.photos,...s.townPhotos];
    assert.equal(new Set(allFrames.map(p=>p.path)).size,allFrames.length,s.key);
    for(const pic of allFrames){
      if(pic.web){
        assert.ok(pic.path.startsWith('https://')&&pic.page.startsWith('https://')&&!pic.path.includes('_R_180_'),pic.path);
        continue;
      }
      assert.ok(fs.existsSync(path.join(repo,pic.path)),pic.path);
      assert.ok(pic.page.startsWith('https://'),pic.page);
    }
  }
  console.log(page+' passed 356 detail views, media, budgets, day filters, bookmarks and deep links.');
}
