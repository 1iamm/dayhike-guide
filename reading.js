// Only public post IDs and source URLs belong here. Never store viewer-specific URL parameters.
const notes = {
  stones: {
    id: '6999919b0000000015038e63', author: '松饼同学', lesson: 1,
    title: '一人爬苏州灵白线｜新手趣味徒步路线打卡',
    subject: '石坡上，何时把杖收起来',
    observation: '作者在约五小时的灵白线行程中遇到密集岔路和连续石坡。部分下坡需要腾手抓扶，作者觉得手套比一直拿杖更实用。',
    practice: '出发前练一遍把两支杖固定在包外。遇到需要双手的路段，在前面的平地就收杖，别等站上陡坡才整理。'
  },
  roots: {
    id: '6a1bd27d000000003700da56', author: '下雨图不下雨', lesson: 4,
    title: 'Hiking｜二刷Heather Lake Trail',
    subject: '雨后泥路，坡缓也可能难走',
    observation: '这次徒步虽只有三个多小时，前一日降雨却使树根和石块之间满是泥。作者还提到全程没有手机信号，湖边一停步就有很多蚊虫。',
    practice: '看前一天的降雨量，再决定是否带双杖。干袜放在单独密封袋里，离线底图和驱虫用品在进山前备好。'
  },
  creek: {
    id: '695e4b41000000001a0334ee', author: '上帝的行李箱', lesson: 11, lang: 'en',
    title: '高黎贡山五道溪徒步攻略', translated: true,
    subject: '短线也可能没有补给和信号',
    observation: '作者写到，往返约三四小时的五道溪路线多次经过溪流，沿线没有商店和手机信号。文中建议备水、雨具和干衣，并提前下载地图。',
    practice: '把雨具放外侧，干衣和电子设备分开密封。遇到无法确认水深、流速或出口的溪段，改线或折返。'
  },
  shore: {
    id: '69b75fa9000000002302081f', author: 'Q大娴', lesson: 7,
    title: '大鹿港→柚柑湾→鹅公湾',
    subject: '沿海走五小时，商店却在终点',
    observation: '作者记录了从上午走到下午的海岸行程，途中几乎没有可靠的饮水补给，直到鹅公湾才有商店。涨潮也影响了通行。',
    practice: '按途中最长的一段无补给时间备水。出发前查潮汐、开放情况和撤退路线，空瓶、包装一起带走。'
  },
  shell: {
    id: '69e5e352000000001f00167e', author: '晁温柔', lesson: 3,
    title: '亚洲身材的“本命冲锋衣”选这个',
    subject: '扣紧腰封后再试外套',
    observation: '作者用探路者 HIMEX33 讲了抬手握杖、弯腰系鞋带、转头看路和戴手套拉拉链时的感受，特别留意腋下堆料与后背牵扯。',
    practice: '借用这几个动作测试自己的雨衣和抓绒。试穿时背上包、扣好腰封。不要把这件样衣的防水表现套用到别的型号。'
  },
  light: {
    id: '69a2bcc80000000022032e40', author: '聆山_Hearmont', lesson: 2, lang: 'en',
    title: '麦理浩径五天四晚，我带了些什么',
    subject: '从一次头灯没电看备用照明',
    observation: '作者的多日行程中，其他电子设备电量够用，头灯却一度耗尽。文中也提到，临出发加了许多零散物件，却低估了正餐需求。',
    practice: '一日线也要单独检查头灯。带匹配的线或备用电池，别照搬多日线的电源数量。想减重，可以先精简多余包装。'
  }
};

