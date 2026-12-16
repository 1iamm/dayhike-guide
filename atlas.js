'use strict';
const routes=[...localRoutes,...worldwide];
const indexed=new Map(routes.map(s=>[s.key,s]));
for(const [key,tours] of tripMap){
 const route=indexed.get(key);
 if(route)route.searchText+=' 有报团资料 跟团 '+tours.flatMap(t=>[...allOrgs(t),t.name]).join(' ').normalize('NFKC').toLowerCase();
}
const paths={
  mark:'M6 4q0-1 1-1h10q1 0 1 1v17l-6-4-6 4z',
  search:'M17 17l4 4M18 10.5A7.5 7.5 0 1 1 3 10.5a7.5 7.5 0 1 1 15 0',
  left:'m15 6-6 6 6 6',right:'m9 6 6 6-6 6',close:'M6 6l12 12M18 6 6 18',
  filter:'M3 7h6m4 0h8M3 17h11m4 0h3M9 4v6h4V4zM14 14v6h4v-6z',
  grid:'M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z',
  table:'M3 5h18v14H3zM4 10h16M4 14h16M10 5v14',
  compare:'M3 19V7h7v12H3zm11 0V4h7v15h-7z',
  pin:'M12 22C10 19 4 14 4 10a8 8 0 1 1 16 0c0 4-6 9-8 12ZM15 10a3 3 0 1 0-6 0a3 3 0 1 0 6 0',
  plus:'M5 12h14M12 5v14',done:'m4 12 5 5L20 6',
  arrow:'M3 12h17m-6-6 6 6-6 6',time:'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0M12 6v6l4 2',
  photo:'M4 16l5-5 4 4 2-2 5 5M4 5h16v14H4zM16 9a1 1 0 1 1-2 0 1 1 0 0 1 2 0',
  info:'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0M12 11v5M12 8v.2',
  share:'M9 8H5v13h14V8h-4M12 14V2m-4 4 4-4 4 4',
  hill:'M2 19 9 5l5 9 3-5 5 10zM7 10l2 2 2-2',
  food:'M5 3v6h6V3m-3 0v18m11-18c-3 0-4 6-4 9h4m0-9v18'
};
const icon=(key,n=17,filled=false)=>'<svg width="'+n+'" height="'+n+'" viewBox="0 0 24 24" fill="'+(filled?'currentColor':'none')+'" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" aria-hidden="true"><path d="'+paths[key]+'"/></svg>';
const readList=name=>{try{const a=JSON.parse(localStorage.getItem(name));return Array.isArray(a)?a:[]}catch{return []}};
const validKeys=keys=>unique(keys.filter(k=>indexed.has(k)));
function loadBookmarks(){
 return validKeys(['dayhike.routes','dayhike.holidays'].flatMap((name,i)=>readList(name).filter(Number.isInteger).map(v=>(i?'h':'w')+v)));
}
let favorites=loadBookmarks(),picks=validKeys(readList('dayhike.compare.v1')).slice(0,3);
const sheet=$('sheet');
let current=null,photoNo=0,mode='',expanded=false,limits={},coverIndex=0,toastTimer,returnFocus;
const oldBands=['','3-5','6','7-10','11-15','16'];
const filterIds=['region','place','difficulty','month','budget','walk','tag','outing','city','ride','hours','kind'];
const advancedIds=filterIds.slice(4);
const labels={query:'搜索',region:'地区',place:'省份 / 国家',difficulty:'难度',month:'月份',budget:'人均',walk:'步行',tag:'风景',outing:'当地',city:'市区',ride:'单程',hours:'往返＋步行',kind:'行程'};
const empty=()=>({days:'all',query:'',order:'',star:false,table:false,winter:false,...Object.fromEntries(filterIds.map(k=>[k,'']))});
let state=empty();
const isLocal=s=>s.near;
const pair=a=>a.map(x=>[x,x]);
function options(k,def,values){
 $(k).innerHTML='<option value="">'+esc(def)+'</option>'+values.map(([v,t])=>'<option value="'+esc(v)+'">'+esc(t)+'</option>').join('');
}
function initControls(){
 $('lens').innerHTML=icon('search',19);
 $('rules').innerHTML=icon('info',15)+'预算与评分说明';
 $('grid').innerHTML=icon('grid',16)+'图卡';
 $('table').innerHTML=icon('table',16)+'表格';
 document.querySelectorAll('[data-cover]').forEach(b=>b.innerHTML=icon(+b.dataset.cover>0?'right':'left'));
 options('region','全部地区',pair(['上海周边','国内','国外',...unique(routes.map(s=>s.region))]));
 options('difficulty','全部难度',difficulty.slice(1).map((v,i)=>[i+1,'L'+(i+1)+' '+v]));
 options('month','出发月份',Array.from({length:12},(_,i)=>[i+1,(i+1)+' 月']));
 options('budget','不限预算',[150,250,350,500,800,1000,1500,2200,3200,4500,6000,8000,10000,13000,16500,21000,26000,32000,40000,50000].map(n=>[n,'¥'+fmt(n)+' 内']));
 options('walk','不限步行时长',[['short','单日 ≤ 4 小时'],['day','单日 > 4 小时'],['medium','单日 4–8 小时'],['multi','多日步行']]);
 options('tag','不限风景',pair(unique(['山路','江岸','园林','湿地','城市',...topics,...localRoutes.flatMap(s=>s.tags)])));
 options('outing','不限当地玩法',pair(Object.keys(outings)));
 options('ride','单程不限',[60,90,120,180,240,300].map(n=>[n,clock(n)+'内']));
 options('hours','不限整天用时',[360,480,600,720].map(n=>[n,n/60+' 小时内']));
 options('kind','不限行程',[['single','只走一天主线'],['both','两天都徒步'],['combo','多路线组合'],['mountain','登高和古道'],['city','城市与水岸']]);
 options('order','推荐排序',[['levels','按难度和地区分组'],['travel','单程最短 · 周末'],['total','当天用时最短'],['ease','难度从低到高'],['challenge','难度从高到低'],['low','预算从低到高'],['view','风景优先'],['fame','经典优先'],['days','假期从短到长']]);
}
function zone(s,selection=state){
 switch(selection.region){
  case '':return true;
  case '上海周边':return s.near;
  case '国内':return cn(s);
  case '国外':return !cn(s);
  default:return s.region===selection.region;
 }
}
function regionsMenu(){
 const z=routes.filter(s=>zone(s));
 const places=unique(z.map(s=>s.province));
 options('place','省份 / 国家',pair(places));
 if(!places.includes(state.place))state.place='';
 const cities=unique(z.filter(s=>s.near&&(!state.place||s.province===state.place)).flatMap(s=>parts(s.item).map(w=>w.city.split(' ')[1])));
 options('city','不限市区',pair(cities));
 if(!cities.includes(state.city))state.city='';
}
const hashKey=(raw,short=nearWindow)=>indexed.has(raw)?raw:/^\d+$/.test(raw||'')?(short?'w':'h')+raw:null;
function params(){
 const p=new URLSearchParams();
 if(state.days!=='all'||nearWindow)p.set('days',state.days);
 for(const k of ['query',...filterIds,'order','star','table','winter'])if(state[k])p.set(k,state[k]===true?'1':state[k]);
 return p;
}
function routeUrl(s,clean=false){
 const p=clean?new URLSearchParams():params();
 if(s){
  if(clean)p.set('days',s.stage);
  p.set('open',s.near===nearWindow?s.id:s.key);
 }
 return location.pathname+location.search+(p.size?'#'+p:'');
}
function readState(){
 const p=new URLSearchParams(location.hash.slice(1));
 const old=JSON.stringify(state);
 state=empty();
 const d=p.get('days')||oldBands[p.get('band')]||(nearWindow?'near':'all');
 state.days=[...stages.map(t=>t[0]),'near','3-5','long'].includes(d)?d:'all';
 for(const k of ['star','table','winter'])state[k]=p.get(k)==='1';
 state.query=(p.get('query')||'').slice(0,160);
 for(const k of [...filterIds,'order']){
  const v=p.get(k)||(k==='place'?p.get('province'):k==='difficulty'?p.get('grade'):null);
  if(v&&(['city','place'].includes(k)||[...$(k).options].some(o=>o.value===v)))state[k]=v;
 }
 const key=hashKey(p.get('open')),s=indexed.get(key);
 if(s&&!p.has('days')&&!p.has('band')&&!p.has('query'))state.days=s.stage;
 const changed=old!==JSON.stringify(state);
 if(changed){limits={};coverIndex=0}
 if(changed||!$('list').children.length)render();
 if(history.state?.surface==='rules')showRules(false);
 else if(s)showRoute(s,Number(p.get('pack'))||0,Number(p.get('photo'))||0);
 else if(p.has('compare'))showCompare();
 else closeSurface();
}
function belongs(s,d=state.days){
 return d==='all'||d===s.stage||(d==='near'&&s.near)||(d==='long'&&!s.near)||(d==='3-5'&&!s.near&&s.days<=5);
}
const mountain=s=>s.tags.some(t=>['山路','山峰','古道','雪山','火山'].includes(t));
function matchesRoute(s,selection=state){
 if(!zone(s,selection)||(selection.star&&!favorites.includes(s.key))||(selection.winter&&(!s.near||!winterPicks.includes(s.id))))return false;
 if(selection.query&&!words(selection.query).trim().split(' ').every(q=>s.searchText.includes(q)))return false;
 if(selection.place&&s.province!==selection.place||selection.city&&(!s.near||!parts(s.item).some(w=>w.city.endsWith(' '+selection.city))))return false;
 if(selection.ride&&(!s.near||peakTravel(s.item)>+selection.ride))return false;
 if(selection.hours&&(s.days!==1||!s.near||s.door[1]>+selection.hours))return false;
 if(selection.kind&&(!s.near||!({single:s.walkDays===1,both:s.days===2&&s.walkDays===2,combo:!!s.item.stops,mountain:mountain(s),city:!mountain(s)})[selection.kind]))return false;
 if(selection.walk&&!({short:!s.multi&&s.maxH<=4,day:!s.multi&&s.maxH>4,medium:!s.multi&&s.maxH>=4&&s.maxH<=8,multi:s.multi})[selection.walk])return false;
 return (!selection.budget||s.high<=+selection.budget)&&(!selection.difficulty||s.diff===+selection.difficulty)&&(!selection.month||monthFits(s.months,+selection.month))&&
 (!selection.tag||s.tags.includes(selection.tag))&&(!selection.outing||s.interests.includes(selection.outing));
}
const picksOrder='w11 w16 w47 w51 w22 w54 w0 w4 w2 w49 w15 w7 w59 w17 w58 w18 w42 w26 w56 w57 w60 w46 w67 w72 h27 w32 h2 h3 h1 h81 h73 h46 h7 h61 h55 h66 h88 h95 h165 h175 h169 h212 h230 h205 h154 h225 h198 h194'.split(' ');
function recommend(s){
 const n=picksOrder.indexOf(s.key);
 return n>=0?n:100-s.viewScore*4-s.fame*2+s.diff+(s.province==='日本'?40:0);
}
function sortRows(a,b){
 const travel=s=>s.near?peakTravel(s.item):Infinity;
 const time=s=>s.days===1?s.door[1]:Infinity;
 return ({levels:a.diff-b.diff,travel:travel(a)-travel(b),total:time(a)-time(b),ease:a.diff-b.diff,challenge:b.diff-a.diff,low:a.low-b.low||a.high-b.high,view:b.viewScore-a.viewScore,fame:b.fame-a.fame,days:a.days-b.days})[state.order]||recommend(a)-recommend(b)||a.days-b.days||a.key.localeCompare(b.key);
}

