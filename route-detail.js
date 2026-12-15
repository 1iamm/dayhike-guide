'use strict';
function bar(title,s){
 const back=history.state?.compare&&s;
 return '<div class="dialog-top"><div class="hd">'+(back?'<button data-dismiss aria-label="返回上一张对比表">'+icon('left',20)+'</button>':'')+
 '<h2 id="sheetTitle">'+esc(title)+'</h2>'+
 (s?fav(s)+'<button class="share" data-share aria-label="复制链接" title="复制路线链接">'+icon('share',18)+'<span>复制链接</span></button>':'')+
 '<button class="dismiss" aria-label="'+(back?'回到对比':'关闭')+'" data-dismiss>'+icon('close',22)+'</button></div>'+
 (s?'<div class="jumps">'+[['itinerary','行程'],['local','吃逛'],['gear','装备'],['media','实拍与资料']].map(([k,v])=>'<button data-jump="'+k+'">'+v+'</button>').join('')+check(s)+'</div>':'')+
 '<div id="sheetNotice" role="status" aria-live="polite" hidden></div></div>';
}
function gallery(s,n){
 const pic=s.photos[n],len=s.photos.length;
 return '<div class="viewer">'+pictureTag(s,n,true)+
 (len>1?'<button class="prev" data-photo="-1" aria-label="上一张实景">'+icon('left',22)+'</button><button class="next" data-photo="1" aria-label="下一张实景">'+icon('right',22)+'</button>':'')+
 '<span>'+esc(pic.caption)+'　'+(n+1)+' / '+len+'</span></div>'+
 '<details class="credit"><summary>目的地或周边实景 · 拍摄季节和路段可能不同　/　图源与许可</summary><p>'+photoStamp(pic)+'</p></details>';
}
function movePhoto(step){
 if(!current||current.photos.length<2)return;
 const n=current.photos.length;
 const focus=document.activeElement?.dataset.photo;
 photoNo=(photoNo+step+n)%n;
 $('gallery').innerHTML=gallery(current,photoNo);
 if(focus)$('gallery').querySelector('[data-photo="'+focus+'"]').focus({preventScroll:true});
}
function scoreGuide(){
 return '<small>各项满分 5 分。难度高代表更费力，省钱分高代表全程开销低。</small>';
}
function tripSummary(s){
 const metrics=s.near?[['合计步行',walkLabel(s)],['主线里程',s.km+' km'],['人均参考',price(s)]]:
  [['上海往返',s.days+' 天假'],['实际徒步',walkTime(s)],['人均参考',price(s)]];
 const warnings=s.near?'':caution(s);
 return '<section class="trip-intro"><div class="eyebrow"><span class="grade d'+s.diff+'">L'+s.diff+' '+difficulty[s.diff]+'</span>'+esc(placeText(s))+'　·　'+facts(s)+'</div>'+
 '<p>'+esc(s.view)+'</p><div class="metrics">'+metrics.map(([a,b])=>'<div><small>'+a+'</small><b>'+esc(b)+'</b></div>').join('')+'</div>'+
 '<div class="seasons">建议月份　'+dateRange(s.months)+'</div>'+
 (warnings?'<div class="cautions">'+warnings+'</div>':'')+
 '<button class="spot-link" data-jump="local"><span>顺路去 <strong>'+esc(s.nearby[0])+'</strong>　·　尝尝'+esc(s.eat.split(/[·、]/)[0])+'</span>'+icon('right',16)+'</button></section>';
}
function formatTime(min){
 const m=Math.round(min);
 return (m>=1440?'次日 ':'')+String(Math.floor(m/60)%24).padStart(2,'0')+':'+String(m%60).padStart(2,'0');
}
function planTimes(s,depart,breaks){
 const start=depart.split(':').map(Number);
 const t=start[0]*60+start[1];
 const onTrail=s.there.map(m=>formatTime(t+m));
 const home=s.door.map(m=>formatTime(t+m+breaks));
 return '<div><small>约到起点</small><b>'+onTrail.join('–')+'</b></div><div><small>约回人民广场</small><b>'+home.join('–')+'</b></div>';
}
function calcDay(s){
 return '<div class="calculator"><h4>'+icon('time',16)+' 试算几点到家</h4><div class="clock-input"><label>人民广场出发<input id="depart" type="time" value="07:00" step="300"></label>'+
 '<label>吃饭、顺游和休息<select id="breaks">'+[0,30,60,90,120,180,240].map(m=>'<option value="'+m+'" '+(m===60?'selected':'')+'>'+m+' 分钟</option>').join('')+'</select></label></div>'+
 '<div id="clockResult" class="clock-result" aria-live="polite">'+planTimes(s,'07:00',60)+'</div>'+
 '<small>用区间相加试算，不查询实时班次。换乘、景点开门、额外转场和排队请自行留量。先查日落，预留至少一小时出山。</small></div>';
}
function updateClock(){
 if(!current||!$('depart'))return;
 $('clockResult').innerHTML=$('depart').value?planTimes(current,$('depart').value,+$('breaks').value):'<small>请填入出发时刻</small>';
}
function nearPlan(s){
 const item=s.item,stops=parts(item);
 const extra=stops.map(w=>localUpdates[w.id]).filter(Boolean);
 const ret=railLegs[home(item).transfer[0]]?.[0];
 let lines;
 if(item.plan)lines=item.plan;
 else if(item.days===1)lines=[weekends[s.id][6]+'。',item.stay+'。'];
 else if(item.id===32)lines=['乘车到绩溪北，住伏岭或江南村。先确认两端接车。','从安徽入口步行，永来村出口约车回绩溪县城，跨省山路另留 1.5–2.5 小时。','住县城后逛绩溪博物馆或老街，午后从绩溪北返沪。'];
 else {
   const advice=weekends[s.id][6].split('。');
   lines=[advice[0]+'。',advice.slice(1).join('。')+'。'];
 }
 return '<section class="segment" id="itinerary"><h3>怎么安排</h3>'+
 '<div class="legs"><div><small>上海至首站</small><b>'+duration(s.there)+'</b></div><div><small>'+(ret?ret+'站返沪':'返回市区')+'</small><b>'+duration(s.back)+'</b></div></div>'+
 '<p class="lead-note">'+esc(s.via)+'</p><details class="fold"><summary>交通分段与候车</summary>'+rail(out(item))+'<small>上海人民广场出发，跨城按同类车次估返程。单程筛选取去、回两段中较大的上限。</small></details>'+
 (s.days===1?'<p class="total-time">往返交通＋徒步约 <b>'+duration(s.door)+'</b>，另加休息。</p>':'')+
 '<ol class="schedule">'+lines.map((t,i)=>'<li><b>'+(s.days===1?['安排','返程'][i]:'D'+(i+1))+'</b><div>'+esc(t)+'</div></li>').join('')+'</ol>'+
 (s.days===2&&!item.plan?'<div class="lodge">住宿建议　'+esc(item.stay)+'</div>':'')+
 (s.days===1?calcDay(s):'')+
 stops.map(w=>{
  const track=w.links.find(x=>x[1].includes('2bulu.com'));
  return '<div class="leg"><h4>'+esc(w.title)+'</h4><small>'+w.km+' km　·　步行 '+w.hours+' 小时</small>'+
   '<div class="steps">'+w.path.map(x=>'<span>'+esc(x)+'</span>').join('')+'</div>'+
   '<div class="tip">'+esc(w.note)+'</div><div class="links">'+link(map(w,w.path[0]),'地图看起点')+
    (track?link(track[1],'两步路参考'):'')+link(map(w,w.path.at(-1).includes('回')?w.path[0]:w.path.at(-1)),'地图查终点')+'</div></div>';
 }).join('')+
 (extra.length?'<div class="cautions">'+extra.map(([t,label,u])=>'<div>'+esc(t)+' '+link(u,label)+'</div>').join('')+'</div>':'')+
 '<div class="links">'+link('https://www.12306.cn/index/','查车次')+link('https://www.weather.com.cn/textFC/hd.shtml','查天气')+'<a href="./#lessons-extras-8">离线地图教程 →</a></div>'+
 '<small>仅走无冰雪开放线。出发前确认预约、防火、天气及末班车。地图为地名搜索，出发前请另备完整轨迹和撤退方案。</small></section>';
}
function longPlan(s){
 return '<section class="segment" id="itinerary"><h3>怎么走</h3>'+
 '<p class="lead-note"><b>上海出发</b>　'+esc(s.via.replaceAll('→',' → '))+'</p>'+
 '<div class="steps">'+s.path.split('→').map(t=>'<span>'+esc(t)+'</span>').join('')+'</div>'+
 '<small>天数包含往返、接驳和休整，按实际班次调整。以上为主线节点，进山前另备正式轨迹。高海拔、多日与露营行程另需专项准备。</small></section>';
}
const xhs=(q,label)=>link('https://www.xiaohongshu.com/search_result?keyword='+encode(q),label);
function nearVisit(w){
 const city=w.city.split(' ').at(-1);
 return '<div class="town"><h4>'+esc(w.visit)+'</h4><p>'+esc(sideTrips[w.id])+'。</p>'+
 '<div class="food"><div><small>当地吃什么</small><b>'+esc(w.eat)+'</b></div><div><small>顺手带点</small><b>'+esc(w.shop)+'</b></div></div>'+
 '<div class="links">'+link(map(w,w.visit),'查位置')+link(map(w,w.eat.split('、')[0]),'附近美食')+
 (w.more?link(w.more[1],'顺游资料'):'')+xhs(city+' '+w.visit,'小红书搜实拍')+'</div></div>';
}
function longVisit(s){
 const [spot,why,stay]=s.nearby,[food,market]=s.eat.split('·');
 return '<div class="town"><h4>'+esc(spot)+' <small>'+esc(stay)+'</small></h4><p>'+esc(why)+'。</p>'+
 '<div class="links">'+link(s.more[1],'顺游介绍')+link(mapLink(s,spot),'查位置')+xhs(s.city+' '+spot,'小红书搜实拍')+'</div>'+
 '<div class="food"><div><small>尝一口</small><b>'+esc(food)+'</b></div><div><small>留点时间逛</small><b>'+esc(market)+'</b></div></div><p>'+esc(s.stroll)+'。</p>'+
 '<div class="links">'+link(mapLink(s,market,s.place.replace('·',' ')),'查街区位置')+xhs(s.city+' '+food,'搜当地美食')+'</div></div>';
}
function visits(s){
 return '<section class="segment" id="local"><h3>当地还值得去哪</h3>'+(s.near?parts(s.item).map(nearVisit).join(''):longVisit(s))+'<small>顺游可选，额外交通和停留时间另计。预约制场馆请先核对闭馆日和时段。</small></section>';
}
function spend(s){
 return '<section class="segment"><h3>预算和评分</h3>'+
 (s.near?'<div class="budget-list">'+s.budget.map(([name,p])=>'<div><span>'+name+'</span><b>'+costRange(p)+'</b></div>').join('')+'</div>':'')+
 '<p class="bill">全程人均估算 <b>'+price(s)+'</b></p><small>'+
 (s.near?'按两人同行分摊住宿和打车。含普通餐饮，景区费用按所列主线预留，特展和自选项目另计。':'含上海往返、当地接驳、两人拼住、日常餐食及常规门票许可。签证、保险、装备、向导和额外项目另计。')+
 '费用为规划区间，节假日与实时票价可能偏高。</small>'+scores(s)+scoreGuide()+'</section>';
}
function gearKey(s){return 'dayhike.long-kit.v1.'+s.id}
function holidayKit(s){
 const packed=readList(gearKey(s)),gear=packing(s);
 const n=gear.filter(v=>packed.includes(v)).length;
 return '<div id="longKit" class="kit"><div class="kit-row"><h3>这条线带什么</h3><span id="gearSum" aria-live="polite">已备 '+n+' / '+gear.length+'</span><button data-clear-long>重置</button></div>'+
 '<div class="kit-check">'+gear.map(v=>'<label><input type="checkbox" data-long-gear value="'+esc(v)+'" '+(packed.includes(v)?'checked':'')+'><span>'+esc(v)+'</span></label>').join('')+'</div>'+
 '<small>按路线特点列的基础清单。天气变化、冰雪、露营、技术路段和向导要求需另核对。勾选仅保存在本机。</small>'+
 '<div class="links"><a href="./#prepare-packs">出发检查 →</a><a href="./#guide-packs">装备选购 →</a></div></div>';
}
function saveLongGear(){
 const boxes=[...sheet.querySelectorAll('[data-long-gear]')];
 const checked=boxes.filter(el=>el.checked).map(el=>el.value);
 persist(gearKey(current),checked);
 $('gearSum').textContent='已备 '+checked.length+' / '+boxes.length;
}
function resetLongGear(){
 for(const node of sheet.querySelectorAll('[data-long-gear]'))node.checked=false;
 saveLongGear();
}
function media(s){
 const clips=s.videos.map(([u,t])=>link(u,(u.includes('bilibili.com')?'B 站':u.includes('douyin.com')?'抖音':'YouTube')+'　▷　'+t,'direct')).join('');
 const refs=s.near?parts(s.item).flatMap(w=>[...w.links,...(w.more?[w.more]:[])]):[...s.refs,s.more];
 const query=s.near?out(s.item).city+' '+out(s.item).title:s.search;
 const q=encode(query+' 徒步');
 return '<section class="segment" id="media"><h3>实拍视频和资料</h3>'+clips+
 '<small>按公开标题与简介筛选，未逐条完整观看。画面季节、方向和路段可能不同，通行以最新公告为准。</small>'+
 '<div class="links">'+link('https://search.bilibili.com/all?keyword='+q,'B 站搜路线')+link('https://www.douyin.com/search/'+q,'抖音搜路线')+xhs(query+' 徒步','小红书搜路线')+'</div>'+
 '<details class="fold" open><summary>路线资料与当地玩法</summary>'+refs.map(([t,u])=>link(u,t,'direct')).join('')+
 (cn(s)?'':link(news,'中国领事服务网 · 安全提醒','direct'))+'</details><small>部分外部页面可能需要登录、使用 App 或特定网络。</small></section>';
}
function routeBody(s,day){
 return bar(s.title,s)+'<div id="gallery">'+gallery(s,photoNo)+'</div><div class="inside">'+tripSummary(s)+
 (s.near?nearPlan(s):longPlan(s))+visits(s)+spend(s)+
 '<section class="segment" id="gear">'+(s.near?routePacking.render(s.item,day):holidayKit(s))+'</section>'+media(s)+
 '<div class="dialog-bottom"><button data-copy-plan class="solid">复制行程摘要</button><button data-dismiss>返回'+(history.state?.compare?'对比':'列表')+'</button></div></div>';
}
function displaySurface(type,html){
 mode=type;
 sheet.dataset.type=type;
 sheet.innerHTML=html;
 if(!sheet.open)sheet.showModal();
 sheet.scrollTop=0;
 sheet.querySelector('.dismiss').focus({preventScroll:true});
}
function jumpSection(id){
 const el=$(id);
 if(!el)return;
 const h=sheet.querySelector('.dialog-top').getBoundingClientRect().height;
 sheet.scrollTop+=el.getBoundingClientRect().top-sheet.getBoundingClientRect().top-h-5;
}
function showRoute(s,day=0,i=0){
 current=s;
 photoNo=Number.isInteger(i)&&s.photos[i]?i:0;
 displaySurface('detail',routeBody(s,day));
 if(day&&s.near&&Number.isInteger(day)&&day>0&&day<=s.days)jumpSection('gear');
}
function moveJump(){
 if(mode!=='detail')return;
 const threshold=sheet.querySelector('.dialog-top').getBoundingClientRect().bottom+44;
 let selected='itinerary';
 for(const id of ['itinerary','local','gear','media']){
  if($(id).getBoundingClientRect().top<=threshold)selected=id;
 }
 if(sheet.scrollHeight-sheet.clientHeight-sheet.scrollTop<3)selected='media';
 for(const b of sheet.querySelectorAll('[data-jump]'))b.classList.toggle('here',b.dataset.jump===selected);
}
function summaryText(s){
 const start=[s.title+'　'+s.place,'上海往返 '+s.days+' 天 · 徒步 '+walkLabel(s)+' · L'+s.diff+' · 每人约 '+price(s)];
 if(s.near){
  start.push('去程 '+duration(s.there)+' · 返程 '+duration(s.back),s.via);
  if(s.days===1)start.push('往返和徒步 '+duration(s.door)+'，吃逛另计');
  if($('depart')?.value)start.push('按 '+$('depart').value+' 出发，吃逛 '+$('breaks').value+' 分钟，预计回到人民广场 '+$('clockResult').querySelector('div:last-child b').textContent);
  if(s.item.plan)start.push(...s.item.plan.map((p,i)=>'第 '+(i+1)+' 天　'+p));
  else start.push(weekends[s.id][6]);
  for(const w of parts(s.item))start.push(w.path.join(' → '),w.note,'逛 '+w.visit+' · 吃 '+w.eat);
 }else start.push(s.via,s.path,'去 '+s.nearby[0]+' · '+s.nearby[1],s.eat);
 start.push('出发前复查天气、班次、公告与安全提醒。');
 return start.join('\n');
}
async function copyRoute(withPlan){
 const url=new URL(routeUrl(current,true),location.href);
 const kit=sheet.querySelector('[data-kit-day][aria-pressed=true]');
 if(kit&&($('gear').getBoundingClientRect().top<sheet.getBoundingClientRect().bottom&&$('gear').getBoundingClientRect().bottom>sheet.getBoundingClientRect().top))url.hash+='&pack='+(Number(kit.dataset.kitDay)+1);
 const text=(withPlan?summaryText(current)+'\n':'')+url.href;
 try{await navigator.clipboard.writeText(text);toast(withPlan?'行程摘要与链接已复制':'路线链接已复制')}
 catch{
  const el=$('sheetNotice');el.hidden=false;
  el.innerHTML='<label>选中后复制<textarea readonly></textarea></label>';el.querySelector('textarea').value=text;el.querySelector('textarea').select();
 }
}
function showCompare(){
 current=null;
 const entries=picks.map(k=>indexed.get(k));
 const fields=[
 ['行程',s=>facts(s)],['地区',placeText],['人均',price],['步行',walkLabel],['主线',s=>s.near?s.km+' km':s.path.split('→').slice(0,2).join(' → ')],
 ['去程',s=>s.near?duration(s.there):s.via],['返程',s=>s.near?duration(s.back):'按实际班次'],
 ['往返＋走',s=>s.days===1?duration(s.door):s.days+' 天含交通'],
 ['难度',s=>'L'+s.diff+' '+difficulty[s.diff]],['风景',s=>s.viewScore+' / 5'],['经典',s=>s.fame+' / 5'],['省钱',s=>s.saving+' / 5'],
 ['适合月份',s=>dateRange(s.months)],['看点',s=>s.view],['顺游',s=>s.nearby[0]],['吃逛',s=>s.eat],['注意',s=>s.near?out(s.item).note:s.alert||'核实开放与天气']
 ];
 const html=bar('行程对比')+'<div class="comparison"><p>可跨天数对比，最多 3 个。点照片查看详情。'+(picks.length===1?' 返回列表还能添加。':'')+'</p>'+
 (entries.length?'<div class="compare-scroll"><table><thead><tr><th>已选 '+entries.length+'</th>'+
 entries.map(s=>'<th><button class="compare-head" data-open="'+s.key+'">'+pictureTag(s)+esc(s.title)+'</button><button class="remove" data-pick="'+s.key+'">移出</button></th>').join('')+
 '</tr></thead><tbody>'+fields.map(([k,fn])=>'<tr><th>'+k+'</th>'+entries.map(s=>'<td>'+esc(fn(s))+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>':'<p>还没选择路线。在图卡上点「＋ 对比」。</p>')+
 '<button class="solid" data-dismiss>继续选路线</button></div>';
 displaySurface('compare',html);
}
function guide(){
 return bar('评分与预算说明')+'<div class="inside guide"><h3>天数和交通怎么算</h3><p>行程天数包含上海往返。周末库有 56 条单线、20 套组合，长假库有 240 条行程。不同天数可能经过同一景点。组合的里程与时间只加总列出的主线。</p><p>周末以上海人民广场为起点。跨城按到虹桥及候车 70–95 分、动车与末段接驳相加，回程按同类车次估算。单程筛选取去回两段较大上限，整天用时不含吃饭及额外逛街。</p><p>周末预算预留餐饮每天 45–115 元，普通双人拼住每晚每人 110–260 元，车费和门票按路线另估。金额用于初筛，实际费用以出票和预约为准。</p><h3>四项各 1–5 分</h3><p>独立编辑评分，按典型无冰雪季节比较。难度越高越费力，其余三项越高越好。</p>'+
 '<dl><dt>难度</dt><dd>综合步行时长、连续爬升、路面暴露、海拔与补给。L1 散步，L2 短坡，L3 持续爬升或较长路段，L4 强度高或路况复杂，L5 需专项准备。</dd>'+
 '<dt>风景</dt><dd>看沿线的地貌辨识度、层次和变化。5 分为最值得为风景专程去的路线，天气可能影响观感。</dd>'+
 '<dt>经典</dt><dd>看路线代表性、文化积淀和知名度。5 分多为当地标志性线路。</dd>'+
 '<dt>省钱</dt><dd>按人民币人均预算上限划分。≤3,200 得 5 分，≤6,000 得 4 分，≤13,000 得 3 分，≤26,000 得 2 分，超过则 1 分。</dd></dl>'+
 '<h3>上海往返，每人要留多少</h3><p>参考普通季节的高铁或经济舱往返、地面接驳、两人拼住、日常餐食和常规门票许可，按目的地和天数分档估算。非实时报价。</p>'+
 '<p>未含签证、装备、保险、购物、额外顺游、包车及私人向导等费用。旺季或需强制配套服务时，先核对具体报价。</p>'+
 '<p>筛选预算看区间上限，按价格排序看区间下限。月份是通常适游窗口，跨年月份包含年初和年尾。单日徒步按预计时长的上限分组。</p>'+
 '<h3>费用资料示例</h3><div class="links">'+
 [['https://visitcn.com.cn/zh/guides/china-trip-budget-planning-guide','国内旅行'],['https://limaotravel.com/guide-xinjiang.html','新疆'],['https://post.smzdm.com/p/agg56zlm/','EBC'],['https://hikerzoe.com/tmb-accommodation-guide/','环勃朗峰住宿'],['https://jiaverse.cn/travel/travel-handbook.pdf#page=40','新西兰 PDF'],['https://www.abakombetours.com/zh/guides/kilimanjaro-climbing-cost-guide','乞力马扎罗']].map(([u,t])=>link(u,t)).join('')+
 '</div><p>收藏仅存于当前浏览器。本页实景来自 Wikimedia Commons，点开路线可查每张图的署名、原图与许可。</p></div>';
}

function showRules(push=true){
 current=null;
 if(push)history.pushState({surface:'rules'},'',location.href);
 displaySurface('rules',guide());
}
document.addEventListener('DOMContentLoaded',()=>{
 $('sheet').addEventListener('scroll',moveJump,{passive:true});
 $('sheet').addEventListener('change',e=>{if(e.target.hasAttribute('data-long-gear'))saveLongGear()});
 $('sheet').addEventListener('input',e=>{if(['depart','breaks'].includes(e.target.id))updateClock()});
});
