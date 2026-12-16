'use strict';
const byId=id=>document.getElementById(id);
const safe=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const aLink=(url,text)=>'<a target="_blank" rel="noopener noreferrer" href="'+safe(url)+'">'+safe(text)+' ↗</a>';
const allOrgs=t=>[...new Set([t.org,...t.options.map(x=>x[0])])];
const chinaToday=()=>new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Shanghai',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());
const stamp=(t,today=chinaToday())=>!t.date?'团期另查':t.date.replaceAll('-','.')+(today>t.date?' · 已过期':' · 有排期');
const difficultyLabel=['','轻松','入门','中等','较难','高难'];
const namesOf=t=>allOrgs(t).join(' / ');
const sourceButton=t=>aLink(t.url,t.options.length?'紫竹＋东川原页':t.org==='Klook 客路'?'查看套餐':t.date?'查看活动页':'查看行程与团期');
const routeRefs=t=>t.refs.map(([key,title])=>'<a href="holidays.html#open='+key+'">'+safe(title)+' →</a>').join('');
function pickupList(t){
 if(!t.options.length)return '';
 return '<details class="pickup"><summary>切换上车点 · 共 '+(t.options.length+1)+' 组</summary><p>上方时间以青崖社紫竹班为例。下列为各班首站签到起始时间，点站名核对同班第二站、需付金额和最终通知。人数不足可能并车或取消站点。</p>'+
 allOrgs(t).map(org=>'<b>'+safe(org)+'</b><div>'+(org===t.org?aLink(t.url,'紫竹＋东川'):'')+t.options.filter(o=>o[0]===org).map(([,label,time,url])=>aLink(url,time+' '+label)).join('')+'</div>').join('')+'</details>';
}
function groupForRoute(t){
 return '<article class="linked-tour"><div class="trip-topline"><b>'+safe(namesOf(t))+'</b><em>'+safe(t.scope)+'</em><small>'+stamp(t)+'</small></div><h4>'+safe(t.name)+'</h4><div class="tour-facts"><strong>'+safe(t.price)+'</strong><span>团内 '+t.trip+' 天 · 上海往返 '+t.days+' 天</span></div><p>'+safe(t.where)+'</p><p>'+safe(t.tip)+'</p><details><summary>团费包含与另付项</summary><p>'+safe(t.inc)+'</p><p>'+safe(t.extra)+'</p></details>'+pickupList(t)+'<div class="trip-links">'+sourceButton(t)+'<a href="groups.html#focus='+t.id+'">去比较 →</a></div></article>';
}
const tripMap=new Map();
for(const trip of groupTrips)for(const [ref]of trip.refs){
 if(!tripMap.has(ref))tripMap.set(ref,[]);
 tripMap.get(ref).push(trip);
}
function routeGroupSegment(s){
 const a=tripMap.get(s.key)||[];
 if(!a.length)return '<section class="segment" id="tour"><h3>这条线适合报团吗？</h3><p>暂未找到与本线相符的公开团队行程。'+(s.near&&s.diff<=2?'短途且换乘方便时，先比较自行往返成本。':'若要找领队，先核对起终点、接送范围和实际步行里程。')+'</p><a class="tour-link" href="groups.html">查看有团资料的其他行程 →</a></section>';
 return '<section class="segment" id="tour"><h3>报团怎么选 · '+a.length+' 个行程</h3><p>团费与图鉴自由行预算分开看。2026 年 12 月 16 日整理，具体余位请查主办方。</p>'+a.map(groupForRoute).join('')+'<a class="tour-link" href="groups.html#route='+s.key+'">集中比较这条路线 →</a></section>';
}
function matchesGroup(t,s,today){
 const max=Number(t.days.split('–').at(-1));
 const q=(s.text||'').normalize('NFKC').toLowerCase().trim().split(/\s+/);
 const hay=[t.name,t.where,t.tip,t.price,t.scope,namesOf(t),...t.refs.map(a=>a[1]),...t.options.map(a=>a[1])].join(' ').normalize('NFKC').toLowerCase();
 return (!s.focus||t.id===s.focus)&&(!s.route||t.refs.some(([key])=>key===s.route))&&
 (!s.who||allOrgs(t).includes(s.who))&&(!s.scope||t.scope===s.scope)&&
 (!s.effort||(s.effort==='2'?t.diff<=2:s.effort==='3'?t.diff===3:t.diff>=4))&&
 (!s.span||(max>=+s.span&&max<=({1:1,2:3,4:6,7:10,11:99})[s.span]))&&
 (!s.tab||s.tab===t.region||s.tab==='近期待查'&&t.date&&t.date>=today||s.tab==='优先'&&t.rank==='优先'&&(!t.date||t.date>=today)||s.tab==='免费'&&t.price==='¥0'&&(!t.date||t.date>=today)||s.tab==='周末'&&max<=3&&(!t.date||t.date>=today)&&t.region==='上海集合'&&(!t.date||[0,6].includes(new Date(t.date+'T12:00:00+08:00').getUTCDay())))&&q.every(k=>hay.includes(k));
}
function startTours(){
 const fields=['text','who','span','effort','scope'];
 const opts=['','上海集合','周末','近期待查','免费','境内集合','境外集合','优先'];
 const preset={'':'全部','周末':'上海周末','近期待查':'有未来排期','免费':'免费结伴','境内集合':'国内异地集合','优先':'优先看'};
 const orgs=[...new Set(groupTrips.flatMap(allOrgs))];
 byId('who').innerHTML='<option value="">全部组织和平台</option>'+orgs.map(n=>'<option>'+safe(n)+'</option>').join('');
 let s={},pins=[];
 const choices=byId('choices'),root=byId('tourResults'),menu=byId('buttons');
 const top=()=>byId('browse').scrollIntoView({block:'start'});
 function draw(write=true){
  const today=chinaToday();
  for(const b of document.querySelectorAll('.start-here [data-focus]')){
   const t=groupTrips.find(item=>item.id===b.dataset.focus);
   if(t?.date){
    const label=b.querySelector('small');
    label.dataset.base ||= label.textContent;
    label.textContent=label.dataset.base+'　·　'+(t.date<today?'往期参考':t.date.slice(5).replace('-','月')+'日');
   }
  }
  const visible=groupTrips.filter(t=>matchesGroup(t,s,today));
  if(write){
   const query=new URLSearchParams(Object.entries(s).filter(([,v])=>v));
   history.replaceState(null,'',location.pathname+(query.size?'#'+query:''));
  }
  for(const key of fields)if(byId(key).value!==(s[key]||''))byId(key).value=s[key]||'';
  menu.innerHTML=opts.map(k=>'<button data-tab="'+k+'" aria-pressed="'+((s.tab||'')===k)+'">'+(preset[k]||k)+'</button>').join('');
  byId('found').textContent=visible.length+' 个行程'+(s.focus?' · 单条查看':s.route?' · 关联图鉴路线':'')+'　'+new Set(visible.flatMap(allOrgs)).size+' 家';
  byId('pins').textContent='已选对比 '+pins.length;
  const regions=['上海集合','境内集合','境外集合'];
  root.innerHTML=regions.map((k,i)=>{
   const rows=visible.filter(t=>t.region===k).sort((a,b)=>Number(!!a.date&&a.date<today)-Number(!!b.date&&b.date<today)||(s.tab==='近期待查'?a.date.localeCompare(b.date):0));
   if(!rows.length)return '';
   return '<section class="tg"><h2>'+['从上海上车或集合','国内异地集合，另算往返','境外集合，留出转机时间'][i]+'<small>'+rows.length+' 个行程</small></h2>'+rows.map(t=>{
    const selected=pins.includes(t);
    const date=stamp(t,today);
    return '<article class="tour-line" id="'+t.id+'"><div class="tour-visual">'+(t.pic?'<img loading="lazy" src="'+safe(t.pic)+'" alt="'+safe(t.refs[0][1])+' 图鉴参考图">':'')+'<span>'+t.days+' 天</span><small>上海往返</small></div>'+
    '<div class="tour-copy"><div class="trip-topline"><b>'+safe(namesOf(t))+'</b><em>'+t.rank+'</em><small>'+safe(date)+'</small></div>'+
    '<h3>'+safe(t.name)+'</h3><div class="trip-minor">L'+t.diff+' '+difficultyLabel[t.diff]+'　·　团内 '+t.trip+' 天　·　'+t.scope+'</div>'+
    '<p class="group-where">'+safe(t.where)+'</p><p>'+safe(t.tip)+'</p>'+
    '<div class="fee-parts"><div><b>费用与服务</b>'+safe(t.inc)+'</div><div><b>另付与核对</b>'+safe(t.extra)+'</div></div>'+
    pickupList(t)+(t.refs.length?'<div class="trip-links">'+routeRefs(t)+'</div>':'')+'</div>'+
    '<div class="tour-action"><small>每人参考团费</small><strong>'+safe(t.price)+'</strong>'+sourceButton(t)+'<button data-pin="'+t.id+'" aria-pressed="'+selected+'">'+(selected?'移出对比':'＋ 对比')+'</button></div></article>';
   }).join('')+'</section>'
  }).join('')||'<div class="empty-tours">没有符合条件的行程。<button data-reset>清除条件</button></div>';
 }
 function compare(){
  choices.innerHTML='<div class="compare-head"><h2>已选行程 · '+pins.length+'/3</h2><button data-close>关闭 ×</button></div>'+(pins.length?'<div class="gp-scroll"><table><tbody>'+
   [['行程',t=>t.name],['组织',namesOf],['日期',t=>stamp(t)],['上海往返',t=>t.days+' 天'],['集合与交通',t=>t.where],['难度与走法',t=>'L'+t.diff+' '+difficultyLabel[t.diff]+' · '+t.scope],['参考团费',t=>t.price],['费用与服务',t=>t.inc],['另付与核对',t=>t.extra],['建议',t=>t.tip]].map(([label,read])=>'<tr><th>'+label+'</th>'+pins.map(t=>'<td>'+safe(read(t))+'</td>').join('')+'</tr>').join('')+'<tr><th>选择</th>'+pins.map(t=>'<td><button data-pin="'+t.id+'">移除</button></td>').join('')+'</tr></tbody></table></div>':'<p>先在行程旁点「＋ 对比」，最多同时对照三个行程。</p>');
  if(!choices.open)choices.showModal();
 }
 function readHash(){
  s=Object.fromEntries(new URLSearchParams(location.hash.slice(1)));
  draw(false);
  if(s.route||s.focus||s.tab||fields.some(k=>s[k]))top();
 }
 document.addEventListener('click',e=>{
  const btn=e.target.closest('button');if(!btn)return;
  const d=btn.dataset;
  if(d.focus){s={focus:d.focus};draw();top()}
  if(d.tab!==undefined){s={...s,focus:'',route:'',tab:d.tab};draw()}
  if(d.reset!==undefined||btn.id==='clearAll'){s={};draw()}
  if(d.pin){
   const row=groupTrips.find(t=>t.id===d.pin);
   if(!pins.includes(row)&&pins.length===3)return compare();
   pins=pins.includes(row)?pins.filter(t=>t!==row):[...pins,row];
   btn.textContent=pins.includes(row)?'移出对比':'＋ 对比';btn.setAttribute('aria-pressed',String(pins.includes(row)));
   byId('pins').textContent='已选对比 '+pins.length;
   if(choices.open){compare();draw()}
  }
  if(d.close!==undefined)choices.close();
  if(btn.id==='pins')compare();
  if(btn.id==='back-up')top();
 });
 for(const k of fields)byId(k).addEventListener(k==='text'?'input':'change',e=>{s.focus='';s[k]=e.target.value;draw()});
 window.addEventListener('hashchange',readHash);
 readHash();
}
if(document.getElementById('tourResults'))startTours();