const facts=s=>s.near?s.days===1?'当天往返':s.days===2?s.multi?'两天都徒步':'住一晚 · 走一天':s.item.stops?'3 天组合':'3 天 2 晚':s.days+' 天假期';
const shortClock=m=>(m>=60?Math.floor(m/60)+'h':'')+(m%60?String(m%60).padStart(2,'0')+'m':'');
const shortRange=([a,b])=>shortClock(Math.floor(a/5)*5)+'–'+shortClock(Math.ceil(b/5)*5);
const walkLabel=s=>s.near?(s.multi?'合计 ':'')+s.hours+' h':walkTime(s).replace(' 小时',' h');
const placeText=s=>s.place.replace('·',' / ');
function pictureTag(s,i=0,eager=false){
 const pic=s.photos[i]||s.photos[0];
 return '<img src="'+esc(pic.path)+'" alt="'+esc(pic.caption)+'" decoding="async" '+(eager?'fetchpriority="high"':'loading="lazy"')+'>';
}
function photoStamp(pic){
 if(pic.web)return link(pic.page,pic.title)+' · '+esc(pic.author)+' · 原站预览，版权归原权利人';
 const license=pic.url?link(pic.url,pic.license):esc(pic.license||'Public domain');
 return link(pic.page,pic.title)+' · '+esc(pic.author||'署名见原图')+' · '+license+' · Wikimedia Commons。本站仅缩放与转换格式，沿用原图许可。';
}
function fav(s){
 const yes=favorites.includes(s.key);
 return '<button class="save" data-save="'+s.key+'" aria-label="'+esc((yes?'取消收藏':'收藏')+s.title)+'" aria-pressed="'+yes+'">'+icon('mark',19,yes)+'</button>';
}
function check(s){
 const yes=picks.includes(s.key);
 return '<button class="pick" data-pick="'+s.key+'" aria-pressed="'+yes+'" aria-label="'+esc((yes?'移出对比':'加入对比')+s.title)+'">'+icon(yes?'done':'plus',15)+(yes?'已选':'对比')+'</button>';
}
function photoNav(s,i=0){
 return '<button class="card-img" data-open="'+s.key+'" data-start="'+i+'" aria-label="查看'+esc(s.title)+'">'+pictureTag(s,i)+'</button>'+
 (s.near&&/顺游|周边|旧影/.test(s.photos[i].caption)?'<small class="photo-note">'+esc(s.photos[i].caption)+'</small>':'')+
 '<div class="on-photo"><span>'+icon('pin',14)+esc(placeText(s))+'</span>'+
 '<span>'+icon('photo',14)+(s.photos.length+s.townPhotos.length)+'　▷ '+s.videos.length+'</span></div>';
}
const marker=s=>s.alert?'<em class="warning">'+esc(s.alert)+'</em>':'';
function scores(s){
 return '<div class="scores">'+[['难度',s.diff],['风景',s.viewScore],['经典',s.fame],['省钱',s.saving]].map(([k,v])=>'<div>'+k+' <b>'+v+'</b><i style="--value:'+v*20+'%"></i></div>').join('')+'</div>';
}
function card(s){
 const stats=s.near?'<b>'+s.km+' km</b><b>'+walkLabel(s)+'</b><b>'+price(s)+'</b>':'<b>'+walkLabel(s)+'</b><b>'+dateRange(s.months)+'</b><b>'+price(s)+'</b>';
 const travel=s.near?'<div class="traffic">'+icon('time',15)+'<span>单程 '+shortRange(s.there)+'</span>'+(s.days===1?'<span>往返＋步行约 '+shortRange(s.door)+'</span>':'')+'</div>':'';
 return '<article class="route" data-key="'+s.key+'"><div class="frame">'+photoNav(s)+fav(s)+'</div>'+
 '<div class="body"><div class="eyebrow"><span class="grade d'+s.diff+'">L'+s.diff+' '+difficulty[s.diff]+'</span><span>'+facts(s)+'</span>'+marker(s)+'</div>'+
 '<h3><button data-open="'+s.key+'">'+esc(s.title)+'</button></h3><div class="stats">'+stats+'</div>'+travel+
 (tripMap.has(s.key)?'<a class="tour-badge" href="groups.html#route='+s.key+'">报团参照 · '+tripMap.get(s.key).length+' 个行程 ↗</a>':'')+
 '<p class="view">'+esc(s.view)+'</p>'+(s.near?'':scores(s))+
 '<div class="stroll"><div><b>顺游</b> '+esc(s.nearby[0])+'</div><div>'+icon('food',14)+esc(s.eat.split(/[·、]/)[0])+'</div></div>'+
 '<div class="card-foot">'+check(s)+'<button class="go" data-open="'+s.key+'">行程与吃逛 '+icon('arrow',17)+'</button></div></div></article>';
}
function tableView(rows){
 const near=rows.every(isLocal);
 return '<div class="scroll-table" tabindex="0"><table><thead><tr><th>路线 / 地区</th><th>假期</th>'+(near?'<th>单程</th><th>主线</th>':'')+
 '<th>步行</th><th>人均估算</th><th>难度</th><th>风景</th><th>经典</th><th>省钱</th><th>顺游</th><th>选择</th></tr></thead><tbody>'+
 rows.map(s=>'<tr><td><button class="rowlink" data-open="'+s.key+'">'+pictureTag(s)+'<span><small>'+esc(placeText(s))+'</small>'+esc(s.title)+'</span></button></td>'+
 '<td>'+s.days+' 天</td>'+(near?'<td>'+duration(s.there)+'</td><td>'+s.km+' km</td>':'')+'<td>'+walkLabel(s)+'</td><td>'+price(s)+'</td><td>L'+s.diff+'</td><td>'+s.viewScore+'</td><td>'+s.fame+'</td><td>'+s.saving+'</td><td>'+esc(s.nearby[0])+'</td><td>'+check(s)+'</td></tr>').join('')+'</tbody></table></div>';
}
const inspiration={
 all:['h169','w42','w16','h66','h230','w11','h178','w47'],near:['w42','w16','w10','w11','w47'],
 1:['w16','w11','w47','w51'],2:['w42','w17','w18','w10'],3:['w32','h2','w72','h21'],
 '4-5':['h1','h81','h73'],6:['h66','h88','h95'],'7-10':['h169','h178','h212'],
 '11-15':['h175','h154','h205'],16:['h230','h155','h158']
};
function coverKeys(){
 const all=inspiration[state.days]||inspiration.all;
 if(state.query!=='本次新增')return all;
 const fresh=routes.filter(s=>s.fresh&&belongs(s)&&matchesRoute(s)).map(s=>s.key);
 return fresh.length?fresh:all;
}
function cover(){
 const keys=coverKeys();
 const s=indexed.get(keys[coverIndex%keys.length]);
 if($('backdrop').dataset.show!==s.key){
  $('backdrop').dataset.show=s.key;
  $('backdrop').innerHTML=pictureTag(s,0,true);
 }
 const weekend=state.days==='near';
 $('headline').textContent=weekend?'周末徒步图鉴':'徒步路线图鉴';
 $('caption').textContent='上海出发　 /　 '+(weekend?'WEEKEND WALKS':'TRAIL ATLAS');
 $('leader').textContent=state.query==='本次新增'?'新增 12 条上海及周边、12 条国内长假、16 条国外行程':weekend?'68 条路线 · 20 套组合，从市区散步到跨城登高':'当天往返、周末小住、国内外长线，假期天数含来回交通';
 $('location').textContent=s.place+'　'+s.title.split(' · ')[0]+' ↗';
 $('location').dataset.open=s.key;
}
const shortcuts=[
 ['tours','有报团资料','query','有报团资料'],
 ['fresh','本次新增','query','本次新增'],['near','周末 1–3 天','days','near'],['sh','上海市内','place','上海'],['hill','登高古道','kind','mountain'],['within','当天 ≤ 8 小时','hours','480'],
 ['both','两天都走','kind','both'],['one','只走一天主线','kind','single'],['ride','单程 ≤ 2h','ride','120'],
 ['winter','12 月优先','winter',true],['china','国内','region','国内'],['abroad','国外','region','国外'],
 ['lake','湖泊','tag','湖泊'],['peaks','雪山','tag','雪山'],['shore','海岸','tag','海岸'],['multi','多日步行','walk','multi'],
 ['dec','12 月','month','12'],['starter','轻松 L1','difficulty','1'],['week','国内外长假','days','long']
];
function quickFilters(){
 const sets={
 all:'near sh hill within both week',near:'sh hill ride winter starter',1:'sh within ride hill starter',2:'both one hill winter starter',
 3:'hill china abroad dec',long:'china abroad lake shore peaks multi'
 };
 const keys=(sets[state.days]||sets.long).split(' ');
 if(routes.some(s=>s.fresh&&belongs(s)))keys.unshift('fresh');
 if(routes.some(s=>tripMap.has(s.key)&&belongs(s)))keys.unshift('tours');
 $('quick').innerHTML=keys.map(k=>{
  const [,label,field,value]=shortcuts.find(a=>a[0]===k);
  const on=state[field]===value;
  return '<button data-short="'+k+'" aria-pressed="'+on+'">'+(on?icon('done',13):'')+label+'</button>';
 }).join('');
}
function updateChips(){
 const chips=[];
 if(state.days==='near'||state.days==='long'||state.days==='3-5')chips.push(['days',state.days==='near'?'上海周边 1–3 天':state.days==='long'?'国内外长假':'长假 3–5 天']);
 if(state.star)chips.push(['star','我的收藏']);
 if(state.query)chips.push(['query','“'+state.query+'”']);
 if(state.winter)chips.push(['winter','12 月优先']);
 for(const k of filterIds)if(state[k])chips.push([k,labels[k]+' · '+($(k).selectedOptions[0]?.textContent||state[k])]);
 $('active').hidden=!chips.length;
 $('active').innerHTML=chips.map(([k,v])=>'<button data-unset="'+k+'" aria-label="取消'+esc(v)+'">'+esc(v)+icon('close',13)+'</button>').join('');
 const count=(window.matchMedia('(max-width: 650px)').matches?filterIds:advancedIds).filter(k=>state[k]).length;
 $('moreFilters').innerHTML=icon('filter',16)+(expanded?'收起筛选':'更多筛选')+(count?' ('+count+')':'');
 $('moreFilters').setAttribute('aria-expanded',expanded);
 $('advanced').hidden=!expanded;
 $('panel').classList.toggle('more-open',expanded);
}
function buildDays(){
 $('duration').innerHTML=stages.map(([key,txt])=>{
   const projection=targetState(key);
   const count=routes.filter(s=>belongs(s,key)&&matchesRoute(s,projection)).length;
   const label=({1:'1 天往返',2:'2 天 1 晚',3:'3 天 2 晚'})[key]||txt;
   return '<button data-days="'+key+'" aria-pressed="'+(state.days===key)+'"><span>'+label+'</span><small>'+count+'</small></button>';
 }).join('');
}
const groupDesc={
 '1':'不住宿 · 单程含换乘和接驳','2':'一天走主线，或两天都走','3':'两晚小住，留时间逛当地',
 '4-5':'高铁与短途航班','6':'给进山和返程留足时间','7-10':'一周左右，跨城或多日连走','11-15':'给长途飞行和休整留时间','16':'留足适应、补给与机动日'
};
function groupBlock(rows,key,title,preview=false,sub=''){
 if(!rows.length)return '';
 const max=preview?3:limits[key]||12;
 const showAll=preview&&rows.length>max;
 const count=rows.length;
 const heading=title?'<div class="section-title"><div><h2>'+esc(title)+'</h2><span>'+esc(sub||groupDesc[key]||'')+'</span></div>'+
 (showAll?'<button data-days="'+key+'">全部 '+count+' 个 '+icon('right',16)+'</button>':'<small>'+count+' 个</small>')+'</div>':'';
 return '<section class="batch" data-block="'+key+'">'+heading+(state.table?tableView(rows):'<div class="cards">'+rows.slice(0,max).map(card).join('')+'</div>')+
 (!state.table&&!preview&&rows.length>max?'<button class="load" data-load="'+key+'">再看 '+Math.min(rows.length-max,12)+' 个　·　已显示 '+max+' / '+rows.length+'</button>':'')+'</section>';
}
function groupedByDifficulty(rows){
 return difficulty.slice(1).map((title,i)=>{
  const pool=rows.filter(s=>s.diff===i+1);
  if(!pool.length)return '';
  const places=unique(pool.map(s=>s.province));
  return '<section class="graded"><h2>L'+(i+1)+' '+title+' <small>'+pool.length+' 个</small></h2>'+
    places.map((p,j)=>groupBlock(pool.filter(s=>s.province===p),'g'+i+'p'+j,p)).join('')+'</section>';
 }).join('');
}
function results(arr){
 if(!arr.length){
   const emptyStar=state.star&&!favorites.length;
   return '<section class="blank"><h2>'+(emptyStar?'还没收藏行程':'没有符合条件的行程')+'</h2><p>'+(emptyStar?'点照片右上角的书签，下次在这里找回。':'可以点掉上面的单个条件，或仅保留当前天数。')+'</p><div>'+
    (!emptyStar?'<button data-release>放宽其他条件</button>':'')+'<button data-reset>查看全部行程</button></div></section>';
 }
 if(state.order==='levels'||(state.days==='near'&&!state.order&&!state.table&&!state.star))return groupedByDifficulty(arr);
 if(!state.order&&!state.star&&['all','long','3-5'].includes(state.days)&&!state.table&&arr.length>9){
   return stages.slice(1).map(([k,,title])=>groupBlock(arr.filter(s=>s.stage===k),k,title,true)).join('');
 }
 return groupBlock(arr,'results','');
}
function render(){
 regionsMenu();
 for(const k of ['query',...filterIds,'order'])if($(k).value!==state[k])$(k).value=state[k];
 cover();quickFilters();updateChips();
 const pool=routes.filter(s=>matchesRoute(s));
 buildDays();
 const arr=pool.filter(s=>belongs(s)).sort(sortRows);
 const combos=arr.filter(s=>s.near&&s.item.stops).length;
 $('summary').innerHTML=arr.length+' 个行程'+(combos?'<small>含 '+combos+' 套组合</small>':'');
 $('clear').hidden=state.days==='all'&&!state.star&&!state.order&&!state.query&&!state.winter&&!filterIds.some(k=>state[k]);
 $('saved').innerHTML=icon('mark',17,state.star)+(state.star?'退出收藏':'收藏')+' '+favorites.length;
 $('saved').setAttribute('aria-pressed',state.star);
 $('table').setAttribute('aria-pressed',state.table);
 $('grid').setAttribute('aria-pressed',!state.table);
 $('list').innerHTML=results(arr);
 renderTray();
}

