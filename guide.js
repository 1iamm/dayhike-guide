'use strict';
// Brand history and manufacturing are independent. Never infer a factory from a brand address.
const brandEntry=p=>brandList[brandByID[p.id]];
const makeEntry=p=>madeByID[p.id];
const originText=p=>brandEntry(p)[1];
const sourceLabel=p=>{
 const m=makeEntry(p);
 return m?.[1]==='同系列'?'同系列参考':m?.[1]||'未核实';
};
function madeText(p){
 const m=makeEntry(p);
 if(!m)return '未核实';
 const [where,kind]=m;
 if(kind==='同系列')return '未核实 · 同系列参考 '+where;
 if(kind==='评测样本')return '样品 '+where;
 if(kind==='有差异')return '标注不一 · '+where;
 return where;
}
function originPair(p){
 const names=originText(p),m=makeEntry(p),different=m?.[1]==='有差异';
 return '<span class="orig-pair"><span><em>品牌起源</em>'+esc(names)+'</span><span><em>制造地</em>'+esc(!m?'未核实':different?'资料不一':m[1]==='同系列'?'本款未核实':madeText(p))+'</span></span>';
}
function originEvidence(p){
 const [brand,place,source,note]=brandEntry(p),m=makeEntry(p);
 const clue=m?.[1]==='同系列',mixed=m?.[1]==='有差异';
 const sources=m?.[3].map((u,j)=>ext(u,u.includes('hktvmall.com')?'历史销售页':m[3].length===1?'制造地来源':'来源 '+(j+1))).join(' ')||'';
 return '<section class="origin-proof"><h3>品牌与制造地</h3><div><small>品牌起源 · '+esc(brand)+'</small><strong>'+esc(place)+'</strong>'+(source?ext(source,place==='待核实'?'相关线索':'品牌资料'):'')+
 (note?'<p>'+esc(note)+'</p>':'')+'</div><div><small>制造地'+(m?' · '+sourceLabel(p):'')+'</small><strong>'+esc(!m||clue?'本款未核实':mixed?'标注不一':m[0])+'</strong>'+sources+
 (m?'<p>'+((clue||mixed)?esc(m[0])+' · ':'')+esc(m[2])+'</p>':'')+'</div><p>'+labelAdvice(p.cat)+' 同款不同批次可能来自不同工厂。</p></section>';
}
function labelAdvice(c){
 if([0,3,4,5,6,12,15,16,17,19,20,21,22,25,26,27].includes(c))return '看内侧缝标、洗标或吊牌上的「产地」或 Made in。';
 if(c===23)return '看鞋舌内标，并和鞋盒上的货号核对。';
 if(c===7||c===18||c===24)return '看杯底、瓶底或外包装，杯盖和配件可能单独标注。';
 if(c===13)return '对照包装的生产企业、实际产地与备案资料。';
 if(c===1)return '查杖身标签和包装，不要用铝材或碳材产地推断成品。';
 if(c===8||c===2||c===29)return '核对机身铭牌、型号和包装的产地栏。';
 return '查产品标签或外包装，发货地和经销商地址不能确定制造地。';
}
const brandCountry=p=>originText(p).split(' · ')[0];
const searchOrigin=p=>[...brandEntry(p).slice(0,2),madeText(p),sourceLabel(p)].join(' ');
function originOptions(rows,first){
 return '<option value="">'+first+'</option>'+rows.map(x=>'<option value="'+esc(x)+'">'+esc(x)+'</option>').join('');
}
const hasManufacturingLabel=p=>['品牌资料','销售页','多地生产'].includes(sourceLabel(p));
const labeledPlaces=p=>hasManufacturingLabel(p)?makeEntry(p)[0].split(' / ').map(x=>x.split(' · ')[0]):[];
const originControls=['originFind','originType','originCountry','originKind','originMade'];
function originView(){
 const places=uniq(products.flatMap(labeledPlaces)).sort((a,b)=>a.localeCompare(b,'zh-CN'));
 const countries=uniq(products.map(brandCountry)).sort((a,b)=>a.localeCompare(b,'zh-CN'));
 const sort=uniq(products.map(p=>p.cat)).sort((a,b)=>rank(a)-rank(b));
 const total=products.filter(p=>originText(p)!=='待核实').length;
 const known=products.filter(hasManufacturingLabel).length;
 root.innerHTML='<section class="orig-view"><div class="shop-head"><h2>品牌起源与制造地</h2><button class="mode" data-go="guide">选购图鉴 →</button></div>'+
 '<p>品牌起源按创立历史记录。按制造地筛选时，只列出有对应标注的型号，多地生产的款式以实物为准。</p>'+
 '<div class="orig-totals"><b>'+products.length+' 款装备</b><span>'+total+' 款有品牌起源资料</span><span>'+known+' 款有对应制造地标注</span></div>'+
 '<div class="orig-tools"><label>按关键词找<input id="originFind" type="search" placeholder="品牌、货号、地区"></label><label>装备品类<select id="originType">'+originOptions(sort.map(c=>names[c]),'全部品类')+'</select></label>'+
 '<label>品牌起源地<select id="originCountry">'+originOptions(countries,'全部起源地')+'</select></label><label>制造地<select id="originMade">'+originOptions(places,'全部制造地')+'</select></label><label>制造资料<select id="originKind">'+originOptions(['有对应标注','品牌资料','销售页','多地生产','同系列参考','有差异','评测样本','未核实'],'全部状态')+'</select></label></div>'+
 '<div class="orig-bar"><strong id="originTally" aria-live="polite"></strong><button id="originReset" class="mode">清除筛选</button></div>'+
 '<div id="originRows"></div><p>资料整理于 2026 年 12 月 16 日。产地可能随版本、市场和批次变化，购买前请核对实物。</p></section>';
 const reset=()=>{for(const id of originControls)$('#'+id).value='';filterOrigins()};
 $('#originFind').oninput=filterOrigins;
 for(const id of originControls.slice(1))$('#'+id).onchange=()=>{
  const kind=$('#originKind'),region=$('#originMade');
  if(region.value&&kind.value&&!['有对应标注','销售页','多地生产','品牌资料'].includes(kind.value)){
   if(id==='originMade')kind.value='';else region.value='';
  }
  filterOrigins();
 };
 $('#originReset').onclick=reset;
 if(location.hash!=='#origins-all'&&location.hash.startsWith('#origins-'))$('#originType').value=names[cat];
 filterOrigins();
}
function originMatch(p,text,type,country,kind,place){
 const scope=sourceLabel(p),norm=v=>v.normalize('NFKC').toLowerCase();
 return (!place||labeledPlaces(p).includes(place))&&(!type||names[p.cat]===type)&&(!country||brandCountry(p)===country)&&
 (!kind||(kind==='有对应标注'?hasManufacturingLabel(p):scope===kind))&&
 norm(text).trim().split(/\s+/).every(t=>norm([p.name,p.spec,p.ref||'',names[p.cat],searchOrigin(p)].join(' ')).includes(t));
}
function filterOrigins(){
 const values=originControls.map(id=>$('#'+id).value);
 const arr=products.filter(p=>originMatch(p,...values)).sort((a,b)=>rank(a.cat)-rank(b.cat)||a.price-b.price);
 if(values[1])cat=names.indexOf(values[1]);
 $('#originTally').textContent='找到 '+arr.length+' 款 · 点型号看依据';
 $('#originRows').innerHTML=arr.length?'<div class="orig-heading"><b>品类 / 型号</b><b>品牌起源</b><b>制造地</b><b>资料类型</b></div>'+arr.map(p=>'<button data-detail="'+p.id+'" class="orig-row"><span><small>'+names[p.cat]+'</small><b>'+esc(p.name)+'</b><small>'+esc(p.spec)+'</small></span><span><em>品牌起源</em>'+esc(originText(p))+'<small>'+esc(brandEntry(p)[0])+'</small></span><span><em>制造地</em>'+esc(makeEntry(p)?.[1]==='同系列'?'本款未核实':madeText(p))+'</span><span>'+(makeEntry(p)?sourceLabel(p):'核对方法')+' ›</span></button>').join(''):'<div class="zero">没有匹配的商品，请减少筛选条件。</div>';
}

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
Object.assign(drawings,{
 shoe:'M3 6h5l2 5 5 3 5 1q2 0 2 3v2H2v-7zM3 17h18M9 11l3-3m1 5 2-3',
 pants:'M6 3h12l3 18h-7l-2-12-2 12H3zM6 6h12',
 power:'M7 3h10q2 0 2 2v14q0 2-2 2H7q-2 0-2-2V5q0-2 2-2Zm6 3-4 7h6l-4 6',
 aid:'M4 6h16q2 0 2 2v11H2V8q0-2 2-2Zm4 0V3h8v3m-4 3v7m-3.5-3.5h7',
 dry:'M6 3h12v4l2 3v11H4V10l2-3zm0 4h12M9 10h6',cap:'M2 15v-3a8 8 0 0 1 16 0v3H2Zm16 0 4 3H10l-2-3M10 4v11',
 sun:'M6 3h12l-2 14H8zM8 17v4h8v-4M10 9h4',glasses:'M2 10h8l-1 6H6q-4 0-4-6Zm20 0h-8l1 6h3q4 0 4-6ZM2 10l2-5m18 5-2-5M10 11h4',
 glove:'M6 14V6a1.5 1.5 0 0 1 3 0v5-7a1.5 1.5 0 0 1 3 0v7-6a1.5 1.5 0 0 1 3 0v6-4a1.5 1.5 0 0 1 3 0v8l-2 6H8l-5-7q0-4 3 0z',
 beanie:'M4 16v-3a8 8 0 0 1 16 0v3M3 16h18v5H3zM10 5q2-6 4 0',
 neck:'M5 5q7-4 14 0v14q-7 4-14 0ZM5 6q7 4 14 0M5 9l14 5',
 bottle:'M9 2h6v4l3 3v12H6V9l3-3zm0 4h6M6 11h12M6 18h12',
 blanket:'M4 5h16v14H4zM4 5l16 14M20 5 4 19M7 21h10'
});
let mode='order',cat=0,filter=-1,timer,phase=-1,layout='tiles',query='',compareIds=[],sortKey='',originModal='',slide=0;
function read(k){try{const a=JSON.parse(localStorage.getItem('dayhike.'+k));return Array.isArray(a)?a:[]}catch{return []}}
function save(k,v){try{localStorage.setItem('dayhike.'+k,JSON.stringify(v))}catch{notify('浏览器限制了保存，仅本页有效')}}
const byCat=equipment.map((_,i)=>products.filter(p=>p.cat===i).sort((a,b)=>a.price-b.price));
const esc=t=>String(t).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const ext=(s,t,c='')=>'<a class="'+c+'" href="'+esc(s)+'" target="_blank" rel="noopener noreferrer">'+esc(t)+icon('link',14)+'</a>';
const uniq=a=>[...new Set(a)];
let cart=uniq(read('cart').filter(i=>Number.isInteger(i)&&products[i]));
let owned=uniq(read('own').filter(i=>Number.isInteger(i)&&equipment[i]&&!cart.some(k=>products[k].cat===i)));
let checks=uniq(read('checks').filter(i=>checklist[i])),extras=uniq(read('ready'));
let scene=Number(read('weather')[0])||0;
if(!scenarios[scene])scene=0;
let strategy=Number(read('strategy')[0])||0;
if(![0,1,2].includes(strategy))strategy=0;
const plans=['优先性价比','尽量省钱','高频升级'];
const chosen=c=>cart.map(i=>products[i]).find(p=>p.cat===c);
const includesSearch=p=>p.url.startsWith('https://search.jd.com');
const buy=p=>ext(p.url,includesSearch(p)?'搜同款':'商品直达','buy');
const typeLabel=p=>names[p.cat];
const tier=p=>levels[p.level];
const one=typeLabel;
const recommended=(c,opt=0)=>{
 // Preserve the cold and rain requirements even in the lower-cost plan.
 const conditions=opt===1?({cold:{20:181,4:41,21:190,22:200},wet:{3:30,23:210,4:41}}[scenarios[scene][0]]||{}):opt===0?scenarios[scene][4]:{};
 return products[conditions[c]??equipment[c][3+opt]];
};
const rank=c=>scenarios[scene][3].flat().indexOf(c)+1;
const stageOf=c=>scenarios[scene][3].findIndex(a=>a.includes(c));
const best=p=>p.id===recommended(p.cat).id;
const sum=itemIds=>Math.round(itemIds.reduce((a,i)=>a+products[i].price,0)*100)/100;
function notify(s){$('#toast').textContent=s;$('#toast').classList.add('show');clearTimeout(timer);timer=setTimeout(()=>$('#toast').classList.remove('show'),1850)}
function mark(){ $('#basket').innerHTML=icon('bag')+'<span>我的清单</span><b>'+cart.length+'</b>' }
function choose(p){
 const has=cart.includes(p.id);
 return '<button data-pick="'+p.id+'" class="pick '+(has?'picked':'')+'" aria-pressed="'+has+'">'+icon(has?'ok':'more',16)+(has?'已选':owned.includes(p.cat)?'列为待购':chosen(p.cat)?'换这款':'加入清单')+'</button>';
}
function ownButton(c){
 const yes=owned.includes(c);
 return '<button class="have" data-own="'+c+'" aria-pressed="'+yes+'" aria-label="'+(yes?'取消已有':'标为已有')+names[c]+'">'+(yes?icon('ok',14):'')+(yes?'已有':'我有了')+'</button>';
}
function sync(){
 save('cart',cart);save('own',owned);mark();
 if(['order','guide','compare'].includes(mode))draw();
 modal.querySelectorAll('[data-pick]').forEach(el=>el.outerHTML=choose(products[+el.dataset.pick]));
 modal.querySelectorAll('[data-own]').forEach(el=>el.outerHTML=ownButton(+el.dataset.own));
}
function toggle(i){
 const p=products[i],had=cart.includes(i),other=chosen(p.cat);
 cart=cart.filter(k=>products[k].cat!==p.cat);
 if(!had){cart.push(i);owned=owned.filter(c=>c!==p.cat)}
 sync();notify(had?'已移出清单':(other?'已替换为 ':'已加入 ')+p.name);
}
function setOwn(c){
 const yes=owned.includes(c);
 owned=yes?owned.filter(k=>k!==c):[...owned,c];
 if(!yes)cart=cart.filter(i=>products[i].cat!==c);
 sync();notify(yes?'已恢复待选':'已从待购金额扣除 '+names[c]);
}
const fallback=p=>'<span class="sketch">'+icon(symbols[p.cat],62)+'<span>'+names[p.cat]+'示意</span></span>';
function pic(p,i=0,lazy=true){
 if(!p.pics.length)return fallback(p);
 return '<img '+(lazy?'loading="lazy"':'')+' alt="'+esc(p.name)+' 商品图" src="'+esc(p.pics[i])+'" decoding="async" data-imgid="'+p.id+'" data-index="'+i+'">';
}
document.addEventListener('error',e=>{
 const a=e.target;if(a.tagName!=='IMG'||!a.dataset.imgid)return;
 const p=products[+a.dataset.imgid],n=Number(a.dataset.index)+1;
 if(n<p.pics.length){a.dataset.index=n;a.src=p.pics[n]}else a.outerHTML=fallback(p);
},true);
const pad=n=>String(n).padStart(2,'0');

