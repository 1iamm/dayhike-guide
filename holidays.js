'use strict';
const worldwide=journeys.concat(holidayAdditions).map(s=>{
 const [province,city]=s.place.split('·'),[low,high]=priceTable[s.rating[0]];
 const band=s.days<=5?1:s.days===6?2:s.days<=10?3:s.days<=15?4:5;
 const [diff,view,fame]=s.rating.slice(1).split('').map(Number);
 const saving=rateSavings(high);
 const multi=s.walk.endsWith('d');
 const region=regionFor(s.id);
 const tags=topics.filter((_,i)=>matches[i].test(s.title+s.path+s.view));
 const alert=province==='日本'?'近期避免前往':[237,239,240].includes(s.id)?'先查安全提醒':mountainRisk.has(s.id)?'高海拔':s.id===238?'只走第一段':s.id===62?'仅上虎跳':'';
 const maxH=multi?null:Number(s.walk.split('-').at(-1));
 const photos=(scenery[s.id]||[]).map(([title,page,license,url,author],i)=>({
   path:'landscapes/'+s.id+'-'+i+'.webp',title,caption:s.place.replace('·',' · '),page,license,url,author
 }));
 return completeRoute({...s,key:'h'+s.id,near:false,province,city,low,high,diff,viewScore:view,fame,saving,multi,region,band,tags,alert,photos,maxH});
});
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
 if(s.advice)gear.push(...(s.id===267?['洁净无泥的鞋底与杖尖']:s.id===254?['观鸟镜']:s.id===258?['快干毛巾']:[]));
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