function toast(msg){
 clearTimeout(toastTimer);
 const el=sheet.open?$('sheetNotice'):$('notice');
 if(!el)return;
 el.textContent=msg;el.hidden=false;
 toastTimer=setTimeout(()=>{el.hidden=true},2800);
}
function persist(k,v){
 try{localStorage.setItem(k,JSON.stringify(v))}
 catch{toast('浏览器未允许保存，本次选择仅在当前页有效')}
}
function renderTray(){
 $('compare').innerHTML=icon('compare',17)+'对比 '+picks.length;
 $('tray').hidden=!picks.length;
 document.body.classList.toggle('with-tray',!!picks.length);
 $('tray').innerHTML='<div class="tray-inner"><div class="tray-items">'+picks.map(k=>{
   const s=indexed.get(k);
   return '<button data-pick="'+k+'" title="移出 '+esc(s.title)+'">'+pictureTag(s)+'<span>'+esc(s.title)+'</span>'+icon('close',15)+'</button>';
 }).join('')+'</div><button data-empty-picks>清空</button><button class="solid" data-compare>'+ (picks.length<2?'再选一条':'对比 '+picks.length+' 条')+icon('right',15)+'</button></div>';
}
function setPick(s){
 if(picks.includes(s.key))picks=picks.filter(k=>k!==s.key);
 else if(picks.length<3)picks.push(s.key);
 else{toast('最多同时对比 3 条，请先移出一条');return}
 persist('dayhike.compare.v1',picks);
 if(mode==='compare'&&sheet.open){
  if(!picks.length){dismiss();renderTray();render();return}
  showCompare();
 }
 document.querySelectorAll('button.pick[data-pick="'+s.key+'"]').forEach(b=>b.outerHTML=check(s));
 renderTray();
}
function setFavorite(s){
 const yes=favorites.includes(s.key);
 favorites=yes?favorites.filter(k=>k!==s.key):[...favorites,s.key];
 persist(s.near?'dayhike.routes':'dayhike.holidays',favorites.map(k=>indexed.get(k)).filter(t=>t.near===s.near).map(t=>t.id));
 document.querySelectorAll('[data-save="'+s.key+'"]').forEach(b=>b.outerHTML=fav(s));
 $('saved').innerHTML=icon('mark',17,state.star)+(state.star?'退出收藏':'收藏')+' '+favorites.length;
 if(state.star)render();
 toast(yes?'已取消收藏':'已保存到本机收藏');
}
function toControls(){
 const y=$('hero').getBoundingClientRect().bottom+window.scrollY-document.querySelector('.mast').offsetHeight;
 window.scrollTo(0,Math.max(0,y+6));
}
function apply(go=false){
 limits={};
 render();
 history.replaceState(null,'',routeUrl());
 if(go)toControls();
}
// Changing the length drops only incompatible constraints. The badges use the
// same projected state, so the number before a click equals the resulting list.
function targetState(value,from=state){
 const next={...from,days:value};
 if(value===from.days)return next;
 if(value==='all'&&from.days!=='all'){
  next.hours='';next.kind='';next.ride='';next.winter=false;
 }
 if(value!=='1'&&value!=='all'&&value!=='near')next.hours='';
 if(!['all','near','2'].includes(value)&&next.kind==='both')next.kind='';
 if(value==='1'&&['combo','single'].includes(next.kind))next.kind='';
 if(!['all','near','1','2','3'].includes(value)){
  next.ride='';next.kind='';next.city='';next.winter=false;
  if(next.region==='上海周边')next.region='';
 }
 if(['1','2','near'].includes(value)&&['国外','亚洲其他','欧洲','非洲','大洋洲','美洲','港澳'].includes(next.region)){
  next.region='';next.place='';
 }
 if(value==='1'&&next.walk==='multi')next.walk='';
 if(['1','2','near'].includes(value)&&next.place&&!localRoutes.some(r=>r.province===next.place))next.place='';
 if(value!=='1'&&next.order==='total')next.order='';
 if(!['all','near','1','2','3'].includes(value)&&next.order==='travel')next.order='';
 return next;
}
function changeDays(value){
 if(value!==state.days)coverIndex=0;
 state=targetState(value);
 apply(true);
}
function shortcut(id){
 const [,,k,v]=shortcuts.find(b=>b[0]===id);
 if(id==='fresh'){state={...empty(),days:state.days,query:state.query===v?'':v};apply();return}
 if(state[k]===v){
  state[k]=empty()[k];apply();return;
 }
 if(k==='days'){changeDays(v);return}
 if(['both','within'].includes(id)){
  state=targetState(id==='both'?'2':'1');
  state.hours='';state.kind='';state.walk='';
  if(state.place&&!localRoutes.some(r=>r.province===state.place))state.place='';
  if(!['','国内','上海周边','内地'].includes(state.region))state.region='';
 }
 if(id==='sh'){state.region='';state.city=''}
 if(k==='region'){state.place='';state.city=''}
 if(id==='one'||id==='both')state.walk='';
 if(id==='winter')state.month='';
 state[k]=v;
 apply();
}
function reset(keepDays=false){
 const days=keepDays?state.days:'all';
 state={...empty(),days};coverIndex=0;expanded=false;
 apply(true);
}
function openRoute(s,i=0){
 returnFocus=document.activeElement;
 const p=new URL(routeUrl(s),location.href);
 if(i)p.hash=new URLSearchParams(p.hash.slice(1)+'&photo='+i);
 history.pushState({surface:'route',compare:mode==='compare'},'',p);
 showRoute(s,0,i);
}
function openCompare(){
 if(!picks.length){toast('点行程卡上的「＋ 对比」，可以选 1–3 个行程');return}
 returnFocus=document.activeElement;
 const p=params();p.set('compare','1');
 history.pushState({surface:'compare'},'','#'+p);
 showCompare();
}
function closeSurface(){
 if(sheet.open)sheet.close();
 mode='';current=null;
 if(returnFocus?.isConnected)returnFocus.focus({preventScroll:true});
 returnFocus=null;
}
function dismiss(){
 if(!sheet.open)return;
 if(history.state?.surface){history.back();return}
 history.replaceState(null,'',routeUrl());
 closeSurface();
}
let lastStar=null;
function showSaved(){
 if(state.star){
  state=lastStar||empty();lastStar=null;
 }else{
  lastStar={...state};
  state={...empty(),star:true,table:state.table};
 }
 apply(true);
}
function writeFilters(k){
 state[k]=$(k).value;
 if(k==='region'){state.place='';state.city=''}
 if(k==='place')state.city='';
 if(k==='hours'&&state[k]){state=targetState('1');if(['both','combo'].includes(state.kind))state.kind=''}
 if(k==='kind'&&state.kind==='both'){state=targetState('2');state.hours='';state.walk=''}
 if(k==='kind'&&state.kind==='combo'){state.hours='';if(state.days==='1')state.days='near'}
 if(['city','ride','kind'].includes(k)&&state[k]&&!['all','near','1','2','3'].includes(state.days))state=targetState('near');
 if(k==='month')state.winter=false;
 if(k==='order'&&state.order==='total'){state=targetState('1');state.kind='';state.walk=''}
 if(k==='order'&&state.order==='travel'&&!['near','1','2'].includes(state.days))state=targetState('near');
 apply();
}
function startExplorer(){
for(const k of [...filterIds,'order'])$(k).addEventListener('change',()=>writeFilters(k));
$('query').oninput=e=>{if(!e.isComposing)writeFilters('query')};
$('query').oncompositionend=()=>writeFilters('query');
$('query').onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing){$('query').blur();toControls()}};
sheet.addEventListener('cancel',e=>{e.preventDefault();dismiss()});
sheet.addEventListener('keydown',e=>{
 if(!current||e.target.matches('input,select,textarea'))return;
 if(e.key==='ArrowLeft'||e.key==='ArrowRight')movePhoto(e.key==='ArrowLeft'?-1:1);
});
let touchStart;
sheet.addEventListener('touchstart',e=>{
 touchStart=e.target.closest('.viewer')&&e.touches.length===1?[e.touches[0].clientX,e.touches[0].clientY]:null;
},{passive:true});
sheet.addEventListener('touchend',e=>{
 if(!current||!touchStart||e.touches.length)return;
 const dx=e.changedTouches[0].clientX-touchStart[0],dy=e.changedTouches[0].clientY-touchStart[1];
 if(Math.abs(dx)>55&&Math.abs(dx)>Math.abs(dy)*1.5)movePhoto(dx<0?1:-1);
 touchStart=null;
},{passive:true});
sheet.addEventListener('click',e=>{
 if(e.target!==sheet)return;
 const r=sheet.getBoundingClientRect();
 if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dismiss();
});
routePacking.bind(sheet);
document.addEventListener('click',e=>{
 const b=e.target.closest('button');
 if(!b)return;
 const d=b.dataset;
 if(d.galleryIndex!=null){selectFrame(+d.galleryIndex,d.album==='local');return}
 if(d.open)openRoute(indexed.get(d.open),Number(d.start)||0);
 else if(d.days)changeDays(d.days);
 else if(d.save)setFavorite(indexed.get(d.save));
 else if(d.pick)setPick(indexed.get(d.pick));
 else if(d.short)shortcut(d.short);
 else if(d.unset){
  if(d.unset==='star'){showSaved();return}
  state[d.unset]=empty()[d.unset];
  if(d.unset==='place'||d.unset==='region')state.city='';
  if(d.unset==='region')state.place='';
  apply();
 }
 else if('cover' in d){
  const n=coverKeys().length;
  coverIndex=(coverIndex+Number(d.cover)+n)%n;cover();
 }
 else if('load' in d){
  const y=window.scrollY,idx=limits[d.load]||12;
  limits[d.load]=idx+12;render();window.scrollTo(0,y);
  if(e.detail===0)document.querySelectorAll('[data-block="'+d.load+'"] .card-img')[idx]?.focus();
 }
 else if(b.id==='grid'||b.id==='table'){state.table=b.id==='table';apply()}
 else if(b.id==='saved')showSaved();
 else if(b.id==='compare'||'compare' in d)openCompare();
 else if('emptyPicks' in d){
  picks=[];persist('dayhike.compare.v1',picks);render();
 }
 else if(b.id==='moreFilters'){expanded=!expanded;updateChips()}
 else if(b.id==='clear'||'reset' in d)reset();
 else if('release' in d)reset(true);
 else if(b.id==='up')toControls();
 else if(b.id==='rules')showRules();
 else if('dismiss' in d)dismiss();
 else if('share' in d)copyRoute(false);
 else if('copyPlan' in d)copyRoute(true);
 else if('photo' in d)movePhoto(Number(d.photo));
 else if('jump' in d)jumpSection(d.jump);
 else if('clearLong' in d)resetLongGear();
});
window.addEventListener('popstate',readState);
window.addEventListener('storage',e=>{
 if(!['dayhike.routes','dayhike.holidays','dayhike.compare.v1'].includes(e.key))return;
 favorites=loadBookmarks();picks=validKeys(readList('dayhike.compare.v1')).slice(0,3);
 render();
 if(current){
  sheet.querySelector('.save').outerHTML=fav(current);
  sheet.querySelector('.pick').outerHTML=check(current);
 }else if(mode==='compare')showCompare();
});
window.addEventListener('scroll',()=>{$('up').hidden=window.scrollY<440},{passive:true});
initControls();
readState();
}
document.addEventListener('DOMContentLoaded',startExplorer);