function orderItems(t=0,opt=strategy){
 const cats=t===3?scenarios[scene][3].flat():scenarios[scene][3][t];
 return cats.filter(c=>!owned.includes(c)).map(c=>chosen(c)?.id??recommended(c,opt).id);
}
const potential=(c)=>chosen(c)||recommended(c,strategy);
function planInfo(){
 const first=orderItems(0),missing=first.filter(i=>!cart.includes(i));
 return '<section class="planbox"><div class="plan-main"><div><h2>按什么顺序买</h2><p>'+scenarios[scene][2]+'</p></div><div class="scenes">'+scenarios.map(([id,text],n)=>'<button data-scene="'+n+'" aria-pressed="'+(scene===n)+'">'+text+'</button>').join('')+'</div></div>'+
 '<div class="totals"><div class="budgets" role="group" aria-label="第一批选购策略">'+[1,0,2].map(i=>'<button data-strategy="'+i+'" aria-pressed="'+(strategy===i)+'"><span>'+plans[i]+'</span><b>'+money(sum(orderItems(0,i)))+'</b></button>').join('')+'</div>'+
 '<div class="gap"><small>第一批还差 '+missing.length+' 类</small><b>'+money(sum(missing))+'</b></div>'+
 '<button class="green" data-fill="0" '+(missing.length?'':'disabled')+'>'+(missing.length?'补齐第一批 '+missing.length+' 类':'第一批已选齐')+'</button></div>'+
 '<div class="foot-plan"><small class="explain">以上是第一批 '+first.length+' 类的三套预算。已选保留，未选按策略估算，已有和路餐另计。</small><button data-cart>我的清单 '+cart.length+' 类　'+money(sum(cart))+' →</button></div></section>';
}
function stageMenu(){
 return '<div class="order-tools"><div class="statusbar">'+['全部 30 类','先备齐','看路线','再考虑','只看未选','已有 '+owned.length].map((s,i)=>'<button data-phase="'+(i-1)+'" aria-pressed="'+(phase===i-1)+'">'+s+'</button>').join('')+'</div><div class="list-switch"><button class="mode" data-go="supplies">小件与补给</button><button class="mode" data-layout>'+icon(layout==='tiles'?'table':'bag',16)+(layout==='tiles'?'总表':'图卡')+'</button></div></div>';
}
function rowFor(c){
 const p=potential(c),have=owned.includes(c),selected=chosen(c);
 return '<article class="order-card'+(have?' have-it':'')+'"><div class="order-body"><button class="thumb" data-detail="'+p.id+'" aria-label="查看'+esc(p.name)+'">'+pic(p)+'</button>'+
 '<div class="order-copy"><button class="order-title" data-cat="'+c+'"><b>'+pad(rank(c))+'</b>'+names[c]+icon('right',15)+'</button><p>'+equipment[c][6]+'</p></div></div>'+
 '<div class="offer"><button data-detail="'+p.id+'"><small>'+(selected?'已选':strategy===0?'推荐':plans[strategy])+'</small>'+esc(p.name)+'</button><strong>'+money(p.price)+'</strong></div>'+
 '<div class="shop-mini">'+stars(p)+'<button data-sourcing="'+c+'">'+channelAdvice[c][0]+' · 比价 →</button></div>'+
 originPair(p)+'<p class="why">'+(best(p)?valueAdvice(c):esc(p.pro)+'。'+esc(p.con)+'。')+'</p>'+
 '<div class="card-actions">'+ownButton(c)+'<button class="allnine" data-cat="'+c+'">看 '+byCat[c].length+' 款 '+icon('right',14)+'</button>'+choose(p)+'</div></article>';
}
function orderTable(cats){
 return '<div class="scroll order-table"><table><thead><tr><th>顺序 / 品类</th><th>推荐或已选</th><th>预算</th><th>为什么买</th><th>操作</th></tr></thead><tbody>'+
 cats.map(c=>{const p=potential(c);return '<tr><td><button data-cat="'+c+'">'+pad(rank(c))+' '+names[c]+'</button></td><td><button data-detail="'+p.id+'">'+esc(p.name)+'</button>'+originPair(p)+'</td><td>'+money(p.price)+'</td><td>'+equipment[c][6]+'</td><td>'+ownButton(c)+choose(p)+'</td></tr>'}).join('')+'</tbody></table></div>';
}
function valueAdvice(c){
 const x=scenarios[scene][4][c];
 return x?products[x].pro+'。'+products[x].con+'。':equipment[c][7];
}
function order(){
 const main=scenarios[scene][3].map((group,i)=>{
  const arr=group.filter(c=>phase===-1||phase===i||phase===3&&!owned.includes(c)&&!chosen(c)||phase===4&&owned.includes(c));
  if(!arr.length)return '';
  return '<section class="batch stage-'+i+'"><div class="stage-head"><h3><span>'+['第一批','第二批','第三批'][i]+'</span>'+stages[i]+'</h3><small>'+arr.length+' 类　'+(phase!==4?'参考 '+money(sum(arr.filter(c=>!owned.includes(c)).map(c=>potential(c).id))):'已扣除')+'</small></div>'+
  (layout==='tiles'?'<div class="order-grid">'+arr.map(rowFor).join('')+'</div>':orderTable(arr))+'</section>';
 }).join('');
 root.innerHTML=planInfo()+stageMenu()+(main||'<div class="zero"><p>'+(phase===4?'还没有标记已有的装备。':'当前没有未选品类。')+'</p><button class="mode" data-phase="-1">查看全部 30 类</button></div>')+
 '<section class="misc-link"><div><h3>还有 '+prepGroups.flatMap(a=>a[1]).length+' 项小件与补给</h3><p>离线地图、备用电池、路餐、防磨贴、垃圾袋等，按需备齐。</p></div><button class="green" data-go="supplies">逐项检查 '+icon('right',16)+'</button></section>';
}

