'use strict';
const fieldSources={
 "a2": "https://www.sport.gov.cn/dszx/n5414/c29349451/content.html",
 "a3.1": "https://sc.afcd.gov.hk/gb/www.afcd.gov.hk/tc_chi/country/cou_vis/cou_vis_gac/cou_wha_whe_sat.html",
 "a4": "https://www.nps.gov/anch/planyourvisit/outdoor-gear-checklist.htm",
 "a6": "https://www.doc.govt.nz/parks-and-recreation/know-before-you-go/be-prepared/",
 "a7": "https://www.nparks.gov.sg/visit/activities/hiking",
 "a8.1": "https://cs.mfa.gov.cn/zggmcgx/lsbhyxz/cjwd_149483/",
 "a9": "https://www.caac.gov.cn/PHONE/XWZX/MHYW/202506/t20250626_227805.html",
 "a10": "https://www.mpi.govt.nz/bring-send-to-nz/bringing-and-posting-items-to-nz/how-to-declare-items-when-arriving-in-nz",
 "a11": "https://www.rei.com/learn/expert-advice/day-hiking-checklist.html",
 "a12.1": "https://www.rei.com/learn/expert-advice/how-to-clean-a-hydration-bladder.html?series=hydration-basics",
 "a13": "https://www.rei.com/learn/expert-advice/gaiters.html",
 "a14": "https://www.opt-outside.rei.com/learn/expert-advice/binoculars.html?related-style-id=232546",
 "a15": "https://www.weather.gov/safety/lightning-sports",
 "a16": "https://www.nps.gov/articles/000/idkt_lnt.htm",
 "a17": "https://www.mountainsafety.org.nz/learn/activities/day-walking",
 "a18": "https://www.dpxq.gov.cn/isz/ywzsk/aqsc/content/post_12953369.html",
 "a19.1": "https://sc.afcd.gov.hk/gb/www.afcd.gov.hk/tc_chi/country/cou_vis/cou_vis_gac/cou_wha_whe_sat.html",
 "a20": "https://www.boc.cn/cn/common/whpj.html",
 "a24": "https://www.rei.com/learn/expert-advice/layering-basics.html?related-style-id=C16284",
 "m24": "https://english.visitseoul.net/nature/2024-SHTCbukaksan/ENPt16elj",
 "m25": "https://www.discoverhongkong.com/eng/place-to-go/travel.guide-sneakers-street.html",
 "m27": "https://www.decathlon.sg/s/our-stores",
 "d21": "https://sww.sh.gov.cn/swdt/20230705/876edba492244d38b00bfd9ffeaca8c0.html",
 "d26": "https://www.cdc.gov/vector-borne-diseases/prevention/index.html",
 "d25": "https://home.nps.gov/articles/hiking-safety.htm",
 "d14": "https://www.decathlon.com.hk/en-HK/p/25l-lightweight-mountain-hiking-backpack-mh900-blue-quechua-8582458.html",
 "c14.2": "https://www.decathlon.sg/p/mountain-hiking-backpack-mh900-light-25-l-colourless-quechua-8916237.html",
 "c14": "https://www.decathlon.sg/p/25l-hiking-backpack-mh500-blue-quechua-8916234.html",
 "c15.1": "https://www.decathlon.com.hk/en-HK/p/25l-hiking-backpack-mh500-midnight-blue-quechua-8916234.html",
 "c16": "https://www.decathlon.com.hk/en-HK/p/1-fast-and-precise-adjustable-hiking-pole-mt500-grey-forclaz-8640551.html",
 "c17.2": "https://www.decathlon.sg/p/1-fast-and-precise-adjustable-hiking-pole-mt500-grey-forclaz-8640551.html",
 "c19": "https://www.decathlon.com.hk/en-HK/p/men-s-mountain-hiking-fleece-jacket-mh100-half-zip-black-quechua-966425.html",
 "c25": "https://www.decathlon.sg/p/water-bladder-2l-mt500-forclaz-8542253.html",
 "c33": "https://www.decathlon.com.hk/en-HK/p/men-s-mountain-hiking-shoes-mh100-grey-quechua-8555093.html",
 "c34": "https://www.decathlon.sg/p/men-s-hiking-shoes-mh100-grey-quechua-8555093.html",
 "d16": "https://www.decathlon.com.hk/en-HK/p/men-s-waterproof-nature-hiking-half-zip-jacket-nh100-raincut-black-quechua-8862313.html",
 "d19": "https://www.decathlon.com.hk/en-HK/p/2l-hydration-water-bladder-compatible-with-trail-running-or-trekking-backpacks-kalenji-8640778.html",
 "c27": "https://www.osprey.com/dk_en/sportlite-25-s26",
 "c28": "https://www.gregory.com/collections/zulu/zulu-30/1115807413.html",
 "c29": "https://www.thermos.jp/product/detail/ffx-502.html",
 "c30": "https://www.nitecore.com/storage/images/album/uploads/FLASHLIGHTS/download/nu20classic.pdf#page=1",
 "c31": "https://eu.blackdiamondequipment.com/products/trail-back-trekking-poles",
 "d20": "https://www.decathlon.co.uk/p/25-l-ventilated-hiking-backpack-mh500-khaki/353060/c436m8916232",
 "b10": "https://www.osprey.com/eu/osprey-hivis-raincover-s23",
 "b12": "https://seatosummit.com/products/ultra-sil-pack-cover",
 "d9": "https://www.altrarunning.com/en-us/products/trail-gaiter-al016301"
};
// A subjective buying recommendation. Price is ranked within a category, never across categories.
const channelAdvice=[
 ['上海先试','装上常带的水和外套试背。出行已能借包，才考虑在港新按货号捡折扣。','容量 / 背长 / 腰封','背上实际负重上下楼，腰封不往下滑、肩带不悬空。'],
 ['上海先练','先熟悉杖锁。飞行要额外买行李额时，比较目的地租借、寄存和托运总成本。','调节区间 / 收纳长 / 支数','左右各一根，核对单支还是一对，测量收短后能否放入行李。'],
 ['上海先买','先试黑暗中开关和锁定。林道口临时买很难核实低亮续航。','供电 / 亮度 / 重量','核对常用中亮挡续航、充电接口和备用电源。'],
 ['上海先试','穿在保暖层外试，遇雨才找店会耽误进山。当地透明雨衣只适合临时短走。','穿法 / 防护 / 接缝','抬臂转头试帽兜，检查接缝压胶和腋下通风。'],
 ['两地可比','首双带去试鞋。熟悉脚感后可趁当地多双促销补同厚度，折到每双比较。','数量 / 厚薄 / 材料','两双为预算单位，袜口高于鞋帮，接缝不顶脚。'],
 ['两地可比','上海先备日常款。逛折扣店时看克重和拉链，别把薄马甲与整件抓绒比价。','版型 / 厚度 / 开合','和外层一起试，抬臂无束缚才合适。'],
 ['上海先试','冷天行程出发前备齐。有余量才顺路看过季色，比较填充量与售后。','填充 / 连帽 / 版型','羽绒看实际充绒量和尺码，蓬松度不能单独代表保暖程度。'],
 ['国内优先','国内日用款好退换。旅行专款看盖子和密封圈能否另配，别多带一只重杯。','容量 / 自重 / 口径','装满后放背包侧袋，先用常温水倒置查漏。'],
 ['国内优先','国内航班先核对清晰的 3C 标识及召回批次。境外款即使便宜也要考虑回程。','容量 / 额定能量 / 接口','看机身 Wh 标注，实测线材，出发前查航司规定。'],
 ['上海备齐','按实际内件查缺补漏。目的地只补消耗掉的敷料，个人药物按需要提前安排。','清单 / 包装 / 有效期','列出敷料、固定材料与个人用品，核对清单再买。'],
 ['国内优先','轻小且便宜，出发前备齐。部分背包有哨，核对后再补。','尺寸 / 包装 / 是否含哨','区分平铺毯、袋和含哨组合，保持外包装完好。'],
 ['国内优先','便宜内袋能重复使用。目的地参加水上活动时再比专用袋的密封等级。','容量 / 封口 / 用途','装入备用衣物后要能按说明卷合，电子设备独立保护。'],
 ['可顺路补','已有出行防晒方案时，可在街区试帽围，检查风绳和帽檐再决定。','帽围 / 遮挡范围 / 调节','低头不滑、抬头看得清路，不妨碍背包。'],
 ['当地可补','首次使用先在家试。用完补货看单位毫升价和有效期，别在进山当天找陌生款。','防护标识 / 容量 / 耐汗性','只比同防护标识的单位容量价，补涂按产品标签。'],
 ['上海先试','先确认防紫外线标识和贴合。海外店有换镜片服务再比较保修是否跨区。','镜片 / 遮挡 / 佩戴','偏光和防紫外线分开核对，分别试林荫和户外。'],
 ['上海先试','戴上调杖锁、拉拉链。只为一次进山可问租借，但要另备干燥手套。','保暖 / 掌面 / 触屏','握住登山杖试手指活动余量，注意是否防风。'],
 ['可顺路补','冬天要提前有保暖方案，纪念款可在当地试戴，检查盖耳和起静电情况。','头围 / 覆耳 / 厚度','套上冲锋衣帽兜，确认戴头灯不夹头。'],
 ['可顺路补','轻薄多用途款适合顺路买。寒风路线要提前准备，和高领外套一起试。','面料 / 厚度 / 长度','边缘不刮下巴，收进领口不压喉。'],
 ['国内优先','出门带合手水瓶，在可靠补给点买饮用水。海外限定色算上行李占用再决定。','容量 / 杯口 / 材质','检查侧袋直径、单手开合、清洗死角和适用水温。'],
 ['上海先试','湿冷行程要提前试外穿，目的地临时购买不易匹配裤长与鞋口。','裤长 / 脚口 / 防护','套在徒步裤外抬膝、蹲下，裤脚别拖地。'],
 ['两地可比','国内基础款适合换洗。到羊毛产地可比同克重混纺款，先看洗涤说明。','纤维 / 领口 / 袖长','试背后看肩缝是否摩擦，选易洗易干的替换层。'],
 ['两地可比','出发前先把必要的防风层备好。当地奥莱看清薄款、带绒款与清仓退换规则。','挡风 / 内衬 / 弹性','穿中层后做抱肩动作，确认活动范围和腋下透气。'],
 ['上海先试','上山前至少穿着上下楼试走，海外短码和长码只有试过才有意义。','裤长 / 弹性 / 版型','抬膝和屈膝不绷，裤脚不勾鞋跟。'],
 ['上海先磨合','脚型和退换优先。海外只补同楦、同代、已试穿过的款，别把新鞋直接带上山。','鞋帮 / 楦型 / 鞋底','带徒步袜试双脚，下坡不顶趾、后跟不明显抬起。'],
 ['上海先试','装到自己的包里试出管、试漏。当地可顺路补同代咬嘴和清洁刷。','容量 / 开口 / 接头','灌水查连接点，确认能拆开清洁并晾干。'],
 ['国内优先','先核实包里是否自带原装雨罩，缺少再买。打折也不必重复配。','适用升数 / 固定方式','背包外装水瓶后再套一遍，松紧边不易脱落才行。'],
 ['上海先试','配徒步鞋试挂钩和鞋底绑带，出发地租赁点有配套尺码才值得替代。','筒高 / 尺码 / 固定点','在家走楼梯，确认底带不松垂、不勾另一只脚。'],
 ['当地可补','廉价耗用小件，先比较展开尺寸，住处提供毛巾时可只带小汗巾。','展开尺寸 / 材料 / 收纳','擦脸用小巾，过夜用浴巾，不用湿巾包电子设备。'],
 ['国内优先','泡沫垫成本低，折叠后放得进包就够。只坐一次可借用。','展开面积 / 垫芯 / 收纳','实测折叠厚度和背包外袋宽度，充气款不要放尖石上。'],
 ['先借后比','先在湿地借镜试眼位。境外光学器材要把税费、跨区保修和对焦手感一起比较。','倍率 × 物镜直径 / 眼位','8×25 表示 8 倍和 25 mm 物镜。戴眼镜也要试完整视野。']
];
const measureNotes={
 3:['同系列 25 L 参考 · 部分配色约 975 g，具体看国内货号。','d20'],
 6:['25 L · AirScape 贴背式背板，核对 S26 与其他版本。','c27'],
 8:['30 L · 周边合金框架和玻纤支撑，按背长试尺码。','c28'],
 13:['同系列灰款 8640551 · 收纳约 56 cm，货号不同需复核。','c16'],
 16:['112552 系列 · 收纳约 61.5 cm，行李箱先量内长。','c31'],
 21:['含头带约 38 g · 不含头带约 28 g。','c30'],
 69:['FFX-502 · 约 280 g，口径约 3.6 cm。','c29'],
 209:['货号 8555093 · 新加坡站标示参考单鞋约 355 g，随尺码变化。','c34']
};
function ratingParts(p){
 const c=p.cat, pick=best(p),items=byCat[c];
 // The score measures buying priority, not technical performance.
 const fit=pick?2.5:recommended(c,1).id===p.id?2.1:recommended(c,2).id===p.id?2.0:1.8;
 const peers=c===0?items.filter(t=>packBand(t)===packBand(p)):items;
 const cost=1.5-Math.round(8*peers.findIndex(t=>t.price===p.price)/Math.max(1,peers.length-1))/10,access=includesSearch(p)?.6:1;
 return [fit,cost,access];
}
const score=p=>Number(ratingParts(p).reduce((a,b)=>a+b,0).toFixed(1));
function stars(p){
 const value=score(p);
 return '<span class="gear-stars" aria-label="选购推荐 '+value+' 分，满分 5 分"><i style="--fill:'+20*value+'%" aria-hidden="true">★★★★★</i> '+value.toFixed(1)+'</span>';
}
function detailSpecs(p){
 const [when,where,key,trial]=channelAdvice[p.cat],more=measureNotes[p.id];
 const [fit,cost,access]=ratingParts(p).map(v=>v.toFixed(1));
 return '<section class="specs"><h3>关键参数与试用</h3><small>'+key+'</small><b>'+esc(p.spec)+'</b>'+
 (p.ref?'<p>'+esc(p.ref)+'。店铺可能默认选中其他款式，按名称、货号和数量核对。</p>':'')+
 (p.usage?'<p>选购提示按产品类型和使用场景整理。预算估算用于比价，实际规格和售价以所选版本为准。</p>':'')+
 (more?'<p>'+more[0]+' '+ext(fieldSources[more[1]],'规格来源')+'</p>':'')+
 '<p>'+trial+'</p><p><strong>'+when+'</strong>　'+where+'</p><button class="mode" data-where-product="'+p.id+'">查两地价格与到手成本 →</button>'+
 '<details><summary>选购星级 '+score(p).toFixed(1)+' / 5 · 如何计算</summary>当前场景匹配 '+fit+' / 2.5，同类价格 '+cost+' / 1.5，购买便利 '+access+' / 1。场景匹配按当季推荐、省钱或升级备选与其他候选分级。按同品类价格排名等比例计 0.7–1.5 分，背包只在相同容量区间内比较。直达商品页比仅有搜索入口多 0.4 分。编辑建议，未经逐款实测。</details></section>';
}
function whereNote(c){
 const [when,why,key]=channelAdvice[c];
 return '<div class="where-note"><div><b>'+when+'</b>　'+why+'<small>核对 '+key+'　·　星级为场景选购建议，点型号看评分依据</small></div><button class="mode" data-sourcing="'+c+'">顺路比价 ↗</button></div>';
}
// Quotes are labelled local-currency catalogue snapshots. The editable rates are examples.
const marketPrices=[
 [3,'香港','HKD',399,1,'c15.1','蓝色 8916234，核对国内配色货号'],
 [3,'新加坡','SGD',79.90,1,'c14','蓝色 8916234，核对国内配色货号'],
 [4,'香港','HKD',699,1,'d14','MH900 蓝款，国内灰款属同系列'],
 [4,'新加坡','SGD',69.90,1,'c14.2','促销样本，页面划线价 89.90 新元'],
 [13,'香港','HKD',199,2,'c16','灰款 8640551，单支报价，页面曾显示缺货'],
 [13,'新加坡','SGD',24.90,2,'c17.2','灰款 8640551，按两支计算'],
 [27,'香港','HKD',99,1,'d16','NH100 Raincut 半拉链，颜色和货号需复核'],
 [45,'香港','HKD',79,1,'c19','半拉链黑色，页面曾显示缺货'],
 [209,'香港','HKD',299,1,'c33','货号 8555093，按一双'],
 [209,'新加坡','SGD',59.90,1,'c34','货号 8555093，按一双'],
 [219,'新加坡','SGD',19.90,1,'c25','MT500 8542253 与国内 2 L 水袋仅作同容量比较']
];
const exchange={CNY:1,HKD:.90,SGD:5.4,EUR:8.1,USD:7.1,KRW:.0051,THB:.215,MYR:1.65,NZD:4.15,AUD:4.7,GBP:9.3,JPY:.046,CHF:8.9};
function landed(home,quote,qty,fx,fee,extra){
 if(![home,quote,qty,fx,fee,extra].every(Number.isFinite)||Math.min(home,quote,qty,fx)<=0||!Number.isInteger(qty)||Math.min(fee,extra)<0||fee>100)return null;
 const factor=qty*fx*(1+fee/100),total=quote*factor+extra;
 if(!Number.isFinite(total))return null;
 return {total,delta:home-total,limit:Math.max(0,(home-extra)/factor)};
}
const marketLink=(key,t)=>ext(fieldSources[key],t);
function calcTravel(){
 const input=k=>$('#'+k).value.trim()===''?NaN:Number($('#'+k).value);
 const r=landed(...['baseCNY','ticket','units','currencyRate','payFee','addCNY'].map(input));
 const code=$('#localMoney').value;
 $('#cashResult').innerHTML=!r?'填好两地价格和汇率，数量填正整数，费用没有就填 0。':
 '<div><small>旅途到手成本</small><b>'+money(r.total)+'</b></div><div><small>'+(Math.abs(r.delta)<.005?'两地持平':r.delta>0?'顺路买省':'国内买省')+'</small><b>'+money(Math.abs(r.delta))+'</b></div>'+
 '<div><small>当地每件打平价</small><b>'+(r.limit>0?code+' '+r.limit.toFixed(2):'额外费用已超预算')+'</b></div>';
}
let marketChoice=null;
function shopGuide(quoteIndex=null,productId=null){
 if(productId==null&&quoteIndex==null&&marketChoice!==null&&products[marketChoice]?.cat===cat)productId=marketChoice;
 if(productId==null&&quoteIndex==null&&!chosen(cat)){
  const sample=marketPrices.findIndex(r=>r[0]===recommended(cat).id);
  if(sample>=0)quoteIndex=sample;
 }
 marketChoice=null;
 const info=marketPrices[quoteIndex??-1],p=info?products[info[0]]:productId!=null?products[productId]:chosen(cat)||recommended(cat);
 const currency=info?.[2]||'CNY';
 const input=(k,label,value,step='any')=>'<label>'+label+'<input id="'+k+'" type="number" min="0" inputmode="decimal" step="'+step+'" value="'+value+'"></label>';
 const byType=byCat[cat];
 const rows=marketPrices.map((r,i)=>[r,i]).sort(([a],[b])=>Number(products[b[0]].cat===cat)-Number(products[a[0]].cat===cat));
 const quick=rows.map(([[id,city,cc,price,qty,ref,note],i])=>{
  const pr=products[id],demo=landed(pr.price,price,qty,exchange[cc],0,0);
  return '<article class="market-row"><div><b>'+esc(pr.name)+' · '+city+'</b><small>'+note+'</small></div>'+
  '<div><span>国内 '+money(pr.price)+'</span><small>'+cc+' '+price+' × '+qty+' ≈ '+money(demo.total)+'</small></div>'+
  '<span class="benefit">'+(demo.delta>=0?'顺路省 ':'国内省 ')+money(Math.abs(demo.delta))+'</span>'+
  '<div>'+marketLink(ref,'当地标价页')+'<button data-quote="'+i+'">'+(i===quoteIndex?'已载入 ↑':'代入计算 ↑')+'</button></div></article>';
 }).join('');
 root.innerHTML='<div class="shop-head"><div><h2>上海先买，还是顺路买？</h2><p>从上海出发，先备好影响安全和合脚的装备。路上只为确有需要的款式比价。</p></div><button class="mode" data-go="order">购买顺序</button></div>'+
 '<div class="market-picker"><label>装备品类<select id="marketCat">'+names.map((n,i)=>'<option value="'+i+'" '+(i===cat?'selected':'')+'>'+n+'</option>').join('')+'</select></label>'+
 '<label>国内参考型号<select id="marketProduct">'+byType.map(x=>'<option value="'+x.id+'" '+(p.id===x.id?'selected':'')+'>'+esc(x.name)+' · '+money(x.price)+'</option>').join('')+'</select></label></div>'+
 '<div class="buyer-tip"><b>'+channelAdvice[cat][0]+'</b>　'+channelAdvice[cat][1]+originPair(p)+' <button data-detail="'+p.id+'">查看商品</button>　'+buy(p)+'</div>'+
 '<section class="money-box"><div class="cash-head"><h3>顺路比价计算器</h3>'+marketLink('a20','查中国银行牌价')+'</div>'+
 '<p>'+(info?info[1]+'　'+info[6]+' '+marketLink(info[5],'查看当地标价'):'国内门店用 CNY。境外按当地单价输入，汇率默认值仅供试算。')+'</p>'+
 '<div class="cash-form">'+input('baseCNY','国内整套到手价 · 元',p.price)+'<label>当地币种<select id="localMoney">'+Object.keys(exchange).map(c=>'<option '+(currency===c?'selected':'')+'>'+c+'</option>').join('')+'</select></label>'+
 input('ticket','当地单件标价',info?.[3]??'')+input('units','买几件与国内同量',info?.[4]??(cat===1||cat===4?2:1),1)+input('currencyRate','1 当地货币折合人民币',exchange[currency])+input('payFee','支付手续费 · %',0)+input('addCNY','税费、行李、绕路 · 元',0)+'</div>'+
 '<div id="cashResult" role="status"></div><small>实际价按单价 × 件数 × 汇率 ×（1 + 手续费率），再加额外开支。只加这次购物产生的支出，已确认退税可先从标价扣除。若牌价按 100 单位公布，先除以 100。</small></section>'+
 '<h3>香港与新加坡 · 看完价差再决定</h3><p>2026 年 12 月 15 日整理的公开页面样本，含历史价与缺货款。下表固定用示例汇率 1 港元折 0.90 元、1 新元折 5.40 元，未计额外费用。点「代入计算」修改。</p>'+
 '<div class="market-list">'+quick+'</div><h3>同一趟行程怎么安排</h3><div class="city-notes">'+[
 ['上海 · 先试再下单','带水瓶和常穿衣物去试背，鞋和袜一起试。去青浦徒步若顺路再逛赵巷，专程来回另计车费。','d21','上海商务委 · 赵巷'],
 ['香港 · 旺角与港岛','波鞋街方便比较鞋型，户外专款要先问库存。行李紧张时优先补袜子和小件。','m25','旅发局 · 波鞋街'],
 ['新加坡 · 市区补给','雨林出发前一天核对门店自提和开门时间。轻量雨具、水袋比较货号，别把短促价当日常价。','m27','迪卡侬 · 门店'],
 ['首尔 · 先看租借','偶尔登山可先询问登山旅游中心的鞋服租借，确认店址、尺码、归还时间和押金。','m24','首尔登山旅游中心']
 ].map(([t,d,k,l])=>'<article><b>'+t+'</b><p>'+d+'</p>'+marketLink(k,l)+'</article>').join('')+'</div>'+
 '<p class="tip-tail">国内山镇可按可靠补给点买水和熟食，境外保修、税费、行李和通关以实际规则为准。长途出行前看一遍 <button data-club="'+chapters.findIndex(x=>x[0]==='abroad')+'">境外准备课 →</button></p>';
 $('#marketCat').onchange=e=>{cat=+e.target.value;compareIds=[];history.replaceState(null,'','#where-'+ids[cat]);shopGuide()};
 $('#marketProduct').onchange=e=>shopGuide(null,+e.target.value);
 $('#localMoney').onchange=e=>{$('#currencyRate').value=exchange[e.target.value];calcTravel()};
 document.querySelectorAll('.cash-form input').forEach(el=>el.oninput=calcTravel);
 calcTravel();
}
document.addEventListener('click',e=>{
 const picked=e.target.closest('button[data-quote]');
 if(!picked)return;
 const i=+picked.dataset.quote;
 cat=products[marketPrices[i][0]].cat;compareIds=[];history.replaceState(null,'','#where-'+ids[cat]);
 shopGuide(i);$('#workspace').scrollIntoView({block:'start'});
});
// Each field exercise links back to gear and to an example from the route atlas.
const chapters=[
 ['sh','上海起步','怎么选第一条线','共青森林公园','w2','packs','先走有多个出口的短环线，再去佘山走上下坡。','在上海市区找一条能随时结束的短线。第一次只测试鞋袜和背包。','带上实际要用的水和外套，走 20 分钟后记录肩带、脚趾、后跟的感受。','再找有台阶的小山。若有持续压痛，先缩短距离并调整装备。','能说出两处提前结束的位置，知道最近的公共交通。','a18','登山安全须知'],
 ['clock','上海起步','从返程时间倒推折返点','杭州玉皇山','w83','lights','下山后还要换地铁和高铁，先给接驳留时间。','记下日落、关门和末班接驳三个时间，取最早一个，再减安全余量。','如果要在 16 时前出山，预计返程走两小时，另留一小时机动，最晚 13 时就该折返。','在手机设闹钟，遇湿滑或体力下降提前回。环线改用预先确认的中途出口。','把自己的折返时间和触发条件发给同行者。','d25','美国国家公园管理局 · 行程准备'],
 ['map','上海起步','手机离线也能找到出口','佘山双山','w11','power','没信号前先把底图、路口和返程信息留在手机里。','在两步路等工具里核对轨迹起终点、方向、最近记录和合法开放范围。下载对应区域的离线底图并保存路线。','出门前在熟悉位置暂时关闭移动数据，确认能缩放地图、看定位和读取路线，随后恢复网络。','把入口、岔路、出口和备用车站另存截图，发给同行者。现场封闭时不跟着旧轨迹穿越。','在无数据网络的条件下指出起点和第二个出口。','a17','新西兰山地安全委员会 · 单日徒步'],
 ['fit','上海起步','装满再试背，找出压肩原因','世纪公园','w79','packs','用双肩包里的真实重量测试，不用身高直接选背长。','先按品牌办法量背长，装水和外衣，贴背放重物。腰封对准髋骨上缘，再调肩带。','走平路、上台阶、转身各一次，看看腰封有没有下滑，包顶是否妨碍抬头。','每次只改一处，重复同一段。调到极限仍压肩就换背长或包型。','在两款包上各试一次，写下更稳的腰封和更顺手的侧袋。','fitb','REI · 背包调节'],
 ['down','江浙山路','双杖下石阶怎么放','苏州天平山','w12','poles','在宽阔缓坡练落点，先稳再走。','平地调到肩放松、手肘接近直角，分别试压两根锁扣。','缓坡小步走，杖尖落在看得清的稳固地面。下台阶先确认落脚处，别用杖尖探湿缝。','窄路会车、过桥或扶栏前到平处收好杖，保留双手。','连续走十级宽台阶，能停住、换方向，杖节不回缩。','poleb','REI · 登山杖'],
 ['wet','江浙山路','出门后下雨，先保护什么','九溪十八涧','w16','rain','湿冷时先保住备用干衣和返程能力。','出门前把干衣袜与电子设备分别密封。防雨外层放在伸手可取的位置。','开始落雨就找安全平地加外层，套雨罩。调整帽檐，留出侧面视野和散热。','沟谷水位上涨、听到雷声或开放条件改变时放弃原线路，按预案去安全地点。','不倒出包内其他物品就能取出雨衣、头灯和地图。','a3.1','香港渔护署 · 郊游守则'],
 ['cold','江浙山路','冬季无雪也要分行走和停留','松江天马山','w48','warm','上坡控制出汗，停下来先挡风。','把排汗层、保暖中层和防风雨外层分开。另留一套装进防水袋的干燥保暖衣。','接近爬坡路口先开拉链。停步前选好避风处，趁身体还暖加衣。','手脚发冷、衣服湿透或同行者状态异常时停止加码行程，尽快避风、求助或撤离。遇冰雪改线。','戴着手套也能拉开拉链，取出干衣和头灯。','a24','REI · 分层穿衣'],
 ['light','江浙山路','天黑前把头灯用顺手','苏州虎丘','w82','lights','在家先练解锁、低亮和备用供电。','查清主灯的锁定、解锁和剩余电量指示。实走前充满，带兼容备用电源。','在熟悉的平地试中低亮，灯头朝前下方，能看到脚边也不直照同行者。','预计延误时先通知联系人，再走熟悉的开放出口。失去方向就停止盲走并求助。','不看说明书能在暗处开灯，手机仍有电联系。','light','REI · 低光徒步'],
 ['thunder','天气与环境','雷雨来得早，什么时候取消','武隆龙水峡','h249','rain','雷暴或暴雨预警下，先更换当天计划。','出门前对照逐小时预报和景区公告，标出正规建筑、车站和可取消的交通。','听见雷声就尽快去坚固封闭建筑或硬顶封闭车内，离开水边、山脊和孤树。凉亭不能提供可靠保护。','最后一声雷过后至少等 30 分钟，再结合预警和路况决定是否恢复。峡谷涨水不进入。','在出发前就选好一个能替代山线的室内去处。','a15','美国国家气象局 · 雷电安全'],
 ['bug','天气与环境','湿地观鸟兼顾防虫','崇明东滩','w3','optics','望远镜先调好，在栈道上停步再观察。','穿长裤，按标签使用驱蚊产品。出发前对远处静物调好目距和屈光度。','在观鸟窗前先肉眼找到鸟，再举镜。不追、不投喂、不离开开放栈道。','回家检查衣裤和皮肤是否附着蜱虫，清洗晾干用品。','能看见一个完整圆形画面，并能迅速找到同一只鸟。','d26','美国疾控中心 · 蚊蜱防护'],
 ['food','天气与环境','水和路餐怎么分装','太湖鼋头渚','w86','bottle','把转车时间也算进补给计划。','查清沿途可靠饮水点。按气温、强度、个人经验和路线时长估量，另留应对延误的水。','主食、顺手小份和应急备用单独装，选自己吃过的食物。高温或长爬升时重新评估消耗。','在最后一个可靠补给点清点余量。水不够时缩短路线，不依赖沿途溪水。','回家记下本次喝掉和剩余的量，下次在相似天气下调整。','a11','REI · 一日徒步准备'],
 ['overnight','国内过夜','住一晚，山上只背什么','两天的牛首山','w84','dry','把酒店用品与日间装备分成两袋。','入住时问清次日寄存和取回时段。洗漱、替换衣物放住宿袋，贵重品随身。','徒步包留水、餐、应急保暖、防雨、导航、照明、急救和返程材料。别把应急层留在酒店。','出站前把湿衣和干衣分开，按取行李的绕路时间倒推末班车。','不用回住处也能应付天气变化。野外过夜另做专项准备。','a4','美国国家公园管理局 · 装备清单'],
 ['train','国内过夜','高铁转公交，杖和包怎么放','宁波雪窦山','w87','poles','从上海出发前先试一次整套打包。','双杖收至最短，用保护套盖好杖尖，固定上下两处。进站前查当次承运方对行李的要求。','证件和车票放在随手能取的位置，在车厢内把包带收好，按规定存放行李。','下车后先确认返程车站、接驳点和取包处。雨天加长转车时间。','提起包摇一摇，没有突出杖尖或松垂带子。','rail','铁路 12306 · 乘车查询'],
 ['abroad','出境准备','机票买好后先核对哪四件事','新加坡武吉知马','h253','power','证件、入境、步道和行李分别核对。','按证件种类和实际中转地核对入境、过境与有效期。把当地紧急电话、领保电话和保险文件离线留存。','查公园许可、封路、向导要求及保险活动范围。下载当地地图，收藏售票处和末班车。','逐段向航司查登山杖收运、锂电池、液体和行李尺寸。国内航段另查 3C 标识与召回。','离线状态能找到公园公告、返程凭证和紧急联络方式。','a8.1','中国领事服务网 · 常见问题'],
 ['hk','出境准备','香港山径的标距柱怎么看','麦理浩径第二段','h82','power','在地图上记录路段和标距柱编号。','离线保存渔护署路线图、入口和出口公交站。确认手里是对应路段，准备有效出入境证件。','遇标距柱记下编号、时间和行进方向，在地图上对照。到岔路再核一次。','若需救援，先确保自身位置安全，拨当地紧急电话，报告最近标距柱、方向及人员状况。','同行者能用同一编号在地图上找到你刚经过的位置。','a19.1','香港渔护署 · 标距柱与求助'],
 ['jungle','出境准备','热带林里把节奏放慢','双溪布洛湿地','h254','towel','避开午后暴晒，把雷雨备选排进日程。','看开放入口、步道通告和当天雷暴信息。准备水、排汗衣、驱蚊品和备用干袜。','食品封在包内，不靠近动物。林里按较慢队员的速度走，留意高温和潮湿路面。','遇封路或雷雨按园方安排离开。不要把凉亭、桥底或大树当作防雷建筑。','能从路线图上找出两个服务点和一个短程替代方案。','a7','新加坡国家公园局 · 徒步'],
 ['nz','出境准备','带用过的徒步鞋去新西兰','皇后镇山','h267','shoes','把清洁和申报安排在出发前。','拆下鞋带或鞋垫，刷净鞋底缝隙、杖尖及包底的泥沙、种子和植物碎屑。晾干再装。','把用过的户外装备和食品放在方便取出的位置，按入境申报问题如实填写，有疑问主动询问。','抵达后配合检查。出发前再看当地步道开放和天气，给跨时区第一天留恢复时间。','能一次拿出需要申报的物品，并说明用过的环境。','a10','新西兰初级产业部 · 入境申报'],
 ['green','出境准备','给下一位徒步者留一条干净的路','旧金山海岸','h268','dry','境内外都按当地开放边界和垃圾规则走。','拆掉多余包装，带可密封垃圾袋，提前查厕所和补水点。','在标记道路上行走，弯道不切坡，遇动物保持距离，食物收好。','带走果皮、纸巾和包装，不采集石头和植物。离开前互相检查休息处。','终点能清点带入的全部包装。','a16','美国国家公园管理局 · 无痕原则']
];
let chapter=-1;
const lessonRef=key=>fieldSources[key]||refs[key]||(key==='rail'?'https://www.12306.cn/index/':'https://www.rei.com/learn/expert-advice/trekking-poles-hiking-staffs.html');
function fieldGuide(){
 const topics=uniq(chapters.map(c=>c[1])),entry=chapters[chapter];
 const atHome='<button class="mode" data-club="-1">全部课程</button>';
 const done=read('studied');
 const item=i=>{
  const [slug,group,name,where]=chapters[i];
  return '<button class="class-tile" data-club="'+i+'"><small>'+pad(i+1)+'　'+(done.includes(slug)?'✓ 已练习':group)+'</small><b>'+name+'</b><span>'+where+' →</span></button>';
 };
 let body='';
 if(entry){
  const [slug,topic,name,place,key,gear,lede,...rest]=entry;
  const [one,two,three,check,ref,source]=rest;
  const id=ids.indexOf(gear);
  body='<article class="exercise"><header><span>'+topic+'　/　'+pad(chapter+1)+'</span>'+atHome+'</header><h2>'+name+'</h2><p>'+lede+'</p><ol>'+[one,two,three].map(t=>'<li>'+t+'</li>').join('')+'</ol>'+
  '<div class="try-row"><b>这次练习</b>　'+check+' <button class="mode" data-done="'+chapter+'" aria-pressed="'+done.includes(slug)+'">'+(done.includes(slug)?'✓ 已练习':'标记已练习')+'</button></div>'+
  '<div class="study-links"><a href="holidays.html#open='+key+'">'+place+' · 看路线 →</a><button data-lesson="'+id+'">'+names[id]+'用法</button><button data-open-cat="'+id+'">看装备</button>'+ext(lessonRef(ref),source)+'</div></article>'+
  '<h3>接着练</h3><div class="class-grid">'+[1,2,3].map(j=>item((chapter+j)%chapters.length)).join('')+'</div>';
 }else body='<div class="shop-head"><div><h2>徒步课堂</h2><p>从上海附近先练一遍，再带去更远的山。练习进度保存在这台设备。</p></div><b>已练习 '+chapters.filter(c=>done.includes(c[0])).length+' / '+chapters.length+'</b></div>'+
 '<div class="study-links"><button data-go="lessons">30 类装备使用教程</button><button data-go="notes">抖音与小红书笔记</button><button data-go="prepare">出发检查</button></div>'+
 topics.map(t=>'<h3>'+t+'</h3><div class="class-grid">'+chapters.map((c,i)=>c[1]===t?item(i):'').join('')+'</div>').join('');
 root.innerHTML='<div class="academy">'+body+'</div>';
}
document.addEventListener('click',e=>{
 const b=e.target.closest('button[data-done]');if(!b)return;
 const id=chapters[+b.dataset.done][0],done=read('studied');
 save('studied',done.includes(id)?done.filter(k=>k!==id):[...done,id]);fieldGuide();
});
Object.assign(refs,{b10:fieldSources.b10,bladderCare:fieldSources['a12.1'],gaiterFit:fieldSources.a13,birding:fieldSources.a14,pad:fieldSources.b41||products[258].src});
lessonExtra.push(
 ['饮水袋灌装与清洗','连续走动不方便频繁取瓶','先用清水灌装，接好吸管，轻压确认接口和封口不漏。','竖放进背包水袋仓，吸管穿过预留口固定在肩带上，别让咬嘴拖到地面。','回家拆下吸管和咬嘴，按说明清洗，撑开袋体彻底晾干。','每次休息看余量，预留独立的备用水。',[],'bladderCare'],
 ['给满载背包套罩','小雨中保护包面，或临时防尘','先把干衣和电子设备分别密封。把背包外部松垂带子收起。','从包顶向下罩，沿四角收好松紧边，扣住防脱带，别盖住肩带和腰封。','放回侧袋水瓶后再走几步，检查排水位置。回家摊开晾透。','普通雨罩背部开口，不能整包防水。',[],'b10'],
 ['试穿防沙绑腿','湿草、砂石或容易灌入碎屑的路段','先穿好袜子和鞋，分清左右脚，按型号决定是否要先套腿。','有底带的放在足弓凹处，前钩对准鞋带。无底带款确认鞋跟连接点兼容。','小步走楼梯，确认没有松垂的带子或勒脚。结束后刷掉砂石。','防沙绑腿不能替代涉水和冰雪专项防护。',[],'gaiterFit'],
 ['擦汗巾和换洗衣分装','潮湿林间、住一晚或长时间通勤','出发前先洗一次，确认是否容易掉色，和镜头布分开。','放在容易取的位置。擦汗后拧干，别盖住手机和证件。','回程先独立装湿巾，抵家按洗标清洗并完全晾干。','湿毛巾不要长时间裹住脖子吹冷风。',[],'dayhike'],
 ['短休坐垫怎么放','吃路餐、观鸟和低温休息','选允许停留且不挡路的平地，先移开可能刺破垫子的尖物。','展开泡沫垫，充气款按阀门说明调节。坐前确认不向坡下滑。','离开前抖掉泥沙，脏面向内收起，回家擦干。','远离崖边、急流和落石区。',[],'pad'],
 ['手持双筒观鸟','湿地、海岸或山脊远眺','先把挂带调到不影响行走的长度，停稳后调眼罩和目距，直到看到一个完整圆形。','找固定物，按说明分别调中心对焦和屈光度。先用裸眼锁定，再保持方向举镜。','观察时双肘靠身体，走动前放下镜子。先吹掉浮尘再用镜头布。','绝对不要用望远镜看太阳，不要一边举镜一边走。',[],'birding']
);