const films = {
  pack: {
    id:'7377710910753803535', lesson:0, time:'00:16–00:24、00:41–00:52',
    title:'MH500 系列背包的腰封和侧袋',
    observation:'镜头展示了背部网架、加宽腰封、侧袋和水袋出水口。视频介绍的容量和分码与本页 25L 款不同。',
    practice:'试背时先放进自己的水杯和薄外套，走几步后试着取水。旧款的身高分码和赠品不用于判断 25L 款。'
  },
  fit: {
    id:'7540508237100043561', lesson:0, time:'00:04–00:19、00:25–00:40',
    title:'神秘农场背板调节与试背检查',
    observation:'演示者先请人量背长，再调背板、上肩试背。最后从侧面检查肩带是否悬空或压肩，以及腰封是否均匀承重。',
    practice:'可以借用量背长和侧面检查的方法。背板调节片只适用于相应结构，其他背包按本款说明调。'
  },
  terrain: {
    id:'7582120551313935626', lesson:1, time:'02:18–02:50、04:51–06:10',
    title:'孙斌示范上坡和下坡的落杖位置',
    observation:'上坡段示范杖尖靠近身体、向后推送。下坡段把杖放在前下方建立支点，再让脚跟进。片尾强调按手臂和身体感受调整。',
    practice:'先在缓坡走十步。肩膀一直耸起就重新调长度，下坡若需要探身够地就缩短落杖距离。'
  },
  lever: {
    id:'7714860981821787442', lesson:1, time:'00:15–00:19',
    title:'挪客长风 UL 的外锁开合特写',
    observation:'演示者打开外锁，滑动杆节调整长度，再把扳扣合回。画面中是五节长风 UL。',
    practice:'只参考开合动作。晴雪 Base 的节数、刻度和收纳长度另看实物。两支杖各自锁好后轻压试滑。'
  },
  joint: {
    id:'7671555842415643914', lesson:1, time:'00:07–00:14、00:20–00:24',
    title:'折叠杖的收纳与连接处特写',
    observation:'片中展示了短杖放入侧袋、展开杖身和内连接绳的细节。虽然原标题提到腕带，实际重点在折叠结构。',
    practice:'折叠款先检查各段插接是否到位，再按说明张紧。三节伸缩杖不用照做，腕带穿法见本页步骤。'
  },
  map: {
    id:'7516820445753085203', lesson:8, time:'00:04–00:21',
    title:'两步路沿轨迹下载离线地图',
    observation:'先下载路线。再从轨迹详情右上角的更多菜单进入离线地图，选择沿轨迹下载、输入名称、选层级并按需叠加等高线。',
    practice:'放大看岔口和下撤点。若沿线下载的范围没覆盖备用路线，就额外补下相邻区域。'
  },
  share: {
    id:'7520459411253366056', lesson:8, time:'00:06–00:19、00:24–00:32',
    title:'两步路导入和分享轨迹文件',
    observation:'视频用两步路打开下载好的文件，点「导入此轨迹」，再从「我的」里的「轨迹」找到导入记录并加载到地图。分享时演示了导出 KML。',
    practice:'约同伴各自打开一遍，核对起终点和方向。分享轨迹后仍要分别下载离线地图，界面以自己的版本为准。'
  },
  meal: {
    id:'7543273970968399154', lesson:7, time:'02:03–02:38、02:39–03:10',
    title:'城市野人·龙哥谈路餐与补给时机',
    observation:'作者举了面包、坚果等可随手吃的食物，讨论了只带零食、拖到很饿才吃，以及包装笨重的问题。',
    practice:'轻装可以带饭团或面包作正餐，把小份零食放在腰包，再留一份无需加热的备用食物。'
  },
  rescue: {
    id:'7685355606118616329', lesson:10, time:'00:09–00:18、01:08–01:28',
    title:'央视一套访谈青岛消防员，讲解山中失温',
    observation:'消防员提到汗湿和风会加速散热，并讲到发抖、说话含糊等警示信号。后段讲解避风、换干衣和用保温毯，提醒不要喝酒取暖。',
    practice:'把干衣、帽子和应急毯放在容易取出的防水袋里，告诉同伴位置。出现异常尽快求救，按专业救援指导处理。'
  },
  power: {
    id:'7278513682634509605', lesson:2, time:'01:15–01:44、01:49–02:10',
    title:'小杨同学 Artwin 的长线照明与电源取舍',
    observation:'作者单独比较了可调光头灯和移动电源，讨论按需要降低亮度来延长使用时间。太阳能板属于他的长线场景。',
    practice:'常规一日线先试好看得清路面的亮度，确认手机、头灯能否共用充电线。无需按多日线的用电量采购。'
  }
};

function noteLinks(note) {
  const original = 'https://www.rednote.com/' + (note.lang || 'zh') + '/discovery/item/' + note.id;
  return '<div class="note-links">'+ext(original,'笔记网页')+
    '<a href="xhsdiscover://item/'+note.id+'">小红书 App 打开'+icon('link',14)+'</a>'+
    '<button data-copy-note="'+note.id+'">复制作者和标题</button></div>';
}

function sourceCard(key, inLibrary=false) {
  const post = notes[key], record = post || films[key];
  const label = post ? '小红书' : '抖音';
  const heading = post ? post.author : record.time;
  const links = post ? noteLinks(post) : '<div class="note-links">'+ext('https://www.douyin.com/video/'+record.id,'看抖音原片')+'</div>';
  const jump = inLibrary ? '<button class="source-jump" data-lesson="'+record.lesson+'">查看'+(record.lesson < 8 ? names[record.lesson] : labels[record.lesson-8])+'教程 '+icon('right',14)+'</button>' : '';
  return '<article class="field-source'+(post?' post':' video')+'"><div class="source-meta"><span>'+label+'</span>'+heading+'</div>'+
    '<h4>'+(record.subject || record.title)+'</h4>'+
    (post?'<div class="note-title">《'+record.title+'》'+(post.translated?'（译题）':'')+'</div>':'')+
    '<p>'+record.observation+'</p><p class="apply"><b>一日线用法</b>'+record.practice+'</p>'+
    links+jump+'</article>';
}

const noteCaveat = '笔记依据小红书公开收录的正文整理，未逐张核对配图。部分网页版限制浏览，可能需要登录或扫码，可用小红书 App 打开，或复制作者和标题查找。';
function library() {
  const isPost = mode === 'notes', items = isPost ? notes : films;
  root.innerHTML = '<div class="headline"><h2>视频与笔记</h2><button class="mode" data-go="lessons">返回使用教程</button></div>'+
    '<div class="tabs"><button data-go="notes" class="'+(isPost?'active':'')+'">小红书 '+Object.keys(notes).length+' 篇</button>'+
    '<button data-go="films" class="'+(!isPost?'active':'')+'">抖音 '+Object.keys(films).length+' 条</button></div>'+
    '<p class="lessonIntro">'+(isPost?noteCaveat:'按原片内容标注值得看的时间段。点开原片后可拖动到对应位置，标题采用本站归纳的主题。')+'</p>'+
    '<div class="source-grid library-grid">'+Object.keys(items).map(k=>sourceCard(k,true)).join('')+'</div>';
}

document.addEventListener('click',async event=>{
  const button=event.target.closest('button[data-copy-note]');
  if(!button)return;
  const note=Object.values(notes).find(n=>n.id===button.dataset.copyNote);
  const query=note.author+' '+note.title;
  try {
    await navigator.clipboard.writeText(query);
    button.textContent='已复制';
    setTimeout(()=>{button.textContent='复制作者和标题'},2000);
  } catch {
    const input=document.createElement('input');
    input.readOnly=true;input.value=query;input.setAttribute('aria-label','可手动复制的笔记信息');
    button.replaceWith(input);input.select();
  }
});
