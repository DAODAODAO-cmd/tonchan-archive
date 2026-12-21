const fs=require('fs');
function load(f,k){const s=fs.readFileSync(f,'utf8');const i=s.indexOf('window.'+k+' =');global.window={};eval(s);return {pre:s.slice(0,i),obj:window[k]};}
function save(f,k,L){fs.writeFileSync(f,L.pre+'window.'+k+' = '+JSON.stringify(L.obj,null,1)+';\n');}
const H=load('data/hub.js','HUB'), A=load('data/archive.js','ARCHIVE');
const hub=H.obj, ar=A.obj;
const news=[
{date:'2026-12-20',tag:'SNS',title:'本人X：感谢收看《麦斯》第15话，今天也有刀舞演出',text:'工作人员代发；谢谢大家看第15话，说今天《陽伝》也请多关照。',url:'https://x.com/keisuke_higashi/status/2134450511042798034',event:'e77'},
{date:'2026-12-20',tag:'SNS',title:'本人X：《麦斯》开播时发“开始了哦”',text:'第15集播出时发的，原文“はじまったよーー！！”，后面跟了个小猫表情，就这一句。',url:'https://x.com/keisuke_higashi/status/2134439534666625272',event:'e77'},
{date:'2026-12-19',tag:'SNS',title:'本人X：刀舞《陽伝》大阪第十天结束，祝「きっくん」第200场',text:'谢谢大阪第十天来看戏的观众；说今天是“きっくん”的第200场演出，最近迎来纪念场次的人一个接一个，这也算是十周年走过来的轨迹吧。明天也请多关照。',url:'https://x.com/keisuke_higashi/status/2134269818828464540',event:'e78'},
];
hub.news=[...news,...hub.news];
if('updated' in hub) hub.updated='2026-12-20';
const vids=[
{id:'rEnn9gsZ2cc',title:'《十二支十色》第15话预告：回顾至今的拍摄（东启介在演员表里）｜【予告】仮面ライダーマイス　十二支十色　十五話　これまでの撮影を振り返ろう！あの日あの時！',channel:'東映特撮YouTube Official',type:'预告／宣传',platform:'YouTube',sourceType:'官方／机构',url:'https://www.youtube.com/watch?v=rEnn9gsZ2cc',thumbnail:'https://i.ytimg.com/vi/rEnn9gsZ2cc/hqdefault.jpg',uploadDate:'2026-12-19',dateLabel:'2026.12.19 上传',duration:'0:15'},
{id:'BV1a9UJzmE68',title:'第15集《凤凰的征兆》完整版（B站中字）｜【中日字幕15/完整】麦斯兔升华首战！优菜凤凰之力暴走！假面骑士麦斯第15集《凤凰的征兆》',channel:'航海水上ライオン連合',type:'剧集cut',platform:'B站',sourceType:'字幕搬运',url:'https://www.bilibili.com/video/BV1a9UJzmE68/',thumbnail:'https://i0.hdslb.com/bfs/archive/ea207be608d7d8ea81b2389966a412f906b2e34b.jpg',uploadDate:'2026-12-20',dateLabel:'2026.12.20 B站上传',duration:'33:53'},
{id:'BV14AUnzrEkn',title:'《十二支十色》第15话 回顾至今的拍摄（B站中字），华武利在演员表里｜【中日字幕15-EX】“尼耶鲁布”身份不简单！名场面回顾&幕后大公开！麦斯十二支十色 第15集 回顾至今的拍摄！那一天 那一刻！',channel:'航海水上ライオン連合',type:'幕后／拍摄',platform:'B站',sourceType:'字幕搬运',url:'https://www.bilibili.com/video/BV14AUnzrEkn/',thumbnail:'https://i1.hdslb.com/bfs/archive/7c09341b310290b7ed09b71dfef4c04ddda86eaa.jpg',uploadDate:'2026-12-20',dateLabel:'2026.12.20 B站上传',duration:'12:17'},
{id:'BV1iyUJz9EHX',title:'第16集加长PV＋官网预告＋第15集花絮（B站中字），红猫（华武利）的过去要揭晓｜【中日字幕16-PV】马老爹&前代麦斯 红猫&虎哥 过去揭晓！麦斯第16集《麦斯的心愿》加长PV&官网预告&第15集花絮',channel:'航海水上ライオン連合',type:'预告／宣传',platform:'B站',sourceType:'字幕搬运',url:'https://www.bilibili.com/video/BV1iyUJz9EHX/',thumbnail:'https://i2.hdslb.com/bfs/archive/9420461853cac32d5f767af2363398e02cb6d293.jpg',uploadDate:'2026-12-20',dateLabel:'2026.12.20 B站上传',duration:'2:33'},
];
const e=ar.events.find(x=>x.id==='e77');e.videos=e.videos||[];
for(const v of vids){ if(ar.videos.some(x=>x.id===v.id)) continue;
 ar.videos.push({id:v.id,title:v.title,channel:v.channel,type:v.type,platform:v.platform,sourceType:v.sourceType,url:v.url,source:v.url,thumbnail:v.thumbnail,uploadDate:v.uploadDate,years:['2026'],dateLabel:v.dateLabel,duration:v.duration,playlists:[],asset:''});
 if(!e.videos.some(x=>x.url===v.url)) e.videos.push({title:v.title,url:v.url});}
save('data/hub.js','HUB',H);save('data/archive.js','ARCHIVE',A);
