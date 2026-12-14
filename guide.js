'use strict';
const $=s=>document.querySelector(s),root=$('#result'),modal=$('#modal');
const money=v=>'¥'+Number(v.toFixed(2)).toLocaleString('zh-CN',{minimumFractionDigits:Math.abs(v-Math.round(v))<0.001?0:2,maximumFractionDigits:2});
const drawings={
 bag:'M5 18v-8a7 7 0 0 1 14 0v8q0 3-3 3H8q-3 0-3-3Z M9 4V2h6v2 M8 20v-7h8v7 M8 9h8 M5 13H3v5h2m14-5h2v5h-2',
 search:'M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0m-2 5 6 6',
 time:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M12 7v5l3 2',
 mountain:'m2 19 8-15 5 9 3-5 5 11H2Zm5-9 3 2 2-2',
 pole:'M5 3h4v4H5V3Zm10 0h4v4h-4V3ZM7 7v15M17 7v15M5 19h4m6 0h4',
 light:'M2 9h5v7H2zM17 9h5v7h-5zM7 6h10v13H7zM14 12.5a2 2 0 1 1-4 0 2 2 0 1 1 4 0',
 rain:'M2 13a10 10 0 0 1 20 0Q17 10 12 13 7 10 2 13Zm10 0v6q0 4 4 1M12 1v2',
 socks:'M7 2h9v10l5 4q2 5-4 6L7 16zM7 6h9m-9 6q4 0 4 6',
 shirt:'m7 3-6 5 4 5 2-2v10h10V11l2 2 4-5-6-5q-5 6-10 0Z',
 warm:'m8 5 1-3h6l1 3 4 2 2 13h-4l-2-9v11H8V11L6 20H2L4 7zM12 5v16M8 11h8m-8 5h8',
 cup:'M8 2h8v5l2 2v11q0 2-2 2H8q-2 0-2-2V9l2-2zM8 7h8M6 11h12',
 aux:'M4 5h16v15H4zM9 5V2h6v3M8 13h8m-4-4v8',
 more:'M5 12h14M12 5v14',close:'m6 6 12 12M6 18 18 6',ok:'M4 12l5 5L20 6',link:'M6 18 18 6M6 6h12v12',
 expand:'M4 10V4h6M4 14v6h6M14 4h6v6M20 14v6h-6',left:'m15 5-7 7 7 7',right:'m9 5 7 7-7 7',
 table:'M3 4h18v16H3zM3 10h18m-18 5h18M9 10v10',
};
const icon=(key,size=19)=>'<svg width="'+size+'" height="'+size+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.75" aria-hidden="true"><path d="'+drawings[key]+'"/></svg>';
const names=['徒步背包','登山双杖','应急头灯','防雨外层','徒步袜','抓绒中层','停留保暖衣','保温杯','随身与应急'];
const labels=['备用电源','急救包','应急毯和哨','防潮收纳','遮阳帽','防晒霜','太阳镜','保暖手套','保暖帽','脖套','常温水瓶','雨裤'];
const symbols=['bag','pole','light','rain','socks','shirt','warm','cup','aux'];
const levels=['省钱实用','均衡之选','进阶高配'],picks=[3,9,21,27,39,45,54,63];
const meta=[
['首选 25L，带厚外套再考虑 30L。','背长比身高更重要。带约 5 kg 的水和衣物试走，腰封要包住髋骨上缘，肩带贴合且抬头不碰包。','25L 兼顾日常，水杯可放侧袋，外套塞前袋。'],
['选一对长度可调的直柄杖。','以 175–180 cm 身高为例，平路可从 120 cm 试起，手肘接近直角。长上坡缩短 5–10 cm，长下坡加长 5–10 cm。调好后锁紧试压。','三节铝杆好调，入门预算留给一对长款。'],
['白天出发也带灯，给延误留余地。','出门前试亮，按可用亮度看续航。提前熟悉开关，带匹配线材或备用电池，手机留给导航和联络。','38 g 的充电头灯，小到可以一直放在包里。'],
['软壳只防泼水时，另备一层防雨。','干燥天气可带轻量备用雨衣。预期持续风雨时看压胶、帽兜、袖口和雨裤，恶劣天气要调整行程。','偶遇小雨带轻便款，长时间下雨再升级。'],
['一双穿，一双干燥备用。','带常穿的徒步鞋一起试。袜口高过鞋帮，脚跟不滑、脚趾能展开。天气冷可换中厚款。','温暖天气优先轻薄混纺款。'],
['冷天走动时保暖，出汗前先通风。','贴身速干衣之外加抓绒，风大时套软壳。抓绒和外层之间留出抬臂空间。','基础抓绒够用，常穿脱可选全拉链。'],
['停下来容易冷，另外带一件干燥外套。','羽绒或合成棉服单独密封。按路线最低温、风速、海拔与停留时间选厚度，薄款不能覆盖所有冬季环境。','已有合适的轻薄保暖外套可以直接复用。'],
['冬天带半升温水，常温水另外装。','温和天气、中等强度可按每小时约 0.5 L 做备水起点，按出汗、气温、可靠补水点调整并留余量。无需强迫自己按固定量喝水。','500 mL 兼顾上下班和徒步，先把杯盖试漏。'],
['按用途逐项补齐，家里有的可以复用。','先检查急救包内容和有效期，另补个人常用药、水泡贴。带离线地图、路餐、备用食物和垃圾袋。','查看天气和日落，规划撤退点。']
];
const ids=['packs','poles','lights','rain','socks','fleece','warm','cup','extras'];
let mode='guide',cat=0,filter=-1,timer;
function read(k){try{const a=JSON.parse(localStorage.getItem('dayhike.'+k));return Array.isArray(a)?a:[]}catch{return []}}
function save(k,v){try{localStorage.setItem('dayhike.'+k,JSON.stringify(v))}catch{notify('浏览器限制了保存，本页仍可使用')}}
let cart=read('cart').filter(i=>products[i]),checks=read('checks').filter(i=>checklist[i]);
const ext=(s,t,c='')=>'<a class="'+c+'" href="'+s+'" target="_blank" rel="noopener noreferrer">'+t+icon('link',15)+'</a>';
const one=(p)=>p.cat<8?names[p.cat]:labels[p.cat-8];
const recommend=p=>picks.includes(p.id);
const tier=p=>p.cat>=8?labels[p.cat-8]:levels[p.level];
function notify(s){$('#toast').textContent=s;$('#toast').classList.add('show');clearTimeout(timer);timer=setTimeout(()=>$('#toast').classList.remove('show'),2100)}
function mark(){ $('#basket').innerHTML=icon('bag')+'<span>我的清单</span><b>'+cart.length+'</b>' }
function choose(p){
 let chosen=cart.includes(p.id),other=cart.some(i=>products[i].cat===p.cat);
 return '<button data-pick="'+p.id+'" class="pick '+(chosen?'picked':'')+'" aria-pressed="'+chosen+'">'+icon(chosen?'ok':'more',16)+(chosen?'已选':other?'换这款':'加入清单')+'</button>';
}
function sync(){save('cart',cart);mark();document.querySelectorAll('[data-pick]').forEach(el=>el.outerHTML=choose(products[+el.dataset.pick]))}
function toggle(i){
 let p=products[i],has=cart.includes(i),n=cart.length;
 cart=cart.filter(k=>products[k].cat!==p.cat);
 if(!has)cart.push(i);
 sync();notify(has?'已移出清单':(n===cart.length?'已切换为 ':'已加入 ')+p.name);
}
const pic=(p,i=0,lazy=true)=>'<img '+(lazy?'loading="lazy"':'')+' alt="'+p.name+' 商品图" src="'+p.pics[i]+'" data-imgid="'+p.id+'">';
document.addEventListener('error',e=>{let a=e.target;if(a.tagName==='IMG'&&a.dataset.imgid){a.outerHTML='<span class="noimg">暂未加载商品图<br>可到商品页查看</span>'}},true);
function card(p){
 return '<article class="product"><button class="media" data-detail="'+p.id+'" aria-label="查看 '+p.name+' 的图片和详情">'+pic(p)+'<span class="zoom">'+(p.pics.length>1?p.pics.length+' 图 ':'')+icon('expand',14)+'</span></button><div class="desc"><div class="tagline"><span>'+tier(p)+'</span>'+(recommend(p)?'<b>首选</b>':'')+'</div><button class="title" data-detail="'+p.id+'">'+p.name+'</button><small>'+p.spec+'</small><div class="price">'+money(p.price)+' <em>'+p.basis+'</em></div>'+pros(p)+'<div class="line">'+choose(p)+ext(p.url,'去购买','buy')+'</div></div></article>'
}
const pros=p=>'<p class="pro"><b>优</b>'+p.pro+'</p><p class="con"><b>缺</b>'+p.con+'</p>';
function aside(){
 $('#side').innerHTML=([['01','优先准备',[0,1,2,3,4]],['02','降温后补齐',[5,6,7]],['03','按用途补齐',[8]]]).map(([n,label,arr])=>'<div><h3><strong>'+n+'</strong>'+label+'</h3>'+arr.map(i=>'<button class="'+(cat===i?'active':'')+'" data-cat="'+i+'">'+icon(symbols[i])+names[i]+'<small>'+(i===8?12:9)+'</small></button>').join('')+'</div>').join('');
}
const table=(arr,title)=>'<section class="tbl"><h3>'+title+'<span>'+arr.length+' 款</span></h3><div class="scroll"><table><thead><tr><th>商品与规格</th><th>参考价格</th><th>主要优点</th><th>需要权衡</th><th>购买与选择</th></tr></thead><tbody>'+arr.map(p=>'<tr><td><button class="compact" data-detail="'+p.id+'">'+pic(p)+'<span>'+p.name+'<small>'+p.spec+'</small></span></button></td><td><b>'+money(p.price)+'</b><small>'+p.basis+'</small></td><td>'+p.pro+'</td><td>'+p.con+'</td><td>'+choose(p)+ext(p.url,'去购买','buy')+'</td></tr>').join('')+'</tbody></table></div></section>';
function draw(){
 const isLibrary=mode==='notes'||mode==='films';
 const utility=mode==='prepare'||mode==='sources'||isLibrary;
 $('#workspace').classList.toggle('single',utility);
 document.querySelectorAll('nav button').forEach(el=>el.classList.toggle('on',el.dataset.go===(isLibrary?'notes':mode)));
 if(isLibrary){library();return}
 if(mode==='prepare'){prepare();return}if(mode==='sources'){sources();return}
 aside();if(mode==='lessons'){learn();return}
 let arr=products.filter(p=>cat===8?p.cat>=8:p.cat===cat);
 const cmp=mode==='compare',ep=cat===8;
 let options=ep?['全部用品','安全与收纳','防晒与保暖','水和雨裤']:['全部 9 款','省钱实用','均衡之选','进阶高配'];
 const grouped=ep?[arr.slice(0,4),arr.slice(4,10),arr.slice(10)]:[0,1,2].map(n=>arr.filter(p=>p.level===n));
 const visible=filter<0?arr:grouped[filter];
 let heading='<div class="headline"><h2>'+names[cat]+'</h2><div class="switch"><button class="mode" data-go="lessons">使用教程</button><button data-go="'+(cmp?'guide':'compare')+'" class="mode">'+icon(cmp?'bag':'table',17)+(cmp?'看商品图':'看对比表')+'</button></div></div><details class="advice"><summary>'+meta[cat][0]+' <span>'+(ep?'出发提醒':'选购建议')+' ＋</span></summary><p>'+meta[cat][1]+'</p></details>';
 if(!ep)heading+='<div class="recommend"><strong>首选</strong><button data-detail="'+picks[cat]+'">'+products[picks[cat]].name+' '+money(products[picks[cat]].price)+'</button><span>'+meta[cat][2]+'</span></div>';
 let controls='<div class="tabs">'+options.map((x,i)=>'<button data-tier="'+(i-1)+'" class="'+(filter===i-1?'active':'')+'">'+x+'</button>').join('')+'</div>';
 if(cmp)root.innerHTML=heading+controls+grouped.map((a,i)=>filter===-1||i===filter?table(a,options[i+1]):'').join('');
 else {
 let by=ep?visible:filter===-1?[products[picks[cat]],...arr.filter(p=>!recommend(p))]:visible;
 root.innerHTML=heading+controls+'<div class="cards">'+by.map(card).join('')+'</div>';
 }
 root.innerHTML+='<div class="below">图片和报价可能因款式或活动变动。'+(cat===1?'双杖请选两根，单支链接需购买两件。':cat===4?'袜子按两双预算，单装请选两件。':'购买前核对颜色、尺码与包装数量。')+'</div><button class="next" data-cat="'+((cat+1)%9)+'">继续看 '+names[(cat+1)%9]+icon('right')+'</button>';
}
function prepare(){
 root.innerHTML='<div class="headline"><h2>出发检查</h2><button class="mode" id="refresh">重置检查</button></div><p>轻装往返，先看天气和下山时间。预计有冰雪、高海拔或过夜时需要重新规划。</p><div class="progress"><progress max="'+checklist.length+'" value="'+checks.length+'"></progress><b>'+checks.length+' / '+checklist.length+'</b></div><div class="checkgrid">'+checklist.map(([t,k,v],i)=>'<label><input type="checkbox" data-check="'+i+'" '+(checks.includes(i)?'checked':'')+'><div><small>'+k+'</small><b>'+t+'</b><p>'+v+'</p></div></label>').join('')+'</div>';
}
function sources(){
 const caption=['通化市应急管理局 ｜ 山野出行安全','REI ｜ 徒步必需品','REI ｜ 寒冷天气徒步','REI ｜ 背长与背包调节','REI ｜ 登山杖调节','REI ｜ 初次徒步与带水量','北京市政府 ｜ 防晒指南','市场监管部门 ｜ 充电宝选购提示'];
 root.innerHTML='<h2>资料与选购说明</h2><div class="notes"><p>省钱实用档重视基本功能，均衡档兼顾耐用性和使用频率，进阶档满足特定需求。三档按同类商品比较，价格会随活动变化，价格高不保证更合身。</p><p>参考价分为公开标价、平台参考、历史参考和规划估算。估算不是实时报价。产品页可能包含多个款式或第三方店铺，请核对商品、规格、数量及退换条件。选购建议来自公开资料和使用场景分析，未经本站实测。</p><p>主品类各 9 款，另有 12 件补充用品。无返佣链接。点商品照片可以查看大图和来源。</p>'+Object.values(resources).map((s,i)=>ext(s,caption[i])).join('')+'</div>';
}
function move(scroll=true){
 history.replaceState(null,'','#'+mode+'-'+ids[cat]);draw();
 if(scroll)$('#workspace').scrollIntoView({block:'start'});
 if(innerWidth<=850){let n=$('#side .active');if(n)$('#side').scrollLeft=n.offsetLeft-30}
}
function dialog(title,html,cls=''){
 modal.className=cls;modal.innerHTML='<div class="dialoghead"><h2>'+title+'</h2><button data-close aria-label="关闭">'+icon('close',24)+'</button></div>'+html;
 if(!modal.open)modal.showModal();modal.scrollTop=0;
}
function detail(i,n=0){
 const p=products[i],len=p.pics.length;
 dialog(p.name,'<div class="photo">'+pic(p,n,false)+(len>1?'<button data-photo="'+i+'-'+((n+len-1)%len)+'" aria-label="上一张">'+icon('left')+'</button><button data-photo="'+i+'-'+((n+1)%len)+'" aria-label="下一张">'+icon('right')+'</button><small>'+(n+1)+' / '+len+'</small>':'')+'</div><div class="desc"><small>'+tier(p)+'　'+p.spec+'</small><div class="price">'+money(p.price)+' <em>'+p.basis+'</em></div>'+pros(p)+'<div class="line">'+choose(p)+ext(p.url,'查看商品并购买','green')+'</div><div class="footnote">'+ext(p.url,'商品图片来源')+(p.src?ext(p.src,'更多资料'):'')+'<p>图片或为同系列其他配色，活动价可能失效。请对照商品名称、规格和数量。</p></div></div>'+tutorial(p.cat,p.id),'details');
}
function resultList(list,basket=false){return list.map(p=>'<div class="item"><button class="compact" data-detail="'+p.id+'">'+pic(p)+'<span>'+p.name+'<small>'+one(p)+'　'+p.spec+'</small></span></button>'+ext(p.url,money(p.price),'buy')+(basket?'<button class="remove" data-remove="'+p.id+'" aria-label="移出清单">'+icon('close')+'</button>':choose(p))+'</div>').join('')}
function finder(){
 dialog('搜索装备','<input id="search" type="search" autocomplete="off" aria-label="商品关键词" placeholder="试试 MH500、保温杯、登山杖…"><div id="matches"></div>');
 const inp=$('#search');inp.oninput=()=>{const v=inp.value.trim().toLowerCase().replaceAll(' ','');const a=v?products.filter(p=>(p.name+p.spec+one(p)+tier(p)+(p.cat===1?'登山杖':'')).toLowerCase().replaceAll(' ','').includes(v)):picks.map(i=>products[i]);$('#matches').innerHTML='<p>'+(v?'找到 '+a.length+' 款':'各类首选')+'</p>'+resultList(a)};inp.oninput();inp.focus()
}
function basket(){
 const list=[...cart].sort((x,y)=>x-y).map(i=>products[i]);const selected=list.reduce((a,b)=>a+b.price,0);
 dialog('我的装备清单','<div class="tot"><span>'+cart.length+' 件选购项</span><b>'+money(selected)+'</b></div><p>同品类只保留一款，双杖按一对，袜子按两双。合计不含水、路餐和交通。</p><div class="presets"><button data-set="0">加入基础五件</button><button data-set="1">补齐冬季三件</button></div>'+resultList(list,true)+(cart.length?'<div class="line"><button class="mode" id="clear">清空</button><button id="download" class="green">导出清单 CSV</button></div>':'<p>从图鉴添加感兴趣的款式，或加入推荐组合。已有的品类不会重复添加。</p>')+'<div class="footnote">只保存在当前浏览器。出门前别漏掉随身应急物品。</div>');
}
function csv(){
 const lines=[['品类','商品','规格','参考价（元）','购买地址'],...cart.map(i=>{const p=products[i];return [one(p),p.name,p.spec,p.price,p.url]}),['总计','','',cart.reduce((n,i)=>n+products[i].price,0).toFixed(2),'']];
 const blob=new Blob(['\uFEFF'+lines.map(row=>row.map(x=>'"'+String(x).replaceAll('"','""')+'"').join(',')).join('\r\n')],{type:'text/csv;charset=utf-8'});let a=document.createElement('a');a.download='我的徒步装备.csv';a.href=URL.createObjectURL(blob);a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)
}
document.addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b){if(e.target===modal){const r=modal.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)modal.close()}return}
 const d=b.dataset;
 if(d.lesson!=null){
  const lesson=Number(d.lesson);
  cat=Math.min(lesson,8);mode='lessons';filter=-1;move();
  if(lesson>=8){
   history.replaceState(null,'','#lessons-extras-'+lesson);
   root.querySelector('[data-topic="'+lesson+'"]')?.scrollIntoView({block:'start'});
  }
 }
 else if(d.go){mode=d.go;move()}
 else if(d.cat!=null){cat=+d.cat;if(['sources','prepare'].includes(mode))mode='guide';filter=-1;move()}
 else if(d.tier!=null){filter=+d.tier;draw()}
 else if(d.detail!=null)detail(+d.detail);
 else if(d.photo)detail(...d.photo.split('-').map(Number));
 else if(d.close!=null)modal.close();
 else if(d.pick!=null)toggle(+d.pick);
 else if(d.remove!=null){toggle(+d.remove);basket()}
 else if(d.set!=null){picks.slice(+d.set?5:0,+d.set?8:5).forEach(i=>{if(!cart.some(k=>products[k].cat===products[i].cat))cart.push(i)});sync();basket()}
 else if(b.id==='basket')basket();
 else if(b.id==='finder')finder();
 else if(b.id==='download')csv();
 else if(b.id==='clear'&&confirm('清空已选装备？')){cart=[];sync();basket()}
 else if(b.id==='refresh'&&confirm('重新开始检查？')){checks=[];save('checks',checks);prepare()}
});
document.addEventListener('change',e=>{const i=e.target.dataset.check;if(i===undefined)return;checks=e.target.checked?[...checks,+i]:checks.filter(n=>n!==+i);save('checks',checks);$('progress').value=checks.length;$('.progress b').textContent=checks.length+' / '+checklist.length});
const route=location.hash.slice(1).split('-');if(['guide','compare','sources','prepare','lessons','notes','films'].includes(route[0])){mode=route[0];cat=Math.max(0,ids.indexOf(route[1]))}
modal.addEventListener('keydown',event=>{if(event.key==='Escape') {event.preventDefault();modal.close()}});
mark();$('#finder').innerHTML=icon('search',22);
['time','mountain','bag'].forEach((x,i)=>document.querySelectorAll('.meta span')[i].insertAdjacentHTML('afterbegin',icon(x,18)));
draw();
if(mode==='lessons' && cat===8 && /^([89]|1[0-9])$/.test(route[2]||'')){
 root.querySelector('[data-topic="'+route[2]+'"]')?.scrollIntoView({block:'start'});
}