function aside(){
 $('#phoneCat').innerHTML='<option value="">选择品类</option>'+categoryGroups.map(([t,cats])=>'<optgroup label="'+t+'">'+cats.map(c=>'<option value="'+c+'" '+(cat===c?'selected':'')+'>'+names[c]+'</option>').join('')+'</optgroup>').join('');
 $('#side').innerHTML='<button class="order-back" data-go="order">'+icon('left',16)+'全部购买顺序</button>'+categoryGroups.map(([name,arr])=>'<div><h3>'+name+'</h3>'+arr.map(i=>'<button data-cat="'+i+'" class="'+(cat===i?'active':'')+'">'+icon(symbols[i],18)+names[i]+'<small>'+(owned.includes(i)?'已有':chosen(i)?'已选':pad(rank(i)))+'</small></button>').join('')+'</div>').join('')+'<button class="supply-btn" data-go="supplies">小件与补给</button>';
}
function nextButton(){
 const seq=scenarios[scene][3].flat(),i=seq[rank(cat)];
 return i===undefined?'<button class="next" data-go="order">回到全部品类 ↑</button>':'<button class="next" data-cat="'+i+'">下一类　'+names[i]+icon('right')+'</button>';
}
const pros=p=>'<p class="pro"><b>优</b>'+esc(p.pro)+'</p><p class="con"><b>缺</b>'+esc(p.con)+'</p>';
function delta(p){
 const band=p.cat===0?packBand(p):0;
 const rec=band?packPick(band):recommended(p.cat),diff=p.price-rec.price;
 if(band){
  if(p.id===rec.id)return '本容量段推荐';
  if(Math.abs(diff)<.01)return '与同容量段推荐同价';
  return '比同容量段推荐'+(diff>0?'贵 ':'省 ')+money(Math.abs(diff));
 }
 if(p.id===rec.id)return '本场景推荐';
 if(Math.abs(diff)<.01)return '与推荐款同价';
 return '比推荐款'+(diff>0?'贵 ':'省 ')+money(Math.abs(diff));
}
function contrast(p){
 const on=compareIds.includes(p.id);
 return '<button class="match" data-match="'+p.id+'" aria-pressed="'+on+'" aria-label="'+(on?'移出对比':'加入对比')+esc(p.name)+'">'+icon(on?'ok':'more',13)+'对比</button>';
}
function card(p){
 return '<article class="product">'+contrast(p)+'<button class="media" data-detail="'+p.id+'" aria-label="查看 '+esc(p.name)+' 的详情">'+pic(p)+'<span class="zoom">'+(p.pics.length?p.pics.length+' 图 ':'详情 ')+icon('expand',14)+'</span></button>'+
 '<div class="desc"><div class="tagline"><span>'+tier(p)+'</span><b>'+delta(p)+'</b></div><button class="title" data-detail="'+p.id+'">'+esc(p.name)+'</button><small>'+esc(p.spec)+'</small>'+stars(p)+originPair(p)+'<div class="price">'+money(p.price)+' <em>'+p.basis+'</em></div>'+pros(p)+'<div class="line">'+choose(p)+buy(p)+'</div></div></article>';
}
const table=(arr,title)=>'<section class="tbl"><h3>'+title+'<span>'+arr.length+' 款</span></h3><div class="scroll"><table><thead><tr><th>商品与规格</th><th>参考价格</th><th>主要优点</th><th>需要权衡</th><th>购买与选择</th></tr></thead><tbody>'+arr.map(p=>'<tr><td><button class="compact" data-detail="'+p.id+'">'+pic(p)+'<span>'+esc(p.name)+'<small>'+esc(p.spec)+'</small>'+stars(p)+originPair(p)+'</span></button>'+contrast(p)+'</td><td><b>'+money(p.price)+'</b><small>'+delta(p)+'</small></td><td>'+esc(p.pro)+'</td><td>'+esc(p.con)+'</td><td>'+choose(p)+buy(p)+'</td></tr>').join('')+'</tbody></table></div></section>';
function showCompare(){
 const rows=compareIds.map(i=>products[i]);
 if(!rows.length)return;
 originModal='compare';
 const specs=[['推荐星级',p=>score(p)+' / 5'],['价位',p=>tier(p)],['参考价',p=>money(p.price)],['与推荐比',delta],['规格',p=>p.spec],['品牌起源',originText],['制造地',madeText],['资料类型',sourceLabel],['优点',p=>p.pro],['取舍',p=>p.con]];
 dialog(names[cat]+'对比','<div class="cm-scroll"><table><thead><tr><th>已选 '+rows.length+'</th>'+rows.map(p=>'<th><button class="part" data-detail="'+p.id+'">'+pic(p)+esc(p.name)+'</button></th>').join('')+'</tr></thead><tbody>'+specs.map(([k,f])=>'<tr><th>'+k+'</th>'+rows.map(p=>'<td>'+esc(f(p))+'</td>').join('')+'</tr>').join('')+'<tr><th>选择</th>'+rows.map(p=>'<td>'+choose(p)+buy(p)+'</td>').join('')+'</tr></tbody></table></div><p class="upgrade-note">'+equipment[cat][8]+'</p>','cm-modal');
}
function drawCompare(){
 const tray=$('#compareTray');
 tray.hidden=!compareIds.length||!['guide','compare'].includes(mode);
 document.body.classList.toggle('in-compare',!tray.hidden);
 tray.innerHTML='<div>'+compareIds.map(i=>'<button data-match="'+i+'" aria-label="移出'+esc(products[i].name)+'">'+pic(products[i])+'<span>'+esc(products[i].name)+'</span>'+icon('close',13)+'</button>').join('')+'</div><button id="unmatch">清空</button><button class="green" id="doCompare">'+(compareIds.length===1?'再选一款':'对比 '+compareIds.length+' 款')+'</button>';
}
const packSizes=['全部容量','5–15L','16–24L','25–30L','31–44L','45L 以上'];
function packBand(p){
 const n=Number(p.spec.match(/(\d+)\s*L/i)?.[1]);
 return n<=15?1:n<=24?2:n<=30?3:n<=44?4:5;
}
const packSlugs=['','5to15','16to24','25to30','31to44','45plus'];
const packChoice=[null,901,908,3,907,909];
const packPick=band=>products[packChoice[band]]||recommended(0);
const packAdvice=[
 '',
 '短途以轻便为先。越野跑背心和日用双肩包的固定方式不同，跑动多就试胸前软水壶和胸带。',
 '通勤和轻装快走兼用，带水杯、外套和路餐试装。想要网架通风，也可以试试同段的 Stratos 24。',
 '日常兼周末优先看背板通风，带上常用水杯，扣好腰带再试取放。冬天带保暖层可以试 30 L。',
 '冬季厚衣或住店过夜。先试压缩带收紧后是否晃动，按主仓容量比较，另加的扩展仓单独看。',
 '准备露营再考虑。先装齐睡袋、垫子、帐篷和食物，按实际重量试背，检查腰封是否会下滑。'
];
let selectedBrand='',packSize=0,gearTab=-1;
function gearHash(){
 const pack=cat===0&&packSize&&['guide','compare'].includes(mode);
 return '#'+mode+'-'+ids[cat]+(pack?'-'+packSlugs[packSize]:'');
}
function updateGearHash(){history.replaceState(null,'',gearHash())}
function gearFacets(items,visible){
 const brands=uniq(items.map(p=>brandEntry(p)[0])).sort((a,b)=>a.localeCompare(b,'zh-CN'));
 const note=['通勤兼一日先看 25–30L。容量按主仓分组，扩展量另标。','越野和半日短途。试穿半满的水袋背心，检查胸前晃动。','短途和轻装快走。装好当天饮水与外套后，要能放下应急用品。','日常兼一日山路。带水和外套试背，优先检查背板通风、腰带和背长。','冬季带厚衣或住店过夜。注意压缩带能否稳定半空的包。','多日负重。先定睡眠和露营装备体积，再带实重试背。'];
 return '<div class="pick-facets">'+(cat===0?'<div class="pack-bands">'+packSizes.map((v,i)=>'<button data-capacity="'+i+'" aria-pressed="'+(i===packSize)+'">'+v+'</button>').join('')+'</div><p>'+note[packSize]+'</p>':'')+
 '<div class="gear-row"><select id="byBrand" aria-label="按品牌筛选"><option value="">全部品牌</option>'+brands.map(n=>'<option '+(n===selectedBrand?'selected':'')+'>'+esc(n)+'</option>').join('')+'</select><b aria-live="polite">'+visible.length+' / '+items.length+' 款</b><button data-reset-gear>清除筛选</button></div></div>';
}
function showCategory(){
 if(gearTab!==cat){selectedBrand='';packSize=0;gearTab=cat}

 const band=cat===0?packSize:0;
 const cmp=mode==='compare',rec=band?packPick(band):recommended(cat),items=byCat[cat],min=items[0].price,inc=rec.price-min;
 const extra=band?packSizes[band]:cat===0?'轻装一日优先':inc>.005?'比本类最低价多 '+money(inc):'本类最低参考价';
 const unit=cat===1?'双杖按两根，单支链接购买两件。':cat===4?'按两双计算，一双穿一双备用。':cat===10?'只含毯子的型号需另外准备求救哨。':'下单核对款式、尺码和件数。';
 const advice=band?rec.con:equipment[cat][8];
 const heading='<button class="mode mobile-back" data-go="order">'+icon('left',14)+' 30 类购买顺序</button><div class="headline"><h2>'+names[cat]+'</h2><div class="switch"><button class="mode" data-go="lessons">使用教程</button><button data-go="'+(cmp?'guide':'compare')+'" class="mode">'+icon(cmp?'bag':'table',16)+(cmp?'看商品图':'看对比表')+'</button></div></div>'+
 '<div class="category-caption"><button data-go="order">第 '+rank(cat)+' 位　'+stages[stageOf(cat)]+' · '+scenarios[scene][1]+'</button>'+ownButton(cat)+'</div>'+
 '<div class="focus-card"><button class="focus-photo" data-detail="'+rec.id+'">'+pic(rec,0,false)+'</button><div><small>性价比推荐　/　'+extra+'</small><button class="focus-link" data-detail="'+rec.id+'">'+esc(rec.name)+'　'+money(rec.price)+(rec.basis==='预算估算'?'（估）':'')+'</button>'+stars(rec)+originPair(rec)+'<p>'+(band?packAdvice[band]:valueAdvice(cat))+'</p><p><b>'+(band?'试背留意':'何时升级')+'</b>　'+advice+'</p></div><div class="focus-actions">'+choose(rec)+buy(rec)+'</div></div>'+
 '<div class="unit">'+(cat===0?'按实际装载量选包，容量筛选按主仓计算。':equipment[cat][6])+' '+unit+' <button data-origin-cat="'+cat+'">查本类 '+items.length+' 款的品牌与产地 →</button></div>';
 const controls=whereNote(cat)+'<div class="catalog-controls"><div class="tabs">'+['全部 '+items.length+' 款',...levels].map((x,i)=>'<button data-tier="'+(i-1)+'" aria-pressed="'+(filter===i-1)+'" class="'+(filter===i-1?'active':'')+'">'+x+'</button>').join('')+'</div>'+
 '<select id="sortProducts" aria-label="排序">'+[['','按档位'],['asc','低价优先'],['desc','高价优先'],['value','推荐优先'],['stars','星级优先']].map(([id,t])=>'<option value="'+id+'" '+(sortKey===id?'selected':'')+'>'+t+'</option>').join('')+'</select></div>';
 const renderGroup=(arr,n)=>{
  if(!arr.length)return '';
  const title=n<0?'当前结果':levels[n];
  return cmp?table(arr,title):'<section class="tier-section">'+(n<0?'':'<h3><span>'+title+' · '+arr.length+' 款</span><small>'+money(arr[0].price)+' – '+money(arr.at(-1).price)+'</small></h3>')+'<div class="cards">'+arr.map(card).join('')+'</div></section>';
 };
 let visible=items.filter(p=>(filter===-1||p.level===filter)&&(!selectedBrand||brandEntry(p)[0]===selectedBrand)&&(!packSize||packBand(p)===packSize));
 let body='';
 if(sortKey){
  if(sortKey==='desc')visible.reverse();
  if(sortKey==='stars')visible.sort((a,b)=>score(b)-score(a)||a.price-b.price);
  if(sortKey==='value')visible.sort((a,b)=>Number(best(b))-Number(best(a))||a.price-b.price);
  body=renderGroup(visible,-1);
 }else body=levels.map((_,i)=>filter<0||filter===i?renderGroup(visible.filter(p=>p.level===i),i):'').join('');
 if(!visible.length)body='<div class="zero">当前条件没有匹配款。<button class="mode" data-reset-gear>重新查看全部型号</button></div>';
 root.innerHTML=heading+controls+gearFacets(items,visible)+body+'<div class="below">价格为参考。商品直达链接可能含其他规格，搜同款会按型号跳到京东搜索。只作购买参考，未逐款实测。</div>'+nextButton();
}
function draw(){
 const isLibrary=['notes','films'].includes(mode);
 const single=['origins','field','where','order','prepare','sources','supplies','notes','films'].includes(mode);
 $('#workspace').classList.toggle('single',single);
 document.body.dataset.view=mode;
 document.querySelectorAll('nav button').forEach(el=>el.classList.toggle('on',el.dataset.go===(isLibrary?'notes':mode)));
 $('#directory').hidden=!['order','supplies'].includes(mode);
 $('#goCat').value='';
 $('#phoneMenu').hidden=single;
 drawCompare();
 if(mode==='origins')return originView();
 if(mode==='field')return fieldGuide();
 if(mode==='where')return shopGuide();
 if(mode==='order')return order();
 if(mode==='supplies')return supplies();
 if(isLibrary)return library();
 if(mode==='prepare')return prepare();
 if(mode==='sources')return sources();
 aside();
 if(mode==='lessons')return learn();
 showCategory();
}
function supplies(){
 let n=0;
 root.innerHTML='<div class="headline"><h2>小件与补给</h2><button class="mode" data-go="order">回购买顺序</button></div><p>按当日路线选择。每项勾选只表示已准备，费用是独立估算，不计入选购总价。</p>'+
 '<div class="supply-index">'+prepGroups.map(([title],i)=>'<button data-jump="'+i+'">'+title+'</button>').join('')+'</div>'+
 prepGroups.map(([title,arr],index)=>'<section class="supplies" id="supply'+index+'"><h3>'+title+'</h3>'+arr.map(([t,why,term,cost])=>{
 const k=n++;
 return '<div class="supply-row"><label><input type="checkbox" data-prepared="'+k+'" '+(extras.includes(k)?'checked':'')+'><span><b>'+t+'</b><small>'+why+'</small></span></label><div><b>'+(/^[0-9]/.test(cost)?'¥':'')+cost+'</b>'+(!['自备','暂缓'].includes(cost)?ext('https://search.jd.com/Search?keyword='+encodeURIComponent(term),'搜用品'):'')+'</div></div>';
 }).join('')+'</section>').join('')+'<button class="next" data-go="prepare">去出发检查 →</button>';
}
function prepare(){
 root.innerHTML='<div class="headline"><h2>出发检查</h2><button class="mode" id="refresh">重置检查</button></div><p>轻装往返，先看天气和下山时间。预计有冰雪、高海拔或过夜时需要重新规划。</p><div class="progress"><progress max="'+checklist.length+'" value="'+checks.length+'"></progress><b>'+checks.length+' / '+checklist.length+'</b></div><div class="checkgrid">'+checklist.map(([t,k,v],i)=>'<label><input type="checkbox" data-check="'+i+'" '+(checks.includes(i)?'checked':'')+'><div><small>'+k+'</small><b>'+t+'</b><p>'+v+'</p></div></label>').join('')+'</div>';
}
function sources(){
 const caption=['通化市应急管理局 ｜ 山野出行安全','REI ｜ 徒步必需品','REI ｜ 寒冷天气徒步','REI ｜ 背长与背包调节','REI ｜ 登山杖调节','REI ｜ 初次徒步与带水量','北京市政府 ｜ 防晒指南','市场监管部门 ｜ 充电宝选购提示','REI ｜ 一日徒步清单','REI ｜ 冷天徒步','市场监管总局 ｜ 移动电源 3C'];
 root.innerHTML='<h2>资料与选购说明</h2><div class="notes"><p>省钱实用档重视基本功能，均衡档兼顾耐用性和使用频率，进阶档满足特定需求。三档按同类商品比较，价格会随活动变化，价格高不保证更合身。</p><p>参考价分为公开标价、平台参考、历史参考和规划估算。估算不是实时报价。产品页可能包含多个款式或第三方店铺，请核对商品、规格、数量及退换条件。选购建议来自公开资料和使用场景分析，未经本站实测。</p><p>共 30 类，背包每档 18 款，其他每档 10 款。轻装场景推荐优先考虑合身、功能、使用频率和同类差价。消费品与个人用品另列。无返佣链接。点商品照片可以查看大图和来源。</p>'+Object.values({...resources,...learnPlus}).map((s,i)=>ext(s,caption[i])).join('')+'</div>';
}
function dialog(title,html,cls=''){
 modal.className=cls;modal.innerHTML='<div class="dialoghead"><h2>'+title+'</h2><button data-close aria-label="关闭">'+icon('close',24)+'</button></div>'+html;
 if(!modal.open)modal.showModal();modal.scrollTop=0;
}

