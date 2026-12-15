'use strict';
const el = s => document.querySelector(s);
const sheet = el('#sheet');
const grades = ['全部难度','平地漫步','轻松登高','山地进阶','长线挑战'];
const about = ['','公园、湖岸或村巷，方便随时折返','短坡和石阶为主，可分段休息','连续爬升、长距离或高处栈道，先看撤退点','需山路经验、充足日照和稳定干燥天气'];
const regions = ['上海','江苏','浙江','安徽','江西'];
const dayLabels = ['全部天数','1 天往返','2 天 1 晚','3 天 2 晚'];
const captions = [
 '顺游 · 朱家角','徐汇滨江','共青森林公园','崇明东滩','盘门景区','无锡蠡湖','南京玄武湖','西溪湿地','嘉兴南湖','宁波东钱湖','黟县宏村','松江佘山','苏州天平山','常熟虞山','南京栖霞山','锡惠与古镇','杭州九溪','莫干山','临海古城墙','香炉峰旧影 / 大禹陵','休宁齐云山','南通狼山','灵岩山与木渎','苏州穹窿山','南京紫金山','龙井村一带','亭溪岭古道','顺游 · 余姚龙泉山','顺游 · 仓桥直街','顺游 · 新昌大佛寺','雁荡山峰林','顺游 · 衣裳街','徽杭古道','北高峰','苏州太湖岸边','浦口老山山麓','顺游 · 宁波老外滩','宁海前童','龙门古镇','渔梁坝与古城','陆家嘴远景','南山与西津渡','仙居神仙居','诸暨五泄','桐庐城区','宣城敬亭山','婺源篁岭','杭州宝石山','天马山护珠塔','吴淞炮台湾','临港滴水湖','世博文化公园','长风公园','顺游 · 金泽古镇','顺游 · 奉贤博物馆','浦江郊野公园'
];
const altLabel = {19:'周边 · 大禹陵',22:'顺游 · 木渎',27:'梁弄大糕',36:'顺游 · 天一阁',41:'顺游 · 西津渡'};
const videoNames = {17:'莫干山概览',19:'香炉峰山顶',23:'上真观航拍',24:'紫金山天文台',26:'横溪周边',27:'燕窝古道另一走法',29:'十九峰与大佛寺',35:'老山山脚',36:'九峰山周边车行',37:'前童古镇活动'};
const markers = {48:'小山练杖',51:'先查预约',54:'红杉季',0:'先预约',3:'观鸟季',11:'新手试走',13:'务必早到',16:'溪谷慢行',22:'晴天走',24:'索道检修',25:'冬茶园',32:'无冰再走',33:'只走前段',42:'先核索道'};
const attr = s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const external=(u,t,cls='')=>'<a class="'+cls+'" href="'+attr(u)+'" rel="noopener noreferrer" target="_blank">'+attr(t)+' ↗</a>';
const unique=values=>[...new Set(values)];
const choices=(name,values,chosen)=>values.map((v,i)=>'<button data-'+name+'="'+i+'" aria-pressed="'+(chosen===i)+'">'+(name==='grade'&&i?'<i>L'+i+'</i>':'')+v+'</button>').join('');
const groups=trips.map(([title,ids,town,season,plan],i)=>{
  const stops=unique(ids).map(id=>walks[id]);
  return {title,id:walks.length+i,stops,dayWalks:ids.map(id=>walks[id]),end:walks[ids.at(-1)],days:plan.length,season,plan,
    city:stops[0].city.split(' ')[0]+' '+town,grade:Math.max(...stops.map(s=>s.grade))};
});
const all=walks.concat(groups);
function parts(item){return item.stops||[item]}
function out(item){return parts(item)[0]}
function home(item){return item.end||item}
function picture(item){
  const focus=[11,15,22,47,7,26,19,2,12,22,6,7,33,26,19,42,10,39];
  return focus[item.id-walks.length]??out(item).id;
}
function heroIndex(i){return [1,6,16,17,20,23,25,30,35].includes(i)?1:0}
const cap=(i,j)=>j===1&&altLabel[i]?altLabel[i]:captions[i];
function photo(i,j=heroIndex(i),lazy=true){
  return '<img src="scenes/'+i+'-'+j+'.jpg" decoding="async" '+(lazy?'loading="lazy"':'')+' alt="'+attr(cap(i,j))+'">';
}
function map(s,keyword){
 const city=s.city.split(' ')[0]==='上海'?'上海':s.city.split(' ')[1];
 return 'https://uri.amap.com/search?keyword='+encodeURIComponent(keyword)+'&city='+encodeURIComponent(city)+'&callnative=0';
}
function total(s,back=false){
 let [num,lo,hi]=s.transfer;
 if(back){
   const override={4:[20,40],5:[25,50],13:[35,60],16:[55,90],22:[60,90],23:[55,85],25:[60,90],28:[65,90],32:[15,30],33:[60,90],35:[50,75],42:[50,85]};
   if(override[s.id])[lo,hi]=override[s.id];
 }
 if(num<0)return [lo,hi];
 const [,trainMin,trainMax]=railLegs[num];
 return [lo+trainMin+70,hi+trainMax+95];
}
const clock = m=>m<60?m+'分':Math.floor(m/60)+'小时'+(m%60?m%60+'分':'');
const duration = ([min,max])=>clock(Math.floor(min/5)*5)+'–'+clock(Math.ceil(max/5)*5);
const transit = item=>duration(total(out(item)));
function wholeDay(item){
 const there=total(item), back=total(item,true), walk=item.hours.split('–').map(Number);
 return duration(there.map((m,i)=>m+back[i]+(walk[i]||walk[0])*60));
}
function returnTime(item){
 // The three-day Wuyuan itinerary ends in town instead of at the cable car.
 if(item.id===75)return [70+175+30,95+220+45];
 return total(home(item),true);
}
function peakTravel(item){
 const edge=Math.max(total(out(item))[1],returnTime(item)[1]);
 return item.id===63?Math.max(135,edge):edge;
}
function range(item,key){
 const sum=parts(item).reduce(([a,b],s)=>{
  let [x,y]=s[key].split('–').map(Number);
  return [a+x,b+(y||x)];
 },[0,0]);
 return sum[0]===sum[1]?String(sum[0]):sum.map(n=>+n.toFixed(1)).join('–');
}
function distance(item){return range(item,'km')+' km'}
function walking(item){return range(item,'hours')+' 小时'}
const winterPicks=[0,3,7,11,16,18,22,25,27,28,31,39,47,48,49,51,54,55,56,57,58,60,63,64,67,71,73];
const state={winter:false,days:0,grade:0,province:'',city:'',ride:0,query:'',star:false,table:false};
let favorites=[];
try {const a=JSON.parse(localStorage.getItem('dayhike.routes'));if(Array.isArray(a))favorites=a.filter(i=>all[i])}catch{}
function favorite(item){
 const chosen=favorites.includes(item.id);
 return '<button data-save="'+item.id+'" class="bookmark" aria-label="'+(chosen?'取消收藏':'收藏')+item.title+'" aria-pressed="'+chosen+'"><svg width="20" height="20" viewBox="0 0 24 24" fill="'+(chosen?'currentColor':'none')+'" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" aria-hidden="true"><path d="M6 3h12v18l-6-4-6 4z"/></svg></button>';
}
function video(s,short=false){
 return external(s.film,'▷ '+(short?'看视频':(s.film.includes('douyin')?'抖音':'B 站')+' · '+(videoNames[s.id]||s.title.split(' · ')[0])),'watchfilm');
}
function card(s){
 let img=picture(s),j=heroIndex(img),combo=!!s.stops;
 return '<article class="walk"><div class="land"><button data-open="'+s.id+'" aria-label="查看 '+s.title+'">'+photo(img,j)+'</button>'+
 '<span class="badge">'+dayLabels[s.days]+(combo?' · 组合':'')+'</span>'+favorite(s)+'<small>'+cap(img,j)+'</small></div>'+
 '<div class="walkbody"><div class="loc">'+s.city.replace(' ',' / ')+(markers[s.id]?'<em>'+markers[s.id]+'</em>':'')+'</div>'+
 '<h4><button data-open="'+s.id+'">'+s.title+'</button></h4>'+
 '<p class="numbers">'+(combo?'合计约 ':'约 ')+distance(s)+'<span></span>'+walking(s)+'</p>'+
 '<p class="travel">上海出发 <b>'+transit(s)+'</b> / 单程</p>'+
 (s.days===1?'<p class="travel">往返＋徒步 <b>'+wholeDay(s)+'</b></p>':'')+
 '<p class="view">'+s.season+'</p><div class="cardfoot">'+video(walks[img],true)+'<button data-open="'+s.id+'">行程与吃逛　→</button></div></div></article>';
}
function compare(arr){
 return '<div class="chart"><table><thead><tr><th>市区 / 行程</th><th>天数</th><th>单程估算</th><th>步行里程</th><th>徒步时间</th><th>顺路逛</th></tr></thead><tbody>'+arr.map(s=>'<tr><td><small>'+s.city+'</small><button data-open="'+s.id+'">'+s.title+' ↗</button></td><td>'+s.days+' 天</td><td>'+transit(s)+'</td><td>'+distance(s)+'</td><td>'+walking(s)+'</td><td>'+out(s).visit+'</td></tr>').join('')+'</tbody></table></div>';
}
const cities=p=>unique(walks.filter(s=>!p||s.city.startsWith(p)).map(s=>s.city.split(' ')[1]));
function select(id,list,label){
 el('#'+id).innerHTML='<option value="">'+label+'</option>'+list.map(s=>'<option>'+s+'</option>').join('');
 el('#'+id).value=state[id];
}
function sync(){
 const p=new URLSearchParams();
 for(let [k,v] of Object.entries(state))if(v)p.set(k,v===true?'1':v);
 history.replaceState(null,'',location.pathname+location.search+(p.size?'#'+p:''));
}
function render(){
 const subset=all.filter(s=>
  (!state.winter||winterPicks.includes(s.id))&&(!state.star||favorites.includes(s.id))&&(!state.days||s.days===state.days)&&
  (!state.grade||s.grade===state.grade)&&s.city.startsWith(state.province)&&
  (!state.city||parts(s).some(a=>a.city.endsWith(state.city)))&&
  (!state.ride||peakTravel(s)<=state.ride)&&
  (!state.query||[s.title,s.city,s.season,...parts(s).map(a=>[a.title,a.city,a.eat,a.visit,a.shop,...a.path].join(' '))].join(' ').includes(state.query.trim())));
 el('#winter').setAttribute('aria-pressed',state.winter);
 el('#days').innerHTML=choices('days',dayLabels,state.days);
 el('#levels').innerHTML=choices('grade',grades,state.grade);
 select('province',regions,'全部地区');select('city',cities(state.province),'全部市区');
 el('#ride').value=state.ride;
 el('#query').value=state.query;
 el('#saved').textContent=(state.star?'全部路线':'我的收藏')+' '+favorites.length;
 el('#saved').setAttribute('aria-pressed',state.star);
 el('#tableMode').textContent=state.table?'看图卡':'对比表';
 el('#tableMode').setAttribute('aria-pressed',state.table);
 const n=subset.filter(s=>!s.stops).length;
 el('#quantity').textContent=n+' 条路线 · '+(subset.length-n)+' 套组合';
 el('#content').innerHTML=[1,2,3,4].map(g=>{
  let byGrade=subset.filter(s=>s.grade===g);
  if(!byGrade.length)return '';
  return '<section class="batch g'+g+'"><div class="groupHeading"><h2><i>L'+g+'</i>'+grades[g]+'</h2><span>'+about[g]+'</span></div>'+
   regions.map(p=>{
    let rows=byGrade.filter(s=>s.city.startsWith(p));
    if(!rows.length)return '';
    const placeOrder=unique(rows.map(s=>s.city));
    rows.sort((a,b)=>placeOrder.indexOf(a.city)-placeOrder.indexOf(b.city)||a.days-b.days);
    return '<section class="area"><h3>'+p+' <small>'+rows.length+'</small></h3>'+
     (state.table?compare(rows):'<div class="walks">'+rows.map(card).join('')+'</div>')+'</section>';
   }).join('')+'</section>';
 }).join('')||'<div class="empty"><h2>'+(state.star&&!favorites.length?'还没有收藏的路线':'没有符合条件的行程')+'</h2><p>可缩小搜索词或放宽交通时间。</p><button class="green" data-reset>查看全部</button></div>';
}
function stayPlan(s){
 if(s.plan)return s.plan;
 if(s.days===1)return ['从人民广场出发，'+s.local+'。','走 '+walking(s)+'左右。'+s.stay+'。'];
 if(s.id===32)return [
 '乘早班车到绩溪北，转车上山。住'+s.stay+'。',
 '尽早从安徽入口起步。永来村出口提前约车回绩溪县城，跨省山路另留 1.5–2.5 小时，住县城。',
 '上午去绩溪博物馆或老街，午餐后从绩溪北返沪，别把穿越压在赶车当天。'];
 return ['从上海到'+railLegs[s.transfer[0]][0]+'站。住'+s.stay+'。','早起走主线约 '+walking(s)+'，按返程时长选回沪车次。'];
}
function rail(s){
 let [k,l,h]=s.transfer;
 if(k<0)return s.local;
 let [stop,a,b,url]=railLegs[k];
 return '<div class="transit"><div>到虹桥＋候车<b>70–95 分</b></div><div>虹桥 → '+stop+'<b>'+a+'–'+b+' 分</b></div><div>当地接驳<b>'+l+'–'+h+' 分</b></div></div><div class="links">'+s.local+external(url,'车程参考')+'</div>';
}
function images(s){
 return '<div class="gallery">'+photoCredits[s.id].map(([title,page,lic,url,author],j)=>
 '<figure><a href="'+attr(page)+'" target="_blank" rel="noopener noreferrer">'+photo(s.id,j,false)+'</a><figcaption>'+cap(s.id,j)+' · '+external(page,author||title)+' '+(url?external(url,lic):'公有领域')+'</figcaption></figure>').join('')+'</div>';
}
const sideTrips = {
 0: "从放生桥走到北大街，看水巷里的摇橹船和临河茶馆，傍晚桥灯亮起再走回码头",
 1: "西岸的工业遗存改成了沿江商区，适合在旧厂房和江景之间找咖啡店歇脚",
 2: "大学路小店密集，适合看独立书店、文创和咖啡馆，周末步行街活动先查日期",
 3: "在崇明岛东端看看鱼塘和湿地村落，先查村内开放项目与返程车次",
 4: "从阊门方向沿河慢走，看老桥和白墙民居，想拍倒影可以等到亮灯",
 5: "清名桥两岸是运河人家和老窑厂，入夜看石桥、游船和河边灯光",
 6: "狮子桥一带适合找南京小吃，把鸭血粉丝和盐水鸭分开两站尝",
 7: "从河渚塔附近沿水走，看看西溪水乡的老店和手工艺，顺路尝一份糕点",
 8: "月河沿窄河道分布着石桥和老宅，晚饭后逛酱园和花鸟店",
 9: "韩岭沿东钱湖有石桥、水街和老屋，适合在湖边喝茶等傍晚",
 10: "卢村的木雕楼看梁柱、隔扇与窗棂，建议留时间对照讲解找雕刻细节",
 11: "临水建筑像沉入水中，进展馆能顺着考古遗存看上海早期聚落，先查预约",
 12: "沿山塘街逛木渎园林，可选严家花园看宅园布局，入园另查票务",
 13: "方塔街连接常熟老城商铺，顺路到方塔园看宋塔与池塘倒影",
 14: "馆内可选历史馆看江苏文物，或到民国馆看复原街景，提前实名预约",
 15: "惠山古镇沿河能看祠堂群和泥人铺，时间充足再把寄畅园排进去",
 16: "龙井馆区依山看茶园与茶文化展，先确认开放日和具体馆区",
 17: "庾村广场以旧车站和民国风建筑为背景，适合喝咖啡、逛文创小店",
 18: "紫阳街串起古井和老铺，边走边尝海苔饼，傍晚到兴善门看城墙",
 19: "仓桥直街沿河看石桥、台门和乌篷船，晚饭前可一路走到府山附近",
 20: "从齐云小镇沿横江散步，看登封桥与对岸山影，找茶馆等接驳",
 21: "濠河环绕南通老城，选博物苑一带沿水散步，天黑后看桥与塔的倒影",
 22: "山脚转入木渎沿河街巷，虹饮山房一带适合看江南园林与老宅",
 23: "藏书镇适合下山吃一顿羊肉，白切、羊汤和面可以分着点",
 24: "科巷靠近大行宫，适合找熟食摊和糕点铺，路过排队长的店可换下一家",
 25: "梅家坞沿山坡布满茶园，在村里喝茶吃农家菜，别踩进采茶区",
 26: "南塘老街沿水看宁波传统建筑，试油赞子和汤圆，留点时间逛老字号",
 27: "阳明古镇可从通济桥走到舜江楼，看姚江两岸的老城与夜景",
 28: "书圣故里看题扇桥、墨池和墙面书法，在水巷里找绍兴老台门",
 29: "大佛寺依山建殿，主看石窟造像和山谷寺院，另留半天更从容",
 30: "响岭头是雁荡山食宿集中的地方，先吃麦饼，再按开放情况看灵峰夜景",
 31: "衣裳街沿河看老式商号和廊檐，找一家湖州馄饨或糕点铺",
 32: "绩溪博物馆可看徽商、徽菜与传统工艺，建筑的庭院和屋顶也值得慢看",
 33: "青芝坞沿溪有小餐馆和茶室，靠近植物园，适合坐下来休息",
 34: "陆巷看明清宅院、牌坊和太湖边的果园，果子成熟时再买当季土产",
 35: "浦口老站一带保留近代铁路风貌，先查片区开放信息，只在允许区域参观",
 36: "老外滩从三江口看桥与沿岸近代建筑，傍晚适合在江边找餐厅",
 37: "前童古镇的水渠穿过民居和院落，边走看卵石街巷，试前童三宝",
 38: "龙门古镇看孙氏宗祠和鹅卵石巷道，岔路多，进村先看导览图",
 39: "斗山街有徽州砖雕门楼和长石板路，比主街安静，适合白天慢逛",
 40: "陆家嘴商圈可用来避雨、用餐和购物，出商场再到滨江看外滩",
 41: "沿西津渡石阶看昭关石塔和老渡口遗迹，顺路尝锅盖面",
 42: "皤滩曾是水陆商埠，沿龙形古街看旧商号与民宅，留意无骨花灯",
 43: "沿浣江看江南园林和西施文化展馆，傍晚可在江边散步",
 44: "沿富春江看两岸山色与城市天际线，适合等车前再走一小段平路",
 45: "谢朓楼在宣城老城，围绕诗人和地方文脉慢逛，入楼先查开放时间",
 46: "天街从徽派民居之间穿过，看晒匾、门楼和彩色山村，晒秋布景随季节变化",
 47: "北山街一侧是西湖，一侧有老别墅和梧桐，适合从断桥方向缓步看建筑",
 48: "佘山镇上找家常菜和点心，时间足再转到月湖一带看水岸与雕塑",
 49: "宝山滨江一带适合坐看长江船只和邮轮码头，临水风大时缩短停留",
 50: "上海天文馆可选家园、宇宙等展区，参观需先查票，不宜压到闭馆前",
 51: "世博源改造自世博轴，可在阳光谷下看建筑，雨天适合吃饭和休息",
 52: "沿莫干山路走进旧厂房改造的画廊与工作室，注意各店开门时间不同",
 53: "金泽以古桥密集见长，从普济桥一带沿水看不同年代的桥孔与石栏",
 54: "奉贤博物馆看南上海地方史和临展，馆外可看金海湖，先查闭馆日",
 55: "商场适合作为浦江镇行程的室内收尾，吃顿饭、补给，再转地铁返程"
};
function waypoint(s){
 let key=s.city+' '+s.title.split(' · ')[0];
 let track=s.links.find(a=>a[1].includes('2bulu.com'));
 return '<section class="point"><h3>'+s.title+'</h3>'+images(s)+'<div class="walkrow">约 '+s.km+' km 　/　 '+s.hours+' 小时</div><div class="steps">'+s.path.map(t=>'<span>'+t+'</span>').join('')+'</div>'+
 '<p class="caution">'+s.note+'</p><div class="links">'+external(map(s,s.path[0]),'高德看起点')+video(s)+(track?external(track[1],'两步路参考'):'')+
 external('https://www.douyin.com/search/'+encodeURIComponent(key+' 徒步 冬天')+'?type=video','搜更多视频')+external('https://www.xiaohongshu.com/search_result?keyword='+encodeURIComponent(key+' 12月 徒步'),'小红书搜近况')+'</div>'+
 '<div class="around"><div><b>吃</b>'+external(map(s,s.eat.split('、')[0]),s.eat)+'</div><div><b>逛</b>'+external(map(s,s.visit),s.visit)+'</div><div><b>带</b>'+s.shop+'</div></div>'+
 '<p class="localnote"><b>顺路去'+s.visit+'</b>　'+sideTrips[s.id]+'。</p>'+
 '<details class="refs"><summary>路线资料与当地玩法</summary>'+
 [...s.links,...(s.more?[s.more]:[])].map(([title,u])=>external(u,title)).join('')+'</details></section>';
}
const guidance='<div class="links"><a href="https://www.weather.com.cn/textFC/hd.shtml" target="_blank" rel="noopener">华东天气 ↗</a><a href="https://www.12306.cn/index/" target="_blank" rel="noopener">12306 ↗</a><a href="./#lessons-extras-8">离线地图</a><a href="./#prepare-packs">行前清单</a></div>';
function show(title,html){
 sheet.innerHTML='<div class="dialoghead"><h2 id="sheetTitle">'+title+'</h2><button data-close aria-label="关闭">×</button></div>'+html;
 if(!sheet.open)sheet.showModal();
 sheet.scrollTop=0;
}
function openItem(s,packDay=0){
 const a=out(s),z=home(s);
 const ret=railLegs[z.transfer[0]]?.[0];
 const retTime=duration(returnTime(s));
 const schedule=stayPlan(s);
 const tip=s.id===32?'出发前查看两省公告。只走无冰开放段，冬季不进清凉峰。':'步行时长不含吃逛和排队。徒步前先查封山、日落与末班接驳。';
 const plan='<div class="schedule">'+schedule.map((t,i)=>'<div><b>'+(s.days===1?['出发','回程'][i]:'D'+(i+1))+'</b><span>'+t+'</span></div>').join('')+'</div>';
 show(s.title,'<div class="tools"><span>L'+s.grade+' · '+s.city+' · '+dayLabels[s.days]+'</span><button data-kit-jump>带什么 ↓</button><button data-share>复制链接</button>'+favorite(s)+'</div>'+
 '<p class="summary">'+s.season+'</p><div class="times"><div>去程估算<b>'+transit(s)+'</b></div><div>'+(ret?ret+'站返沪':'返程')+'估算<b>'+retTime+'</b></div></div>'+
 '<small>'+(a.transfer[0]<0?'上海人民广场往返，市内按所列方式估算。':'上海人民广场 ⇄ 目的地，含候车与接驳。按同类车次估返程。')+'</small>'+
 '<details class="refs"><summary>去程交通及分段时间</summary>'+rail(a)+'</details>'+plan+
 (s.days===1?'<p class="daySum">往返交通＋徒步约 <b>'+wholeDay(s)+'</b>，另加午餐和休息时间。</p>':'')+'<small>'+tip+'</small>'+guidance+routePacking.render(s,packDay)+parts(s).map(waypoint).join('')+
 '<p class="fine">图片取自 Wikimedia Commons，点击照片可查看原图和署名。影像季节及视频走法可能不同，视频按公开简介选取。两步路游记如附轨迹，使用前核对起终点和开放范围。</p>');
 if(packDay)routePacking.jump(sheet);
}
function help(){
 show('怎样读这张路线表','<div class="help"><h3>先看当天有多少时间</h3><p>市内按人民广场至入口的交通估算。跨城按到虹桥和候车 70–95 分钟，加常见动车时长和末段交通估算。接驳可能用到出租车。</p>'+
 '<p>单程筛选按去、回两段估算的较大上限。组合按上海到首站、末站回上海计算，中间转场在每日安排中另列。时间不含额外吃逛、索道排队与意外堵车。请按 12306 和实时导航留余量。</p>'+
 '<h3>冬日只走常规开放段</h3><p>按最难一天分级。「12 月优先」侧重杉林、观鸟和低山晴天路线，未核实每日开放与叶色。公里数和徒步用时是所选路段的规划区间，组合只计列出的主步道。实地路标优先，地图链接用于找入口，不能替代离线轨迹。</p>'+
 '<p>先核实防火、预约、施工与步道状态。至少提前日落 1 小时出山，遇结冰、浓雾、大风或管控就改行程。周边吃逛可能需要另乘车。</p>'+guidance+
 '<div class="links">'+external('https://www.sport.gov.cn/dszx/n5414/c29267469/content.html','冬季登山安全')+'</div><p>整理于 2026 年 12 月 14 日。照片按来源署名，视频按公开标题和简介选取。外部网站可能需要 App 或登录。</p></div>');
}
function readHash(){
 const h=new URLSearchParams(location.hash.slice(1));
 for(let k of ['grade','days','ride'])state[k]=Number(h.get(k))||0;
 if(!grades[state.grade])state.grade=0;
 if(!dayLabels[state.days])state.days=0;
 if(![0,120,180,240,300].includes(state.ride))state.ride=0;
 state.province=regions.includes(h.get('province'))?h.get('province'):'';
 state.city=cities(state.province).includes(h.get('city'))?h.get('city'):'';
 state.query=h.get('query')||'';
 state.winter=h.get('winter')==='1';
 state.star=h.get('star')==='1';
 state.table=h.get('table')==='1';
 render();
 if(h.has('open')&&/^\d+$/.test(h.get('open'))&&all[+h.get('open')]){
  const s=all[+h.get('open')],day=Number(h.get('pack'));
  openItem(s,Number.isInteger(day)&&day>=1&&day<=s.days?day:0);
 }
 else if(sheet.open)sheet.close();
}
function update(){sync();render()}
function gotoFilters(){el('.cover').scrollIntoView({block:'start'})}
routePacking.bind(sheet);
document.addEventListener('click',async e=>{
 let b=e.target.closest('button');
 if(!b){
  if(e.target===sheet){const r=sheet.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)sheet.close()}
  return;
 }
 const d=b.dataset;
 if(d.open!==undefined){
  let p=new URLSearchParams(location.hash.slice(1));p.set('open',d.open);
  history.pushState({modal:true},'','#'+p);openItem(all[+d.open]);
 }else if(d.close!==undefined)sheet.close();
 else if(d.share!==undefined){
  try{await navigator.clipboard.writeText(location.href);b.textContent='已复制'}catch{b.outerHTML='<input readonly aria-label="行程地址" value="'+attr(location.href)+'">'}
 }else if(d.save!==undefined){
  let id=+d.save;
  favorites=favorites.includes(id)?favorites.filter(x=>x!==id):[...favorites,id];
  try{localStorage.setItem('dayhike.routes',JSON.stringify(favorites))}catch{el('#saved').title='仅在本页保存'}
  render();if(sheet.open)b.outerHTML=favorite(all[id]);
 }else if(d.grade!=null){state.grade=+d.grade;update()}
 else if(d.days!=null){state.days=+d.days;update()}
 else if(b.id==='winter'){state.winter=!state.winter;update()}
 else if(b.id==='tableMode'){state.table=!state.table;update()}
 else if(b.id==='method')help();
 else if(b.id==='saved'){state.star=!state.star;update();gotoFilters()}
 else if(b.id==='reset'||d.reset!=null){history.replaceState(null,'',location.pathname+location.search);readHash();gotoFilters()}
 else if(b.id==='top')gotoFilters();
});
for(let k of ['province','city','ride']){
 el('#'+k).onchange=e=>{state[k]=k==='ride'?+e.target.value:e.target.value;if(k==='province')state.city='';update()};
}
el('#query').oninput=e=>{if(!e.isComposing){state.query=e.target.value;update()}};
el('#query').oncompositionend=e=>{state.query=e.target.value;update()};
sheet.addEventListener('close',()=>{
 if(!new URLSearchParams(location.hash.slice(1)).has('open'))return;
 if(history.state?.modal)history.back();else sync();
});
window.addEventListener('hashchange',readHash);
window.addEventListener('scroll',()=>{el('#top').hidden=window.scrollY<520},{passive:true});
readHash();
