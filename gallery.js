'use strict';
// The two galleries use independent sets. Multi-stop itineraries combine the stops, never the transit days.
const seasons=[
 [/秋色|秋景|秋天|秋日|红叶|紅葉|autumn|fall colors/i,'秋色'],
 [/冬景|冬季|冬日|winter/i,'冬景'],
 [/春天|春季|春日|樱花|櫻花|springtime|spring blossom/i,'春景'],
 [/夏季|夏日|夏天|summer/i,'夏日'],
 [/落日|日落|晚霞|sunset|dusk/i,'日落'],[/日出|晨曦|sunrise|dawn/i,'日出'],
 [/雾中|晨雾|雲海|云海|misty|foggy|sea of clouds/i,'云雾'],
 [/雪景|雪山|snowfall|snowy|snow covered/i,'雪景'],[/夜景|夜色|at night|night view/i,'夜景'],
 [/雨天|雨中|雨后|rainy|after rain/i,'雨景'],[/瀑布|waterfall/i,'瀑布'],
 [/栈道|棧道|boardwalk/i,'栈道'],[/山径|trail\b|hiking path|登山道|步道/i,'步道']
];
function pictureHint(p){
 if(p.web)return '';
 return seasons.find(([re])=>re.test(p.title))?.[1]||'';
}
function uniqueFrames(items){
 const seen=new Set();
 return items.filter(p=>{
  const key=p.web?p.path:p.page;
  if(seen.has(key))return false;
  seen.add(key);return true;
 }).slice(0,30);
}
function expandFrame(row,label){
 const [id,title,page,license,url,author,specific]=row;
 const web=id.startsWith('https://');
 return {path:web?id:'views/'+id+'.webp',title,page,license,url,author,web,caption:specific||label};
}
for(const s of [...localRoutes,...worldwide]){
 const group=s.near?parts(s.item).map(w=>['w'+w.id,w.title.split(' · ')[0]]):[[s.key,s.title.split(' · ')[0]]];
 s.fresh=s.near?s.id>=76:s.id>=241;
 if(s.fresh)s.searchText+=' 本次新增';
 const take=(k,typ,label)=>(albums[k]?.[typ]||[]).map(r=>expandFrame(r,label));
 const main=[],town=[];
 for(const [k,label]of group){
  const extra=take(k,0,label);
  const stop=s.near?parts(s.item).find(w=>'w'+w.id===k):null;
  const townLabel=stop?stop.city.replace(' ',' · '):s.place.replace('·',' · ');
  const prev=s.photos.filter(p=>!s.near||p.path.startsWith('scenes/'+k.slice(1)+'-'));
  const moveAside=albums[k][3];
  if(moveAside){
   main.push(...extra);
   town.push(...prev.filter(p=>!main.some(m=>m.page===p.page)));
  }else main.push(...prev,...extra);
  const local=take(k,1,albums[k][2]);
  for(const pic of local){
   if(pic.caption.includes('地区示例'))continue;
   if(pic.caption.startsWith('当地及周边'))pic.caption=townLabel+' · 区域参考';
   else if(/[a-z]/i.test(pic.caption))pic.caption=townLabel+' · 周边';
  }
  town.push(...local);
 }
 s.photos=uniqueFrames(main);
 const used=new Set(s.photos.map(p=>p.web?p.path:p.page));
 s.townPhotos=uniqueFrames(town.filter(p=>!used.has(p.web?p.path:p.page)));
 s.searchText+=' '+words([...s.photos,...s.townPhotos].map(p=>p.caption+' '+pictureHint(p)).join(' '));
}
let localView=false;
const frames=s=>localView?s.townPhotos:s.photos;
function thumbnails(items,n,local){
 return '<div class="filmstrip">'+items.map((p,i)=>'<button data-gallery-index="'+i+'" data-album="'+(local?'local':'main')+'" aria-label="'+esc(p.caption)+' 第 '+(i+1)+' 张" aria-pressed="'+(n===i)+'"><img alt="" loading="lazy" src="'+esc(p.path)+'">'+(pictureHint(p)?'<span>'+pictureHint(p)+'</span>':'')+'</button>').join('')+'</div>';
}
function localStrip(s){
 return s.townPhotos.length?'<p class="town-hint">点图查看周边与在地生活，部分照片取自同城或同地区。</p>'+thumbnails(s.townPhotos,-1,true):'';
}
function gallery(s,n){
 const roll=frames(s),p=roll[n],label=[p.caption,pictureHint(p)].filter(Boolean).join(' · ');
 const tab=(local,count,title)=>'<button data-gallery-index="0" data-album="'+(local?'local':'main')+'" aria-pressed="'+(localView===local)+'">'+title+'　'+count+'</button>';
 return '<div class="album-tabs">'+tab(false,s.photos.length,'沿途与景区')+(s.townPhotos.length?tab(true,s.townPhotos.length,'周边吃逛'):'')+'</div>'+
 '<div class="viewer"><img src="'+esc(p.path)+'" alt="'+esc(label)+'" decoding="async">'+
 '<button class="prev" data-photo="-1" aria-label="上一张实景">'+icon('left',22)+'</button><button class="next" data-photo="1" aria-label="下一张实景">'+icon('right',22)+'</button>'+
 '<span aria-live="polite">'+esc(label)+'　'+(n+1)+' / '+roll.length+'</span></div>'+
 thumbnails(roll,n,localView)+
 '<details class="credit"><summary>查看图源与许可 · 照片覆盖目的地及周边，非实时路况</summary><p>'+photoStamp(p)+'</p><p>季节和场景标签取自照片原题。外站缩略图可点图源查看原页面。</p></details>';
}
function selectFrame(i,local,focus){
 if(!current||!$('gallery'))return;
 localView=local&&current.townPhotos.length>0;
 const roll=frames(current);
 photoNo=(i+roll.length)%roll.length;
 const box=$('gallery');
 box.innerHTML=gallery(current,photoNo);
 const node=box.querySelector('.filmstrip [aria-pressed="true"]');
 if(node)node.parentNode.scrollLeft=Math.max(0,node.offsetLeft-(node.parentNode.clientWidth-node.offsetWidth)/2);
 if(focus)box.querySelector('[data-photo="'+focus+'"]')?.focus({preventScroll:true});
 if(box.getBoundingClientRect().top<sheet.getBoundingClientRect().top+50)sheet.scrollTo(0,0);
}
function movePhoto(step){
 if(current)selectFrame(photoNo+step,localView,document.activeElement?.dataset.photo);
}
function tripLessons(s){
 const humid=s.tags.some(t=>/海岸|峡谷|湿地|湖泊|江岸/.test(t));
 const forest=s.tags.some(t=>/森林|林地/.test(t));
 const field=!cn(s)||s.region==='港澳'?s.province==='新西兰'?'nz':s.province==='新加坡'?'jungle':s.region==='港澳'?'hk':'abroad':s.multi?'overnight':humid?'wet':s.diff>=3?'down':'sh';
 const gear=forest?'gaiters':humid?'dry':s.diff>=3?'poles':'packs';
 return '<div class="trail-training"><b>按这条线做准备</b><div class="links">'+
 '<a href="./#field-'+field+'">出发前练习 →</a><a href="./#guide-'+gear+'">'+(forest?'防沙绑腿':humid?'防水收纳':s.diff>=3?'双杖选择':'背包选择')+' →</a><a href="./#where-'+gear+'">国内买还是顺路买 →</a></div></div>';
}