function detail(i,n=0){
 const p=products[i],len=p.pics.length;
 slide=n;
 const back=originModal?'<button class="back-dialog" data-back>'+icon('left',16)+'返回'+({search:'搜索',basket:'清单',compare:'对比'})[originModal]+'</button>':'';
 dialog(esc(p.name),back+'<div class="photo" data-id="'+i+'">'+pic(p,n,false)+(len>1?'<button data-photo="'+i+'-'+((n+len-1)%len)+'" aria-label="上一张">'+icon('left')+'</button><button data-photo="'+i+'-'+((n+1)%len)+'" aria-label="下一张">'+icon('right')+'</button><small>'+(n+1)+' / '+len+'</small>':'')+'</div>'+
 '<div class="desc"><small>'+one(p)+'　'+tier(p)+'　'+esc(p.spec)+'</small>'+stars(p)+'<div class="price">'+money(p.price)+' <em>'+p.basis+'　'+delta(p)+'</em></div>'+pros(p)+originEvidence(p)+detailSpecs(p)+'<div class="line">'+choose(p)+ownButton(p.cat)+buy(p)+'</div>'+
 '<div class="footnote">'+(p.src?ext(p.src,'参考资料'):'')+(!includesSearch(p)?ext(p.url,'商品页'):'')+'<p>'+(len?'部分图片为同系列或其他配色。':'展示品类示意图，点参考资料看实物。')+'请核对规格、数量与到手价。</p></div>'+
 '<button class="next" data-open-cat="'+p.cat+'">看'+one(p)+'全部 '+byCat[p.cat].length+' 款和升级建议 →</button></div>'+tutorial(p.cat,p.id),'details');
}
function resultList(list,basketView=false){
 return list.map(p=>'<div class="item"><button class="compact" data-detail="'+p.id+'">'+pic(p)+'<span>'+esc(p.name)+'<small>'+one(p)+'　'+esc(p.spec)+'</small>'+stars(p)+(basketView?originPair(p):'')+'</span></button>'+ext(p.url,money(p.price),'buy')+(basketView?'<button class="remove" data-remove="'+p.id+'" aria-label="移出'+esc(p.name)+'">'+icon('close')+'</button>':choose(p))+'</div>').join('');
}
function finder(){
 originModal='search';
 dialog('搜索全部装备','<input id="search" type="search" autocomplete="off" aria-label="商品关键词" placeholder="试试 25L、头灯、水泡贴、徒步鞋…"><div id="matches"></div>');
 const inp=$('#search');inp.value=query;
 inp.oninput=()=>{
  query=inp.value;
  const norm=v=>v.normalize('NFKC').toLowerCase().replaceAll(' ','');
  const v=norm(query.trim());
  const a=v?products.filter(p=>norm(p.name+p.spec+(p.ref||'')+one(p)+tier(p)+equipment[p.cat][9]+searchOrigin(p)).includes(v)):scenarios[scene][3].flat().map(c=>recommended(c));
  const prep=v?prepGroups.map(([,r],i)=>[r.filter(x=>norm(x.join(' ')).includes(v)),i]).filter(([r])=>r.length):[];
  $('#matches').innerHTML='<p>'+(v?'找到 '+a.length+' 款商品':'按购买顺序看各类推荐')+'</p>'+prep.map(([r,i])=>'<button class="mode" data-supplygo="'+i+'">小件与补给 · '+r.map(x=>x[0]).join('、')+' →</button>').join('')+resultList(a);
 };
 inp.oninput();inp.focus();
}
function basket(){
 originModal='basket';
 const list=cart.map(i=>products[i]).sort((a,b)=>rank(a.cat)-rank(b.cat));
 const missing=orderItems(0).filter(i=>!cart.includes(i));
 dialog('我的装备清单','<div class="tot"><span>'+cart.length+' 个待购品类</span><b>'+money(sum(cart))+'</b></div><p>'+scenarios[scene][1]+' · '+plans[strategy]+'。每类保留一款。已标记的已有物品、消耗品和路餐不计入合计。</p>'+
 '<div class="presets"><button data-fill="0" '+(missing.length?'':'disabled')+'>'+(missing.length?'补齐第一批 +'+money(sum(missing)):'第一批已齐')+'</button><button data-go="order">调整场景和策略</button></div>'+
 stages.map((t,k)=>{const a=list.filter(p=>stageOf(p.cat)===k);return !a.length?'':'<h3 class="cart-stage">'+t+' <small>'+money(sum(a.map(p=>p.id)))+'</small></h3>'+resultList(a,true)}).join('')+
 (owned.length?'<p>已有 '+owned.length+' 类，点按可恢复待选。</p><div class="owned-list">'+owned.map(c=>'<button data-own="'+c+'">'+names[c]+' ×</button>').join('')+'</div>':'')+
 (cart.length?'<div class="line"><button class="mode" id="clear">清空待购</button><button id="download" class="green">导出清单 CSV</button></div>':'<p>先选品类或补齐第一批。清单只保存在本机。</p>'));
}
function csv(){
 const lines=[['顺序','购买阶段','品类','商品','规格','参考价（元）','定价说明','购买入口','地址','品牌','品牌起源地','制造地','制造地资料类型','说明','品牌来源','制造来源一','制造来源二'],...cart.map(i=>products[i]).sort((a,b)=>rank(a.cat)-rank(b.cat)).map(p=>[rank(p.cat),stages[stageOf(p.cat)],one(p),p.name,p.spec,p.price,p.basis,includesSearch(p)?'按型号搜索':'商品直达',p.url,brandEntry(p)[0],originText(p),madeText(p),sourceLabel(p),makeEntry(p)?.[2]||labelAdvice(p.cat),brandEntry(p)[2],makeEntry(p)?.[3][0]||'',makeEntry(p)?.[3][1]||'']),['合计','','','','',sum(cart)]];
 const blob=new Blob(['\uFEFF'+lines.map(row=>row.map(x=>'"'+String(x).replaceAll('"','""')+'"').join(',')).join('\r\n')],{type:'text/csv;charset=utf-8'});
 const a=document.createElement('a');a.download='我的徒步装备.csv';a.href=URL.createObjectURL(blob);a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000);
}
function openCategory(n){
 selectedBrand='';packSize=0;
 if(cat!==n)compareIds=[];
 cat=n;filter=-1;sortKey='';
 if(!['guide','lessons','compare'].includes(mode))mode='guide';
 move();
}
function move(push=true,originFilter='all'){
 if(modal.open)modal.close();
 if(push)history.pushState(null,'',mode==='origins'?'#origins-'+originFilter:mode==='field'?'#field-'+(chapters[chapter]?.[0]||'all'):gearHash());
 draw();
 $(mode==='order'?'#directory':'#workspace').scrollIntoView({block:'start'});
 if(innerWidth>850){
  const side=$('#side'),n=$('#side .active');
  if(n&&n.offsetParent&&n.offsetTop>side.clientHeight-40)side.scrollTop=n.offsetTop-side.clientHeight/2;
 }
}
function fromHash(){
 selectedBrand='';packSize=0;
 const route=location.hash.slice(1).split('-');
 mode=['origins','where','field','guide','compare','sources','prepare','lessons','notes','films','order','supplies'].includes(route[0])?route[0]:'order';
 cat=route[1]==='extras'&&Number(route[2])>=8&&Number(route[2])<=19?Number(route[2]):Math.max(0,ids.indexOf(route[1]));
 if(route[1]==='packs'&&['guide','compare'].includes(mode)){gearTab=cat;packSize=Math.max(0,packSlugs.indexOf(route[2]))}
 if(mode==='field')chapter=chapters.findIndex(c=>c[0]===route[1]);
 if(route[1]==='extras'&&route.length===2&&mode==='guide')mode='order';
 filter=-1;phase=-1;sortKey='';compareIds=[];
 if(location.hash)move(false);else{draw();window.scrollTo(0,0)}
}
function jumpTo(id){document.getElementById(id)?.scrollIntoView({block:'start'})}
document.addEventListener('click',e=>{
 const b=e.target.closest('button');
 if(!b){if(e.target===modal){const r=modal.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)modal.close()}return}
 const d=b.dataset;
 if(d.whereProduct!=null){cat=products[+d.whereProduct].cat;compareIds=[];marketChoice=+d.whereProduct;mode='where';move()}
 else if(d.club!=null){mode='field';chapter=+d.club;move()}
 else if(d.sourcing!=null){marketChoice=null;cat=+d.sourcing;compareIds=[];mode='where';move()}
 else if(d.lesson!=null){mode='lessons';openCategory(+d.lesson)}
 else if(d.originCat!=null){mode='origins';cat=+d.originCat;move(true,ids[cat])}
 else if(d.go){marketChoice=null;mode=d.go;if(mode==='field')chapter=-1;if(mode==='order')phase=-1;move()}
 else if(d.cat!=null)openCategory(+d.cat);
 else if(d.openCat!=null){mode='guide';openCategory(+d.openCat)}
 else if(d.capacity!=null){packSize=+d.capacity;selectedBrand='';updateGearHash();draw();$('.catalog-controls').scrollIntoView({block:'start'})}
 else if(d.resetGear!=null){packSize=0;filter=-1;selectedBrand='';sortKey='';updateGearHash();draw()}
 else if(d.tier!=null){filter=+d.tier;draw();$('.catalog-controls').scrollIntoView({block:'start'})}
 else if(d.detail!=null){if(!modal.open)originModal='';detail(+d.detail)}
 else if(d.photo)detail(...d.photo.split('-').map(Number));
 else if(d.back!=null)({search:finder,basket,compare:showCompare})[originModal]?.();
 else if(d.close!=null)modal.close();
 else if(d.pick!=null)toggle(+d.pick);
 else if(d.own!=null){setOwn(+d.own);if(modal.open&&originModal==='basket'&&!modal.classList.contains('details'))basket()}
 else if(d.remove!=null){toggle(+d.remove);basket()}
 else if(d.fill!=null){
  const a=orderItems(+d.fill).filter(i=>!cart.includes(i));cart.push(...a);sync();basket();
 }
 else if(d.strategy!=null){strategy=+d.strategy;save('strategy',[strategy]);draw()}
 else if(d.cart!=null)basket();
 else if(d.phase!=null){phase=+d.phase;draw()}
 else if(d.layout!=null){layout=layout==='tiles'?'table':'tiles';draw()}
 else if(d.scene!=null){scene=+d.scene;save('weather',[scene]);phase=-1;draw()}
 else if(d.match!=null){
  const n=+d.match;
  if(compareIds.includes(n))compareIds=compareIds.filter(i=>i!==n);
  else if(compareIds.length===3){notify('最多选 3 款，请先移出一款');return}
  else compareIds.push(n);
  draw();
 }
 else if(d.supplygo!=null){mode='supplies';move();jumpTo('supply'+d.supplygo)}
 else if(d.jump!=null)jumpTo('supply'+d.jump);
 else if(b.id==='unmatch'){compareIds=[];draw()}
 else if(b.id==='doCompare'){if(compareIds.length>=2)showCompare();else notify('再选一款，点商品左上角「＋ 对比」')}
 else if(b.id==='basket')basket();
 else if(b.id==='finder')finder();
 else if(b.id==='download')csv();
 else if(b.id==='clear'&&confirm('清空已选装备？')){cart=[];sync();basket()}
 else if(b.id==='refresh'&&confirm('重新开始检查？')){checks=[];save('checks',checks);prepare()}
});
document.addEventListener('change',e=>{
 const b=e.target;
 if(b.id==='byBrand'){selectedBrand=b.value;draw();return}
 if(b.id==='sortProducts'){sortKey=b.value;draw();return}
 if(['goCat','phoneCat'].includes(b.id)){if(b.value!=='')openCategory(+b.value);return}
 if(b.dataset.prepared!=null){const i=+b.dataset.prepared;extras=b.checked?[...extras,i]:extras.filter(n=>n!==i);save('ready',extras);return}
 const i=b.dataset.check;if(i===undefined)return;
 checks=b.checked?[...checks,+i]:checks.filter(n=>n!==+i);save('checks',checks);$('progress').value=checks.length;$('.progress b').textContent=checks.length+' / '+checklist.length;
});
modal.addEventListener('keydown',e=>{
 if(!modal.querySelector('[data-photo]'))return;
 if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
  const buttons=modal.querySelectorAll('[data-photo]');buttons[e.key==='ArrowLeft'?0:1].click();
 }
});
window.addEventListener('popstate',()=>{if(modal.open)modal.close();fromHash()});
$('#finder').innerHTML=icon('search',22);
$('#goCat').innerHTML='<option value="">全部品类 · 快速跳转</option>'+categoryGroups.map(([t,cats])=>'<optgroup label="'+t+'">'+cats.map(c=>'<option value="'+c+'">'+names[c]+'</option>').join('')+'</optgroup>').join('');
mark();fromHash();
