'use strict';
const $=id=>document.getElementById(id);
const esc=t=>String(t).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const link=(url,label,c='')=>'<a href="'+esc(url)+'" class="'+c+'" target="_blank" rel="noopener noreferrer">'+esc(label)+' ↗</a>';
const encode=encodeURIComponent;
const priceTable={A:[800,1500],B:[1200,2200],C:[1800,3200],D:[2500,4500],E:[3500,6000],F:[4500,8000],G:[6000,10000],H:[8000,13000],I:[10000,16500],J:[13000,21000],K:[16000,26000],L:[20000,32000],M:[25000,40000],N:[32000,50000]};
const periods=['所有假期','3–5 天','6 天','7–10 天','11–15 天','16 天以上'];
const blurbs=['','高铁和短途航班可达，适合挑一条主线','留足异地接驳和进山准备时间','一周左右，能安排跨城或多日连走','给长途飞行、山屋和休整留时间','长距离穿越，先确认季节、许可和撤退方案'];
const difficulty=['','轻松','入门','中等','较难','高难'];
const cn=s=>s.id<=106;
const dateRange=s=>s.split(',').map(x=>x.replace('-','–')+' 月').join('、');
const regionFor=i=>i<=106?([81,82,83,84,85].includes(i)?'港澳':'内地'):i<=167||i>=239?'亚洲其他':i<=207?'欧洲':i<=219?'大洋洲':i<=233?'美洲':'非洲';
const monthFits=(s,m)=>s.split(',').some(r=>{let [a,b]=r.split('-').map(Number);return !b?m===a:a<=b?(a<=m&&m<=b):(m>=a||m<=b)});
const walkTime=s=>s.walk.endsWith('d')?s.walk.slice(0,-1)+' 天':s.walk.replace('-','–')+' 小时';
const distinct=a=>[...new Set(a)];
const fmt=v=>v.toLocaleString('zh-CN');
const price=s=>'¥'+fmt(s.low)+'–'+fmt(s.high);
const savedKey='dayhike.holidays';
const topics=['山峰','湖泊','海岸','森林','峡谷','古道','村落','草原','雪山','沙漠丹霞','火山'];
const matches=[/山顶|峰|登顶|陡|山脊|垭口|金顶|好汉坡|山门|火山|布恩山/,/湖|池|海子|湿地/,/海岸|海湾|岛|礁|海崖|海滩|海滨|海角|沙滩|临海|峡湾|海脊|地中海|盐田港|咸田湾/,/林|杉|树|竹|松|苔/,/峡|河谷|瀑布|飞瀑|岩壁|天坑|溪谷/,/古道|驿道|古城|长城|寺|朝圣|古神道/,/古村|村|古镇|驿站|寨|梯田|渔港/,/草原|草甸|草坡|牧场/,/雪山|雪峰|冰川|雪线|冰峰|冰舌|安纳普尔纳|喜马拉雅/,/沙山|戈壁|荒漠|沙漠|丹霞|沙丘/,/火山|熔岩|火口/];
const outings={
 '博物馆与展览':/博物|展馆|纪念馆|美术馆|展览|画廊|美术|艺术馆|文化村中心|历史馆|自然中心/,
 '古镇与街巷':/古镇|古村|老街|老城|旧城|古城|古建|旧区|故居|街巷|木屋|老宅|古堡|石板|老房|古厝/,
 '市集与购物':/集市|市场|夜市|商场|商店|步行街|购物|巴扎|市集|商圈|伴手礼|百货|户外店|户外用品店/,
 '手作与艺术':/工艺|手作|手工|刺绣|漆器|木雕|版画|绘画|美术|艺术|文创|画廊|织物|织锦|扎染|蜡染|陶器|陶艺|壁画|唐卡/,
 '河湖与海港':/海岸|海边|渔港|海港|码头|海湾|瀑布|峡湾|江边|河岸|水乡|水巷|沿河|溪水|湖|海滨|沙滩|海滩|游船|冰川/,
 '寺院与教堂':/寺|教堂|庙|神社|佛塔|佛像|石窟|修道院|清真寺/,
 '茶与咖啡':/茶馆|茶室|咖啡|绿茶|红茶|茶店|茶园|茶庄|茶厂|茶铺|茶叶|喝茶|茶点|甜茶|茶油/
};
const mountainRisk=new Set([45,53,55,56,57,58,59,61,63,64,65,90,91,92,93,94,99,100,109,125,135,141,146,154,155,156,157,158,159,160,169,173,175,229,235,236]);
const news='https://cs.mfa.gov.cn/aqtx/';
const japan='https://cs.mfa.gov.cn/aqtx/202607/t20260721_11988727.html';
const nepal='https://ntb.gov.np/en/plan-your-trip/before-you-come/tims-card';
const altitude='https://www.cdc.gov/yellow-book/hcp/environmental-hazards-risks/high-altitude-travel-and-altitude-illness.html';
const featured=[1,81,73,46,7,61,55,66,88,95,165,175,169,212,230,205,154,225,198,194,107];
const covers=[169,1,66,178,230,155,202,74,81,225,156,215,189,196,43,173];
const list=journeys.map(s=>{
 const [province,city]=s.place.split('·'),[low,high]=priceTable[s.rating[0]];
 const band=s.days<=5?1:s.days===6?2:s.days<=10?3:s.days<=15?4:5;
 const [diff,view,fame]=s.rating.slice(1).split('').map(Number);
 const saving=high<=3200?5:high<=6000?4:high<=13000?3:high<=26000?2:1;
 const multi=s.walk.endsWith('d');
 const region=regionFor(s.id);
 const tags=topics.filter((_,i)=>matches[i].test(s.title+s.path+s.view));
 const interests=Object.keys(outings).filter(k=>outings[k].test([...s.nearby,s.stroll,s.eat].join(' ')));
 const search=[s.place,s.title,s.search,s.en,s.via,s.path,s.eat,s.stroll,s.view,...s.nearby,...tags].join(' ').toLowerCase();
 const alert=province==='日本'?'出行提醒':[237,239,240].includes(s.id)?'先核地区安全':mountainRisk.has(s.id)?'高海拔':s.id===238?'只走第一段':s.id===62?'仅上虎跳':'';
 return {...s,province,city,low,high,diff,viewScore:view,fame,saving,multi,region,band,tags,interests,searchText:search,alert};
});
const byId=id=>list[Number(id)-1];
const pictures=s=>scenery[s.id];
const image=(s,n=0,lazy=true)=>'<img '+(lazy?'loading="lazy"':'fetchpriority="high"')+' decoding="async" src="landscapes/'+s.id+'-'+n+'.webp" alt="'+esc(s.title+' · '+pictures(s)[n][0].replace(/\.jpe?g$/i,''))+'">';
let favorites=[];
try{const a=JSON.parse(localStorage.getItem(savedKey));if(Array.isArray(a))favorites=a.filter(i=>Number.isInteger(i)&&byId(i))}catch{}
const names=['query','region','place','month','difficulty','budget','walk','outing','order'];
const defaults=()=>({band:0,star:false,table:false,tag:'',...Object.fromEntries(names.map(k=>[k,'']))});
let state=defaults(),limits={},cover=0,current=null,photo=0;
function viewCover(){
 const s=byId(covers[cover]);
 $('backdrop').innerHTML=image(s,0,false);
 $('location').textContent=s.place+'　/　'+s.title+' ↗';
 $('location').dataset.open=s.id;
}
function select(id,label,arr){
 $(id).innerHTML='<option value="">'+label+'</option>'+arr.map(v=>'<option value="'+esc(v[0])+'">'+esc(v[1])+'</option>').join('');
}
const pairs=a=>a.map(x=>[x,x]);
function setup(){
 $('figures').innerHTML='<b>'+list.filter(cn).length+'</b> 条国内　 /　 <b>'+list.filter(s=>!cn(s)).length+'</b> 条国外　 /　 <b>'+scenery.flat().length+'</b> 张实景';
 select('region','全部地区',pairs(['国内','国外',...distinct(list.map(s=>s.region))]));
 select('month','出发月份',Array.from({length:12},(_,i)=>[i+1,(i+1)+' 月']));
 select('difficulty','全部难度',difficulty.slice(1).map((v,i)=>[i+1,'L'+(i+1)+' '+v]));
 select('budget','人均预算',[2200,3200,4500,6000,8000,10000,13000,16500,21000,26000,32000,40000,50000].map(n=>[n,'¥'+fmt(n)+' 内']));
 select('outing','当地玩法',pairs(Object.keys(outings)));
 select('walk','徒步时长',[['short','半天内 ≤ 4h'],['day','单日 > 4h'],['multi','多日步行']]);
 $('periods').insertAdjacentHTML('afterend','<div id="tags"></div>');
 viewCover();
}
function inZone(s){
 return !state.region||(state.region==='国内'?cn(s):state.region==='国外'?!cn(s):state.region===s.region);
}
function resetPlaces(){
 const places=distinct(list.filter(inZone).map(s=>s.province));
 select('place','省份 / 国家',pairs(places));
 if(!places.includes(state.place))state.place='';
 $('place').value=state.place;
}
function ratings(s){
 return '<div class="ratings">'+[['难度',s.diff],['风景',s.viewScore],['经典',s.fame],['省钱',s.saving]].map(([k,n])=>
  '<div><div>'+k+'<b>'+n+'</b></div><i aria-hidden="true" style="--score:'+n*20+'%"></i></div>').join('')+'</div>';
}
function fav(s){
 const yes=favorites.includes(s.id);
 return '<button class="bookmark" data-save="'+s.id+'" aria-pressed="'+yes+'" aria-label="'+(yes?'取消收藏':'收藏')+s.title+'"><svg aria-hidden="true" width="19" height="19" viewBox="0 0 24 24" fill="'+(yes?'currentColor':'none')+'" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"><path d="M6 3h12v18l-6-4-6 4z"/></svg></button>';
}
function mini(s){
 return '<article><div class="frame"><button data-open="'+s.id+'" aria-label="查看'+s.title+'">'+image(s)+'</button>'+fav(s)+
 '<span>'+s.place.replace('·',' / ')+'</span><small>'+pictures(s).length+' 图'+(s.videos.length?'　▷ '+s.videos.length:'')+'</small></div>'+
 '<div class="body"><div class="spec"><b>L'+s.diff+' '+difficulty[s.diff]+'</b><span>'+s.days+' 天假</span><span>走 '+walkTime(s)+'</span>'+(s.alert?'<em>'+s.alert+'</em>':'')+'</div>'+
 '<h4><button data-open="'+s.id+'">'+s.title+'</button></h4><p class="scene">'+s.view+'</p>'+ratings(s)+
 '<p class="secondary"><b>顺游</b> '+s.nearby[0]+' <small>'+s.nearby[2]+'</small></p><p class="local">'+s.nearby[1]+'</p>'+
 '<div class="foot"><div><small>'+dateRange(s.months)+'</small><strong>'+price(s)+'</strong> / 人</div><button data-open="'+s.id+'">路线与吃逛 →</button></div></div></article>';
}
function chart(rows){
 return '<div class="chart"><table><thead><tr><th>目的地 / 路线</th><th>假期</th><th>步行</th><th>人均估算</th><th>难度</th><th>风景</th><th>经典</th><th>省钱</th><th>顺游</th></tr></thead><tbody>'+
 rows.map(s=>'<tr><td><button data-open="'+s.id+'">'+image(s)+'<span><small>'+s.place+'</small>'+s.title+'</span></button></td><td>'+s.days+' 天</td><td>'+walkTime(s)+'</td><td>'+price(s)+'</td><td>'+s.diff+'</td><td>'+s.viewScore+'</td><td>'+s.fame+'</td><td>'+s.saving+'</td><td>'+s.nearby[0]+'</td></tr>').join('')+'</tbody></table></div>';
}
function match(s){
 const h=s.multi?0:Number(s.walk.split('-').at(-1));
 return inZone(s)&&(!state.outing||s.interests.includes(state.outing))&&(!state.place||s.province===state.place)&&(!state.month||monthFits(s.months,+state.month))&&
 (!state.budget||s.high<=+state.budget)&&(!state.difficulty||s.diff===+state.difficulty)&&(!state.tag||s.tags.includes(state.tag))&&
 (!state.star||favorites.includes(s.id))&&(!state.walk||({short:h>0&&h<=4,day:h>4,multi:s.multi})[state.walk])&&
 state.query.toLowerCase().trim().split(/\s+/).every(q=>s.searchText.includes(q));
}
function sortRows(a,b){
 const rank=s=>featured.includes(s.id)?featured.indexOf(s.id):100-s.viewScore*4-s.fame*2+s.diff;
 return ({ease:a.diff-b.diff,challenge:b.diff-a.diff,low:a.low-b.low,view:b.viewScore-a.viewScore,fame:b.fame-a.fame,days:a.days-b.days})[state.order]||rank(a)-rank(b)||a.id-b.id;
}
function render(){
 const filtered=list.filter(match).sort(sortRows);
 const arr=filtered.filter(s=>!state.band||s.band===state.band);
 $('periods').innerHTML=periods.map((t,i)=>'<button data-band="'+i+'" aria-pressed="'+(state.band===i)+'">'+t+' <small>'+filtered.filter(s=>!i||s.band===i).length+'</small></button>').join('');
 $('tags').innerHTML=topics.map(t=>'<button data-tag="'+t+'" aria-pressed="'+(t===state.tag)+'">'+t+'</button>').join('');
 $('favs').textContent=(state.star?'全部路线':'我的收藏')+' '+favorites.length;
 $('favs').setAttribute('aria-pressed',state.star);
 $('summary').textContent=(state.star?'收藏中 · ':'')+arr.length+' 条路线';
 $('table').textContent=state.table?'图鉴':'对比表';
 const bands=state.band?[state.band]:state.order?[0]:[1,2,3,4,5];
 $('destinations').innerHTML=bands.map(i=>{
  const rows=i?arr.filter(s=>s.band===i):arr;
  if(!rows.length)return '';
  const max=limits[i]||(i&&bands.length>1?6:12);
  const heading=i?periods[i]+'假期':$('order').selectedOptions[0].innerText;
  return '<section class="band"><div class="section-title"><h2>'+heading+'</h2><small>'+rows.length+' 条　'+blurbs[i]+'</small></div>'+
  (state.table?chart(rows):'<div class="grid">'+rows.slice(0,max).map(mini).join('')+'</div>')+
  (state.table||max>=rows.length?'':'<button class="extend" data-more="'+i+'" data-limit="'+(max+12)+'">再看 '+Math.min(12,rows.length-max)+' 条　·　已显示 '+max+' / '+rows.length+'</button>')+'</section>';
 }).join('')||'<div class="empty"><h2>'+(state.star&&!favorites.length?'还没有收藏的路线':'没有符合条件的路线')+'</h2><p>换个假期长度或放宽筛选条件。</p><button data-reset>查看全部</button></div>';
}
const mapLink=(s,spot,area=s.province)=>s.region==='内地'?'https://uri.amap.com/search?keyword='+encode(area+' '+spot)+'&callnative=0':'https://www.google.com/maps/search/?api=1&query='+encode(area+' '+spot);
function packing(s){
 const gear=['防滑徒步鞋','排汗衣袜','防雨外层','水与路餐','离线地图','充电宝','头灯','急救与保温用品'];
 if(s.diff>2||s.multi)gear.push('登山杖（按规定）','备用干衣');
 if(s.tags.some(t=>['草原','海岸','雪山','山峰'].includes(t))||s.diff<=2)gear.push('遮阳帽与墨镜');
 if(s.tags.includes('森林')||/雨林|热带|丛林/.test(s.view))gear.push('防虫用品');
 if(s.tags.includes('峡谷')||s.tags.includes('海岸'))gear.push('防水内袋');
 if(mountainRisk.has(s.id)||s.tags.includes('雪山')||s.diff>3)gear.push('保暖中层','帽子与手套');
 if(s.multi)gear.push('换洗袜','洗漱包','住宿或营地确认单');
 if([202,205,209,210,211,214,219,229,230].includes(s.id))gear.push('按预订核对睡袋、炊具和补给');
 if([222,240].includes(s.id))gear.push('防滑涉水鞋','密封防水袋');
 if(!cn(s))gear.push('护照与入境材料','境外救援保险凭证');
 if(s.region==='港澳')gear.push('有效出入境证件');
 return gear;
}
function caution(s){
 let tips=[];
 if(s.province==='日本')tips.push('暂作远期收藏。外交部于 2026 年 3 月 26 日提醒中国公民近期避免前往日本。'+link(japan,'查看提醒'));
 if([237,239,240].includes(s.id))tips.push('仅作目的地资料。先核对当地和中转国的安全提醒，避开冲突及管制区域。'+link(news,'领事安全提醒'));
 if(s.id===62)tips.push('仅走上虎跳景区开放栈道。虎跳峡高路、中路列入禁入区域。'+link(s.refs[1][1],'当地通告'));
 if(s.id===238)tips.push('只走开放的第一段，不往山顶攀爬。'+link(s.refs[0][1],'查看分段状态'));
 if([222,240].includes(s.id))tips.push('先查上游天气和山洪预警，有降雨风险就取消入峡，遇水深或流急原路折返。');
 if(mountainRisk.has(s.id))tips.push('高海拔行程要预留逐步适应时间，出现高反症状停止上升，症状加重立即下撤求助。'+link(altitude,'高海拔旅行指南'));
 if(s.province==='尼泊尔')tips.push('出发前核对具体线路的许可、向导和 TIMS 要求。'+link(nepal,'尼泊尔旅游局'));
 if(s.diff>=4||s.multi)tips.push('先核对向导、许可、末班车、住宿与撤退点。多日行程要按过夜条件另配装备。');
 return tips.map(t=>'<div>'+t+'</div>').join('');
}
function gallery(s,n){
 const pics=pictures(s),[title,page,license,url,author]=pics[n];
 const credit=link(page,title)+'　'+esc(author||'作者见原图')+' · '+(url?link(url,license):esc(license))+' · Wikimedia Commons，缩放转为 WebP，沿用原图许可';
 return '<div class="slide">'+image(s,n,false)+(pics.length>1?'<button data-photo="-1" aria-label="上一张实景">‹</button><button data-photo="1" aria-label="下一张实景">›</button>':'')+
 '<span>'+(n+1)+' / '+pics.length+'</span></div><details class="attribution"><summary>目的地实景 · 取景与季节可能不同　/　图源与许可</summary><p>'+credit+'</p></details>';
}
function topbar(title,s){
 return '<div class="topbar"><h2 id="detail-title">'+title+'</h2>'+(s?fav(s)+'<button id="share">复制链接</button>':'')+'<button id="close" aria-label="关闭" autofocus>×</button></div>';
}
function details(s){
 const [spot,why,stay]=s.nearby,[food,market]=s.eat.split('·');
 const resources=s.refs.map(([t,u])=>link(u,t,'direct')).join('');
 const clips=s.videos.map(([u,t])=>link(u,(u.includes('bilibili.com')?'B 站':u.includes('douyin.com')?'抖音':'YouTube')+'　▷　'+t,'direct')).join('');
 const q=encode(s.search+' 徒步');
 const local=encode(s.place.replace('·',' ')+' '+spot);
 const safety=caution(s);
 return topbar(s.title,s)+'<div id="gallery">'+gallery(s,photo)+'</div><div class="inside">'+
 '<div class="where">'+s.place+'　/　'+dateRange(s.months)+'　/　L'+s.diff+' '+difficulty[s.diff]+'</div>'+
 '<p class="highlight">'+s.view+'</p><div class="facts"><div><small>上海往返</small>'+s.days+' 天假</div><div><small>实际徒步</small>'+walkTime(s)+'</div><div><small>每人参考</small>'+price(s)+'</div></div>'+
 (safety?'<aside>'+safety+'</aside>':'')+
 '<section class="side-trip"><h3>当地还值得去哪</h3><div class="poi"><strong>'+spot+'</strong><span>'+stay+'</span></div><p>'+why+'。</p>'+
 '<div class="quick">'+link(s.more[1],'看顺游介绍')+link(mapLink(s,spot),'地图搜索')+link('https://www.xiaohongshu.com/search_result?keyword='+local,'小红书搜实拍')+'</div>'+
 '<div class="eat"><div><small>尝一口</small><b>'+food+'</b></div><div><small>留点时间逛</small><b>'+market+'</b></div></div>'+
 (s.stroll?'<p>'+s.stroll+'。</p>':'')+
 '<div class="quick">'+link(mapLink(s,market,s.place.replace('·',' ')),'查街区位置')+link('https://www.xiaohongshu.com/search_result?keyword='+encode(s.city+' '+food),'搜当地美食')+'</div></section>'+
 '<section><h3>怎么走</h3><dl><dt>从上海</dt><dd>'+s.via.replaceAll('→',' → ')+'</dd><dt>徒步段</dt><dd>'+s.path.replaceAll('→',' → ')+'</dd></dl>'+
 '<small>天数包含往返、接驳及休整，按实际班次调整。顺游时长为建议停留，绕行交通另计。路线为节点概览，请另备正式轨迹。</small>'+
 ratings(s)+'</section><section><h3>这条线带什么</h3><div class="packing">'+packing(s).map(t=>'<span>'+t+'</span>').join('')+'</div><a class="check" href="./#prepare-packs">查看轻装出发清单 →</a><small>按天气和路况增减。遇冰雪、攀登或露营，须另做专项准备。</small></section>'+
 '<section><h3>先看目的地视频</h3>'+clips+'<small>按标题和简介筛选，未逐条完整观看。视频中的季节、方向和路段可能不同，按当地现行规定通行。</small>'+
 '<div class="quick">'+link('https://search.bilibili.com/all?keyword='+q,'B 站搜路线')+link('https://www.douyin.com/search/'+q,'抖音搜路线')+link('https://www.xiaohongshu.com/search_result?keyword='+q,'小红书搜路线')+'</div></section>'+
 '<section><h3>路线与当地资料</h3>'+resources+link(s.more[1],spot+' · '+s.more[0],'direct')+
 (!cn(s)?link(news,'中国领事服务网 · 安全提醒','direct'):'')+'<small>部分平台或地区可能需要登录或特定网络。出发前向景区核实开闭、预约和末班接驳。</small></section></div>';
}
function guide(){
 return topbar('评分与预算说明')+'<div class="inside guide"><h3>四项各 1–5 分</h3><p>独立编辑评分，按典型无冰雪季节比较。难度越高越费力，其余三项越高越好。</p>'+
 '<dl><dt>难度</dt><dd>综合步行时长、连续爬升、路面暴露、海拔与补给。L1 散步，L2 短坡，L3 持续爬升或较长路段，L4 强度高或路况复杂，L5 需专项准备。</dd>'+
 '<dt>风景</dt><dd>看沿线的地貌辨识度、层次和变化。5 分为最值得为风景专程去的路线，天气可能影响观感。</dd>'+
 '<dt>经典</dt><dd>看路线代表性、文化积淀和知名度。5 分多为当地标志性线路。</dd>'+
 '<dt>省钱</dt><dd>按人民币人均预算上限划分。≤3,200 得 5 分，≤6,000 得 4 分，≤13,000 得 3 分，≤26,000 得 2 分，超过则 1 分。</dd></dl>'+
 '<h3>上海往返，每人要留多少</h3><p>参考普通季节的高铁或经济舱往返、地面接驳、两人拼住、日常餐食和常规门票许可，按目的地和天数分档估算。非实时报价。</p>'+
 '<p>未含签证、装备、保险、购物、额外顺游、包车及私人向导等费用。旺季或需强制配套服务时，先核对具体报价。</p>'+
 '<p>筛选预算看区间上限，按价格排序看区间下限。月份是通常适游窗口，跨年月份包含年初和年尾。单日徒步按预计时长的上限分组。</p>'+
 '<h3>费用资料示例</h3><div class="quick">'+
 [['https://visitcn.com.cn/zh/guides/china-trip-budget-planning-guide','国内旅行'],['https://limaotravel.com/guide-xinjiang.html','新疆'],['https://post.smzdm.com/p/agg56zlm/','EBC'],['https://hikerzoe.com/tmb-accommodation-guide/','环勃朗峰住宿'],['https://jiaverse.cn/travel/travel-handbook.pdf#page=40','新西兰 PDF'],['https://www.abakombetours.com/zh/guides/kilimanjaro-climbing-cost-guide','乞力马扎罗']].map(([u,t])=>link(u,t)).join('')+
 '</div><p>收藏仅存于当前浏览器。本页实景来自 Wikimedia Commons，点开路线可查每张图的署名、原图与许可。</p></div>';
}
// Bind the controls and retain filters in shared links.
const dialog=$('detail');
function urlFor(id){
 const params=new URLSearchParams();
 for(const [field,value]of Object.entries(state))if(value)params.set(field,value===true?'1':value);
 if(id)params.set('open',id);
 return location.pathname+location.search+(params.size?'#'+params:'');
}
function draw(){
 for(const k of names)$(k).value=state[k];
 resetPlaces();
 render();
}
function apply(){
 limits={};
 history.replaceState(null,'',urlFor());
 draw();
}
function show(s){
 current=s;photo=0;
 dialog.innerHTML=s?details(s):guide();
 if(!dialog.open)dialog.showModal();
 dialog.scrollTop=0;
}
function fromUrl(){
 const params=new URLSearchParams(location.hash.slice(1));
 const last=JSON.stringify(state);
 state=defaults();
 for(const k of names){
  const value=params.get(k)||'';
  if(k==='query'||k==='place'||Array.from($(k).options).some(opt=>opt.value===value))state[k]=value;
 }
 for(const k of ['table','star'])state[k]=params.get(k)==='1';
 if(topics.includes(params.get('tag')))state.tag=params.get('tag');
 if(/^[1-5]$/.test(params.get('band')))state.band=Number(params.get('band'));
 if(last!==JSON.stringify(state))limits={};
 draw();
 const s=byId(params.get('open'));
 if(s)show(s);
 else if(dialog.open){current=null;dialog.close()}
}
function closeDialog(){
 if(!dialog.open)return;
 if(current&&history.state?.overlay){history.back();return}
 if(current)history.replaceState(null,'',urlFor());
 current=null;dialog.close();
}
function shiftPhoto(by){
 if(!current)return;
 const n=pictures(current).length;
 photo=(photo+by+n)%n;
 $('gallery').innerHTML=gallery(current,photo);
}
function toggleSave(s){
 favorites=favorites.includes(s.id)?favorites.filter(i=>i!==s.id):[...favorites,s.id];
 try{localStorage.setItem(savedKey,JSON.stringify(favorites))}catch{}
 const saved=dialog.querySelector('[data-save]');
 if(saved)saved.outerHTML=fav(s);
 render();
}
function reset(){
 state=defaults();apply();
 $('panel').scrollIntoView();
}
document.addEventListener('click',async e=>{
 const button=e.target.closest('button');
 if(!button)return;
 const data=button.dataset;
 if(data.open){
  history.pushState({overlay:true},'',urlFor(data.open));
  show(byId(data.open));
 }else if(data.save)toggleSave(byId(data.save));
 else if(data.band!==undefined){state.band=Number(data.band);apply()}
 else if(data.tag){state.tag=state.tag===data.tag?'':data.tag;apply()}
 else if(data.photo)shiftPhoto(Number(data.photo));
 else if(data.more!==undefined){
  const y=window.scrollY;
  limits[data.more]=Number(data.limit);render();
  window.scrollTo(0,y);
 }
 else if('reset' in data||button.id==='reset')reset();
 else if(button.id==='favs'){state.star=!state.star;apply();$('panel').scrollIntoView()}
 else if(button.id==='table'){state.table=!state.table;apply()}
 else if(button.id==='close')closeDialog();
 else if(button.id==='rules')show(null);
 else if(button.id==='up')$('panel').scrollIntoView();
 else if(button.id==='share'){
  try{await navigator.clipboard.writeText(location.href);button.textContent='已复制';setTimeout(()=>button.textContent='复制链接',1800)}
  catch{window.prompt('复制此路线链接',location.href)}
 }else if(['next','back'].includes(button.id)){
  cover=(cover+(button.id==='next'?1:-1)+covers.length)%covers.length;viewCover();
 }
});
dialog.addEventListener('click',e=>{
 if(e.target===dialog){
  const r=dialog.getBoundingClientRect();
  if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)closeDialog();
 }
});
dialog.addEventListener('cancel',e=>{e.preventDefault();closeDialog()});
dialog.addEventListener('keydown',e=>{
 if(current&&['ArrowLeft','ArrowRight'].includes(e.key))shiftPhoto(e.key==='ArrowRight'?1:-1);
});
for(const k of names)$(k).addEventListener(k==='query'?'input':'change',e=>{
 state[k]=e.target.value;
 if(k==='region')state.place='';
 apply();
});
window.addEventListener('popstate',fromUrl);
window.addEventListener('scroll',()=>{$('up').hidden=window.scrollY<620},{passive:true});
setup();fromUrl();
