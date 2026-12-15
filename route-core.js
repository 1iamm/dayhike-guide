'use strict';
const $=id=>document.getElementById(id);
const esc=t=>String(t).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const link=(url,label,c='')=>'<a href="'+esc(url)+'" class="'+c+'" target="_blank" rel="noopener noreferrer">'+esc(label)+' ↗</a>';
const encode=encodeURIComponent;
const priceTable={A:[800,1500],B:[1200,2200],C:[1800,3200],D:[2500,4500],E:[3500,6000],F:[4500,8000],G:[6000,10000],H:[8000,13000],I:[10000,16500],J:[13000,21000],K:[16000,26000],L:[20000,32000],M:[25000,40000],N:[32000,50000]};
const difficulty=['','轻松','入门','中等','较难','高难'];
const cn=s=>s.near||s.id<=106||(s.id>=241&&s.id<=252);
const dateRange=s=>s.split(',').map(x=>x.replace('-','–')+' 月').join('、');
function zoneForAddition(i){
 if(i<=252)return [245,246].includes(i)?'港澳':'内地';
 if(i<=260)return '亚洲其他';
 if(i<=265)return '欧洲';
 return i<=267?'大洋洲':'美洲';
}
const regionFor=i=>i>240?zoneForAddition(i):i<=106?([81,82,83,84,85].includes(i)?'港澳':'内地'):i<=167||i>=239?'亚洲其他':i<=207?'欧洲':i<=219?'大洋洲':i<=233?'美洲':'非洲';
const monthFits=(s,m)=>s.split(',').some(r=>{let [a,b]=r.split('-').map(Number);return !b?m===a:a<=b?(a<=m&&m<=b):(m>=a||m<=b)});
const walkTime=s=>s.near?s.hours+' 小时':s.walk.endsWith('d')?s.walk.slice(0,-1)+' 天':s.walk.replace('-','–')+' 小时';
const distinct=a=>[...new Set(a)];
const fmt=v=>v.toLocaleString('zh-CN');
const price=s=>'¥'+fmt(s.low)+'–'+fmt(s.high);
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

const attr=esc,external=link,unique=distinct;
const rateSavings=n=>n<=3200?5:n<=6000?4:n<=13000?3:n<=26000?2:1;
const words=t=>String(t).normalize('NFKC').toLowerCase().replace(/\s+/g,' ');
const nearWindow=location.pathname.endsWith('/trails.html');
const stages=[
 ['all','全部','所有行程'],['1','1 天','当天往返'],['2','2 天','2 天 1 晚'],
 ['3','3 天','3 天 2 晚'],['4-5','4–5 天','4–5 天假期'],['6','6 天','6 天假期'],
 ['7-10','7–10 天','7–10 天假期'],['11-15','11–15 天','11–15 天假期'],['16','16 天+','16 天及以上']
];
const perDay=s=>s.days<=3?String(s.days):s.days<=5?'4-5':s.days===6?'6':s.days<=10?'7-10':s.days<=15?'11-15':'16';
function completeRoute(s){
 s.stage=perDay(s);
 s.interests=Object.keys(outings).filter(k=>outings[k].test([s.nearby[0],s.nearby[1],s.stroll,s.eat,...(s.extras||[])].join(' ')));
 s.searchText=words([s.place,s.title,s.search,s.en,s.via,s.path,s.eat,s.stroll,s.view,...s.nearby,...s.tags,...s.interests,...(s.extras||[])].join(' '));
 return s;
}
