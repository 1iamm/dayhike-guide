'use strict';

// The indexes match walks.js. Terrain, pole choice and packing advice are
// independent of the overall grade (long waterfront walks are also L3).
const routePacking = (() => {
  const profiles = [
    ['wetland','skip','青西栈道有露水，穿抓地好的鞋。杉林边拍照久，手套放外袋。','镜头布'],
    ['city','skip','徐汇西岸室内外温差大，带一件能塞回包里的防风外套，进展厅先收好湿伞。','折叠购物袋'],
    ['park','skip','共青林荫下比草地阴冷，带薄抓绒。坐草坪休息时用防潮坐垫。','折叠坐垫'],
    ['wetland','skip','东滩等鸟比走路更容易冷，停下来先加保暖衣。望远镜用背带固定，腾手扶栏。','望远镜','防风脖套'],
    ['city','skip','从盘门走到阊门，石板与铺装路交替。穿磨合过的鞋，把水泡贴放随身小袋。','购物折叠袋'],
    ['water','skip','渤公岛走到渔父岛，侧风和湖面反光明显，带能遮耳的帽子和太阳镜。','防风脖套'],
    ['water','skip','玄武湖整圈接近 10 km。选合脚的袜子，多备一份能边走边吃的点心。','防磨膏'],
    ['wetland','skip','西溪湿地桥面和石阶容易潮，干袜密封装，手机放内袋。','望远镜'],
    ['water','skip','南湖岸线风大。坐船时把帽子和手机收稳，怕冷可多带一条脖套。','防风脖套'],
    ['water','skip','钱堤两侧临水，帽子要戴稳。小普陀到韩岭另乘车，带充电线和保暖层。','镜头布'],
    ['village','skip','宏村和卢村早晨石巷潮冷，选防滑鞋底。村间换车只背随身包。','相机备用电池'],
    ['hill','try','东西佘山适合试 25 L 包。装水后调好腰带，想练杖就在宽缓段用，窄阶收杖。','登山杖一对'],
    ['hill','try','天平山石缝多，带抓握手套。窄石阶先收好双杖，空出手扶稳。','折叠双杖'],
    ['ridge','pair','雄鹰线要连续上下坡，出发前核对杖锁和主线轨迹。碎石段不要让杖尖卡进石缝。','备用干手套'],
    ['hill','try','虎山石阶落叶多，优先穿有纹路的鞋。带杖时在人多的栈道收好。','折叠双杖'],
    ['park','skip','锡惠公园接古镇，带轻便小包和薄保暖层。雨后石桥不宜穿光底鞋。','便携购物袋'],
    ['creek','try','九溪十八涧把干袜和备用上衣分别装袋，裤脚收紧。涨水时在烟树折返。','短防泥鞋套','折叠双杖'],
    ['hill','try','剑池背阴，换乘等车时容易凉，另带干燥保暖衣。台阶结冰改走庾村。','折叠双杖'],
    ['steps','try','好汉坡台阶集中。手套要能抓牢扶手，人多时把杖折好固定在包上。','折叠双杖'],
    ['steps','pair','香炉峰连续上下石阶，双杖用于宽阔路段。寺院、人群和陡阶处收杖。','护膝（平时惯用）'],
    ['ridge','pair','霞客古道石阶长，带双杖和备用干衣。崖壁下的窄路收杖扶栏，结冰就改镇上走。','备用干手套'],
    ['hill','try','狼山不高，江风却直吹观景台。防风层和帽子放在伸手可拿的位置。','防风脖套','折叠双杖'],
    ['ridge','pair','灵白线大焦山段要留手抓扶。带防滑手套，提前收杖固定，下载白马涧出口和接车点。','备用干手套'],
    ['hill','pair','穹窿山御道长，带足午餐。出发前存北门、上真观和当日可用出口的导览图。','备用干手套'],
    ['ridge','pair','紫金山按全程步行上下准备，带头灯和备用电。山顶停留穿保暖外套，不依赖索道。','防风脖套'],
    ['ridge','pair','十里琅珰茶垄间风大，帽子要能固定。留好三分叉和云栖出口的离线地图。','太阳镜'],
    ['ridge','pair','双古道岔路多，轨迹和底图都要离线可用。另存横溪驿站位置，备干袜应对潮湿石路。','纸质路线图'],
    ['hill','try','燕窝古道接村道和公路，穿亮色外层。湿叶路段放慢，先存梅家埭回程点。','反光挂件','折叠双杖'],
    ['ridge','pair','上青古道连过三岭，带双杖、密封干衣和一顿路餐。提前保存青坛接车点与司机电话。','备用干手套'],
    ['bridge','stow','十九峰栈道和桥上要腾手扶栏，收好挂件。戴贴手的防滑手套，强风改谷底。','眼镜防掉绳'],
    ['bridge','stow','方洞栈道狭窄，双手要能扶栏。下到灵岩是连续石阶，干袜单独密封。','手机挂绳'],
    ['hill','try','霞幕山茶园有多个陆羽古道入口，带好妙西小环的离线图。湿竹叶上别急着下坡。','折叠双杖'],
    ['ridge','pair','徽杭正穿需提前存好两端接驳点，带备用照明、足量路餐和干衣。只走确认无冰且全线开放的日子。','纸质路线图','备用干手套'],
    ['ridge','pair','西湖群山只取前段。下好北高峰、石人亭和龙井的撤退路线，备用电与头灯分开放。','纸质路线图'],
    ['hill','try','莫厘峰临太湖，山风大。上观景段前穿好防风层，手机离线存好回程车点。','防风脖套','折叠双杖'],
    ['hill','try','珍七线从检查站进、公交场站出。存好两端地图，等车时用保温杯和保暖衣。','折叠双杖'],
    ['creek','try','九峰山网岙溪谷潮冷，电子设备装防水袋，带干袜。只走龙潭往返，石面结冰即回。','折叠双杖'],
    ['village','skip','前童水圳旁的石板会湿，穿防滑鞋。早晨逛巷子带一层轻保暖衣。','小相机'],
    ['village','skip','龙门古镇卵石路硌脚，选鞋底有缓冲的鞋，备好水泡贴。','折叠购物袋'],
    ['village','skip','渔梁坝在岸上看，穿抓地好的鞋。傍晚等光时多带一件防风外套。','镜头布'],
    ['urbanLong','skip','浦东双桥线靠距离练耐力。带干袜和水泡贴，预先标出可补水、可换地铁的位置。','防磨膏'],
    ['hill','try','镇江南山以绿道为主。打算进竹林支路，先存西入口位置，留一件干衣。','折叠双杖'],
    ['bridge','stow','神仙居高处桥面迎风。带贴手防滑手套，收好杖和松散挂件，北步道下行时留手扶栏。','防风脖套'],
    ['creek','try','五泄往返坐船，带防水袋和候船时穿的保暖衣。瀑布旁湿阶收杖扶栏。','折叠双杖'],
    ['creek','stow','大奇山峡谷下午背阴。随手可取的雨衣、密封干袜比手持雨伞实用，过窄桥收杖。','手机防水套'],
    ['hill','try','敬亭山茶园到一峰有连续台阶，先备好山顶防风层，想减轻下坡负担可带杖。','折叠双杖'],
    ['village','skip','篁岭早起等索道要保暖。村巷窄，拍照时收稳随身物品，保持双手可扶栏。','相机备用电池'],
    ['hill','try','宝石山小环重在鞋底抓地。人多、台阶窄时收杖，不上无护栏的裸岩。','折叠双杖'],
    ['hill','try','天马山塔旁石阶落叶多，带防滑手套。若下午再走佘山，换点前补足水和食物。','折叠双杖'],
    ['wetland','skip','吴淞江口风冷，帽子要盖耳。栈道观鸟时套上保暖衣，不下滩。','望远镜','防风脖套'],
    ['water','skip','滴水湖整圈遮挡少，挡风外层、太阳镜和防磨贴放手边。大风天改短线。','防风脖套'],
    ['park','skip','双子山只走公园小环，日用包能放下水和外套就够。登山预约信息先截屏。','便携坐垫'],
    ['urbanLong','skip','长风到千树走硬路面较久，鞋袜要合脚。备水泡贴和一双干袜，沿途可缩短。','防磨膏'],
    ['water','skip','元荡桥面风大，帽子和手机固定好。到金泽换成轻便背法，步行过石桥。','防风脖套'],
    ['wetland','skip','海湾森林范围大，带上园区导览图。红杉水边拍照停留久，备好手套和热饮。','小相机'],
    ['wetland','skip','浦江林地到江岸体感温差大，带可收纳外套。先存出口位置，备一份回程点心。','折叠坐垫']
  ];
  const firstStops = {
    9:'韩岭老街',10:'宏村南湖',14:'玄武湖',17:'庾村',18:'临海东湖',19:'书圣故里',
    20:'横江岸边',24:'明城墙下',26:'南塘老街',27:'阳明古镇',28:'仓桥直街',
    29:'新昌老城',30:'响岭头',31:'衣裳街',32:'伏岭',33:'黄龙',34:'陆巷古村',35:'浦口',
    36:'老外滩',37:'前童巷道',38:'富春江边',39:'徽州古城',42:'白塔镇',43:'西施故里',
    44:'富春江边',45:'谢朓楼',46:'篁岭山下'
  };
  const label = {
    0:'青西杉林',1:'徐汇滨江',2:'共青森林',4:'古城河',5:'蠡湖',6:'玄武湖',
    7:'西溪',9:'东钱湖',10:'宏村卢村',11:'佘山',15:'锡惠公园',16:'九溪',
    18:'府城墙',19:'香炉峰',20:'齐云山',22:'灵白线',25:'十里琅珰',26:'双古道',
    28:'上青古道',30:'方洞灵岩',32:'徽杭古道',33:'西湖群山',34:'莫厘峰',36:'九峰山',
    39:'渔梁坝',46:'篁岭',47:'宝石山'
  };
  function hike(w) {
    const [terrain,poles,tip,...extra]=w.profile||profiles[w.id];
    return {title:label[w.id]||w.title.split(' · ')[0],terrain,poles,tip,extra,hours:w.hours,grade:w.grade,route:w.id};
  }
  function transfer(title,tip) {
    return {title,tip:tip||'当天以转车和短逛为主。寄存行李前取出证件、充电宝、防雨和保暖层，回住处再整理次日山包。',
      terrain:'city',poles:'skip',extra:['小折叠袋'],grade:0};
  }
  function daysFor(s) {
    if(s.days===1)return [hike(s)];
    if(!s.stops){
      const days=[transfer(firstStops[s.id]||s.visit),hike(s)];
      if(s.id===32){
        days[0]=transfer('抵达伏岭','把保暖衣、干袜和食物分别防水分装。检查两端接车点、天黑时间与次日路况。');
        days.push(transfer('绩溪返程','只在县城活动。湿衣和登山鞋单独装袋，证件、充电线与车票放在手边。'));
      }else if(s.id===30)days[0]=transfer('响岭头','如加走灵峰，改穿徒步鞋，补带头灯、防雨层和应急包。光线不足就留在镇上。');
      else if([9,10,14,18,20,36,38,44].includes(s.id)){
        days[0]=transfer(firstStops[s.id],'湖岸或江边停留风冷，带防风层和帽子。今天只短逛，留出回住处整理装备的时间。');
        days[0].terrain='water';
      }
      return days;
    }
    // Several itineraries start or end with a sightseeing day in the same town.
    const days=s.dayWalks.map(hike);
    if(s.id===70)days[0]=transfer('越城水巷','只逛书圣故里和仓桥直街，带防滑鞋、轻便雨具和小包。双杖放住处，晚上备好明天的水。');
    if(s.id===71)days[0]=transfer('紫阳街','首日走东湖、紫阳街，带防风外套和便携水瓶。回住处给手机和头灯充电。');
    if(s.id===73)days[1]=transfer('卢村转场','今天在卢村看木雕再转歙县，穿防滑鞋。大件随接驳车转运，证件和充电宝随身。');
    if(s.id===74){
      days[0]=transfer('响岭头');
      days[2]={...hike(walks[30]),title:'灵峰日景',terrain:'hill',grade:2,hours:'1–2',tip:'只走灵峰开放日景段。带薄保暖层、头灯和防雨衣，午前折返取行李。'};
    }
    if(s.id===75){
      days[0]=transfer('婺源县城');
      days[2]=transfer('县城返程','老街短走，证件和车票放内袋。把伴手礼与湿衣分开装。');
    }
    return days;
  }

  function kit(day) {
    const {terrain,poles,grade,hours,extra}=day;
    const mountain=['hill','creek','steps','ridge','bridge'].includes(terrain);
    const waterEdge=['water','wetland','urbanLong'].includes(terrain);
    const long=grade===4;
    const extended=hours&&Number(hours.split('–').at(-1))>=4.5;
    const bag=long?'25–30 L':mountain||extended?'25 L':'日用小包';
    const poleText={skip:'可不带',try:'双杖可选',pair:'建议双杖',stow:'窄段收杖'}[poles];
    // Water is an initial planning range, rounded up in half-liter units.
    const amounts=hours&&unique(hours.split('–').map(n=>Math.ceil(Number(n))/2));
    const water=amounts?amounts.join('–')+' L':'带瓶补水';
    const meals=long?'午餐＋沿途零食＋备用餐':extended?'简餐＋零食＋备用食物':mountain?'点心＋备用食物':'随身点心';
    const wear=mountain?'速干衣、徒步裤、软壳，穿磨合好的徒步鞋和排汗袜。':'透气内层、长裤、防风外套和合脚防滑鞋，袜子别磨脚。';
    const items=[
      ['bag',bag==='日用小包'?'小包或现有 25 L 包':bag+' 背包＋防水内袋'],
      ['water',hours?'饮水＋备用水':'水瓶和饮水'],
      ['food',meals],
      ['phone','手机、证件、车票或预约码'],
      ['charge','充电宝和匹配线材'],
      ['rain',mountain||waterEdge?'防水雨衣':'便携雨具'],
      ['care',mountain?'急救包、个人药、水泡贴':'创可贴、水泡贴、个人药'],
      ['warm',mountain||waterEdge?'干燥保暖外套':'保暖中层'],
      ['small','纸巾、垃圾袋']
    ];
    if(mountain||waterEdge)items.push(['cold',mountain?'保暖帽、防滑手套':'防风帽和手套']);
    if(mountain||extended||terrain==='wetland')items.push(['socks','干袜 1 双＋密封袋']);
    if(mountain){
      items.push(['map','离线轨迹、底图及出口'],['lamp','头灯＋备用电'],['sos','应急毯、哨子']);
      if(extended||terrain==='creek'||terrain==='bridge'||day.route===17)items.push(['dry','备用速干衣（密封）']);
      if(poles==='pair')items.push(['poles','可调双杖及固定带']);
      if(long)items.push(['light','独立备用照明'],['contact','撤退点和联络信息备份']);
    }else if(terrain==='wetland'||terrain==='park'||extended){
      items.push(['park','离线导览图和出口位置'],['torch','备用照明']);
    }
    const add=unique([...extra,waterEdge?'晴天带防晒霜和太阳镜':'晴天带遮阳帽和防晒霜',
      mountain?'湿冷加雨裤和防水手套':'降温加抓绒',...(mountain&&!extra.includes('防风脖套')?['风口加脖套']:[])]);
    return {mountain,bag,poleText,water,wear,items,add};
  }
  function overnight(s) {
    if(s.days===1||s.id===63)return '';
    const nights=s.days-1;
    const move=[32,72,73,75].includes(s.id);
    const hint=move
      ?'途中要换住处。提前约好寄存或转运，确认取件地，别把行李留在无法返回的起点。'
      :'住处或车站寄存前先核对取件时间。证件、药品、保暖和应急装备随身背。';
    return '<div class="kit-lodge"><b>'+(s.id===56?'如住一晚':'另装 '+nights+' 晚住宿包')+'</b>'+
      '<p>换洗内衣和袜子各 '+nights+' 套、备用上衣、洗漱包、充电头、脏衣袋。'+hint+'</p></div>';
  }

  const saved=new Map();
  const keyFor=(id,day)=>'dayhike.pack.v1.'+id+'.'+day;
  function read(key) {
    if(!saved.has(key)){
      let list;
      try{list=JSON.parse(localStorage.getItem(key))}catch{}
      saved.set(key,new Set(Array.isArray(list)?list:[]));
    }
    return saved.get(key);
  }
  function displayPanel(s,day,i){
    const k=kit(day);
    const key=keyFor(s.id,i);
    const checked=read(key);
    const count=k.items.filter(([item])=>checked.has(item)).length;
    const items=k.items.map(([id,name])=>
      '<label><input type="checkbox" data-gear="'+id+'" '+(checked.has(id)?'checked':'')+'><span>'+name+'</span></label>').join('');
    const metric=(title,val)=>'<div>'+title+'<strong>'+val+'</strong></div>';
    const waterTip=day.hours?
      '按 '+day.hours+' 小时步行估算，另留余量。保温杯里的水计入总量。'+
      (k.mountain?'无可靠补给就带足全程。':'有可靠补水点可分段补。'):
      '短时逛街可先装 500 mL 温水，确认沿线有补水处，延长行程时加带。';
    const howto=k.mountain?'<a href="./#lessons-poles">双杖用法</a><a href="./#lessons-lights">头灯检查</a>':'<a href="./#lessons-socks">防磨脚</a>';
    return '<section class="kit-panel" data-kit-key="'+key+'" aria-label="'+attr(day.title)+'装备">'+
      '<div class="kit-stats">'+metric('背包',k.bag)+metric('登山杖',k.poleText)+metric('每人备水参考',k.water)+'</div>'+
      '<p class="kit-tip">'+day.tip+'</p><small>'+waterTip+'</small>'+
      '<p class="kit-wear"><b>穿在身上</b>'+k.wear+'</p>'+
      '<div class="kit-row"><b>随身清单</b><span aria-live="polite" class="kit-progress">已备 '+count+' / '+k.items.length+'</span><button data-kit-clear '+(count?'':'disabled')+'>重置本日</button></div>'+
      '<div class="kit-check">'+items+'</div>'+
      '<p class="kit-add"><b>按需加带</b>'+k.add.join('、')+'。</p>'+
      '<div class="links kit-lessons"><a href="./#guide-packs">装备图鉴</a>'+howto+'<a href="./#lessons-cup">备水与路餐</a></div></section>';
  }
  function render(s,selected){
    const days=daysFor(s);
    const effort=d=>d.grade*10+Number(d.hours?.split('–').at(-1)||0);
    const first=days[selected-1]?selected-1:days.reduce((best,d,i)=>effort(d)>effort(days[best])?i:best,0);
    const tabs=days.length===1?'':'<div class="kit-tabs" role="group" aria-label="按天查看装备">'+days.map((d,i)=>
      '<button data-kit-day="'+i+'" aria-pressed="'+(first===i)+'"><span>D'+(i+1)+'</span> '+attr(d.title)+'</button>').join('')+'</div>';
    return '<section class="kit" data-kit-trip="'+s.id+'" aria-label="路线装备">'+
      '<div class="kit-row"><h3 tabindex="-1">'+(s.days===1?'这条线带什么':'每天带什么')+'</h3><span class="kit-tag">冬季 · 无冰雪</span></div>'+
      tabs+displayPanel(s,days[first],first)+overnight(s)+
      '<details class="refs kit-notes"><summary>备水怎么算 · 装备依据</summary>'+
      '<p>温和天气、中等强度以每小时约 0.5 L 起算，按半升向上取整。按体感、出汗、气温和可靠补给点调整，多备延误余量，不必按固定量喝完。小包能装下就沿用，冬衣和水装不下再换大一号。</p>'+
      '<p>清单按轻装白天徒步、夜宿室内规划。行进发热时减层，停留时及时加衣。软壳若只防泼水，另带防水雨衣。遇冰雪、强风或封山应更换行程。</p>'+
      external('https://www.tonghua.gov.cn/yjgl/xxgk/yjkx/202604/t20260408_770145.html','应急管理局 · 山野出行')+
      external('https://www.rei.com/learn/expert-advice/hiking-for-beginners.html','REI · 备水与容量')+
      external('https://www.rei.com/learn/expert-advice/cold-weather-hiking.html','REI · 冬季穿衣')+
      '<small>清点记录只保存在本机，和选购清单分开。</small></details></section>';
  }
  function persist(panel){
    const key=panel.dataset.kitKey;
    const items=panel.querySelectorAll('[data-gear]');
    const list=[...items].filter(n=>n.checked).map(n=>n.dataset.gear);
    saved.set(key,new Set(list));
    let suffix='';
    try{localStorage.setItem(key,JSON.stringify(list))}catch{suffix=' · 仅本页保存'}
    panel.querySelector('.kit-progress').textContent='已备 '+list.length+' / '+items.length+suffix;
    panel.querySelector('[data-kit-clear]').disabled=!list.length;
  }
  function jump(dialog){
    const heading=dialog.querySelector('.kit h3');
    heading.focus({preventScroll:true});
    heading.scrollIntoView({block:'start'});
  }
  function rememberDay(dialog){
    const active=dialog.querySelector('[data-kit-day][aria-pressed=true]');
    const params=new URLSearchParams(location.hash.slice(1));
    params.set('pack',active?Number(active.dataset.kitDay)+1:1);
    history.replaceState(history.state,'','#'+params);
    const share=dialog.querySelector('[data-share]');
    if(share)share.textContent='复制链接';
  }
  function bind(dialog){
    dialog.addEventListener('change',e=>{
      if(e.target.matches('[data-gear]'))persist(e.target.closest('.kit-panel'));
    });
    dialog.addEventListener('click',e=>{
      const b=e.target.closest('button');
      if(!b)return;
      if(b.hasAttribute('data-kit-jump')){
        rememberDay(dialog);
        jump(dialog);
      }
      if(b.hasAttribute('data-kit-day')){
        const kitBox=b.closest('.kit');
        const s=all[+kitBox.dataset.kitTrip],i=+b.dataset.kitDay;
        kitBox.querySelectorAll('[data-kit-day]').forEach(a=>a.setAttribute('aria-pressed',a===b));
        kitBox.querySelector('.kit-panel').outerHTML=displayPanel(s,daysFor(s)[i],i);
        rememberDay(dialog);
      }
      if(b.hasAttribute('data-kit-clear')){
        const panel=b.closest('.kit-panel');
        panel.querySelectorAll('[data-gear]').forEach(n=>n.checked=false);
        persist(panel);
      }
    });
  }
  return {render,bind,jump,daysFor,kit};
})();
