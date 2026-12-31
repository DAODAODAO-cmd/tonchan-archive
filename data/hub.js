/*
  东启介资讯站 · 首页数据
  ------------------------------------------------------------
  更新方法（详见 README.md）：
  1. 改 updated 日期。
  2. 新消息加到 news 数组最上面：{ date, tag, title, text, url }
  3. 正在进行的作品改 now；新周边加到 goods。
  4. 作品／采访／杂志／广播的完整记录写在 data/archive.js 的 events 里，
     首页的“即将到来”和分类栏目会自动从那里读取。
  图片：只用官方公开的剧照／海报／宣传图，写明出处。FC会员内容与图片一律不放。
*/
window.HUB = {
 "updated": "2026-12-27",
 "profile": {
  "name": "东启介",
  "nameJa": "東 啓介",
  "kana": "ひがし けいすけ",
  "roman": "Keisuke Higashi",
  "nicknames": [
   "とんちゃん",
   "とんすけ"
  ],
  "tagline": "舞台、音乐剧、影视都在演。身高190cm，书道六段，喜欢弹钢琴和拍照。",
  "facts": [
   [
    "生日",
    "1995年7月14日"
   ],
   [
    "出身",
    "东京都"
   ],
   [
    "身高",
    "190cm（2021年初之前官方资料写的是187cm）"
   ],
   [
    "血型",
    "O型"
   ],
   [
    "所属",
    "Watanabe Entertainment（ワタナベエンターテインメント）"
   ],
   [
    "出道",
    "2013年《网球王子》音乐剧第二季（千岁千里）"
   ],
   [
    "资格",
    "普通汽车驾照 · 书道六段"
   ]
  ],
  "skills": [
   {
    "icon": "筆",
    "title": "书道 六段",
    "text": "小学开始练字，2017年时已达六段，官方资料把书道列为第一特技。"
   },
   {
    "icon": "♪",
    "title": "钢琴",
    "text": "学过4年钢琴，喜欢自弹自唱；个人音乐会和直播里常弹奏。"
   },
   {
    "icon": "◎",
    "title": "摄影",
    "text": "官方特技之一。在QJWeb连载「QJ相机部」，还有网络节目《东启介的相机之旅》。"
   },
   {
    "icon": "♫",
    "title": "吉他 · 音乐鉴赏",
    "text": "事务所资料写的爱好；2020年公开原创曲《こえ》。"
   },
   {
    "icon": "●",
    "title": "篮球 · 网球",
    "text": "篮球2年；软式网球3年，曾打进东京都大赛。"
   },
   {
    "icon": "~",
    "title": "滑板 · 电影 · 散步",
    "text": ""
   }
  ],
  "milestones": [
   [
    "2013",
    "D-BOYS 第10届选拔赛决赛入围，同年以《网球王子》音乐剧第二季正式出道"
   ],
   [
    "2016",
    "首次出演刀舞，饰烛台切光忠；同年主演舞台《飙速宅男》箱根学园篇"
   ],
   [
    "2017",
    "首部写真集《K》与个人DVD发售；以《红花侠》首次挑战大型音乐剧"
   ],
   [
    "2019",
    "《吸血鬼之舞》登上帝国剧场，24岁实现“30岁前站上帝剧”的目标"
   ],
   [
    "2020",
    "《泽西男孩》饰鲍勃·高迪欧；举办首场个人音乐剧音乐会《A NEW ME》"
   ],
   [
    "2022",
    "TBS日剧《Fight Song》饰乌丸薰，影视作品增多"
   ],
   [
    "2025",
    "主演百老汇音乐剧《长靴皇后》，饰查理·普莱斯"
   ],
   [
    "2026",
    "电影《蓝色监狱》马狼照英；《假面骑士麦斯》岭高华武利／假面骑士Maou；时隔八年回归刀舞"
   ]
  ],
  "sources": [
   [
    "事务所资料",
    "https://www.watanabepro.co.jp/mypage/10000062/"
   ],
   [
    "2017写真集官网",
    "https://higashikeisuke.ponycanyon.co.jp/"
   ]
  ],
  "photos": [
   [
    "2016–2017",
    "assets/img/profile/2016.jpg",
    "刀舞、弱虫踏板那两年"
   ],
   [
    "2017–2020",
    "assets/img/profile/2017.jpg",
    "用得最久的一张"
   ],
   [
    "2021–2025",
    "assets/img/profile/2021.jpg",
    "身高改成190cm的同一时期换上"
   ],
   [
    "2025–",
    "https://www.watanabepro.co.jp/img/profile/10000062.jpg",
    "现在的官方照"
   ]
  ]
 },
 "now": [
  {
   "title": "舞台《刀剑乱舞》陽伝 月亮、太阳与繁星",
   "ja": "舞台『刀剣乱舞』陽伝 月と太陽と星々よ",
   "role": "烛台切光忠（燭台切光忠）",
   "kind": "舞台 · 前后编二部作",
   "image": "assets/img/ext/40cf696a3e65aa14.jpg",
   "imageNote": "官网角色视觉：烛台切光忠",
   "lines": [
    "预演 11/10 · 明治座",
    "东京 11/11–11/29 · 明治座",
    "大阪 12/6–12/23 · 新歌舞伎座",
    "东京凯旋 12/29–12/31 · SGC HALL ARIAKE",
    "线上配信 11/11 · 12/30 · 12/31"
   ],
   "note": "凯旋公演有“岁末感谢·开运巡游”企画，入场送开运团扇。东京公演有当日引换券和当日券（抽选）。Blu-ray/DVD 2027年5月19日发售。",
   "links": [
    [
     "官网",
     "https://stage-toukenranbu.jp/stage/"
    ],
    [
     "日程·票务",
     "https://stage-toukenranbu.jp/stage/schedule"
    ],
    [
     "媒体露出一览",
     "https://stage-toukenranbu.jp/news/hiden2/4184"
    ],
    [
     "明治座公演页",
     "https://www.meijiza.co.jp/info/2026/2026_11_01/"
    ]
   ]
  },
  {
   "title": "《假面骑士麦斯》",
   "ja": "仮面ライダーマイス",
   "role": "岭高华武利（嶺髙華武利）／假面骑士Maou（仮面ライダーマオウ）",
   "kind": "电视剧 · 朝日电视台系列",
   "image": "assets/img/ext/393631f6813c1f69.webp",
   "imageNote": "朝日电视台官网角色图",
   "lines": [
    "每周日 9:00–9:30 播出（2026/9/6 起）",
    "衍生短剧《十二支十色》在东映特摄FC每周配信",
    "十二支同盟的首领，“猫”之骑士"
   ],
   "note": "官网角色页有东启介的演员博客（キャストブログ），每集播出后常更新幕后照片。",
   "links": [
    [
     "官网",
     "https://www.tv-asahi.co.jp/my-th/"
    ],
    [
     "角色页 · 演员博客",
     "https://www.tv-asahi.co.jp/my-th/character/minetaka/"
    ],
    [
     "《十二支十色》华武利篇预告",
     "https://www.youtube.com/watch?v=HiW6nsnVHo8"
    ]
   ],
   "image2": "assets/img/ext/db5fb6d47651533a.webp"
  }
 ],
 "recent": [
  {
   "title": "舞台《王者天下Ⅱ：继承》",
   "role": "庞煖（龐煖）",
   "date": "2026/8/9–10/13",
   "image": "assets/img/ext/ad4aad058be1b051.jpg",
   "imageNote": "官网舞台剧照",
   "url": "https://www.tohostage.com/kingdom2/"
  },
  {
   "title": "电影《蓝色监狱》",
   "role": "马狼照英（馬狼照英）",
   "date": "2026/8/7 上映",
   "image": "assets/img/ext/c5c40f116e8e2c23.jpg",
   "imageNote": "官网角色公式照：马狼照英",
   "url": "https://bluelock-movie.jp/"
  },
  {
   "title": "《SWAN：Ballet cross Reading》",
   "role": "草壁飞翔（草壁飛翔）",
   "date": "2026/9/4–9/9",
   "image": "assets/img/ext/f251577592ad2706.jpg",
   "imageNote": "官网演员照",
   "url": "https://swan-balletcrossreading.com/"
  }
 ],
 "news": [
  {
   "date": "2026-12-31",
   "tag": "SNS",
   "title": "FC「Making of Higashi」更新：2026年回顾",
   "text": "FC站发了一段回顾2026年的视频，感谢大家这一年的支持，也请2027年继续多关照。会员内容。",
   "url": "https://waction.jp/higashi_keisuke/content/detail/9AeR7PdRybHGJ8G3QkNF"
  },
  {
   "date": "2026-12-30",
   "tag": "SNS",
   "title": "本人X：刀舞《陽伝》东京凯旋公演第二天结束",
   "text": "说明天就是大千秋乐，又刚好是除夕，真的一转眼就到了；附上和松田凌的合照，说他是温柔又帅气的好前辈。",
   "url": "https://x.com/keisuke_higashi/status/2138249855873245492",
   "event": "e78"
  },
  {
   "date": "2026-12-29",
   "tag": "SNS",
   "title": "本人X：刀舞《陽伝》东京凯旋公演初日顺利结束",
   "text": "说凯旋公演只剩最后两天了，附上和蒼木陣、梅津瑞樹的合照，还提到纳谷健当天来看戏。",
   "url": "https://x.com/keisuke_higashi/status/2137901625905967519",
   "event": "e78"
  },
  {
   "date": "2026-12-28",
   "tag": "周边",
   "title": "刀舞十年轨迹展东京后期新周边：随机视觉卡卡面公开",
   "text": "用本展新拍的照片做的随机视觉卡（全70种，530円），分A–E五组，每组14种，一包随机2张，烛台切光忠（东启介）在B组。1/5东京后期开始在会场卖。同时公开的卡册（5,500円）附赠的稀有卡是三日月和山姥切，没有烛台切。",
   "url": "https://x.com/st_tkrb_10thEX/status/2137473636286267841",
   "src": "十年轨迹展官方X",
   "event": "u_kiseki_tk1"
  },
  {
   "date": "2026-12-28",
   "tag": "舞台",
   "title": "刀舞《陽伝》大千秋乐影院直播，各影院今天开始售票",
   "text": "12/31 12:30前编、18:00后编的大千秋乐直播，从今天起在各上映影院开卖。前编和后编分开买，没有通票；有的影院可能已经卖完，具体看各影院官网。",
   "url": "https://x.com/stage_touken/status/2137352846358278520",
   "src": "舞台『刀剣乱舞』官方X",
   "event": "e78"
  },
  {
   "date": "2026-12-27",
   "tag": "SNS",
   "title": "本人X：感谢收看《麦斯》第16话，本周演员博客是他写的",
   "text": "说这周官网的演员博客由他负责，拍摄的幕后小故事可以去那边看。",
   "url": "https://x.com/keisuke_higashi/status/2136986684957069602",
   "event": "e77"
  },
  {
   "date": "2026-12-27",
   "tag": "影视",
   "title": "《麦斯》新章视觉公开，假面骑士Maou也在上面",
   "text": "第16集播完后公布：年初起恐龙骑士Dinoza（漆山拓实）和丑、亥两位骑士（吉高志音、森日菜美）作为第三势力登场。新章视觉里画了Maou、Lido和新形态银河麦斯。另外ABEMA、TVer年末年初分三段免费接力配信，1/10早上9点前能补完1–16集。",
   "url": "https://www.animatetimes.com/news/details.php?id=1798326282",
   "src": "アニメイトタイムズ",
   "event": "e77"
  },
  {
   "date": "2026-12-27",
   "tag": "活动",
   "title": "《超英雄祭2027》决定TELASA配信，门票二次一般发售",
   "text": "DAY1、DAY2都在TELASA直播，2月21日前可以看回放。12/27 9:30起Ticket Pia二次一般发售，已经卖完的DAY2追加了注释付站席（第2排），先到先得。东启介出演的是1/21的DAY2。",
   "url": "https://www.animatetimes.com/news/details.php?id=1798176412",
   "src": "アニメイトタイムズ",
   "event": "event_eiyusai27"
  },
  {
   "date": "2026-12-25",
   "tag": "SNS",
   "title": "本人X：圣诞快乐",
   "text": "发了一句「メリークリスマス」，顺便附上FC站的圣诞更新。",
   "url": "https://x.com/keisuke_higashi/status/2136404041873891660"
  },
  {
   "date": "2026-12-25",
   "tag": "SNS",
   "title": "FC「Making of Higashi」更新：メリークリスマス",
   "text": "FC站发了圣诞问候更新。会员内容。",
   "url": "https://waction.jp/higashi_keisuke/content/detail/RXyoMwNWD8WuVocgDDdJ"
  },
  {
   "date": "2026-12-25",
   "tag": "周边",
   "title": "刀舞《陽伝》视觉书《月陽星霜録》2027年2月19日发售",
   "text": "收录舞台照和新拍摄的照片，A4，预计152页，4,500日元。官方通贩和DMM通贩12/29 15:00 – 1/31 23:59先行受付，先行特典是舞台单人照生写真（全13种）。",
   "url": "https://stage-toukenranbu.jp/goods/hiden2/hiden2_items/4656",
   "src": "舞台『刀剣乱舞』官网",
   "event": "add_hiden_vb"
  },
  {
   "date": "2026-12-25",
   "tag": "舞台",
   "title": "刀舞《陽伝》东京凯旋会场限定联动饮料，送角色视觉卡",
   "text": "12/29–31在SGC HALL ARIAKE 2楼户外特设店卖，11:30–18:00，每杯1,000日元，送一张自选的角色视觉过塑卡（全15种），没票也能买，送完为止。",
   "url": "https://x.com/stage_touken/status/2136386473796780453",
   "src": "舞台『刀剣乱舞』官方X",
   "event": "e78"
  },
  {
   "date": "2026-12-23",
   "tag": "SNS",
   "title": "本人X：刀舞《陽伝》大阪千秋乐结束",
   "text": "谢谢来看大阪公演的观众；到这里56场一个人都没缺，真的很开心。说接下来的东京凯旋也会像牧岛辉在谢幕致辞里讲的那样，到最后都不松懈。",
   "url": "https://x.com/keisuke_higashi/status/2135705637401268542",
   "event": "e78"
  },
  {
   "date": "2026-12-23",
   "tag": "舞台",
   "title": "刀舞《陽伝》东京凯旋公演当日引换券12/26开卖，开运团扇图公开",
   "text": "凯旋公演（12/29–31 SGC HALL ARIAKE）卖当日引换券，12月26日12:00起在罗森票务先到先得；另外每场都有抽选的当日券。来场特典“岁末感谢·开运团扇”的样图也一起公开了，是全员合影。",
   "url": "https://stage-toukenranbu.jp/stage/schedule/",
   "src": "刀舞官网",
   "event": "e78"
  },
  {
   "date": "2026-12-23",
   "tag": "影视",
   "title": "《假面骑士麦斯》Blu-ray COLLECTION 1 2027年4月14日发售",
   "text": "第1卷收第1–16集，映像特典有制作发表会见和开机花絮等，27,500日元。东映影像网店的限定预约版附全卷收纳盒。",
   "url": "https://hobby.dengeki.com/news/3278319/",
   "src": "电击Hobby",
   "event": "add_myth_bd1"
  },
  {
   "date": "2026-12-23",
   "tag": "周边",
   "title": "FC「Making of Higashi」更新：生写真感谢",
   "text": "谢谢大家一直支持WE官方生写真，附了三张最后一期的花絮照；还提醒Animate×Watanabe商店的店头贩售12/20起，大约卖两个月。会员内容。",
   "url": "https://waction.jp/higashi_keisuke/content/detail/mQAnboCsoPGfJGhSgw5P"
  },
  {
   "date": "2026-12-21",
   "tag": "活动",
   "title": "《あくたーず☆りーぐ 歌合戦 2027》出场者视觉公开",
   "text": "官网更新了全体出场者的个人视觉，东启介在白组，这次是一身粉色系的造型。活动2027年2月15日在东京国际论坛 Hall A 举行，官网先行抽选受理到1/5 23:59。",
   "url": "https://hiragana-actors-league.com/members.html",
   "src": "歌合战官网",
   "event": "event_actorsleague27"
  },
  {
   "date": "2026-12-21",
   "tag": "活动",
   "title": "《あくたーず☆りーぐ 歌合戦 2027》官网先行抽选开始",
   "text": "官网先行（抽选）12/21 12:00 – 1/5 23:59 受理，1/9 18:00 公布结果，另收手续费。之后还有ぴあ的いち早プレリザーブ（1/6–1/12）和プレリザーブ（1/13–1/18），一般发售 1/23 10:00 先到先得。",
   "url": "https://hiragana-actors-league.com/ticket.html",
   "src": "歌合战官网",
   "event": "event_actorsleague27"
  },
  {
   "date": "2026-12-20",
   "tag": "SNS",
   "title": "本人X：刀舞《陽伝》大阪第十一天结束，祝松田凌第200场、铃木拡树第300场",
   "text": "谢谢大阪第十一天来看戏的观众；今天是松田凌第200场、铃木拡树第300场演出，能一起庆祝很开心。明天休演，说要好好休息。",
   "url": "https://x.com/keisuke_higashi/status/2134628137103400998",
   "event": "e78"
  },
  {
   "date": "2026-12-20",
   "tag": "SNS",
   "title": "本人X：感谢收看《麦斯》第15话，今天也有刀舞演出",
   "text": "工作人员代发；谢谢大家看第15话，说今天《陽伝》也请多关照。",
   "url": "https://x.com/keisuke_higashi/status/2134450511042798034",
   "event": "e77"
  },
  {
   "date": "2026-12-20",
   "tag": "SNS",
   "title": "本人X：《麦斯》开播时发“开始了哦”",
   "text": "第15集播出时发的，原文“はじまったよーー！！”，后面跟了个小猫表情，就这一句。",
   "url": "https://x.com/keisuke_higashi/status/2134439534666625272",
   "event": "e77"
  },
  {
   "date": "2026-12-19",
   "tag": "SNS",
   "title": "本人X：刀舞《陽伝》大阪第十天结束，祝「きっくん」第200场",
   "text": "谢谢大阪第十天来看戏的观众；说今天是“きっくん”的第200场演出，最近迎来纪念场次的人一个接一个，这也算是十周年走过来的轨迹吧。明天也请多关照。",
   "url": "https://x.com/keisuke_higashi/status/2134269818828464540",
   "event": "e78"
  },
  {
   "date": "2026-12-19",
   "tag": "SNS",
   "title": "本人X：确定做和田琢磨粉丝见面会第2部嘉宾",
   "text": "早上发推说会去琢磨君的活动当嘉宾，自己在第2部，会努力把场子炒热。",
   "url": "https://x.com/keisuke_higashi/status/2134097644251431281",
   "event": "guest_wada27"
  },
  {
   "date": "2026-12-18",
   "tag": "写真集",
   "title": "写真集《ECHOES》签售会特典日历首次公开",
   "text": "TV Guide PERSON 官方X公开了发售纪念活动「5冊券」特典日历的样图：2027年4月开始，三个会场各送4个月份，涩谷是4–7月、池袋8–11月、新宿2027年12月–2028年3月。",
   "url": "https://x.com/TVguidePERSON/status/2133836297668264049",
   "src": "TVガイドPERSON官方X",
   "event": "e105"
  },
  {
   "date": "2026-12-18",
   "tag": "活动",
   "title": "刀舞十年轨迹展大阪前期开始ローチケ先行抽选",
   "text": "大阪前期（2/20–3/10，なんばパークスミュージアム）的ローチケ「プレリクエスト先行」抽选，12/18 15:00 – 12/23 23:59 受理，12/26 15:00 起确认结果并付款，一般发售 2027年1月9日 10:00 开始。前期展出烛台切光忠的初始和极化服装，也会播放东启介的评论影像。",
   "url": "https://stage-toukenranbu-10th-expo.jp/ticket.html",
   "src": "十年轨迹展官网",
   "event": "u_kiseki_os1"
  },
  {
   "date": "2026-12-18",
   "tag": "活动",
   "title": "出任和田琢磨粉丝见面会2027《Bittersweet Day》第2部嘉宾",
   "text": "2027年1月11日 HULIC HALL 浅草橋，第2部17:00开演（第1部嘉宾玉城裕规，主持上田悠介）。一般发售12/19 12:00–1/1 23:59，先到先得；S席15,000日元附双人拍立得，A席8,500日元。",
   "url": "https://wadatakuma.com/news/XFHoTnAKQe2QrXcxYERs4U",
   "src": "和田琢磨官方FC站",
   "event": "guest_wada27"
  },
  {
   "date": "2026-12-18",
   "tag": "SNS",
   "title": "本人X：刀舞《陽伝》大阪第九天结束，祝中河内雅貴第100场",
   "text": "谢谢大阪第九天来看戏的观众，说剩下的场次不多了，会坚持到最后；也祝“まささん”（中河内雅貴，饰足利义辉）第100场演出，配了一张照片。",
   "url": "https://x.com/keisuke_higashi/status/2133897753239642466",
   "event": "e78"
  },
  {
   "date": "2026-12-17",
   "tag": "舞台",
   "title": "刀舞粉丝站更新《陽伝》烛台切光忠壁纸",
   "text": "刀舞官方粉丝站「刀ステファンサイト」的壁纸栏目更新了《陽伝》烛台切光忠和加州清光两款，可以去站内下载。",
   "url": "https://x.com/stage_touken/status/2133444443621728427",
   "src": "刀舞官方X",
   "event": "e78"
  },
  {
   "date": "2026-12-17",
   "tag": "周边",
   "title": "ABC-MART公布《麦斯》×HAWKINS联名童鞋，有Maou红黑配色",
   "text": "变身腰带造型的鞋扣走路会发光，三种配色里有一双是Maou的红黑款，附送DX Kiva骑驾蛋。每双7,590日元，12/21起在ABC-MART部分门店和官方网店卖。",
   "url": "https://prtimes.jp/main/html/rd/p/000001016.000074055.html",
   "src": "ABC-MART（PR TIMES）"
  },
  {
   "date": "2026-12-16",
   "tag": "SNS",
   "title": "本人X：刀舞《陽伝》大阪第八天结束，提前祝染谷俊之和「きっくん」生日快乐",
   "text": "谢谢大阪第八天来看戏的观众，提前祝“染ちゃん”（染谷俊之）和“きっくん”明天生日快乐，说明天是休演日，要好好休息一下，配了一张照片。",
   "url": "https://x.com/keisuke_higashi/status/2133179308785152245",
   "event": "e78"
  },
  {
   "date": "2026-12-15",
   "tag": "SNS",
   "title": "本人X：刀舞《陽伝》大阪第七天结束",
   "text": "谢谢大阪第七天来看戏的观众，说今天一下子变冷了，提醒大家注意身体，明天也请多关照。",
   "url": "https://x.com/keisuke_higashi/status/2132817604943442391",
   "event": "e78"
  },
  {
   "date": "2026-12-14",
   "tag": "活动",
   "title": "FC先行：《あくたーず☆りーぐ 歌合戦 2027》开始抽选受理",
   "text": "各演员FC共通先行，12/14 12:00 – 12/20 23:59 抽选。会员内容。",
   "url": "https://waction.jp/ticket/detail/qB3FzCCEdsJskVUjb7Ua",
   "event": "event_actorsleague27"
  },
  {
   "date": "2026-12-14",
   "tag": "SNS",
   "title": "本人X：“到底会唱什么呢！！！”",
   "text": "转发FC的歌合战先行告知，说唱什么歌敬请期待，等大家来申请。",
   "url": "https://x.com/keisuke_higashi/status/2132387523452346776",
   "event": "event_actorsleague27"
  },
  {
   "date": "2026-12-13",
   "tag": "SNS",
   "title": "本人X：刀舞《陽伝》大阪第六天结束，和染谷俊之合影",
   "text": "谢谢大阪第六天来看戏的观众，说明天是休演日，要好好休息。配了一张和“染ちゃん”（染谷俊之）的合照，说又能和他一起站上舞台很开心。",
   "url": "https://x.com/keisuke_higashi/status/2132093315604709724",
   "event": "e78"
  },
  {
   "date": "2026-12-13",
   "tag": "SNS",
   "title": "本人X：感谢收看《麦斯》第14话，今天也在刀舞剧场等大家",
   "text": "说下周也请继续期待，今天依旧在《陽伝》的剧场等大家来。",
   "url": "https://x.com/keisuke_higashi/status/2131922651354644883",
   "event": "e77"
  },
  {
   "date": "2026-12-13",
   "tag": "SNS",
   "title": "本人X：“华武利好可怕……”",
   "text": "边看第14话边发的，吐槽起自己演的角色，原文“華武利こわい、、、”。",
   "url": "https://x.com/keisuke_higashi/status/2131908763263361131",
   "event": "e77"
  },
  {
   "date": "2026-12-13",
   "tag": "SNS",
   "title": "本人X：“不是麒麟，是……龙！？”",
   "text": "第14话播到龙登场时发的，原文“麒麟じゃなくて、、龍！？！”。",
   "url": "https://x.com/keisuke_higashi/status/2131908196784804223",
   "event": "e77"
  },
  {
   "date": "2026-12-13",
   "tag": "SNS",
   "title": "本人X：“变身……”",
   "text": "第14话华武利变身那段播出时发的，只有一句“変身。。。”。",
   "url": "https://x.com/keisuke_higashi/status/2131907443601072443",
   "event": "e77"
  },
  {
   "date": "2026-12-12",
   "tag": "SNS",
   "title": "本人X：大阪第五天，烛台切光忠第200场",
   "text": "说今天这场是他演烛台切光忠的第200场，能以光忠的身份站在舞台上这么多次很幸福，谢谢大家，明天起也照常加油。荒牧庆彦、北村谅、和田雅成、玉城裕规、染谷俊之等共演者也发推祝贺，他一一转发道了谢。",
   "url": "https://x.com/keisuke_higashi/status/2131725934164394201",
   "event": "e78"
  },
  {
   "date": "2026-12-11",
   "tag": "SNS",
   "title": "本人X：刀舞《陽伝》大阪第四天结束，和歌仙合影",
   "text": "谢谢大阪第四天来看戏的观众，配了一张和“歌仙くん”（歌仙兼定）的合照，说还想再一起轮厨房值班，明天也请多关照。",
   "url": "https://x.com/keisuke_higashi/status/2131371935372349806",
   "event": "e78"
  },
  {
   "date": "2026-12-11",
   "tag": "舞台",
   "title": "刀舞《陽伝》大千秋乐影院直播开始ぴあ抽选",
   "text": "12月31日大千秋乐前编（12:30）、后编（18:00）在日本各地影院同步直播，每场3,800日元。ぴあ预约抽选12/11–12/20，12/21公布结果，12/22起先到先得；台湾也有4家威秀影城同步上映。",
   "url": "https://stage-toukenranbu.jp/stage/live-viewing",
   "src": "刀舞官网",
   "event": "e78"
  },
  {
   "date": "2026-12-09",
   "tag": "SNS",
   "title": "本人X：刀舞《陽伝》大阪第三天结束",
   "text": "大阪第三天演完，谢谢来看的观众。说明天休演一天，希望天气能好起来。",
   "url": "https://x.com/keisuke_higashi/status/2130640523413356915",
   "event": "e78"
  },
  {
   "date": "2026-12-08",
   "tag": "SNS",
   "title": "本人X：刀舞《陽伝》大阪第二天结束",
   "text": "说大阪第二天演完了，顺便祝“みずくん”（梅津瑞树）生日快乐，明天也继续加油。",
   "url": "https://x.com/keisuke_higashi/status/2130281709061239199",
   "event": "e78"
  },
  {
   "date": "2026-12-07",
   "tag": "SNS",
   "title": "本人X：转发シネマトゥデイ的《麦斯》十二支同盟座谈会视频",
   "text": "引用了シネマトゥデイ发的十二支同盟七人座谈会采访视频（大家聊到华武利“超戳人”的那段），只配了一句“うれしいねぇ”（好开心呀）。",
   "url": "https://x.com/keisuke_higashi/status/2129793968976400608",
   "event": "e77"
  },
  {
   "date": "2026-12-07",
   "tag": "SNS",
   "title": "本人Instagram：久违的照片",
   "text": "配文“好久没发照片了，12月也一起加油吧”，标签是 #photographer #snapshot #fujifilm。",
   "url": "https://www.instagram.com/keisuke_higashi_official/p/Dgq9BCAkjQh/"
  },
  {
   "date": "2026-12-06",
   "tag": "SNS",
   "title": "本人X：刀舞《陽伝》大阪首日顺利结束",
   "text": "谢谢来看戏的大家，说“大阪终于开始了，让你们久等了”，之后每一场都会好好演。",
   "url": "https://x.com/keisuke_higashi/status/2129551561328345315",
   "event": "u_kiseki_os1"
  },
  {
   "date": "2026-12-06",
   "tag": "活动",
   "title": "刀舞十年轨迹展大阪展区阵容公布，烛台切光忠服装和东启介评论影像都在",
   "text": "大阪展（なんばパークスミュージアム）前期2/20–3/10展出烛台切光忠的初始和极化服装，并放东启介的评论影像；后期3/11–3/28展出极化和祝装服装。",
   "url": "https://stage-toukenranbu-10th-expo.jp/",
   "src": "十年轨迹展官网"
  },
  {
   "date": "2026-12-06",
   "tag": "SNS",
   "title": "本人X：感谢收看《麦斯》第13话，刀舞大阪场今天开演",
   "text": "工作人员代发；说下周也请继续期待，刀舞《陽伝》大阪公演从今天开始，在剧场等大家。",
   "url": "https://x.com/keisuke_higashi/status/2129373950170030551"
  },
  {
   "date": "2026-12-06",
   "tag": "SNS",
   "title": "本人X：《麦斯》开播时发“开始了哦”",
   "text": "第13集播出时发的，原文“はじまってるよーー！！”，只有一句。",
   "url": "https://x.com/keisuke_higashi/status/2129367128373645475"
  },
  {
   "date": "2026-12-04",
   "tag": "周边",
   "title": "刀舞十周年纪念周边再贩，12/7起官方通贩和DMM",
   "text": "再贩的是烫金个人生写真、橡果亚克力钥匙扣（各组）、和纸风文件夹和圆珠笔，前三样都有烛台切光忠。12/7 12:00开始，数量有限。",
   "url": "https://stage-toukenranbu.jp/news/info/4624/",
   "src": "舞台『刀剣乱舞』官网"
  },
  {
   "date": "2026-12-04",
   "tag": "周边",
   "title": "Animate通贩12/21起补卖刀舞×Animate十周年联动商品",
   "text": "池袋本店联动店卖过的部分商品12/21 12:00起在Animate通贩事后贩售，范围包括十周年纪念周边和《陽伝》刀帐生写真（烛台切光忠是新拍款）；满3,000日元送明信片一张，送完为止。",
   "url": "https://stage-toukenranbu.jp/anniversary10th/news10th/4363/",
   "src": "舞台『刀剣乱舞』官网"
  },
  {
   "date": "2026-12-04",
   "tag": "周边",
   "title": "2.5茶屋《陽伝》亚克力拼图钥匙扣扭蛋，12/11开卖",
   "text": "刀剑乱舞2.5茶屋的原创扭蛋，用《陽伝》13振刀剑男士的照片做，烛台切光忠在内。一次500日元随机一个，店内和店门口的扭蛋机卖。",
   "url": "https://x.com/touken_2_5chaya/status/2128776331210973441",
   "src": "刀剣乱舞 2.5茶屋 官方X"
  },
  {
   "date": "2026-12-01",
   "tag": "周边",
   "title": "FC「Making of Higashi」更新：12月生写真告知视频",
   "text": "本人出镜介绍最后一期WE官方生写真，约1分16秒。会员内容。",
   "url": "https://waction.jp/higashi_keisuke/content/detail/MbWKhiQWkVaRMlLxqfbu"
  },
  {
   "date": "2026-12-01",
   "tag": "活动",
   "title": "出演《あくたーず☆りーぐ 歌合戦 2027》，分在白组",
   "text": "2027年2月15日在东京国际论坛 Hall A，演员分红白两组带现场乐队唱歌。门票11,800日元，演员FC先行 12/14–12/20，一般发售 1/23；有配信。",
   "url": "https://hiragana-actors-league.com/"
  },
  {
   "date": "2026-12-01",
   "tag": "周边",
   "title": "WE官方生写真〈2026年12月〉开放预约（最后一期）",
   "text": "Watanabe商店（7net）受理到12/15，2027年1月7日前后发货；Animate池袋本店等13家店12/20起有售。",
   "url": "https://x.com/we_goods_info/status/2127602348604469586"
  },
  {
   "date": "2026-11-30",
   "tag": "舞台",
   "title": "FC「Making of Higashi」更新：经纪人日记",
   "text": "经纪人写刀舞东京场结束的感谢，附了几张演出后和拍摄收工后的私下照（在“假面骑士混合软糖”里找到Maou很开心）。会员内容。",
   "url": "https://waction.jp/higashi_keisuke/content/detail/R56nIxPlaAPuFZ1HosJg"
  },
  {
   "date": "2026-11-30",
   "tag": "周边",
   "title": "刀舞《陽伝》大阪公演起追加6款周边",
   "text": "有祝装版亚克力立牌（全身随机、半身可选），以及4款大阪追加的生写真和立牌（極），都有烛台切光忠。大阪、东京凯旋会场有售，官方通贩和DMM通贩12/7中午12点开卖。",
   "url": "https://stage-toukenranbu.jp/news/hiden2/4613/"
  },
  {
   "date": "2026-11-29",
   "tag": "SNS",
   "title": "本人X：刀舞《陽伝》东京场顺利落幕，下一站大阪",
   "text": "东京场全部演完后发的，说大家一起走完东京很幸福，观众的应援和掌声都收到了，最后喊了一句“下一站大阪！！！！等着我们吧”。",
   "url": "https://x.com/keisuke_higashi/status/2127026842154795221"
  },
  {
   "date": "2026-11-29",
   "tag": "SNS",
   "title": "本人X：感谢收看《麦斯》第12话，今天是刀舞东京场千秋乐",
   "text": "工作人员代发；说在剧场等大家。",
   "url": "https://x.com/keisuke_higashi/status/2126837667631685796"
  },
  {
   "date": "2026-11-29",
   "tag": "SNS",
   "title": "本人X：《麦斯》开播时发“开始了哦”",
   "text": "第12集播出时发的，原文“はじまってまっせ”，只有一句。",
   "url": "https://x.com/keisuke_higashi/status/2126831495365144737"
  },
  {
   "date": "2026-11-29",
   "tag": "活动",
   "title": "《超英雄祭2027》追加发售注释付侧台席和注释付站席",
   "text": "11/29 上午10点起在Ticket Pia等开卖，分别为9,500日元和8,500日元；东启介出演的是1/21 DAY2。",
   "url": "https://www.tv-asahi.co.jp/my-th/news/0014/"
  },
  {
   "date": "2026-11-27",
   "tag": "SNS",
   "title": "本人Instagram：写真集拍摄现场，在摄影棚里走来走去",
   "text": "配文“身高190cm！东启介在摄影棚里来回走动的话……？”，又一段《ECHOES》的幕后短片。",
   "url": "https://www.instagram.com/keisuke_higashi_official/reel/DgPwFctSTFv/"
  },
  {
   "date": "2026-11-26",
   "tag": "SNS",
   "title": "本人X：刀舞谢幕感谢，演出后又赶完一份别的工作",
   "text": "工作人员代发；说后天（11/27）再在剧场见。",
   "url": "https://x.com/keisuke_higashi/status/2125606490593743336"
  },
  {
   "date": "2026-11-25",
   "tag": "SNS",
   "title": "本人X：刀舞东京场只剩3天，祝贺荒牧庆彦第400场刀舞",
   "text": "感叹“まっきー”撑着刀舞走了这么久，真帅，再次说了声恭喜。",
   "url": "https://x.com/keisuke_higashi/status/2125587095020511429"
  },
  {
   "date": "2026-11-25",
   "tag": "舞台",
   "title": "刀舞FC站更新了东启介（烛台切光忠役）的演员博客",
   "text": "刀舞官方X发了通知；博客本身在FC站，会员内容。",
   "url": "https://x.com/stage_touken/status/2125470057618981004"
  },
  {
   "date": "2026-11-24",
   "tag": "周边",
   "title": "WE官方生写真12月款公布，这是最后一期",
   "text": "每月发售的WE官方生写真到12月为止，东启介在名单里；这期L判4枚组印有感谢留言，800日元。",
   "url": "https://ameblo.jp/we-goodsinfo/entry-12985488799.html"
  },
  {
   "date": "2026-11-22",
   "tag": "SNS",
   "title": "本人X：《麦斯》开播时喊“要开始啦——！！”",
   "text": "第11集播出那会儿发的，只有一句话。",
   "url": "https://x.com/keisuke_higashi/status/2124291692627140702"
  },
  {
   "date": "2026-11-22",
   "tag": "SNS",
   "title": "本人Instagram限时动态：感谢收看《麦斯》第11话",
   "text": "顺便宣传东映特摄FC（TTFC）的衍生短剧《十二支十色》正在配信。",
   "url": ""
  },
  {
   "date": "2026-11-21",
   "tag": "SNS",
   "title": "本人X：刀舞《陽伝》谢幕感谢，提醒第二天9点看《麦斯》",
   "text": "工作人员代发，配了一张戴圆框眼镜、穿橙色外套的照片。",
   "url": "https://x.com/keisuke_higashi/status/2124121595446956225"
  },
  {
   "date": "2026-11-20",
   "tag": "SNS",
   "title": "本人Instagram：《ECHOES》通常版封面的拍摄花絮",
   "text": "这张封面是拍摄第一天拍的，之后还会陆续放幕后和花絮。",
   "url": "https://www.instagram.com/keisuke_higashi_official/reel/Df9jDa9yRIf/"
  },
  {
   "date": "2026-11-20",
   "tag": "周边",
   "title": "写真集书名定为《ECHOES》，公开通常版和限定版封面",
   "text": "2027年1月8日发售，4,400日元，摄影 KEI OGATA；通常版黑白封面，限定版（Amazon·乐天）是放松的床上照。",
   "url": "https://prtimes.jp/main/html/rd/p/000003588.000006568.html"
  },
  {
   "date": "2026-11-20",
   "tag": "SNS",
   "title": "本人X：刀舞《陽伝》谢幕感谢，顺便宣传写真集《ECHOES》",
   "text": "6年来的第一本写真集，书名和封面同一天公开。",
   "url": "https://x.com/keisuke_higashi/status/2123760085147271428"
  },
  {
   "date": "2026-11-19",
   "tag": "SNS",
   "title": "本人X：“今天也努力拍摄マオウ”",
   "text": "《麦斯》拍摄日，戴着帽子蹲着比耶；把“頑張りましょう”说成了“頑張りマオウ”。",
   "url": "https://x.com/keisuke_higashi/status/2123334173389983996"
  },
  {
   "date": "2026-11-18",
   "tag": "SNS",
   "title": "本人X：和车站里的刀舞《陽伝》海报合影",
   "text": "工作人员代发；后天再在剧场见。",
   "url": "https://x.com/keisuke_higashi/status/2123050676284780907"
  },
  {
   "date": "2026-11-17",
   "tag": "SNS",
   "title": "本人X：刀舞《陽伝》乐屋门口的花絮照",
   "text": "下雨天来看剧的观众，谢谢。",
   "url": "https://x.com/keisuke_higashi/status/2122671546426949870"
  },
  {
   "date": "2026-11-16",
   "tag": "SNS",
   "title": "本人Instagram：FC写真集告知视频的NG花絮",
   "text": "镜头还没开就抢跑，被工作人员叫停后笑场；正式版在FC站（会员内容）。",
   "url": "https://www.instagram.com/keisuke_higashi_official/reel/DfzW4G2Saob/"
  },
  {
   "date": "2026-11-16",
   "tag": "舞台",
   "title": "刀舞《陽伝》公布媒体露出一览",
   "text": "各家媒体做的陽伝采访，刊出日期和链接都列在这，之后还会再加。",
   "url": "https://stage-toukenranbu.jp/news/hiden2/4184"
  },
  {
   "date": "2026-11-15",
   "tag": "活动",
   "title": "确定出演《超英雄祭2027》DAY2（2027/1/21 横滨Arena）",
   "text": "以岭高华武利／假面骑士Maou身份与《麦斯》演员同台；门票 11/15 起一般发售。",
   "url": "https://www.tv-asahi.co.jp/my-th/eiyusai2027/"
  },
  {
   "date": "2026-11-15",
   "tag": "SNS",
   "title": "本人X：一天从《麦斯》播出到刀舞演出",
   "text": "早上9点麦斯，接着是刀舞，忙碌的一天。",
   "url": "https://x.com/keisuke_higashi/status/2121943568256467375"
  },
  {
   "date": "2026-11-15",
   "tag": "SNS",
   "title": "本人X：刀舞《陽伝》第4天顺利结束",
   "text": "第二天休演，好好休息。",
   "url": "https://x.com/keisuke_higashi/status/2121948696317485297"
  },
  {
   "date": "2026-11-14",
   "tag": "SNS",
   "title": "本人X：刀舞《陽伝》前编结束，便当选了汉堡肉",
   "text": "好几种便当里毫不犹豫地选了汉堡肉加炸鸡排。",
   "url": "https://x.com/keisuke_higashi/status/2121504802383581226"
  },
  {
   "date": "2026-11-12",
   "tag": "影视",
   "title": "街机《假面骑士 Ganba Legends》第5弹上线，假面骑士Maou参战",
   "text": "Maou 的变身语音是他配的，万代官方宣传片里能听到。",
   "url": "https://www.youtube.com/watch?v=9VPedwZW6vg"
  },
  {
   "date": "2026-11-11",
   "tag": "SNS",
   "title": "本人X：刀舞《陽伝》首日顺利结束",
   "text": "感谢来剧场和看直播的大家。",
   "url": "https://x.com/keisuke_higashi/status/2120511644375851065"
  },
  {
   "date": "2026-11-10",
   "tag": "影视",
   "title": "刀舞《陽伝》Blu-ray/DVD 定于2027年5月19日发售",
   "text": "东启介时隔八年再演烛台切光忠。前后编二部作，演至12月31日。",
   "url": "https://stage-toukenranbu.jp/stage/"
  },
  {
   "date": "2026-11-10",
   "tag": "SNS",
   "title": "本人X：刀舞《陽伝》预演公演结束",
   "text": "久违地在观众面前演刀舞。",
   "url": "https://x.com/keisuke_higashi/status/2120143839864484191"
  },
  {
   "date": "2026-11-10",
   "tag": "舞台",
   "title": "刀舞《陽伝》开幕：距《悲伝》约8年，铃木拡树、荒牧庆彦等刀剑男士发表感言",
   "text": "",
   "url": "https://natalie.mu/stage/news/697429",
   "src": "Natalie"
  },
  {
   "date": "2026-11-09",
   "tag": "舞台",
   "title": "怀旧金曲音乐会在两座城市再演",
   "text": "",
   "url": "https://natalie.mu/stage/news/697171",
   "src": "Natalie"
  },
  {
   "date": "2026-11-09",
   "tag": "活动",
   "title": "《Nostalgic Cabaret》2027 嘉宾公布，东启介5月2日登场",
   "text": "东宝的昭和・平成怀旧歌曲演唱会再演，公布了每日嘉宾，东启介是5月2日13:00シアタークリエ那场，同场还有アン ミカ。TOHO-ONE先行抽选1/19–1/25，一般发售2/27 11:00。",
   "url": "https://www.tohostage.com/nostalgic_cabaret/",
   "src": "东宝演剧",
   "event": "guest_nostalgic27"
  },
  {
   "date": "2026-11-02",
   "tag": "周边",
   "title": "WE官方生写真〈2026年11月〉开放预约",
   "text": "Watanabe商店（7net）受理至11/15，12/2前后发货。",
   "url": "https://x.com/we_goods_info/status/2117089419144622119"
  },
  {
   "date": "2026-10-30",
   "tag": "SNS",
   "title": "本人X：收到玉城裕规的品牌 Tycurious 的衣服",
   "text": "说自己这个身材也能穿。",
   "url": "https://x.com/keisuke_higashi/status/2116027424798593508"
  },
  {
   "date": "2026-10-28",
   "tag": "舞台",
   "title": "刀舞《陽伝》部分场次线上配信，千秋乐另有影院直播",
   "text": "",
   "url": "https://natalie.mu/stage/news/695548",
   "src": "Natalie"
  },
  {
   "date": "2026-10-25",
   "tag": "SNS",
   "title": "本人X：《麦斯》第8集播出后开了 Instagram 直播",
   "text": "",
   "url": "https://x.com/keisuke_higashi/status/2114152763764740585"
  },
  {
   "date": "2026-10-23",
   "tag": "周边",
   "title": "写真集池袋会场追加发券",
   "text": "部分售罄券种追加，10/25 12:00起开售，售完即止。",
   "url": "https://zasshi.tv/products/62295/"
  },
  {
   "date": "2026-10-22",
   "tag": "周边",
   "title": "《anan》刀舞特辑：13位刀剑男士写真及卡片附录，共24页",
   "text": "",
   "url": "https://natalie.mu/stage/news/694768",
   "src": "Natalie"
  },
  {
   "date": "2026-10-19",
   "tag": "周边",
   "title": "时隔6年发售写真集：“想呈现三十代的成熟，也保留不变的自己”",
   "text": "",
   "url": "https://natalie.mu/stage/news/694318",
   "src": "Natalie"
  },
  {
   "date": "2026-10-18",
   "tag": "周边",
   "title": "最新写真集2027年1月8日发售，三场发售纪念活动",
   "text": "A4，4,400日元（含税）。涩谷1/10、池袋1/17、新宿1/24。",
   "url": "https://zasshi.tv/products/62295/"
  },
  {
   "date": "2026-10-18",
   "tag": "SNS",
   "title": "本人X：写真集发售纪念活动开始领号",
   "text": "说特典是自己想了很多的。",
   "url": "https://x.com/keisuke_higashi/status/2111743934909297008"
  },
  {
   "date": "2026-10-18",
   "tag": "SNS",
   "title": "本人X：《麦斯》第7集：终于和麦斯见面，第一次变身",
   "text": "说到现在还像在做梦。",
   "url": "https://x.com/keisuke_higashi/status/2111616362506547673"
  },
  {
   "date": "2026-10-15",
   "tag": "SNS",
   "title": "本人X：发了自己用相机拍的照片",
   "text": "连续下雨后终于在晴天拍到了。",
   "url": "https://x.com/keisuke_higashi/status/2110539127498424727"
  },
  {
   "date": "2026-10-15",
   "tag": "SNS",
   "title": "本人X：第一次上《玉城裕规的月下美人》",
   "text": "和两位好朋友一起直播。",
   "url": "https://x.com/keisuke_higashi/status/2110524054612631588"
  },
  {
   "date": "2026-10-14",
   "tag": "SNS",
   "title": "本人Instagram：随手拍：花",
   "text": "用富士相机拍的花。",
   "url": "https://www.instagram.com/keisuke_higashi_official/p/DeeX7udS7aa/"
  },
  {
   "date": "2026-10-14",
   "tag": "舞台",
   "title": "舞台《王者天下Ⅱ：继承》闭幕，原作者原泰久发来感言",
   "text": "",
   "url": "https://natalie.mu/stage/news/693664",
   "src": "Natalie"
  },
  {
   "date": "2026-10-13",
   "tag": "SNS",
   "title": "本人X：为《王者天下Ⅱ》大千秋乐打气",
   "text": "自己的场次已结束，祝福还在博多演出的大家。",
   "url": "https://x.com/keisuke_higashi/status/2109798764932432363"
  },
  {
   "date": "2026-10-11",
   "tag": "SNS",
   "title": "本人X：《麦斯》第6集：“果然很可怕的华武利”",
   "text": "",
   "url": "https://x.com/keisuke_higashi/status/2109080017535988081"
  },
  {
   "date": "2026-10-06",
   "tag": "SNS",
   "title": "本人Instagram：《王者天下Ⅱ》博多公演开幕，发了大阪公演的回忆照",
   "text": "自己去不了博多，但心意一直在一起，祈祷能平安演到13日大千秋乐。",
   "url": "https://www.instagram.com/keisuke_higashi_official/p/DeJ6KBTko-v/"
  },
  {
   "date": "2026-09-29",
   "tag": "SNS",
   "title": "本人X：《王者天下Ⅱ》自己的大千秋乐结束",
   "text": "开心又幸福的时间结束了。",
   "url": "https://x.com/keisuke_higashi/status/2104906541073932756"
  },
  {
   "date": "2026-09-29",
   "tag": "舞台",
   "title": "《王者天下Ⅱ：继承》决定线上直播",
   "text": "",
   "url": "https://natalie.mu/stage/news/691501",
   "src": "Natalie"
  },
  {
   "date": "2026-09-26",
   "tag": "活动",
   "title": "《超英雄祭》明年1月两天举行，公布第一批出演者",
   "text": "",
   "url": "https://natalie.mu/music/news/691100",
   "src": "Natalie"
  },
  {
   "date": "2026-09-18",
   "tag": "舞台",
   "title": "刀舞《陽伝》公开故事梗概与追加卡司",
   "text": "前后编两部作，11月10日明治座预演开始。",
   "url": "https://www.toukenranbu.jp/topics/5695/"
  },
  {
   "date": "2026-09-18",
   "tag": "舞台",
   "title": "刀舞《陽伝》追加卡司，并决定与酒店联动",
   "text": "",
   "url": "https://natalie.mu/stage/news/690189",
   "src": "Natalie"
  },
  {
   "date": "2026-09-16",
   "tag": "活动",
   "title": "刀舞十周年展览定名「万里一空刀絵巻」，展出刀剑男士服装",
   "text": "",
   "url": "https://natalie.mu/stage/news/689734",
   "src": "Natalie"
  },
  {
   "date": "2026-09-14",
   "tag": "音乐",
   "title": "TRUMP系列《Marigold》音乐专辑数字发行",
   "text": "",
   "url": "https://natalie.mu/stage/news/689441",
   "src": "Natalie"
  },
  {
   "date": "2026-09-13",
   "tag": "SNS",
   "title": "本人X：《王者天下Ⅱ》东京公演全部结束",
   "text": "下一站大阪。",
   "url": "https://x.com/keisuke_higashi/status/2099127539218391112"
  },
  {
   "date": "2026-09-11",
   "tag": "SNS",
   "title": "本人X：《王者天下Ⅱ》縄田先生来看戏",
   "text": "",
   "url": "https://x.com/keisuke_higashi/status/2098410410672361925"
  },
  {
   "date": "2026-09-08",
   "tag": "SNS",
   "title": "本人Instagram：《SWAN》千秋乐",
   "text": "全员都迎来千秋乐的一天。",
   "url": "https://www.instagram.com/keisuke_higashi_official/p/DdC-6fDEtHE/"
  },
  {
   "date": "2026-09-07",
   "tag": "SNS",
   "title": "本人Instagram：《SWAN》观剧感谢，剩最后3场",
   "text": "有人首日、有人千秋乐，情绪很复杂的一天。",
   "url": "https://www.instagram.com/keisuke_higashi_official/p/Dc_OLcOklnY/"
  },
  {
   "date": "2026-09-07",
   "tag": "SNS",
   "title": "本人X：拍摄中的一刻",
   "text": "回看拍好的东西用在下一次，或者就慢慢放松。",
   "url": "https://x.com/keisuke_higashi/status/2096886910262403249"
  },
  {
   "date": "2026-09-06",
   "tag": "SNS",
   "title": "本人X：《麦斯》第1集播出",
   "text": "说真的一直在等这一天；十二支同盟还上了趋势。",
   "url": "https://x.com/keisuke_higashi/status/2096395647834611948"
  },
  {
   "date": "2026-09-05",
   "tag": "SNS",
   "title": "本人Instagram：《假面骑士麦斯》开播",
   "text": "「来週からもよろしくお願いしマオウ」。",
   "url": "https://www.instagram.com/keisuke_higashi_official/p/Dc7TbRbyGZq/"
  },
  {
   "date": "2026-09-05",
   "tag": "SNS",
   "title": "本人X：蓝色监狱官方 YouTube《ブル研》",
   "text": "说录得很开心。",
   "url": "https://x.com/keisuke_higashi/status/2096224741896171576"
  },
  {
   "date": "2026-09-05",
   "tag": "舞台",
   "title": "芭蕾舞者与演员同台的《SWAN》开幕",
   "text": "",
   "url": "https://natalie.mu/stage/news/688192",
   "src": "Natalie"
  },
  {
   "date": "2026-09-04",
   "tag": "SNS",
   "title": "本人Instagram：《SWAN》首日顺利结束",
   "text": "说是新的朗读剧形式；渡边小姐送了他一双芭蕾舞鞋。",
   "url": "https://www.instagram.com/keisuke_higashi_official/p/Dc3eLmqkjwn/"
  },
  {
   "date": "2026-09-04",
   "tag": "SNS",
   "title": "本人X：体育日本专访「令和的最终BOSS？！」",
   "text": "自己也被标题吓了一跳。",
   "url": "https://x.com/keisuke_higashi/status/2095864880276676721"
  },
  {
   "date": "2026-08-30",
   "tag": "SNS",
   "title": "本人X：《假面骑士Zeztz》完结，接棒《麦斯》",
   "text": "下周终于开播。",
   "url": "https://x.com/keisuke_higashi/status/2093861730040655979"
  },
  {
   "date": "2026-08-29",
   "tag": "SNS",
   "title": "本人Instagram：和羌瘣役山本千寻的合照（王者天下Ⅱ）",
   "text": "每次看她的动作戏都在学习，能和她对打很感激。",
   "url": "https://www.instagram.com/keisuke_higashi_official/p/DcoBlRmksUi/"
  },
  {
   "date": "2026-08-28",
   "tag": "SNS",
   "title": "本人X：《SWAN》连排，和同演草壁飞翔的秋元康臣",
   "text": "",
   "url": "https://x.com/keisuke_higashi/status/2093298561069015184"
  },
  {
   "date": "2026-08-27",
   "tag": "SNS",
   "title": "本人X：Instagram 直播和 FC 直播",
   "text": "FC 直播是会员内容。",
   "url": "https://x.com/keisuke_higashi/status/2092924412936998975"
  },
  {
   "date": "2026-08-26",
   "tag": "SNS",
   "title": "本人X：他拍的蓝色监狱 Team Z，高桥文哉看镜头",
   "text": "现场气氛就是这么好。",
   "url": "https://x.com/keisuke_higashi/status/2092416466406785535"
  },
  {
   "date": "2026-08-23",
   "tag": "影视",
   "title": "《假面骑士麦斯》公布西山莲都、白熊宽嗣等新卡司",
   "text": "",
   "url": "https://natalie.mu/eiga/news/686230",
   "src": "Natalie"
  },
  {
   "date": "2026-08-22",
   "tag": "SNS",
   "title": "本人Instagram：和蒙毅役竹内將人的合照（王者天下Ⅱ）",
   "text": "男子乐屋一直很热闹。",
   "url": "https://www.instagram.com/keisuke_higashi_official/p/DcV-HwBEqcS/"
  },
  {
   "date": "2026-08-20",
   "tag": "SNS",
   "title": "本人Instagram：隔10天回到《王者天下Ⅱ》，和两位信的合照",
   "text": "感觉大家的热量一直在往上涨。",
   "url": "https://www.instagram.com/keisuke_higashi_official/p/DcQ8EuJEhwu/"
  },
  {
   "date": "2026-08-11",
   "tag": "舞台",
   "title": "舞台《王者天下Ⅱ：继承》开幕",
   "text": "",
   "url": "https://natalie.mu/stage/news/684653",
   "src": "Natalie"
  },
  {
   "date": "2026-08-07",
   "tag": "SNS",
   "title": "本人Instagram：电影《蓝色监狱》上映",
   "text": "说遇到马狼照英这个角色让自己成长了很多。",
   "url": "https://www.instagram.com/keisuke_higashi_official/p/DbvM8blEp_i/"
  },
  {
   "date": "2026-08-04",
   "tag": "影视",
   "title": "《假面骑士麦斯》公布安宅波飒、金子隼也、安藤奈奈子、坪仓康晴出演",
   "text": "",
   "url": "https://natalie.mu/eiga/news/683683",
   "src": "Natalie"
  },
  {
   "date": "2026-07-31",
   "tag": "舞台",
   "title": "《王者天下Ⅱ：继承》公开东启介（庞煖）等角色视觉",
   "text": "",
   "url": "https://natalie.mu/stage/news/683250",
   "src": "Natalie"
  },
  {
   "date": "2026-07-17",
   "tag": "舞台",
   "title": "刀舞《陽伝》主视觉、角色视觉公开",
   "text": "燭台切光忠时隔八年回归；同时公布票务信息。",
   "url": "https://www.toukenranbu.jp/topics/5304/"
  },
  {
   "date": "2026-07-17",
   "tag": "SNS",
   "title": "本人Instagram：刀舞《陽伝》烛台切光忠定妆",
   "text": "久违的戏服和妆发，「痺れました」。",
   "url": "https://www.instagram.com/keisuke_higashi_official/p/Da4x7DOEhfM/"
  },
  {
   "date": "2026-07-17",
   "tag": "舞台",
   "title": "刀舞《陽伝》13位刀剑男士视觉解禁",
   "text": "",
   "url": "https://natalie.mu/stage/news/681362",
   "src": "Natalie"
  },
  {
   "date": "2026-07-16",
   "tag": "影视",
   "title": "秋谷郁甫主演《假面骑士麦斯》，堀川梨心、东启介出演",
   "text": "",
   "url": "https://natalie.mu/eiga/news/680979",
   "src": "Natalie"
  },
  {
   "date": "2026-07-15",
   "tag": "SNS",
   "title": "本人Instagram：公布出演《假面骑士麦斯》岭高华武利／假面骑士Maou",
   "text": "小时候每周都期待着看的系列，能出演很光荣。",
   "url": "https://www.instagram.com/keisuke_higashi_official/p/Da1sE-eEs78/"
  },
  {
   "date": "2026-07-15",
   "tag": "影视",
   "title": "确定出演《假面骑士麦斯》，饰演岭高华武利／假面骑士Maou",
   "text": "十二支同盟的首领。",
   "url": "https://www.cinematoday.jp/news/N0155885"
  },
  {
   "date": "2026-07-13",
   "tag": "SNS",
   "title": "本人Instagram：电影《蓝色监狱》世界首映感谢",
   "text": "自己看了成片，重新感受到所有参与者的热量。",
   "url": "https://www.instagram.com/keisuke_higashi_official/p/DavKutPkplr/"
  },
  {
   "date": "2026-07-06",
   "tag": "影视",
   "title": "电影《蓝色监狱》决定IMAX同步上映，公开新海报",
   "text": "",
   "url": "https://natalie.mu/comic/news/679554",
   "src": "Natalie"
  },
  {
   "date": "2026-06-30",
   "tag": "SNS",
   "title": "本人Instagram：随手拍：久违的晴天",
   "text": "顺便为世界杯日本队写了几句：不甘心，但谢谢感动。",
   "url": "https://www.instagram.com/keisuke_higashi_official/p/DaM2w96SHwv/"
  },
  {
   "date": "2026-06-25",
   "tag": "SNS",
   "title": "本人Instagram：随手拍：蒲公英",
   "text": "",
   "url": "https://www.instagram.com/keisuke_higashi_official/p/DaB8cQ-SjYi/"
  },
  {
   "date": "2026-06-19",
   "tag": "影视",
   "title": "电影《蓝色监狱》追加卡司",
   "text": "",
   "url": "https://natalie.mu/comic/news/676785",
   "src": "Natalie"
  },
  {
   "date": "2026-06-09",
   "tag": "影视",
   "title": "电影《蓝色监狱》公开场面照",
   "text": "",
   "url": "https://natalie.mu/comic/news/675355",
   "src": "Natalie"
  },
  {
   "date": "2026-06-07",
   "tag": "SNS",
   "title": "本人Instagram：随手拍：天放晴了？",
   "text": "X-Pro2 拍的。",
   "url": "https://www.instagram.com/keisuke_higashi_official/p/DZUHZOkS14X/"
  },
  {
   "date": "2026-06-05",
   "tag": "影视",
   "title": "电影《蓝色监狱》预告公开，主题曲由Ado演唱",
   "text": "",
   "url": "https://natalie.mu/eiga/news/674796",
   "src": "Natalie"
  },
  {
   "date": "2026-06-04",
   "tag": "舞台",
   "title": "《王者天下Ⅱ：继承》全卡司公布",
   "text": "",
   "url": "https://natalie.mu/stage/news/674747",
   "src": "Natalie"
  },
  {
   "date": "2026-06-03",
   "tag": "活动",
   "title": "FC会员限定生日游船见面会公布，开始抽选",
   "text": "「HIGASHI KEISUKE Birthday Cruise Fan Meeting」7月4日举行，FC抽选6/3 19:00 – 6/9 23:59。会员内容。",
   "url": "https://x.com/waction_staff/status/2062114569351516654",
   "event": "fc_cruise26"
  },
  {
   "date": "2026-05-28",
   "tag": "舞台",
   "title": "TRUMP系列15周年《茧期极夜会》在卫星剧场播出",
   "text": "",
   "url": "https://natalie.mu/stage/news/673688",
   "src": "Natalie"
  },
  {
   "date": "2026-05-27",
   "tag": "舞台",
   "title": "芭蕾漫画舞台化《SWAN》公布朗读卡司与视觉",
   "text": "",
   "url": "https://natalie.mu/stage/news/673493",
   "src": "Natalie"
  },
  {
   "date": "2026-05-22",
   "tag": "舞台",
   "title": "确定出演《王者天下Ⅱ：继承》，饰演庞煖",
   "text": "与章平双卡司。东京、大阪、福冈三地上演。",
   "url": "https://www.tohostage.com/kingdom2/castsche.html"
  },
  {
   "date": "2026-05-22",
   "tag": "舞台",
   "title": "《王者天下Ⅱ：继承》追加卡司：东启介、章平等8人",
   "text": "",
   "url": "https://natalie.mu/stage/news/672931",
   "src": "Natalie"
  },
  {
   "date": "2026-05-15",
   "tag": "SNS",
   "title": "本人Instagram：去看了 &TEAM 的演出",
   "text": "「K はさすが」，说太帅了。",
   "url": "https://www.instagram.com/keisuke_higashi_official/p/DYW8ltgkmeO/"
  },
  {
   "date": "2026-05-14",
   "tag": "影视",
   "title": "确定出演电影《蓝色监狱》，饰演马狼照英",
   "text": "8月7日上映。",
   "url": "https://natalie.mu/stage/news/671971"
  },
  {
   "date": "2026-05-13",
   "tag": "SNS",
   "title": "本人Instagram：电影《蓝色监狱》马狼照英新视觉",
   "text": "",
   "url": "https://www.instagram.com/keisuke_higashi_official/p/DYRtxYAy_k_/"
  },
  {
   "date": "2026-05-13",
   "tag": "影视",
   "title": "电影《蓝色监狱》：东启介饰马狼照英，20人新视觉",
   "text": "",
   "url": "https://natalie.mu/comic/news/671899",
   "src": "Natalie"
  },
  {
   "date": "2026-05-12",
   "tag": "SNS",
   "title": "本人Instagram：公布出演电影《蓝色监狱》马狼照英",
   "text": "带着对原作的尊重，用全力演了这个「King」。",
   "url": "https://www.instagram.com/keisuke_higashi_official/p/DYPIbtLS-eo/"
  },
  {
   "date": "2026-05-03",
   "tag": "舞台",
   "title": "刀舞十周年特设网站开设，公布十大企划和前后编《陽伝》",
   "text": "",
   "url": "https://natalie.mu/stage/news/670715",
   "src": "Natalie"
  },
  {
   "date": "2026-04-05",
   "tag": "SNS",
   "title": "本人Instagram：随手拍：最近常去接触绿色",
   "text": "「みんな、元気？」",
   "url": "https://www.instagram.com/keisuke_higashi_official/p/DWx9C73ksZJ/"
  },
  {
   "date": "2026-02-04",
   "tag": "SNS",
   "title": "本人Instagram：《美しい日本に出会う旅》八丈岛篇",
   "text": "第二次被邀请，天气、饭、景色、酒都太好，私下还想再去。",
   "url": "https://www.instagram.com/keisuke_higashi_official/p/DUVeTDEEu79/"
  },
  {
   "date": "2026-01-13",
   "tag": "SNS",
   "title": "本人Instagram：随手拍：「綺麗でした」",
   "text": "富士 X-Pro2 拍的。",
   "url": "https://www.instagram.com/keisuke_higashi_official/p/DTcdfa3kuvN/"
  },
  {
   "date": "2025-12-12",
   "tag": "舞台",
   "title": "《跨年音乐剧音乐会2025-2026》决定线上直播",
   "text": "",
   "url": "https://natalie.mu/stage/news/651773",
   "src": "Natalie"
  },
  {
   "date": "2025-11-10",
   "tag": "舞台",
   "title": "朴璐美企划・演出的体感型朗读剧《栖》",
   "text": "",
   "url": "https://natalie.mu/stage/news/647153",
   "src": "Natalie"
  },
  {
   "date": "2025-09-25",
   "tag": "舞台",
   "title": "体感型朗读剧《神乐坂怪奇谭 栖》公布一路真辉等出演",
   "text": "",
   "url": "https://natalie.mu/stage/news/641637",
   "src": "Natalie"
  },
  {
   "date": "2025-09-12",
   "tag": "舞台",
   "title": "《跨年音乐剧音乐会2025-2026》公开主视觉",
   "text": "",
   "url": "https://natalie.mu/stage/news/639960",
   "src": "Natalie"
  },
  {
   "date": "2025-08-19",
   "tag": "舞台",
   "title": "「はじめての繭期2025」9月举行，免费配信TRUMP系列5部作品",
   "text": "",
   "url": "https://natalie.mu/stage/news/636710",
   "src": "Natalie"
  },
  {
   "date": "2025-08-13",
   "tag": "舞台",
   "title": "《泽西男孩》2025 BLACK・YELLOW・GREEN三组开演",
   "text": "",
   "url": "https://natalie.mu/stage/news/636076",
   "src": "Natalie"
  },
  {
   "date": "2025-07-27",
   "tag": "舞台",
   "title": "藤冈正明企划的《Musical Lovers 2025》，冈幸二郎、spi、东启介等参加",
   "text": "",
   "url": "https://natalie.mu/stage/news/633781",
   "src": "Natalie"
  },
  {
   "date": "2025-07-25",
   "tag": "舞台",
   "title": "莫里·叶斯顿80周年纪念音乐会大阪公演开幕",
   "text": "",
   "url": "https://natalie.mu/stage/news/633632",
   "src": "Natalie"
  },
  {
   "date": "2025-07-08",
   "tag": "影视",
   "title": "电影《大叔的内裤穿什么都行吧！》开头影像公开",
   "text": "",
   "url": "https://natalie.mu/eiga/news/631379",
   "src": "Natalie"
  },
  {
   "date": "2025-06-13",
   "tag": "舞台",
   "title": "《跨年音乐剧音乐会》时隔两年举办，10人出演",
   "text": "",
   "url": "https://natalie.mu/stage/news/627825",
   "src": "Natalie"
  },
  {
   "date": "2025-06-05",
   "tag": "影视",
   "title": "电影《大叔的内裤》片尾原田泰造跳大叔舞，影像先行公开",
   "text": "",
   "url": "https://natalie.mu/comic/news/626611",
   "src": "Natalie"
  },
  {
   "date": "2025-06-04",
   "tag": "舞台",
   "title": "迎来30岁，在COTTON CLUB举办生日音乐会《afterglow》",
   "text": "",
   "url": "https://natalie.mu/stage/news/626517",
   "src": "Natalie"
  },
  {
   "date": "2025-05-06",
   "tag": "影视",
   "title": "电影《大叔的内裤》正式预告解禁",
   "text": "",
   "url": "https://natalie.mu/eiga/news/622720",
   "src": "Natalie"
  },
  {
   "date": "2025-04-28",
   "tag": "舞台",
   "title": "辛迪·劳帕祝贺《长靴皇后》开幕：“大家真的都很棒”",
   "text": "",
   "url": "https://natalie.mu/stage/news/621848",
   "src": "Natalie"
  },
  {
   "date": "2025-04-22",
   "tag": "周边",
   "title": "《长靴皇后》与自拍亭Photomatic联动",
   "text": "",
   "url": "https://natalie.mu/stage/news/621044",
   "src": "Natalie"
  },
  {
   "date": "2025-04-22",
   "tag": "影视",
   "title": "电影《大叔的内裤》追加卡司，主题曲由Ulfuls演唱",
   "text": "",
   "url": "https://natalie.mu/comic/news/621021",
   "src": "Natalie"
  },
  {
   "date": "2025-04-17",
   "tag": "影视",
   "title": "《MUSIC FAIR》出演者公布，两部话题音乐剧登场",
   "text": "",
   "url": "https://natalie.mu/music/news/620294",
   "src": "Natalie"
  },
  {
   "date": "2025-04-13",
   "tag": "舞台",
   "title": "《泽西男孩》2025 配役和主视觉公开",
   "text": "",
   "url": "https://natalie.mu/stage/news/619858",
   "src": "Natalie"
  },
  {
   "date": "2025-04-07",
   "tag": "影视",
   "title": "《大叔的内裤》正式海报公开，6月播出特别剧",
   "text": "",
   "url": "https://natalie.mu/comic/news/618632",
   "src": "Natalie"
  },
  {
   "date": "2025-04-04",
   "tag": "活动",
   "title": "Watanabe娱乐25周年音乐会视觉解禁",
   "text": "",
   "url": "https://natalie.mu/stage/news/618727",
   "src": "Natalie"
  },
  {
   "date": "2025-03-28",
   "tag": "舞台",
   "title": "莫里·叶斯顿80周年：历代音乐剧卡司“梦幻共演”",
   "text": "",
   "url": "https://natalie.mu/stage/news/617703",
   "src": "Natalie"
  },
  {
   "date": "2025-03-26",
   "tag": "影视",
   "title": "《大叔的内裤穿什么都行吧！》原创剧情电影化",
   "text": "",
   "url": "https://natalie.mu/eiga/news/617248",
   "src": "Natalie"
  },
  {
   "date": "2025-02-18",
   "tag": "活动",
   "title": "Watanabe 25周年音乐会公布出演者",
   "text": "",
   "url": "https://natalie.mu/stage/news/612081",
   "src": "Natalie"
  },
  {
   "date": "2025-01-04",
   "tag": "舞台",
   "title": "《泽西男孩》8・9月在Creo上演",
   "text": "",
   "url": "https://natalie.mu/stage/news/606442",
   "src": "Natalie"
  },
  {
   "date": "2024-12-11",
   "tag": "舞台",
   "title": "《茧期极夜会》决定日后配信",
   "text": "",
   "url": "https://natalie.mu/stage/news/603229",
   "src": "Natalie"
  },
  {
   "date": "2024-12-04",
   "tag": "舞台",
   "title": "《World Musical Show Times》衍生音乐会举办",
   "text": "",
   "url": "https://natalie.mu/stage/news/602216",
   "src": "Natalie"
  },
  {
   "date": "2024-11-30",
   "tag": "舞台",
   "title": "《长靴皇后》四人版《NOT MY FATHER'S SON》MV公开",
   "text": "",
   "url": "https://natalie.mu/stage/news/601657",
   "src": "Natalie"
  },
  {
   "date": "2024-11-20",
   "tag": "影视",
   "title": "《我、我喜欢的他，以及你。》特别版地面波播出",
   "text": "",
   "url": "https://natalie.mu/eiga/news/600087",
   "src": "Natalie"
  },
  {
   "date": "2024-11-14",
   "tag": "周边",
   "title": "朝美绚首登《anan》封面",
   "text": "",
   "url": "https://natalie.mu/stage/news/599344",
   "src": "Natalie"
  },
  {
   "date": "2024-11-11",
   "tag": "周边",
   "title": "《anan》刊登《长靴皇后》卡司",
   "text": "",
   "url": "https://natalie.mu/stage/news/598883",
   "src": "Natalie"
  },
  {
   "date": "2024-10-11",
   "tag": "活动",
   "title": "化身“视えない案内人”介绍书店，Voice Friend新企划在3城展开",
   "text": "",
   "url": "https://natalie.mu/stage/news/594889",
   "src": "Natalie"
  },
  {
   "date": "2024-09-29",
   "tag": "舞台",
   "title": "《茧期极夜会》公布松冈充、朴璐美等出演",
   "text": "",
   "url": "https://natalie.mu/stage/news/592971",
   "src": "Natalie"
  },
  {
   "date": "2024-09-28",
   "tag": "舞台",
   "title": "《死神假期》开幕，小泷望谈“最棒的假期”",
   "text": "",
   "url": "https://natalie.mu/stage/news/592874",
   "src": "Natalie"
  },
  {
   "date": "2024-09-20",
   "tag": "舞台",
   "title": "决定举办个人音乐会《Connecting Puzzles vol.2》：“想展现新的变化”",
   "text": "",
   "url": "https://natalie.mu/stage/news/591843",
   "src": "Natalie"
  },
  {
   "date": "2024-09-18",
   "tag": "舞台",
   "title": "《长靴皇后》视觉解禁：东启介・有泽樟太郎饰查理",
   "text": "",
   "url": "https://natalie.mu/stage/news/591356",
   "src": "Natalie"
  },
  {
   "date": "2024-07-30",
   "tag": "舞台",
   "title": "卫星剧场播出音乐剧・音乐剧17部",
   "text": "",
   "url": "https://natalie.mu/stage/news/584314",
   "src": "Natalie"
  },
  {
   "date": "2024-07-18",
   "tag": "舞台",
   "title": "剧场版舞台《刀剑乱舞》全8部在时代剧专门频道连续4个月播出",
   "text": "",
   "url": "https://natalie.mu/stage/news/581576",
   "src": "Natalie"
  },
  {
   "date": "2024-06-22",
   "tag": "舞台",
   "title": "《死神假期》公布女主角卡司",
   "text": "",
   "url": "https://natalie.mu/stage/news/578816",
   "src": "Natalie"
  },
  {
   "date": "2024-06-21",
   "tag": "舞台",
   "title": "《长靴皇后》查理由东启介・有泽樟太郎饰演",
   "text": "",
   "url": "https://natalie.mu/stage/news/578647",
   "src": "Natalie"
  },
  {
   "date": "2024-06-05",
   "tag": "舞台",
   "title": "剧场版舞台《刀剑乱舞》4部在109 Cinemas特集上映",
   "text": "",
   "url": "https://natalie.mu/eiga/news/576239",
   "src": "Natalie"
  },
  {
   "date": "2024-05-15",
   "tag": "舞台",
   "title": "岩谷时子纪念音乐会第5弹，安奈淳、一路真辉、伊礼彼方、东启介等出演",
   "text": "",
   "url": "https://natalie.mu/stage/news/573473",
   "src": "Natalie"
  },
  {
   "date": "2024-04-15",
   "tag": "舞台",
   "title": "《わたしを、褒めて》《DESK》电视首播",
   "text": "",
   "url": "https://natalie.mu/stage/news/569476",
   "src": "Natalie"
  },
  {
   "date": "2024-04-07",
   "tag": "舞台",
   "title": "音乐剧《VIOLET》开幕",
   "text": "",
   "url": "https://natalie.mu/stage/news/568363",
   "src": "Natalie"
  },
  {
   "date": "2024-02-24",
   "tag": "舞台",
   "title": "《WE ARE MUSIC》开演，三天内容各不相同",
   "text": "",
   "url": "https://natalie.mu/stage/news/562364",
   "src": "Natalie"
  },
  {
   "date": "2023-12-07",
   "tag": "活动",
   "title": "《OTOKOMAE Fes》追加卡司",
   "text": "",
   "url": "https://natalie.mu/stage/news/552130",
   "src": "Natalie"
  },
  {
   "date": "2023-11-23",
   "tag": "舞台",
   "title": "有泽樟太郎・东启介等的《TOHO MUSICAL LAB.》开幕",
   "text": "",
   "url": "https://natalie.mu/stage/news/550161",
   "src": "Natalie"
  },
  {
   "date": "2023-11-22",
   "tag": "舞台",
   "title": "Watanabe娱乐音乐剧演员集结《WE ARE MUSIC》",
   "text": "",
   "url": "https://natalie.mu/stage/news/550137",
   "src": "Natalie"
  },
  {
   "date": "2023-11-17",
   "tag": "舞台",
   "title": "JBB巡演决定在4座城市举行",
   "text": "",
   "url": "https://natalie.mu/stage/news/549505",
   "src": "Natalie"
  },
  {
   "date": "2023-11-09",
   "tag": "活动",
   "title": "《OTOKOMAE Fes》公布七海弘希、三浦凉介等出演",
   "text": "",
   "url": "https://natalie.mu/stage/news/548523",
   "src": "Natalie"
  },
  {
   "date": "2023-11-07",
   "tag": "舞台",
   "title": "藤田俊太郎演出《VIOLET》卡司公布",
   "text": "",
   "url": "https://natalie.mu/stage/news/548156",
   "src": "Natalie"
  },
  {
   "date": "2023-11-06",
   "tag": "舞台",
   "title": "《TOHO MUSICAL LAB.》决定付费公开彩排和直播",
   "text": "",
   "url": "https://natalie.mu/stage/news/548061",
   "src": "Natalie"
  },
  {
   "date": "2023-10-26",
   "tag": "舞台",
   "title": "《TOHO MUSICAL LAB.》音乐剧“对战”，有泽樟太郎・东启介满怀期待",
   "text": "",
   "url": "https://natalie.mu/stage/news/546328",
   "src": "Natalie"
  },
  {
   "date": "2023-10-13",
   "tag": "舞台",
   "title": "Nozoe征尔《与鸟共舞》朗读：村井良大＆优河、东启介＆斋藤瑠希",
   "text": "",
   "url": "https://natalie.mu/stage/news/544916",
   "src": "Natalie"
  },
  {
   "date": "2023-10-13",
   "tag": "舞台",
   "title": "短剧《混顿 vol.1》决定直播",
   "text": "",
   "url": "https://natalie.mu/stage/news/544874",
   "src": "Natalie"
  },
  {
   "date": "2023-10-10",
   "tag": "广播",
   "title": "《井上芳雄 by MYSELF》嘉宾为《拉格泰姆》共演的东启介",
   "text": "",
   "url": "https://natalie.mu/stage/news/544353",
   "src": "Natalie"
  },
  {
   "date": "2023-10-06",
   "tag": "舞台",
   "title": "《TOHO MUSICAL LAB.》第2弹：有泽樟太郎・东启介等出演",
   "text": "",
   "url": "https://natalie.mu/stage/news/543861",
   "src": "Natalie"
  },
  {
   "date": "2023-09-20",
   "tag": "舞台",
   "title": "跨年音乐剧音乐会2023-2024公布出演者",
   "text": "",
   "url": "https://natalie.mu/stage/news/541696",
   "src": "Natalie"
  },
  {
   "date": "2023-09-15",
   "tag": "舞台",
   "title": "津田健次郎为《混顿 vol.1》配音出演",
   "text": "",
   "url": "https://natalie.mu/stage/news/541071",
   "src": "Natalie"
  },
  {
   "date": "2023-09-09",
   "tag": "舞台",
   "title": "音乐剧《拉格泰姆》开幕",
   "text": "",
   "url": "https://natalie.mu/stage/news/540299",
   "src": "Natalie"
  },
  {
   "date": "2023-09-04",
   "tag": "舞台",
   "title": "新作短剧《混顿》：井桁弘惠・东启介・寺本莉绪・槙尾ユウスケ",
   "text": "",
   "url": "https://natalie.mu/stage/news/539561",
   "src": "Natalie"
  },
  {
   "date": "2023-08-31",
   "tag": "影视",
   "title": "《女高中生成为僧人。》公布东启介等6名卡司",
   "text": "",
   "url": "https://natalie.mu/eiga/news/539022",
   "src": "Natalie"
  },
  {
   "date": "2023-08-23",
   "tag": "舞台",
   "title": "石丸干二、井上芳雄、安兰惠演唱《拉格泰姆》剧中歌",
   "text": "",
   "url": "https://natalie.mu/stage/news/537958",
   "src": "Natalie"
  },
  {
   "date": "2023-07-14",
   "tag": "舞台",
   "title": "《Musical Lovers 2023》公布出演者",
   "text": "",
   "url": "https://natalie.mu/stage/news/532842",
   "src": "Natalie"
  },
  {
   "date": "2023-05-12",
   "tag": "舞台",
   "title": "音乐剧《拉格泰姆》全卡司确定，加开大阪・爱知公演",
   "text": "",
   "url": "https://natalie.mu/stage/news/524247",
   "src": "Natalie"
  },
  {
   "date": "2023-04-15",
   "tag": "舞台",
   "title": "《婚礼续摊上的人们》开幕：美村里江、内田理央、东启介、佐藤アツヒロ全程在台上",
   "text": "",
   "url": "https://natalie.mu/stage/news/520995",
   "src": "Natalie"
  },
  {
   "date": "2023-04-14",
   "tag": "舞台",
   "title": "《加藤和树的Music Bar“Entas”ON STAGE》播出前先行公开照片",
   "text": "",
   "url": "https://natalie.mu/stage/news/520828",
   "src": "Natalie"
  },
  {
   "date": "2023-04-06",
   "tag": "舞台",
   "title": "《婚礼续摊上的人们》影像出演者公布",
   "text": "",
   "url": "https://natalie.mu/stage/news/519646",
   "src": "Natalie"
  },
  {
   "date": "2023-04-05",
   "tag": "活动",
   "title": "「再见中野Sunplaza音乐祭」公布第4弹出演者",
   "text": "",
   "url": "https://natalie.mu/music/news/519624",
   "src": "Natalie"
  },
  {
   "date": "2023-04-03",
   "tag": "活动",
   "title": "出道10年，首次生日演唱会分两天举行",
   "text": "",
   "url": "https://natalie.mu/stage/news/519392",
   "src": "Natalie"
  },
  {
   "date": "2023-03-28",
   "tag": "舞台",
   "title": "「はじめての繭期2023」决定举办",
   "text": "",
   "url": "https://natalie.mu/stage/news/518488",
   "src": "Natalie"
  },
  {
   "date": "2023-03-17",
   "tag": "舞台",
   "title": "加藤和树“Entas”现场活动日后在WOWOW播出",
   "text": "",
   "url": "https://natalie.mu/stage/news/517022",
   "src": "Natalie"
  },
  {
   "date": "2023-03-13",
   "tag": "舞台",
   "title": "加藤和树“Entas”现场活动在WOWOW On Demand配信",
   "text": "",
   "url": "https://natalie.mu/stage/news/516436",
   "src": "Natalie"
  },
  {
   "date": "2023-02-22",
   "tag": "舞台",
   "title": "《婚礼续摊上的人们》视觉解禁",
   "text": "",
   "url": "https://natalie.mu/stage/news/513939",
   "src": "Natalie"
  },
  {
   "date": "2023-02-03",
   "tag": "舞台",
   "title": "《婚礼续摊上的人们》：美村里江、内田理央、东启介、佐藤アツヒロ当婚礼续摊干事",
   "text": "",
   "url": "https://natalie.mu/stage/news/511447",
   "src": "Natalie"
  },
  {
   "date": "2023-01-24",
   "tag": "舞台",
   "title": "加藤和树“Entas”现场活动追加出演者",
   "text": "",
   "url": "https://natalie.mu/stage/news/510086",
   "src": "Natalie"
  },
  {
   "date": "2023-01-08",
   "tag": "舞台",
   "title": "加藤和树“Entas”办现场活动，公布嘉宾",
   "text": "",
   "url": "https://natalie.mu/stage/news/508119",
   "src": "Natalie"
  },
  {
   "date": "2023-01-08",
   "tag": "舞台",
   "title": "《美丽的游戏》开幕",
   "text": "",
   "url": "https://natalie.mu/stage/news/508124",
   "src": "Natalie"
  },
  {
   "date": "2022-11-04",
   "tag": "舞台",
   "title": "小泷望主演《美丽的游戏》全卡司公布，木下晴香・东启介等",
   "text": "",
   "url": "https://natalie.mu/stage/news/500138",
   "src": "Natalie"
  },
  {
   "date": "2022-10-14",
   "tag": "舞台",
   "title": "PARCO剧场《THE PARTY》公布演唱曲目",
   "text": "",
   "url": "https://natalie.mu/stage/news/497533",
   "src": "Natalie"
  },
  {
   "date": "2022-10-07",
   "tag": "舞台",
   "title": "新版《泽西男孩》开幕",
   "text": "",
   "url": "https://natalie.mu/stage/news/496714",
   "src": "Natalie"
  },
  {
   "date": "2022-10-05",
   "tag": "活动",
   "title": "专栏《聴活》举办圣诞活动，嘉宾田代万里生",
   "text": "",
   "url": "https://natalie.mu/stage/news/496374",
   "src": "Natalie"
  },
  {
   "date": "2022-09-13",
   "tag": "影视",
   "title": "《暗金犀原小姐》暴力向宣传影像公开",
   "text": "",
   "url": "https://natalie.mu/comic/news/493485",
   "src": "Natalie"
  },
  {
   "date": "2022-09-13",
   "tag": "舞台",
   "title": "PARCO剧场综艺秀《THE PARTY》公布每日嘉宾",
   "text": "",
   "url": "https://natalie.mu/stage/news/493512",
   "src": "Natalie"
  },
  {
   "date": "2022-09-12",
   "tag": "舞台",
   "title": "《HAKU-MYU LIVE 2》在United Cinemas期间限定上映",
   "text": "",
   "url": "https://natalie.mu/stage/news/493331",
   "src": "Natalie"
  },
  {
   "date": "2022-08-23",
   "tag": "影视",
   "title": "《Chaser Game》追加卡司：东启介、宇垣美里、浜野谦太等6人",
   "text": "",
   "url": "https://natalie.mu/comic/news/490634",
   "src": "Natalie"
  },
  {
   "date": "2022-08-08",
   "tag": "影视",
   "title": "《暗金犀原小姐》：东启介饰肉蝮",
   "text": "",
   "url": "https://natalie.mu/comic/news/488646",
   "src": "Natalie"
  },
  {
   "date": "2022-06-18",
   "tag": "电视",
   "title": "BS-TBS《Sound Inn S》播出音乐剧之星交响流行音乐会：第3回，他独唱「僕こそ音楽」",
   "text": "",
   "url": "https://natalie.mu/stage/news/467783"
  },
  {
   "date": "2022-06-10",
   "tag": "舞台",
   "title": "《泽西男孩》鲍勃·克鲁役法月康平因病停演",
   "text": "",
   "url": "https://natalie.mu/stage/news/481178",
   "src": "Natalie"
  },
  {
   "date": "2022-05-21",
   "tag": "电视",
   "title": "BS-TBS《Sound Inn S》播出音乐剧之星交响流行音乐会：第2回，他独唱「Waving Through a Window」",
   "text": "",
   "url": "https://natalie.mu/stage/news/467783"
  },
  {
   "date": "2022-04-28",
   "tag": "舞台",
   "title": "《泽西男孩》2022全卡司及BLACK＆GREEN两组视觉解禁",
   "text": "",
   "url": "https://natalie.mu/stage/news/475880",
   "src": "Natalie"
  },
  {
   "date": "2022-04-16",
   "tag": "电视",
   "title": "BS-TBS《Sound Inn S》播出音乐剧之星交响流行音乐会：第1回，他与佐藤隆纪合唱「二人の男」",
   "text": "",
   "url": "https://natalie.mu/stage/news/467783"
  },
  {
   "date": "2022-02-01",
   "tag": "采访",
   "title": "MORE专访（2/3）：尊敬三浦春马，想成为影视与音乐剧之间的桥梁",
   "text": "",
   "url": "https://more.hpplus.jp/odekake/entame/73966"
  },
  {
   "date": "2022-02-01",
   "tag": "采访",
   "title": "MORE专访（1/3）：演《Fight Song》鼓手烏丸薫，朋友一句话让他走上演员之路",
   "text": "",
   "url": "https://more.hpplus.jp/odekake/entame/73965"
  },
  {
   "date": "2022-02-01",
   "tag": "采访",
   "title": "MORE专访（3/3）：给妈妈弹唱《日々》，书法、水墨画等多才多艺的私生活",
   "text": "",
   "url": "https://more.hpplus.jp/odekake/entame/73967"
  },
  {
   "date": "2022-01-05",
   "tag": "影视",
   "title": "Perfume为《Fight Song》唱主题曲",
   "text": "",
   "url": "https://natalie.mu/music/news/460452",
   "src": "Natalie"
  },
  {
   "date": "2021-12-23",
   "tag": "舞台",
   "title": "剧场版舞台《刀剑乱舞》义传公开日期和预告",
   "text": "",
   "url": "https://natalie.mu/stage/news/458941",
   "src": "Natalie"
  },
  {
   "date": "2021-12-19",
   "tag": "影视",
   "title": "确定出演日剧《Fight Song》，饰向朋友借钱却“让人恨不起来”的问题儿",
   "text": "",
   "url": "https://natalie.mu/stage/news/458355",
   "src": "Natalie"
  },
  {
   "date": "2021-12-17",
   "tag": "舞台",
   "title": "《Japan Musical Festival》决定线上直播",
   "text": "",
   "url": "https://natalie.mu/stage/news/458000",
   "src": "Natalie"
  },
  {
   "date": "2021-12-10",
   "tag": "舞台",
   "title": "《Japan Musical Festival》决定影院直播",
   "text": "",
   "url": "https://natalie.mu/stage/news/456967",
   "src": "Natalie"
  },
  {
   "date": "2021-11-24",
   "tag": "影视",
   "title": "上白石萌音等介绍《致埃文·汉森》",
   "text": "",
   "url": "https://natalie.mu/eiga/news/454770",
   "src": "Natalie"
  },
  {
   "date": "2021-11-22",
   "tag": "舞台",
   "title": "柚希礼音《REON JACK》Blu-ray发售",
   "text": "",
   "url": "https://natalie.mu/stage/news/454526",
   "src": "Natalie"
  },
  {
   "date": "2021-11-09",
   "tag": "舞台",
   "title": "中川晃教、加藤和树等一夜限定音乐剧音乐会",
   "text": "",
   "url": "https://natalie.mu/stage/news/452722",
   "src": "Natalie"
  },
  {
   "date": "2021-11-05",
   "tag": "舞台",
   "title": "2022年版《泽西男孩》：藤冈正明、尾上右近、东启介、有泽樟太郎等",
   "text": "",
   "url": "https://natalie.mu/stage/news/452294",
   "src": "Natalie"
  },
  {
   "date": "2021-10-28",
   "tag": "舞台",
   "title": "舞台《刀剑乱舞》8部决定影院上映，第1弹虚传",
   "text": "",
   "url": "https://natalie.mu/eiga/news/451192",
   "src": "Natalie"
  },
  {
   "date": "2021-10-20",
   "tag": "舞台",
   "title": "《Marigold》BD发售，公开开头10分钟",
   "text": "",
   "url": "https://natalie.mu/stage/news/450011",
   "src": "Natalie"
  },
  {
   "date": "2021-10-15",
   "tag": "舞台",
   "title": "TRUMP系列新作《Verakicca》及8夜连续「はじめての繭期」",
   "text": "",
   "url": "https://natalie.mu/stage/news/449460",
   "src": "Natalie"
  },
  {
   "date": "2021-09-16",
   "tag": "影视",
   "title": "《也就是说，我喜欢你。》：东启介＆石川瑠华出演",
   "text": "",
   "url": "https://natalie.mu/comic/news/445500",
   "src": "Natalie"
  },
  {
   "date": "2021-06-18",
   "tag": "舞台",
   "title": "《玛塔·哈丽》再演开幕",
   "text": "",
   "url": "https://natalie.mu/stage/news/432944",
   "src": "Natalie"
  },
  {
   "date": "2021-06-15",
   "tag": "舞台",
   "title": "柚希礼音《REON JACK》3年后回归，公布每日嘉宾",
   "text": "",
   "url": "https://natalie.mu/stage/news/432539",
   "src": "Natalie"
  },
  {
   "date": "2021-03-28",
   "tag": "舞台",
   "title": "《身在高地》预演开幕",
   "text": "",
   "url": "https://natalie.mu/stage/news/422198",
   "src": "Natalie"
  },
  {
   "date": "2021-02-27",
   "tag": "舞台",
   "title": "《身在高地》主要卡司集合视觉",
   "text": "",
   "url": "https://natalie.mu/stage/news/417988",
   "src": "Natalie"
  },
  {
   "date": "2021-02-15",
   "tag": "舞台",
   "title": "《玛塔·哈丽》再演，柚希礼音＆爱希玲香双卡",
   "text": "",
   "url": "https://natalie.mu/stage/news/416268",
   "src": "Natalie"
  },
  {
   "date": "2021-02-09",
   "tag": "周边",
   "title": "《妇人公论》刊登尾上松也＆尾上右近对谈等",
   "text": "",
   "url": "https://natalie.mu/stage/news/415548",
   "src": "Natalie"
  },
  {
   "date": "2021-02-01",
   "tag": "舞台",
   "title": "《Defiled》《Equal》《35MM》2月13日起一齐配信",
   "text": "",
   "url": "https://natalie.mu/stage/news/414571",
   "src": "Natalie"
  },
  {
   "date": "2021-01-14",
   "tag": "周边",
   "title": "发售自己参与企划的写真集",
   "text": "",
   "url": "https://natalie.mu/stage/news/412398",
   "src": "Natalie"
  },
  {
   "date": "2021-01-12",
   "tag": "舞台",
   "title": "《身在高地》全卡司公布",
   "text": "",
   "url": "https://natalie.mu/stage/news/412110",
   "src": "Natalie"
  },
  {
   "date": "2020-12-11",
   "tag": "舞台",
   "title": "音乐剧《身在高地》决定上演：平间壮一、林翔太、东启介等",
   "text": "",
   "url": "https://natalie.mu/stage/news/408276",
   "src": "Natalie"
  },
  {
   "date": "2020-12-03",
   "tag": "活动",
   "title": "エンタステージ《A NEW ME》演出报道：音乐剧演员东启介的“过去・现在・未来”与梦想",
   "text": "",
   "url": "https://enterstage.jp/articles/78407"
  },
  {
   "date": "2020-12-02",
   "tag": "活动",
   "title": "SPICE《A NEW ME》演出报道：“请看着我从这里开始成长”",
   "text": "",
   "url": "https://spice.eplus.jp/articles/279348"
  },
  {
   "date": "2020-11-11",
   "tag": "采访",
   "title": "SPICE专访：《A NEW ME》“现在能站在舞台上唱歌就是我的喜悦”",
   "text": "",
   "url": "https://spice.eplus.jp/articles/276893"
  },
  {
   "date": "2020-11-02",
   "tag": "采访",
   "title": "エンタメOVO专访：《A NEW ME》想让大家看到我的可能性",
   "text": "",
   "url": "https://tvfan.kyodo.co.jp/feature-interview/interview/1247438"
  },
  {
   "date": "2020-10-31",
   "tag": "采访",
   "title": "エンタステージ专访：《A NEW ME》“今后的东启介”",
   "text": "",
   "url": "https://enterstage.jp/articles/72713"
  },
  {
   "date": "2020-10-20",
   "tag": "舞台",
   "title": "《恋，燃烧吧。》开幕",
   "text": "",
   "url": "https://natalie.mu/stage/news/401378",
   "src": "Natalie"
  },
  {
   "date": "2020-10-13",
   "tag": "活动",
   "title": "《A NEW ME》取材会",
   "text": "",
   "url": "https://prtimes.jp/main/html/rd/p/000005644.000001355.html"
  },
  {
   "date": "2020-09-29",
   "tag": "舞台",
   "title": "《恋，燃烧吧。》排练：檀丽“边摸爬滚打边排练很幸福”",
   "text": "",
   "url": "https://natalie.mu/stage/news/398442",
   "src": "Natalie"
  },
  {
   "date": "2020-09-12",
   "tag": "舞台",
   "title": "举办个人音乐剧音乐会，演唱出演作品和想演角色的歌曲",
   "text": "",
   "url": "https://natalie.mu/stage/news/396136",
   "src": "Natalie"
  },
  {
   "date": "2020-09-12",
   "tag": "活动",
   "title": "首场个人音乐会《A NEW ME》决定11月28日在山野Hall举办",
   "text": "25岁之际首次个人音乐会，演唱过往出演作和想演的角色的歌曲。",
   "url": "https://prtimes.jp/main/html/rd/p/000005600.000001355.html"
  },
  {
   "date": "2020-09-03",
   "tag": "舞台",
   "title": "《恋，燃烧吧。》主题曲由冰川清志演唱",
   "text": "",
   "url": "https://natalie.mu/stage/news/394858",
   "src": "Natalie"
  },
  {
   "date": "2020-07-25",
   "tag": "舞台",
   "title": "舞台《刀剑乱舞》义传 第一排正中360°VR影像配信",
   "text": "",
   "url": "https://natalie.mu/stage/news/389089",
   "src": "Natalie"
  },
  {
   "date": "2020-07-21",
   "tag": "舞台",
   "title": "《恋，燃烧吧。》追加卡司",
   "text": "",
   "url": "https://natalie.mu/stage/news/388583",
   "src": "Natalie"
  },
  {
   "date": "2020-07-16",
   "tag": "舞台",
   "title": "《泽西男孩》音乐会部分场次中止",
   "text": "",
   "url": "https://natalie.mu/stage/news/388034",
   "src": "Natalie"
  },
  {
   "date": "2020-07-07",
   "tag": "舞台",
   "title": "「はじめての繭期2020」公布片单，《茧期大夜会》上映＆配信",
   "text": "",
   "url": "https://natalie.mu/stage/news/386577",
   "src": "Natalie"
  },
  {
   "date": "2020-07-02",
   "tag": "舞台",
   "title": "剧场演出×VR配信二人剧《Defiled》开幕",
   "text": "",
   "url": "https://natalie.mu/stage/news/385903",
   "src": "Natalie"
  },
  {
   "date": "2020-06-26",
   "tag": "舞台",
   "title": "《泽西男孩》音乐会部分场次直播",
   "text": "",
   "url": "https://natalie.mu/stage/news/385161",
   "src": "Natalie"
  },
  {
   "date": "2020-06-25",
   "tag": "舞台",
   "title": "舞台《刀剑乱舞》虚传初演＆再演360度VR影像配信",
   "text": "",
   "url": "https://natalie.mu/stage/news/384775",
   "src": "Natalie"
  },
  {
   "date": "2020-06-24",
   "tag": "舞台",
   "title": "二人剧《Defiled》VR配信日程决定",
   "text": "",
   "url": "https://natalie.mu/stage/news/384641",
   "src": "Natalie"
  },
  {
   "date": "2020-06-15",
   "tag": "广播",
   "title": "与藤田玲在《あさステ！》连续两周对谈",
   "text": "",
   "url": "https://natalie.mu/stage/news/383323",
   "src": "Natalie"
  },
  {
   "date": "2020-06-13",
   "tag": "舞台",
   "title": "《あさステ！》主持人与嘉宾挑战朗读剧《血字的研究》并直播",
   "text": "",
   "url": "https://natalie.mu/stage/news/383186",
   "src": "Natalie"
  },
  {
   "date": "2020-06-12",
   "tag": "舞台",
   "title": "演剧上演＋VR配信企划启动：每日卡司二人剧《Defiled》",
   "text": "",
   "url": "https://natalie.mu/stage/news/383067",
   "src": "Natalie"
  },
  {
   "date": "2020-05-21",
   "tag": "舞台",
   "title": "网王三季全国大会青学vs立海前后编在YouTube免费配信",
   "text": "",
   "url": "https://natalie.mu/stage/news/379949",
   "src": "Natalie"
  },
  {
   "date": "2020-05-15",
   "tag": "舞台",
   "title": "《泽西男孩》等4部作品全部公演中止",
   "text": "",
   "url": "https://natalie.mu/stage/news/379251",
   "src": "Natalie"
  },
  {
   "date": "2020-05-08",
   "tag": "舞台",
   "title": "石丸さち子新作《恋，燃烧吧。》：檀丽、中村桥之助、东启介等",
   "text": "",
   "url": "https://natalie.mu/stage/news/378196",
   "src": "Natalie"
  },
  {
   "date": "2020-04-17",
   "tag": "舞台",
   "title": "《泽西男孩》BLACK、GREEN两组视觉解禁",
   "text": "",
   "url": "https://natalie.mu/stage/news/375870",
   "src": "Natalie"
  },
  {
   "date": "2020-04-08",
   "tag": "舞台",
   "title": "《伊丽莎白》等东京公演和全国巡演中止",
   "text": "",
   "url": "https://natalie.mu/stage/news/374641",
   "src": "Natalie"
  },
  {
   "date": "2020-02-12",
   "tag": "影视",
   "title": "日剧《湘南纯爱组！》预告公开",
   "text": "",
   "url": "https://natalie.mu/eiga/news/366834",
   "src": "Natalie"
  },
  {
   "date": "2020-01-09",
   "tag": "影视",
   "title": "桥本环奈《信号100》完成披露",
   "text": "",
   "url": "https://natalie.mu/eiga/news/362604",
   "src": "Natalie"
  },
  {
   "date": "2020-01-08",
   "tag": "舞台",
   "title": "2020年版《泽西男孩》：尾上右近、东启介、大山真志等",
   "text": "",
   "url": "https://natalie.mu/stage/news/362433",
   "src": "Natalie"
  },
  {
   "date": "2019-10-04",
   "tag": "舞台",
   "title": "《Whistle Down the Wind》视觉公开，追加卡司",
   "text": "",
   "url": "https://natalie.mu/stage/news/350225",
   "src": "Natalie"
  },
  {
   "date": "2019-10-04",
   "tag": "舞台",
   "title": "《茧期大夜会》决定影院直播",
   "text": "",
   "url": "https://natalie.mu/stage/news/350223",
   "src": "Natalie"
  },
  {
   "date": "2019-09-30",
   "tag": "影视",
   "title": "桥本环奈主演《信号100》全卡司公布、特报公开",
   "text": "",
   "url": "https://natalie.mu/eiga/news/349511",
   "src": "Natalie"
  },
  {
   "date": "2019-06-16",
   "tag": "舞台",
   "title": "舞台《刀剑乱舞》悲传今天在日テレプラス电视首播",
   "text": "",
   "url": "https://natalie.mu/stage/news/335844",
   "src": "Natalie"
  },
  {
   "date": "2019-05-18",
   "tag": "舞台",
   "title": "TRUMP系列《SPECTER》《グランギニョル》《Marigold》连续3个月播出",
   "text": "",
   "url": "https://natalie.mu/stage/news/331891",
   "src": "Natalie"
  },
  {
   "date": "2019-04-26",
   "tag": "舞台",
   "title": "《吸血鬼之舞》新视觉",
   "text": "",
   "url": "https://natalie.mu/stage/news/329684",
   "src": "Natalie"
  },
  {
   "date": "2019-04-26",
   "tag": "舞台",
   "title": "东启介＆青野纱穗新版《Color of Life》开幕",
   "text": "",
   "url": "https://natalie.mu/stage/news/329650",
   "src": "Natalie"
  },
  {
   "date": "2019-04-06",
   "tag": "舞台",
   "title": "《Color of Life》排练场报道：东启介＆青野纱穗",
   "text": "",
   "url": "https://natalie.mu/stage/news/326888",
   "src": "Natalie"
  },
  {
   "date": "2019-02-14",
   "tag": "舞台",
   "title": "中村雅俊出道45周年公演，贺来千香子、东启介、寺胁康文等出演",
   "text": "",
   "url": "https://natalie.mu/stage/news/319925",
   "src": "Natalie"
  },
  {
   "date": "2019-02-12",
   "tag": "舞台",
   "title": "《Color of Life》主视觉：东启介＆青野纱穗身穿白衣",
   "text": "",
   "url": "https://natalie.mu/stage/news/319579",
   "src": "Natalie"
  },
  {
   "date": "2019-02-08",
   "tag": "舞台",
   "title": "《吸血鬼之舞》卡司公布：樱井玲香、相叶裕树、东启介等",
   "text": "",
   "url": "https://natalie.mu/stage/news/319294",
   "src": "Natalie"
  },
  {
   "date": "2019-01-15",
   "tag": "舞台",
   "title": "石丸さち子《Color of Life》：东启介×青野纱穗",
   "text": "",
   "url": "https://natalie.mu/stage/news/316018",
   "src": "Natalie"
  },
  {
   "date": "2018-11-24",
   "tag": "舞台",
   "title": "主演《性命出售》开幕",
   "text": "",
   "url": "https://natalie.mu/stage/news/309333",
   "src": "Natalie"
  },
  {
   "date": "2018-09-26",
   "tag": "广播",
   "title": "有泽樟太郎、松村龙之介、矢崎广等担任《あさステ！》主持",
   "text": "",
   "url": "https://natalie.mu/stage/news/301282",
   "src": "Natalie"
  },
  {
   "date": "2018-09-07",
   "tag": "影视",
   "title": "动画电影《薄墨樱 -GARO-》：田中敦子、东启介出演，预告公开",
   "text": "",
   "url": "https://natalie.mu/comic/news/298776",
   "src": "Natalie"
  },
  {
   "date": "2018-08-25",
   "tag": "舞台",
   "title": "《Marigold》11月DVD化",
   "text": "",
   "url": "https://natalie.mu/stage/news/296864",
   "src": "Natalie"
  },
  {
   "date": "2018-08-24",
   "tag": "周边",
   "title": "刀舞悲传与Tower Records 4店联动咖啡",
   "text": "",
   "url": "https://natalie.mu/stage/news/296847",
   "src": "Natalie"
  },
  {
   "date": "2018-08-11",
   "tag": "音乐",
   "title": "TRUMP系列原声「繭期音源蒐集」发售",
   "text": "",
   "url": "https://natalie.mu/stage/news/295018",
   "src": "Natalie"
  },
  {
   "date": "2018-08-01",
   "tag": "舞台",
   "title": "「はじめての繭期」3夜连续配信",
   "text": "",
   "url": "https://natalie.mu/stage/news/293581",
   "src": "Natalie"
  },
  {
   "date": "2018-07-12",
   "tag": "舞台",
   "title": "《Marigold》东京公演影院直播",
   "text": "",
   "url": "https://natalie.mu/stage/news/290823",
   "src": "Natalie"
  },
  {
   "date": "2018-07-05",
   "tag": "影视",
   "title": "刀舞悲传幕后纪录片在东京电视台播出",
   "text": "",
   "url": "https://natalie.mu/stage/news/289733",
   "src": "Natalie"
  },
  {
   "date": "2018-06-30",
   "tag": "舞台",
   "title": "三岛由纪夫《性命出售》舞台版：东启介、上村海成等",
   "text": "",
   "url": "https://natalie.mu/stage/news/289133",
   "src": "Natalie"
  },
  {
   "date": "2018-06-18",
   "tag": "舞台",
   "title": "舞台《刀剑乱舞》义传在日テレプラス电视首播",
   "text": "",
   "url": "https://natalie.mu/stage/news/287148",
   "src": "Natalie"
  },
  {
   "date": "2018-06-17",
   "tag": "舞台",
   "title": "《Marigold》主视觉＆个人视觉公开",
   "text": "",
   "url": "https://natalie.mu/stage/news/287092",
   "src": "Natalie"
  },
  {
   "date": "2018-06-15",
   "tag": "舞台",
   "title": "末满健一《グランギニョル》电视首播",
   "text": "",
   "url": "https://natalie.mu/stage/news/285726",
   "src": "Natalie"
  },
  {
   "date": "2018-06-01",
   "tag": "舞台",
   "title": "刀舞《悲传》主视觉和梗概公开",
   "text": "",
   "url": "https://natalie.mu/stage/news/284723",
   "src": "Natalie"
  },
  {
   "date": "2018-05-25",
   "tag": "舞台",
   "title": "刀舞《悲传》千秋乐影院直播",
   "text": "",
   "url": "https://natalie.mu/stage/news/283748",
   "src": "Natalie"
  },
  {
   "date": "2018-05-23",
   "tag": "舞台",
   "title": "刀舞《虚传》再演电视首播",
   "text": "",
   "url": "https://natalie.mu/stage/news/283328",
   "src": "Natalie"
  },
  {
   "date": "2018-05-02",
   "tag": "舞台",
   "title": "刀舞悲传小乌丸、骨喰藤四郎等6位视觉解禁",
   "text": "",
   "url": "https://natalie.mu/stage/news/280768",
   "src": "Natalie"
  },
  {
   "date": "2018-04-24",
   "tag": "舞台",
   "title": "末满健一《Marigold》：壮一帆、田村芽实、东启介等8名卡司",
   "text": "",
   "url": "https://natalie.mu/stage/news/279432",
   "src": "Natalie"
  },
  {
   "date": "2018-04-20",
   "tag": "舞台",
   "title": "刀舞新作副题《结之目的不如归》",
   "text": "",
   "url": "https://natalie.mu/stage/news/278955",
   "src": "Natalie"
  },
  {
   "date": "2018-04-13",
   "tag": "舞台",
   "title": "刀舞往作回顾上映＆新作直播会",
   "text": "",
   "url": "https://natalie.mu/stage/news/277903",
   "src": "Natalie"
  },
  {
   "date": "2018-04-11",
   "tag": "舞台",
   "title": "摇滚音乐剧《5DAYS》DVD发售",
   "text": "",
   "url": "https://natalie.mu/stage/news/277550",
   "src": "Natalie"
  },
  {
   "date": "2018-04-04",
   "tag": "舞台",
   "title": "《5DAYS》开幕",
   "text": "",
   "url": "https://natalie.mu/stage/news/276457",
   "src": "Natalie"
  },
  {
   "date": "2018-02-27",
   "tag": "舞台",
   "title": "刀舞悲传12位卡司公布",
   "text": "",
   "url": "https://natalie.mu/stage/news/271350",
   "src": "Natalie"
  },
  {
   "date": "2018-02-21",
   "tag": "周边",
   "title": "《TV Guide Stage Stars》创刊",
   "text": "",
   "url": "https://natalie.mu/stage/news/270413",
   "src": "Natalie"
  },
  {
   "date": "2018-02-03",
   "tag": "舞台",
   "title": "《玛塔·哈丽》东京公演开幕",
   "text": "",
   "url": "https://natalie.mu/stage/news/268031",
   "src": "Natalie"
  },
  {
   "date": "2017-12-15",
   "tag": "舞台",
   "title": "石丸さち子新作《5DAYS》：东启介等以罗密欧与朱丽叶为底本",
   "text": "",
   "url": "https://natalie.mu/stage/news/261089",
   "src": "Natalie"
  },
  {
   "date": "2017-12-12",
   "tag": "舞台",
   "title": "《グランギニョル》DVD收录陈内将惊喜出演场",
   "text": "",
   "url": "https://natalie.mu/stage/news/260637",
   "src": "Natalie"
  },
  {
   "date": "2017-11-20",
   "tag": "活动",
   "title": "《グランギニョル》DVD活动：末满健一、东启介＆松浦司“师徒组合”",
   "text": "",
   "url": "https://natalie.mu/stage/news/257542",
   "src": "Natalie"
  },
  {
   "date": "2017-11-13",
   "tag": "舞台",
   "title": "《红花侠》再演，石丸干二表示有信心",
   "text": "",
   "url": "https://natalie.mu/stage/news/256544",
   "src": "Natalie"
  },
  {
   "date": "2017-10-22",
   "tag": "采访",
   "title": "NET ViVi专访：下了舞台就是“吵吵闹闹的小鬼”",
   "text": "",
   "url": "http://www.vivi.tv/topics/2017/10/5226/"
  },
  {
   "date": "2017-10-06",
   "tag": "活动",
   "title": "4Gamers报道：与荒牧庆彦首次访台，出席刀舞《义传》中文字幕放映会",
   "text": "",
   "url": "https://www.4gamers.com.tw/news/detail/33308/toukenranbu-stage-yoshihiko-aramaki-and-keisuke-higashi-taiwan-fans-event"
  },
  {
   "date": "2017-10-04",
   "tag": "舞台",
   "title": "《红花侠》再始动",
   "text": "",
   "url": "https://natalie.mu/stage/news/251460",
   "src": "Natalie"
  },
  {
   "date": "2017-10-01",
   "tag": "活动",
   "title": "舞台《刀剑乱舞》官方：台湾放映会结束，荒牧庆彦与东启介登台致辞",
   "text": "",
   "url": "https://x.com/stage_touken/status/914487706922622976"
  },
  {
   "date": "2017-09-01",
   "tag": "舞台",
   "title": "《玛塔·哈丽》视觉解禁",
   "text": "",
   "url": "https://natalie.mu/stage/news/247062",
   "src": "Natalie"
  },
  {
   "date": "2017-08-31",
   "tag": "影视",
   "title": "日剧版《Club SLAZY》播出日程与上映活动",
   "text": "",
   "url": "https://natalie.mu/stage/news/246855",
   "src": "Natalie"
  },
  {
   "date": "2017-08-27",
   "tag": "影视",
   "title": "《2.5次元男子推しTV》BD/DVD与官方Mook发售",
   "text": "",
   "url": "https://natalie.mu/stage/news/246311",
   "src": "Natalie"
  },
  {
   "date": "2017-08-04",
   "tag": "舞台",
   "title": "《玛塔·哈丽》追加卡司",
   "text": "",
   "url": "https://natalie.mu/stage/news/243641",
   "src": "Natalie"
  },
  {
   "date": "2017-07-29",
   "tag": "舞台",
   "title": "《グランギニョル》12月DVD化",
   "text": "",
   "url": "https://natalie.mu/stage/news/242813",
   "src": "Natalie"
  },
  {
   "date": "2017-07-28",
   "tag": "周边",
   "title": "stamp!日剧《ファイブ》特集",
   "text": "",
   "url": "https://natalie.mu/comic/news/242782",
   "src": "Natalie"
  },
  {
   "date": "2017-07-14",
   "tag": "舞台",
   "title": "《玛塔·哈丽》柚希礼音＆加藤和树",
   "text": "",
   "url": "https://natalie.mu/stage/news/240808",
   "src": "Natalie"
  },
  {
   "date": "2017-07-05",
   "tag": "影视",
   "title": "日剧《Club SLAZY》今秋开播",
   "text": "",
   "url": "https://natalie.mu/stage/news/239594",
   "src": "Natalie"
  },
  {
   "date": "2017-05-25",
   "tag": "舞台",
   "title": "《グランギニョル》视觉解禁",
   "text": "",
   "url": "https://natalie.mu/stage/news/234108",
   "src": "Natalie"
  },
  {
   "date": "2017-05-24",
   "tag": "舞台",
   "title": "刀舞大千秋乐全国影院直播",
   "text": "",
   "url": "https://natalie.mu/stage/news/233865",
   "src": "Natalie"
  },
  {
   "date": "2017-04-29",
   "tag": "舞台",
   "title": "《红花侠》决定再演",
   "text": "",
   "url": "https://natalie.mu/stage/news/230845",
   "src": "Natalie"
  },
  {
   "date": "2017-04-27",
   "tag": "舞台",
   "title": "刀舞《虚传》初演6月电视首播，另有密着特番",
   "text": "",
   "url": "https://natalie.mu/stage/news/230452",
   "src": "Natalie"
  },
  {
   "date": "2017-04-14",
   "tag": "影视",
   "title": "平野良新节目《2.5次元ナビ！》开播",
   "text": "",
   "url": "https://natalie.mu/stage/news/227640",
   "src": "Natalie"
  },
  {
   "date": "2017-04-13",
   "tag": "舞台",
   "title": "刀舞《义传》武将卡司公布",
   "text": "",
   "url": "https://natalie.mu/stage/news/228646",
   "src": "Natalie"
  },
  {
   "date": "2017-03-26",
   "tag": "周边",
   "title": "《舞台男子》出书纪念写真展",
   "text": "",
   "url": "https://natalie.mu/stage/news/226097",
   "src": "Natalie"
  },
  {
   "date": "2017-03-25",
   "tag": "舞台",
   "title": "刀舞《义传》追加卡司与角色视觉",
   "text": "",
   "url": "https://natalie.mu/stage/news/225999",
   "src": "Natalie"
  },
  {
   "date": "2017-03-04",
   "tag": "舞台",
   "title": "舞台《弱虫踏板》新ED曲",
   "text": "",
   "url": "https://natalie.mu/comic/news/223335",
   "src": "Natalie"
  },
  {
   "date": "2017-03-03",
   "tag": "舞台",
   "title": "《薄樱鬼》原田篇视觉：东启介在樱花中微笑",
   "text": "",
   "url": "https://natalie.mu/stage/news/223098",
   "src": "Natalie"
  },
  {
   "date": "2017-02-27",
   "tag": "舞台",
   "title": "《弱虫踏板》东京公演前活动，大千秋乐配信",
   "text": "",
   "url": "https://natalie.mu/stage/news/222448",
   "src": "Natalie"
  },
  {
   "date": "2017-01-27",
   "tag": "舞台",
   "title": "东启介主演《薄樱鬼》原田篇主要卡司公布",
   "text": "",
   "url": "https://natalie.mu/stage/news/218558",
   "src": "Natalie"
  },
  {
   "date": "2017-01-27",
   "tag": "舞台",
   "title": "《弱虫踏板》新IH篇主视觉",
   "text": "",
   "url": "https://natalie.mu/stage/news/218497",
   "src": "Natalie"
  },
  {
   "date": "2017-01-24",
   "tag": "舞台",
   "title": "《弱虫踏板》新作箱根学园角色视觉",
   "text": "",
   "url": "https://natalie.mu/stage/news/218109",
   "src": "Natalie"
  },
  {
   "date": "2017-01-17",
   "tag": "舞台",
   "title": "刀舞新作《义传 黎明的独眼龙》决定上演",
   "text": "",
   "url": "https://natalie.mu/stage/news/217227",
   "src": "Natalie"
  },
  {
   "date": "2017-01-16",
   "tag": "舞台",
   "title": "《弱虫踏板》新IH篇角色视觉",
   "text": "",
   "url": "https://natalie.mu/stage/news/216965",
   "src": "Natalie"
  },
  {
   "date": "2017-01-12",
   "tag": "舞台",
   "title": "《弱虫踏板》新总北第1弹主视觉",
   "text": "",
   "url": "https://natalie.mu/stage/news/216567",
   "src": "Natalie"
  },
  {
   "date": "2016-12-22",
   "tag": "周边",
   "title": "舞台《刀剑乱舞》×Namja Town首次联动",
   "text": "",
   "url": "https://natalie.mu/stage/news/214291",
   "src": "Natalie"
  },
  {
   "date": "2016-12-17",
   "tag": "周边",
   "title": "《弱虫踏板》×PARCO联动广告",
   "text": "",
   "url": "https://natalie.mu/stage/news/213579",
   "src": "Natalie"
  },
  {
   "date": "2016-12-15",
   "tag": "舞台",
   "title": "舞台《刀剑乱舞》再演开幕",
   "text": "",
   "url": "https://natalie.mu/stage/news/213325",
   "src": "Natalie"
  },
  {
   "date": "2016-12-15",
   "tag": "舞台",
   "title": "《弱虫踏板》新作标题决定",
   "text": "",
   "url": "https://natalie.mu/stage/news/213342",
   "src": "Natalie"
  },
  {
   "date": "2016-12-03",
   "tag": "舞台",
   "title": "《弱虫踏板》新作决定上演",
   "text": "",
   "url": "https://natalie.mu/stage/news/211781",
   "src": "Natalie"
  },
  {
   "date": "2016-12-03",
   "tag": "舞台",
   "title": "《薄樱鬼》原田左之助篇：主演东启介视觉＆日程公开",
   "text": "",
   "url": "https://natalie.mu/stage/news/211778",
   "src": "Natalie"
  },
  {
   "date": "2016-12-03",
   "tag": "影视",
   "title": "「2.5次元Fes」密着节目连续播出",
   "text": "",
   "url": "https://natalie.mu/stage/news/211763",
   "src": "Natalie"
  },
  {
   "date": "2016-12-02",
   "tag": "舞台",
   "title": "舞台《刀剑乱舞》再演大千秋乐影院直播，新主视觉公开",
   "text": "",
   "url": "https://natalie.mu/stage/news/211661",
   "src": "Natalie"
  },
  {
   "date": "2016-09-30",
   "tag": "舞台",
   "title": "《弱虫踏板》箱学新世代开幕：东启介等展现“团队感”",
   "text": "",
   "url": "https://natalie.mu/stage/news/203626",
   "src": "Natalie"
  },
  {
   "date": "2016-08-27",
   "tag": "舞台",
   "title": "《弱虫踏板》角色视觉公开",
   "text": "",
   "url": "https://natalie.mu/stage/news/199698",
   "src": "Natalie"
  },
  {
   "date": "2016-08-23",
   "tag": "舞台",
   "title": "《弱虫踏板》葦木场拓斗役东启介等集结新主视觉",
   "text": "",
   "url": "https://natalie.mu/stage/news/199177",
   "src": "Natalie"
  },
  {
   "date": "2016-08-15",
   "tag": "舞台",
   "title": "《HAKU-MYU LIVE 2》开幕",
   "text": "",
   "url": "https://natalie.mu/stage/news/198212",
   "src": "Natalie"
  },
  {
   "date": "2016-07-28",
   "tag": "舞台",
   "title": "《弱虫踏板》箱根学园新世代插画版视觉",
   "text": "",
   "url": "https://natalie.mu/stage/news/196154",
   "src": "Natalie"
  },
  {
   "date": "2016-07-26",
   "tag": "舞台",
   "title": "《HAKU-MYU LIVE 2》主视觉，大千秋乐影院直播",
   "text": "",
   "url": "https://natalie.mu/stage/news/195868",
   "src": "Natalie"
  },
  {
   "date": "2016-07-07",
   "tag": "舞台",
   "title": "《弱虫踏板》箱学新世代篇卡司续报",
   "text": "",
   "url": "https://natalie.mu/stage/news/193657",
   "src": "Natalie"
  },
  {
   "date": "2016-06-17",
   "tag": "周边",
   "title": "舞台《刀剑乱舞》联动咖啡，有光忠特制茶点",
   "text": "",
   "url": "https://natalie.mu/stage/news/191264",
   "src": "Natalie"
  },
  {
   "date": "2016-06-16",
   "tag": "舞台",
   "title": "《HAKU-MYU LIVE 2》嘉宾公布",
   "text": "",
   "url": "https://natalie.mu/stage/news/191077",
   "src": "Natalie"
  },
  {
   "date": "2016-06-12",
   "tag": "舞台",
   "title": "《Club SLAZY》第5作视觉＆角色名公开",
   "text": "",
   "url": "https://natalie.mu/stage/news/190515",
   "src": "Natalie"
  },
  {
   "date": "2016-06-03",
   "tag": "活动",
   "title": "舞台《刀剑乱舞》×涩谷PARCO联动，展出服装",
   "text": "",
   "url": "https://natalie.mu/stage/news/189597",
   "src": "Natalie"
  },
  {
   "date": "2016-05-20",
   "tag": "舞台",
   "title": "《薄樱鬼》「HAKU-MYU LIVE 2」决定举办",
   "text": "",
   "url": "https://natalie.mu/stage/news/187896",
   "src": "Natalie"
  },
  {
   "date": "2016-05-03",
   "tag": "舞台",
   "title": "舞台《刀剑乱舞》开幕，正式标题《虚传 燃烧的本能寺》",
   "text": "",
   "url": "https://natalie.mu/stage/news/185923",
   "src": "Natalie"
  },
  {
   "date": "2016-04-28",
   "tag": "舞台",
   "title": "舞台《刀剑乱舞》存档配信＆BD/DVD化决定",
   "text": "",
   "url": "https://natalie.mu/stage/news/185441",
   "src": "Natalie"
  },
  {
   "date": "2016-04-08",
   "tag": "舞台",
   "title": "舞台《刀剑乱舞》宗三、江雪、小夜视觉＆追加卡司",
   "text": "",
   "url": "https://natalie.mu/stage/news/182796",
   "src": "Natalie"
  },
  {
   "date": "2016-04-07",
   "tag": "舞台",
   "title": "舞台《刀剑乱舞》药研、长谷部、鲶尾视觉",
   "text": "",
   "url": "https://natalie.mu/stage/news/182649",
   "src": "Natalie"
  },
  {
   "date": "2016-03-26",
   "tag": "舞台",
   "title": "舞台《刀剑乱舞》大千秋乐影院直播",
   "text": "",
   "url": "https://natalie.mu/stage/news/181148",
   "src": "Natalie"
  },
  {
   "date": "2016-03-25",
   "tag": "舞台",
   "title": "舞台《刀剑乱舞》不动行光、东启介饰烛台切光忠的视觉",
   "text": "",
   "url": "https://natalie.mu/stage/news/181018",
   "src": "Natalie"
  },
  {
   "date": "2016-03-18",
   "tag": "舞台",
   "title": "舞台《刀剑乱舞》荒牧庆彦、广濑大介、染谷俊之视觉＆梗概",
   "text": "",
   "url": "https://natalie.mu/stage/news/180289",
   "src": "Natalie"
  },
  {
   "date": "2016-03-07",
   "tag": "舞台",
   "title": "《Club SLAZY》第5弹：Kimeru、东启介、长仓正明初参战",
   "text": "",
   "url": "https://natalie.mu/stage/news/178898",
   "src": "Natalie"
  },
  {
   "date": "2016-03-03",
   "tag": "舞台",
   "title": "舞台《弱虫踏板》新世代篇明天开幕",
   "text": "",
   "url": "https://natalie.mu/comic/news/178538",
   "src": "Natalie"
  },
  {
   "date": "2016-02-28",
   "tag": "周边",
   "title": "《弱虫踏板》新世代篇×Lawson联动",
   "text": "",
   "url": "https://natalie.mu/stage/news/177608",
   "src": "Natalie"
  },
  {
   "date": "2016-02-15",
   "tag": "舞台",
   "title": "《弱虫踏板》新世代篇全卡司视觉",
   "text": "",
   "url": "https://natalie.mu/stage/news/176208",
   "src": "Natalie"
  },
  {
   "date": "2016-02-12",
   "tag": "舞台",
   "title": "舞台《刀剑乱舞》铃木拡树视觉解禁",
   "text": "",
   "url": "https://natalie.mu/stage/news/176000",
   "src": "Natalie"
  },
  {
   "date": "2016-02-12",
   "tag": "舞台",
   "title": "舞台《刀剑乱舞》椎名鲷造饰新角色不动行光",
   "text": "",
   "url": "https://natalie.mu/stage/news/175925",
   "src": "Natalie"
  },
  {
   "date": "2016-01-21",
   "tag": "舞台",
   "title": "舞台《弱虫踏板》新世代篇全卡司公布",
   "text": "",
   "url": "https://natalie.mu/comic/news/173213",
   "src": "Natalie"
  },
  {
   "date": "2016-01-15",
   "tag": "舞台",
   "title": "舞台《刀剑乱舞》一期一振、鹤丸国永卡司公布",
   "text": "",
   "url": "https://natalie.mu/comic/news/172671",
   "src": "Natalie"
  },
  {
   "date": "2016-01-07",
   "tag": "舞台",
   "title": "舞台《刀剑乱舞》宗三左文字、鲶尾藤四郎卡司公布",
   "text": "",
   "url": "https://natalie.mu/comic/news/171762",
   "src": "Natalie"
  },
  {
   "date": "2015-12-26",
   "tag": "舞台",
   "title": "舞台《刀剑乱舞》：江雪辉马、小夜纳谷健、烛台切光忠东启介",
   "text": "",
   "url": "https://natalie.mu/comic/news/170680",
   "src": "Natalie"
  },
  {
   "date": "2015-04-02",
   "tag": "影视",
   "title": "D-BOYS综艺《7Days BOYS》开播",
   "text": "",
   "url": "https://thetv.jp/news/detail/57159/"
  },
  {
   "date": "2015-04-01",
   "tag": "音乐",
   "title": "妖～AYAKASHI～8月以《憑き夜に踊れ》CD出道",
   "text": "",
   "url": "https://natalie.mu/music/news/142838"
  },
  {
   "date": "2015-03-30",
   "tag": "影视",
   "title": "阿久津愼太郎制作妖怪偶像组合，《7Days BOYS》制作发表会",
   "text": "东启介饰“数盘子的妖怪”晒名霊示。",
   "url": "https://www.oricon.co.jp/news/2050860/full/"
  },
  {
   "date": "2015-03-18",
   "tag": "音乐",
   "title": "妖怪×偶像组合妖～AYAKASHI～由蝶々P负责音乐制作",
   "text": "",
   "url": "https://natalie.mu/music/news/141253"
  },
  {
   "date": "2013-11-05",
   "tag": "活动",
   "title": "D-BOYS试镜10th决赛报道：18岁的东启介入围，自弹自唱《3月9日》",
   "text": "",
   "url": "https://www.audition-debut.com/audition/report/detail/D-BOYS10th_audition_final01.html"
  }
 ],
 "pastGoods": [
  {
   "title": "WE官方生写真〈2026年11月〉",
   "orderEnd": "2026-11-15",
   "dateKind": "发货",
   "date": "2026-12-02",
   "price": "800日元（含税）",
   "publisher": "ワタナベ商店（7net）",
   "image": "assets/img/ext/e65e91da7c009505.jpg",
   "points": [
    "预约期 11/2 12:00–11/15 23:59（已截止）",
    "12月2日前后发货",
    "WE官方生写真每月发售，新一期见 7net 专页"
   ],
   "url": "",
   "status": "预约已结束",
   "bday": false,
   "stage": false,
   "parentCollection": "WE官方生写真 历月一览",
   "event": "bro_202611"
  },
  {
   "date": "2025-08-01",
   "title": "30岁生日音乐会《afterglow》周边",
   "bday": 1,
   "status": "部分售罄",
   "price": "场刊／收纳包／亚克力钥匙扣",
   "image": "assets/img/ext/619f8a4deac3860a.jpg",
   "points": [
    "2025.7.11 COTTON CLUB 生日音乐会官方周边",
    "亚克力钥匙扣已经卖完了，场刊和收纳包看7net页面"
   ],
   "url": "",
   "publisher": "WE SHOP／ワタナベ商店",
   "items": [
    {
     "t": "パンフレット",
     "st": "有货",
     "img": "assets/img/ext/619f8a4deac3860a.jpg",
     "u": "https://7net.omni7.jp/detail/2110671822.html",
     "href": "assets/img/ext/619f8a4deac3860a.jpg"
    },
    {
     "t": "亚克力钥匙扣",
     "st": "已结束",
     "img": "assets/img/ext/78c3de1f9f9330de.jpg",
     "u": "https://7net.omni7.jp/detail/2110671824.html",
     "href": "assets/img/ext/78c3de1f9f9330de.jpg"
    },
    {
     "t": "收纳包",
     "st": "",
     "img": "assets/img/ext/32612764240aae87.jpg",
     "u": "https://7net.omni7.jp/detail/2110671823.html",
     "href": "assets/img/ext/32612764240aae87.jpg"
    }
   ]
  },
  {
   "date": "2024-12-05",
   "title": "《Connecting Puzzles vol.2》音乐会周边",
   "status": "已售罄",
   "price": "猫咪长袖T 5,000円 · 亚克力立牌 1,800円 · 贴纸 900円 · 半身生写真 800円",
   "image": "assets/img/ext/f6a5bf74d337f170.jpg",
   "points": [
    "长袖T后领印着本人设计的猫咪「きゃっとん。」",
    "亚克力立牌第二弹，可套用上一弹的底座"
   ],
   "url": "https://ameblo.jp/we-goodsinfo/entry-12871597232.html",
   "publisher": "WE SHOP／ワタナベ商店",
   "items": [],
   "event": "goods_cp2"
  },
  {
   "date": "2024-06-01",
   "title": "JBB Concert Tour 2024 巡演周边",
   "status": "已结束",
   "price": "场刊 3,000円 · 荧光棒 3,000円 · T恤 3,000円 · 亚克力立牌 3,000円 · 扁平收纳盒 2,000円 · 巾着托特 2,000円 · 镭射钥匙扣 1,500円 · 葛饰限定贴纸 500円",
   "image": "assets/img/goods/jbb2024_goods.jpg",
   "points": [
    "场刊30页B5，收录四人对谈和录音现场，附A4棉质托特包；Hall场版夹着当场的歌单",
    "荧光棒2024，灯头是JBB的logo",
    "亚克力立牌四人一套，底座是拼图式，可以换顺序",
    "扁平收纳盒上的四只小熊分别以四个人为原型",
    "T恤藏青色S–XL，巡演终场贩售；巾着托特为Hall场限定，另有各地限定贴纸（图中是葛饰版）"
   ],
   "url": "https://x.com/jbb0524/status/1828990959511843230",
   "publisher": "JBB 官方",
   "items": [
    {
     "t": "场刊（附托特包）",
     "st": "缺货",
     "img": "assets/img/ext/85450f55715eade9.jpg",
     "u": "https://booth.pm/ja/items/5961437",
     "href": "assets/img/ext/85450f55715eade9.jpg"
    },
    {
     "t": "原创T恤",
     "st": "缺货",
     "img": "assets/img/ext/f0d0ae18fa440df2.jpg",
     "u": "https://booth.pm/ja/items/6204064",
     "href": "assets/img/ext/f0d0ae18fa440df2.jpg"
    },
    {
     "t": "亚克力立牌（4人1套）",
     "st": "缺货",
     "img": "assets/img/ext/94caf2778aeee227.jpg",
     "u": "https://booth.pm/ja/items/5962114",
     "href": "assets/img/ext/94caf2778aeee227.jpg"
    },
    {
     "t": "扁平收纳盒",
     "st": "有货",
     "img": "assets/img/ext/a088e9f3b5208463.jpg",
     "u": "https://booth.pm/ja/items/5961517",
     "href": "assets/img/ext/a088e9f3b5208463.jpg"
    },
    {
     "t": "镭射钥匙扣",
     "st": "缺货",
     "img": "assets/img/ext/f3d0ad5842496cb6.jpg",
     "u": "https://booth.pm/ja/items/5961867",
     "href": "assets/img/ext/f3d0ad5842496cb6.jpg"
    },
    {
     "t": "Hall限定 巾着托特",
     "st": "缺货",
     "img": "assets/img/ext/0504cba252b21261.jpg",
     "u": "https://booth.pm/ja/items/5962137",
     "href": "assets/img/ext/0504cba252b21261.jpg"
    },
    {
     "t": "Billboard限定 环保袋",
     "st": "缺货",
     "img": "assets/img/ext/f8b8d28b6e2942f2.jpg",
     "u": "https://booth.pm/ja/items/5961882",
     "href": "assets/img/ext/f8b8d28b6e2942f2.jpg"
    }
   ]
  },
  {
   "date": "2024-04-01",
   "title": "《WE ARE MUSIC》vol.1 生写真套组（东启介）",
   "status": "已售罄",
   "price": "生写真套组",
   "image": "assets/img/ext/68aef056195cb4f3.jpg",
   "points": [
    "Musical shoW「WE ARE MUSIC」vol.1 纪念生写真"
   ],
   "url": "",
   "publisher": "WE SHOP／ワタナベ商店",
   "items": [
    {
     "t": "生写真套组",
     "st": "缺货",
     "img": "assets/img/ext/68aef056195cb4f3.jpg",
     "u": "https://7net.omni7.jp/detail/2110647487.html",
     "href": "assets/img/ext/68aef056195cb4f3.jpg"
    },
    {
     "t": "亚克力立牌",
     "st": "缺货",
     "img": "assets/img/ext/4951286862d6e093.jpg",
     "u": "https://7net.omni7.jp/detail/2110647485.html",
     "href": "assets/img/ext/4951286862d6e093.jpg"
    }
   ]
  },
  {
   "date": "2023-07-14",
   "title": "生日演唱会《音》原创周边",
   "bday": 1,
   "status": "已结束",
   "price": "预约套组 3,000円（亚克力卡2种·文件夹·生写真6枚）",
   "image": "assets/img/ext/e725292ebebeddc1.jpg",
   "points": [
    "手持\"28\"气球拍摄，\"Birthday Live 音\"是本人亲笔字",
    "预约套组比会场多一张限定生写真",
    "会场单卖：亚克力卡850円、文件夹500円、生写真5枚1,000円"
   ],
   "url": "https://matisowa.jp/5170/",
   "publisher": "产经新闻社 Matisowa",
   "items": [
    {
     "t": "亚克力卡（2种）",
     "img": "assets/img/ext/74345f00ba8a4577.jpg",
     "href": "assets/img/ext/74345f00ba8a4577.jpg"
    },
    {
     "t": "A4文件夹",
     "img": "assets/img/ext/3efccf29e2d09b82.jpg",
     "href": "assets/img/ext/3efccf29e2d09b82.jpg"
    },
    {
     "t": "生写真（预约6枚）",
     "img": "assets/img/ext/ed6a5bae08ea108a.jpg",
     "href": "assets/img/ext/ed6a5bae08ea108a.jpg"
    }
   ]
  },
  {
   "date": "2022-11-14",
   "title": "《东启介と聴活》原创T恤",
   "status": "已结束（受注生产）",
   "price": "2,800円（含税）",
   "image": "assets/img/ext/c32c33f748b4394c.jpg",
   "points": [
    "连载《东启介と聴活》圣诞活动（2022.12.25）纪念T恤，红色，S／M／L",
    "\"CHOKATSU（聴活）\"也有\"超勝\"的意思"
   ],
   "url": "https://matisowa.jp/382/",
   "publisher": "产经新闻社 Matisowa",
   "items": [
    {
     "t": "T恤（样品）",
     "img": "assets/img/ext/618e74e63b59106b.jpg",
     "href": "assets/img/ext/618e74e63b59106b.jpg"
    }
   ]
  },
  {
   "date": "2020-11-25",
   "title": "1st Musical Concert《A NEW ME》周边",
   "status": "已售罄",
   "price": "长袖T · 随行杯 · 手帕 · 文件夹套组",
   "image": "assets/img/ext/67a7299725ff19b1.jpg",
   "points": [
    "东启介全程监制，设计用了本人亲自拍的照片",
    "因疫情不在会场贩售，改为 Watanabe商店事前受注"
   ],
   "url": "https://ameblo.jp/we-goodsinfo/entry-12631883800.html",
   "publisher": "WE SHOP／ワタナベ商店",
   "items": [
    {
     "t": "长袖T 黑",
     "st": "有货",
     "img": "assets/img/ext/8092d20281a45ada.jpg",
     "u": "https://7net.omni7.jp/detail/1301466158.html",
     "href": "assets/img/ext/8092d20281a45ada.jpg"
    },
    {
     "t": "长袖T 白",
     "st": "有货",
     "img": "assets/img/ext/6df5e4fd7c7d4b0a.jpg",
     "u": "https://7net.omni7.jp/detail/1301466161.html",
     "href": "assets/img/ext/6df5e4fd7c7d4b0a.jpg"
    },
    {
     "t": "文件夹套组",
     "st": "缺货",
     "img": "assets/img/ext/8174c27ac5e37d96.jpg",
     "u": "https://7net.omni7.jp/detail/1301466156.html",
     "href": "assets/img/ext/8174c27ac5e37d96.jpg"
    },
    {
     "t": "手巾 自然色",
     "st": "缺货",
     "img": "assets/img/ext/c78a0b33801a297a.jpg",
     "u": "https://7net.omni7.jp/detail/1301466165.html",
     "href": "assets/img/ext/c78a0b33801a297a.jpg"
    },
    {
     "t": "手巾 竹色",
     "st": "",
     "img": "assets/img/ext/d93236b981e2b128.jpg",
     "u": "https://7net.omni7.jp/detail/1301466164.html",
     "href": "assets/img/ext/d93236b981e2b128.jpg"
    },
    {
     "t": "随行杯",
     "st": "",
     "img": "assets/img/ext/e10c82791d7a1f17.jpg",
     "u": "https://7net.omni7.jp/detail/1301466157.html",
     "href": "assets/img/ext/e10c82791d7a1f17.jpg"
    }
   ],
   "event": "e40"
  },
  {
   "date": "2020-01-24",
   "title": "「东启介ソロイベント2020」周边",
   "status": "已售罄",
   "price": "2L生写真2枚 800円 · L判生写真6枚 1,200円 · 卫衣 6,000円 · 迷你托特 1,500円",
   "image": "assets/img/ext/4e936caf4f01d62f.jpg",
   "points": [
    "2020.1.24 表参道GROUND 个人活动，会场当天完售",
    "完售后1/31–2/9开放受注：L判6枚＝会场AB两套合在一起",
    "卫衣是套头加绒款（L）；迷你托特 宽约30cm"
   ],
   "url": "https://ameblo.jp/we-goodsinfo/entry-12570700741.html",
   "publisher": "WE SHOP／ワタナベ商店",
   "items": [
    {
     "t": "2L生写真2枚",
     "img": "assets/img/ext/99fe64c8a0b2c28a.jpg",
     "href": "assets/img/ext/99fe64c8a0b2c28a.jpg"
    },
    {
     "t": "L判生写真6枚",
     "img": "assets/img/ext/7b5540eca4a8d778.jpg",
     "href": "assets/img/ext/7b5540eca4a8d778.jpg"
    },
    {
     "t": "卫衣",
     "img": "assets/img/ext/c0b02972b1d971da.jpg",
     "href": "assets/img/ext/c0b02972b1d971da.jpg"
    },
    {
     "t": "迷你托特",
     "img": "assets/img/ext/c033b5a21fcd5819.jpg",
     "href": "assets/img/ext/c033b5a21fcd5819.jpg"
    },
    {
     "t": "2L生写真",
     "img": "assets/img/ext/78a4d6dceeb0b150.jpg",
     "href": "assets/img/ext/78a4d6dceeb0b150.jpg"
    },
    {
     "t": "生写真A",
     "img": "assets/img/ext/222693e9f35c01a8.jpg",
     "href": "assets/img/ext/222693e9f35c01a8.jpg"
    },
    {
     "t": "生写真B",
     "img": "assets/img/ext/a1fc41cd7af07a47.jpg",
     "href": "assets/img/ext/a1fc41cd7af07a47.jpg"
    },
    {
     "t": "生写真B",
     "img": "assets/img/ext/6ba266bea67e18a9.jpg",
     "href": "assets/img/ext/6ba266bea67e18a9.jpg"
    }
   ]
  },
  {
   "date": "2018-04-28",
   "title": "个人活动《Two-ton》周边",
   "status": "已售罄",
   "price": "生写真3种 · 生写真收纳册 1,800円 · 票夹 · とん缶",
   "image": "assets/img/ext/767c2481e0690504.jpg",
   "points": [
    "亲笔Logo，从选品到设计全程本人监制",
    "收纳册印着本人手写的「想」字"
   ],
   "url": "https://ameblo.jp/we-goodsinfo/entry-12369629960.html",
   "publisher": "WE SHOP／ワタナベ商店",
   "items": [
    {
     "t": "生写真（2L判2枚）",
     "st": "缺货",
     "img": "assets/img/ext/6b17ae13b8195df6.jpg",
     "u": "https://7net.omni7.jp/detail/1301392055.html",
     "href": "assets/img/ext/6b17ae13b8195df6.jpg"
    },
    {
     "t": "生写真文件册",
     "st": "缺货",
     "img": "assets/img/ext/b3800f8726c790a6.jpg",
     "u": "https://7net.omni7.jp/detail/1301392058.html",
     "href": "assets/img/ext/b3800f8726c790a6.jpg"
    },
    {
     "t": "票夹",
     "st": "缺货",
     "img": "assets/img/ext/1425405a6ca652a8.jpg",
     "u": "https://7net.omni7.jp/detail/1301392059.html",
     "href": "assets/img/ext/1425405a6ca652a8.jpg"
    },
    {
     "t": "とん缶",
     "st": "缺货",
     "img": "assets/img/ext/f90e5a1463bdd66f.jpg",
     "u": "https://7net.omni7.jp/detail/1301392060.html",
     "href": "assets/img/ext/f90e5a1463bdd66f.jpg"
    },
    {
     "t": "生写真套组A（L判3枚）",
     "img": "assets/img/ext/767c2481e0690504.jpg",
     "href": "assets/img/ext/767c2481e0690504.jpg"
    },
    {
     "t": "生写真套组A（L判3枚）",
     "img": "assets/img/ext/a0e1704ea64a1848.jpg",
     "href": "assets/img/ext/a0e1704ea64a1848.jpg"
    },
    {
     "t": "生写真套组A（L判3枚）",
     "img": "assets/img/ext/e94ce59f0b8d3b4b.jpg",
     "href": "assets/img/ext/e94ce59f0b8d3b4b.jpg"
    },
    {
     "t": "生写真套组B（L判3枚）",
     "img": "assets/img/ext/e2073d169818cd3b.jpg",
     "href": "assets/img/ext/e2073d169818cd3b.jpg"
    },
    {
     "t": "生写真套组B（L判3枚）",
     "img": "assets/img/ext/9f5f6d14c1987c15.jpg",
     "href": "assets/img/ext/9f5f6d14c1987c15.jpg"
    },
    {
     "t": "生写真套组B（L判3枚）",
     "img": "assets/img/ext/46993a6fd4267b98.jpg",
     "href": "assets/img/ext/46993a6fd4267b98.jpg"
    }
   ]
  },
  {
   "date": "2018-04-28",
   "title": "《Two-ton》通贩限定 手机壳",
   "status": "已结束（完全受注生产）",
   "price": "M／L 各4,000円",
   "image": "assets/img/ext/67060342f2c6f0d2.jpg",
   "points": [
    "本人\"想自己用\"而监制的翻盖手机壳，iPhone／Android多机型通用",
    "印着「KEEP SMILING」，内里象牙白，卡位小3大1"
   ],
   "url": "https://ameblo.jp/we-goodsinfo/entry-12369630263.html",
   "publisher": "WE SHOP／ワタナベ商店",
   "items": [
    {
     "t": "外观",
     "img": "assets/img/ext/67060342f2c6f0d2.jpg",
     "href": "assets/img/ext/67060342f2c6f0d2.jpg"
    },
    {
     "t": "内侧",
     "img": "assets/img/ext/fa06c1bbdcd6f71c.jpg",
     "href": "assets/img/ext/fa06c1bbdcd6f71c.jpg"
    }
   ]
  },
  {
   "date": "2017-07-14",
   "title": "22岁生日 生写真套组",
   "bday": 1,
   "status": "已结束",
   "price": "700円（L判4枚）",
   "image": "assets/img/ext/1f0c6d29933dc6dc.jpg",
   "points": [
    "西装造型，\"像时尚杂志内页一样\"的生日生写真",
    "WE SHOP表参道店限定 2017.7.14–8.31"
   ],
   "url": "https://ameblo.jp/we-goodsinfo/entry-12288073752.html",
   "publisher": "WE SHOP／ワタナベ商店",
   "items": [
    {
     "t": "生日生写真",
     "img": "assets/img/ext/27acd8bfa036f727.jpg",
     "href": "assets/img/ext/27acd8bfa036f727.jpg"
    },
    {
     "t": "生日生写真",
     "img": "assets/img/ext/26750ccf1512244c.jpg",
     "href": "assets/img/ext/26750ccf1512244c.jpg"
    },
    {
     "t": "生日生写真",
     "img": "assets/img/ext/a5cf275e878d226f.jpg",
     "href": "assets/img/ext/a5cf275e878d226f.jpg"
    },
    {
     "t": "生日生写真",
     "img": "assets/img/ext/1f0c6d29933dc6dc.jpg",
     "href": "assets/img/ext/1f0c6d29933dc6dc.jpg"
    }
   ]
  },
  {
   "date": "2017-05-03",
   "title": "首次个人活动《First-on》周边",
   "status": "已售罄",
   "price": "2L生写真 350円 · L判4枚 700円 · 卷袖T 3,000円 · 托特包 1,500円 · 手环灯 500円 · とん缶 1回300円",
   "image": "assets/img/ext/b160ca8c8d639cea.jpg",
   "points": [
    "第一次自己监制周边，活动Logo是本人亲笔",
    "2L生写真印着亲笔留言和签名；卷袖T是浅薄荷绿",
    "とん缶全15种：6色12种角色照（含2种\"性感\"隐藏款）＋3种本人设计图案"
   ],
   "url": "https://ameblo.jp/we-goodsinfo/entry-12268879951.html",
   "publisher": "WE SHOP／ワタナベ商店",
   "items": [
    {
     "t": "2L生写真",
     "img": "assets/img/ext/c666d919cd2ff628.jpg",
     "href": "assets/img/ext/c666d919cd2ff628.jpg"
    },
    {
     "t": "L判4枚套组",
     "img": "assets/img/ext/b160ca8c8d639cea.jpg",
     "href": "assets/img/ext/b160ca8c8d639cea.jpg"
    },
    {
     "t": "卷袖T",
     "img": "assets/img/ext/cc4a907a5d7f3775.jpg",
     "href": "assets/img/ext/cc4a907a5d7f3775.jpg"
    },
    {
     "t": "托特包",
     "img": "assets/img/ext/cf83933d1b7a41fc.jpg",
     "href": "assets/img/ext/cf83933d1b7a41fc.jpg"
    },
    {
     "t": "手环灯 粉",
     "img": "assets/img/ext/6c2586d86e4eb079.jpg",
     "href": "assets/img/ext/6c2586d86e4eb079.jpg"
    },
    {
     "t": "とん缶",
     "img": "assets/img/ext/0b14503fc982b906.jpg",
     "href": "assets/img/ext/0b14503fc982b906.jpg"
    },
    {
     "t": "2L生写真",
     "img": "assets/img/ext/1d68b3dd7de54ea9.jpg",
     "href": "assets/img/ext/1d68b3dd7de54ea9.jpg"
    },
    {
     "t": "生写真套组",
     "img": "assets/img/ext/0362da5507470159.jpg",
     "href": "assets/img/ext/0362da5507470159.jpg"
    },
    {
     "t": "生写真套组",
     "img": "assets/img/ext/3818a47b603fa78e.jpg",
     "href": "assets/img/ext/3818a47b603fa78e.jpg"
    },
    {
     "t": "生写真套组",
     "img": "assets/img/ext/b9858a41f6af25a1.jpg",
     "href": "assets/img/ext/b9858a41f6af25a1.jpg"
    }
   ]
  },
  {
   "date": "2016-12-15",
   "title": "刀舞《虚伝》东启介×纳谷健 双人生写真〔IN〕〔OUT〕",
   "status": "已结束",
   "price": "各500円（L判3枚）",
   "image": "assets/img/ext/8851e85f295d8fd9.jpg",
   "points": [
    "同龄\"凸凹组合\"的清爽双人照",
    "每套3枚：双人1枚＋两人单人各1枚，〔IN〕〔OUT〕两种",
    "WE SHOP表参道店、アニメイト梅田・天王寺出张店和7net同时贩售"
   ],
   "url": "https://ameblo.jp/we-goodsinfo/entry-12226803496.html",
   "publisher": "WE SHOP／ワタナベ商店",
   "stage": 1,
   "items": [
    {
     "t": "〔IN〕〔OUT〕",
     "img": "assets/img/ext/8851e85f295d8fd9.jpg",
     "href": "assets/img/ext/8851e85f295d8fd9.jpg"
    },
    {
     "t": "〔IN〕",
     "img": "assets/img/ext/c2e9e5a33fe0b447.jpg",
     "href": "assets/img/ext/c2e9e5a33fe0b447.jpg"
    },
    {
     "t": "〔IN〕",
     "img": "assets/img/ext/ef5869eb0a773aa3.jpg",
     "href": "assets/img/ext/ef5869eb0a773aa3.jpg"
    },
    {
     "t": "〔OUT〕",
     "img": "assets/img/ext/c112aa16124e1fe6.jpg",
     "href": "assets/img/ext/c112aa16124e1fe6.jpg"
    },
    {
     "t": "〔OUT〕",
     "img": "assets/img/ext/8b53df3219758cd7.jpg",
     "href": "assets/img/ext/8b53df3219758cd7.jpg"
    }
   ]
  },
  {
   "date": "2016-08-18",
   "title": "特大Special生写真2016 & Special生写真套组2016",
   "status": "已结束",
   "price": "A4 1,200円 · L判3枚 500円",
   "image": "assets/img/ext/ea5b1540ee96045e.jpg",
   "points": [
    "\"和以往不太一样\"的成熟系生写真",
    "WE SHOP表参道店限定"
   ],
   "url": "https://ameblo.jp/we-goodsinfo/entry-12191465623.html",
   "publisher": "WE SHOP／ワタナベ商店",
   "items": [
    {
     "t": "特大A4（印刷签名留言）",
     "img": "assets/img/ext/ea5b1540ee96045e.jpg",
     "href": "assets/img/ext/ea5b1540ee96045e.jpg"
    },
    {
     "t": "L判3枚套组",
     "img": "assets/img/ext/d611035583df6916.jpg",
     "href": "assets/img/ext/d611035583df6916.jpg"
    },
    {
     "t": "Special生写真套组2016",
     "img": "assets/img/ext/185b0fd6910b93db.jpg",
     "href": "assets/img/ext/185b0fd6910b93db.jpg"
    },
    {
     "t": "Special生写真套组2016",
     "img": "assets/img/ext/a5a2047e786c1c31.jpg",
     "href": "assets/img/ext/a5a2047e786c1c31.jpg"
    },
    {
     "t": "Special生写真套组2016",
     "img": "assets/img/ext/7bfd2eb88ec47d2a.jpg",
     "href": "assets/img/ext/7bfd2eb88ec47d2a.jpg"
    }
   ]
  },
  {
   "date": "2015-07-28",
   "title": "20岁纪念 特大Special生写真",
   "bday": 1,
   "status": "已结束",
   "price": "A4 1,200円",
   "image": "",
   "points": [
    "迎接20岁生日的纪念款，附印刷留言与签名",
    "WE SHOP表参道店限定 2015.7.28–8.31"
   ],
   "url": "https://ameblo.jp/we-goodsinfo/entry-12029375280.html",
   "publisher": "WE SHOP／ワタナベ商店"
  },
  {
   "date": "2014-08-01",
   "title": "Future系列 东启介生写真 vol.1",
   "status": "已结束",
   "price": "各160円（L判）",
   "image": "assets/img/ext/e76dd6904d0209a0.jpg",
   "points": [
    "最早期的个人生写真，A/B/C 三种"
   ],
   "url": "https://ameblo.jp/we-goodsinfo/entry-11911691365.html",
   "publisher": "WE SHOP／ワタナベ商店",
   "items": [
    {
     "t": "Vol.1 A",
     "img": "assets/img/ext/e76dd6904d0209a0.jpg",
     "href": "assets/img/ext/e76dd6904d0209a0.jpg"
    },
    {
     "t": "Vol.1 B",
     "img": "assets/img/ext/1ff85f98eb6215bd.jpg",
     "href": "assets/img/ext/1ff85f98eb6215bd.jpg"
    },
    {
     "t": "Vol.1 C",
     "img": "assets/img/ext/32f8a0b7e6c20a15.jpg",
     "href": "assets/img/ext/32f8a0b7e6c20a15.jpg"
    }
   ]
  },
  {
   "date": "2015-05-23",
   "title": "音乐剧《薄樱鬼》黎明录 公演周边",
   "price": "原田个人ブロマイド 3枚 600円 · 全员13枚 2,400円 · 随机ブロマイド 200円 · 场刊 2,100円",
   "image": "assets/img/ext/139c3790d840e826.jpg",
   "points": [
    "他的是「原田セット」：原田左之助个人ブロマイド3枚一组",
    "个人套组9种全买送13人集合2L大图",
    "场刊A4 40页，有角色介绍和后台花絮"
   ],
   "url": "https://www.marv.jp/special/m-hakuoki-reimeiroku/goods.html",
   "publisher": "薄ミュ 官网",
   "status": "已结束",
   "stage": 1,
   "items": [
    {
     "t": "原田个人套组生写真",
     "img": "assets/img/ext/164f0309dbec4c80.jpg",
     "href": "assets/img/ext/164f0309dbec4c80.jpg"
    },
    {
     "t": "原田个人套组生写真",
     "img": "assets/img/ext/c070096880b943a5.jpg",
     "href": "assets/img/ext/c070096880b943a5.jpg"
    },
    {
     "t": "原田个人套组生写真",
     "img": "assets/img/ext/f8e013cf1e5faa73.jpg",
     "href": "assets/img/ext/f8e013cf1e5faa73.jpg"
    },
    {
     "t": "全员套组生写真（原田）",
     "img": "assets/img/ext/1c33bff2f41ba7df.jpg",
     "href": "assets/img/ext/1c33bff2f41ba7df.jpg"
    }
   ]
  },
  {
   "date": "2016-01-04",
   "title": "音乐剧《薄樱鬼》新选组奇谭 公演周边",
   "price": "原田个人ブロマイド 600円 · 全员14枚 2,700円 · 随机ブロマイド 200円 · 随机手机擦挂件 400円",
   "image": "assets/img/ext/03d7c7ae15dc68c1.jpg",
   "points": [
    "原田左之助个人ブロマイド3枚一组",
    "随机手机擦挂件（モバイルクリーナーストラップ）里有原田",
    "高级票特典是和纸风文件夹"
   ],
   "url": "https://www.marv.jp/special/m-hakuoki-shinsengumikitan/goods.html",
   "publisher": "薄ミュ 官网",
   "status": "已结束",
   "stage": 1,
   "items": [
    {
     "t": "原田个人套组生写真",
     "img": "assets/img/ext/ad5f308e04421237.jpg",
     "href": "assets/img/ext/ad5f308e04421237.jpg"
    },
    {
     "t": "原田个人套组生写真",
     "img": "assets/img/ext/92d34039e732cc91.jpg",
     "href": "assets/img/ext/92d34039e732cc91.jpg"
    },
    {
     "t": "原田个人套组生写真",
     "img": "assets/img/ext/53863adcd9a26baa.jpg",
     "href": "assets/img/ext/53863adcd9a26baa.jpg"
    },
    {
     "t": "全员套组生写真（原田）",
     "img": "assets/img/ext/96055f6630bf0e08.jpg",
     "href": "assets/img/ext/96055f6630bf0e08.jpg"
    }
   ]
  },
  {
   "date": "2016-03-04",
   "title": "舞台《飙速宅男》总北新世代，启动 公演周边",
   "price": "苇木场个人ブロマイド 600円 · 随机徽章 200円 · 随机亚克力钥匙扣 600円",
   "image": "assets/img/ext/64e4d8d7f23a51a8.jpg",
   "points": [
    "苇木场拓斗个人ブロマイド3枚：比赛服、制服、演员情景照各一",
    "随机徽章、随机亚克力钥匙扣都有苇木场",
    "另有箱学·京伏合体亚克力钥匙扣 1,000円"
   ],
   "url": "https://www.marv.jp/special/pedal_2016-03/#goods",
   "publisher": "舞台『弱虫ペダル』官网",
   "status": "已结束",
   "stage": 1,
   "items": [
    {
     "t": "个人生写真：比赛服",
     "img": "assets/img/ext/64e4d8d7f23a51a8.jpg",
     "href": "assets/img/ext/64e4d8d7f23a51a8.jpg"
    },
    {
     "t": "个人生写真：制服",
     "img": "assets/img/ext/e36f5879b77b7ff7.jpg",
     "href": "assets/img/ext/e36f5879b77b7ff7.jpg"
    },
    {
     "t": "个人生写真：私服",
     "img": "assets/img/ext/8a6430d6f63e5d65.jpg",
     "href": "assets/img/ext/8a6430d6f63e5d65.jpg"
    },
    {
     "t": "随机徽章（苇木场）",
     "img": "assets/img/ext/a6ab36f292e4ef89.jpg",
     "href": "assets/img/ext/a6ab36f292e4ef89.jpg"
    }
   ]
  },
  {
   "date": "2016-05-03",
   "title": "舞台《刀剑乱舞》虚传 燃烧的本能寺 公演周边",
   "price": "烛台切个人ブロマイド 600円 · 亚克力钥匙扣 800円 · 随机ブロマイド 200円 · 随机徽章 300円",
   "image": "assets/img/ext/04a531125b8ecf54.jpg",
   "points": [
    "烛台切光忠个人ブロマイド3枚一组",
    "亚克力钥匙扣12种可以直接挑烛台切",
    "高级票特典是罐装镜子"
   ],
   "url": "https://stage-toukenranbu.jp/archive/kyoden/goods.html",
   "publisher": "刀ステ 官网",
   "status": "已结束",
   "stage": 1,
   "items": [
    {
     "t": "场刊",
     "img": "assets/img/ext/04a531125b8ecf54.jpg",
     "href": "assets/img/ext/04a531125b8ecf54.jpg"
    },
    {
     "t": "全员生写真",
     "img": "assets/img/ext/c82974ee5d137332.jpg",
     "href": "assets/img/ext/c82974ee5d137332.jpg"
    },
    {
     "t": "个人生写真（3枚一组）",
     "img": "assets/img/ext/af4f734b26496f70.jpg",
     "href": "assets/img/ext/af4f734b26496f70.jpg"
    },
    {
     "t": "随机生写真",
     "img": "assets/img/ext/cb4d5584a6e54cc6.jpg",
     "href": "assets/img/ext/cb4d5584a6e54cc6.jpg"
    },
    {
     "t": "亚克力钥匙扣",
     "img": "assets/img/ext/3c6de71a87c8e46f.jpg",
     "href": "assets/img/ext/3c6de71a87c8e46f.jpg"
    },
    {
     "t": "随机徽章",
     "img": "assets/img/ext/fc7159cdf2514acb.jpg",
     "href": "assets/img/ext/fc7159cdf2514acb.jpg"
    }
   ]
  },
  {
   "date": "2016-08-12",
   "title": "音乐剧《薄樱鬼》HAKU-MYU LIVE 2 周边",
   "price": "原田个人ブロマイド 600円 · 随机ブロマイド 200円 · 随机迷你色纸 500円 · 荧光棒 2,500円",
   "image": "assets/img/ext/aab5cc1fadfbc39f.jpg",
   "points": [
    "随机迷你色纸带演员亲笔留言，里面有原田",
    "荧光棒10色，原田是红色",
    "另有团扇、毛巾、托特包"
   ],
   "url": "https://www.marv.jp/special/m-hakuoki-live2/goods.html",
   "publisher": "薄ミュ 官网",
   "status": "已结束",
   "stage": 1,
   "items": [
    {
     "t": "原田个人套组生写真",
     "img": "assets/img/ext/3086de7745407c9e.jpg",
     "href": "assets/img/ext/3086de7745407c9e.jpg"
    },
    {
     "t": "原田个人套组生写真",
     "img": "assets/img/ext/3da34d59746bdd65.jpg",
     "href": "assets/img/ext/3da34d59746bdd65.jpg"
    },
    {
     "t": "原田个人套组生写真",
     "img": "assets/img/ext/b6f3708a3c37f984.jpg",
     "href": "assets/img/ext/b6f3708a3c37f984.jpg"
    },
    {
     "t": "随机迷你色纸（原田）",
     "img": "assets/img/ext/5f6d0d19a91ed4e3.jpg",
     "href": "assets/img/ext/5f6d0d19a91ed4e3.jpg"
    }
   ]
  },
  {
   "date": "2016-09-30",
   "title": "舞台《飙速宅男》箱根学园新世代，启动 公演周边",
   "price": "苇木场个人ブロマイド 600円 · 随机ブロマイド 200円 · 随机徽章 200円 · 随机亚克力钥匙扣 600円",
   "image": "assets/img/ext/38b83c268cafe83e.jpg",
   "points": [
    "苇木场个人ブロマイド：角色照加演员照3枚一组",
    "看2次送一张指定演员的非卖生写真，看3次再送一张签名照"
   ],
   "url": "https://www.marv.jp/special/pedal_2016-11/#goods",
   "publisher": "舞台『弱虫ペダル』官网",
   "status": "已结束",
   "stage": 1,
   "items": [
    {
     "t": "苇木场个人生写真",
     "img": "assets/img/ext/ad088ff529a30b76.jpg",
     "href": "assets/img/ext/ad088ff529a30b76.jpg"
    },
    {
     "t": "苇木场个人生写真",
     "img": "assets/img/ext/88dcc5e83ac7bb12.jpg",
     "href": "assets/img/ext/88dcc5e83ac7bb12.jpg"
    },
    {
     "t": "苇木场个人生写真",
     "img": "assets/img/ext/94d11164b4edfbcc.jpg",
     "href": "assets/img/ext/94d11164b4edfbcc.jpg"
    },
    {
     "t": "随机生写真（苇木场）",
     "img": "assets/img/ext/5d91f76b8c3c230b.jpg",
     "href": "assets/img/ext/5d91f76b8c3c230b.jpg"
    }
   ]
  },
  {
   "date": "2016-12-15",
   "title": "舞台《刀剑乱舞》虚传 再演 公演周边",
   "price": "烛台切个人ブロマイド 600円 · 发光IC卡贴 1,300円 · 随机内番亚克力钥匙扣 600円 · 随机徽章 400円",
   "image": "assets/img/ext/21dc071175a1a2ec.jpg",
   "points": [
    "发光IC卡贴：刷交通卡时会亮，12种可以挑烛台切",
    "随机钥匙扣是内番服装版"
   ],
   "url": "https://stage-toukenranbu.jp/archive/kyoden_saien/goods.html",
   "publisher": "刀ステ 官网",
   "status": "已结束",
   "stage": 1,
   "items": [
    {
     "t": "场刊",
     "img": "assets/img/ext/21dc071175a1a2ec.jpg",
     "href": "assets/img/ext/21dc071175a1a2ec.jpg"
    },
    {
     "t": "全员生写真",
     "img": "assets/img/ext/3fd6ecd46c7f02fc.jpg",
     "href": "assets/img/ext/3fd6ecd46c7f02fc.jpg"
    },
    {
     "t": "个人生写真",
     "img": "assets/img/ext/220bb81975d9e363.jpg",
     "href": "assets/img/ext/220bb81975d9e363.jpg"
    },
    {
     "t": "随机生写真",
     "img": "assets/img/ext/3cffb623de05657a.jpg",
     "href": "assets/img/ext/3cffb623de05657a.jpg"
    },
    {
     "t": "随机钥匙扣（内番）",
     "img": "assets/img/ext/24cf68f08390a0d3.jpg",
     "href": "assets/img/ext/24cf68f08390a0d3.jpg"
    },
    {
     "t": "随机徽章",
     "img": "assets/img/ext/fc3d77b965fdce49.jpg",
     "href": "assets/img/ext/fc3d77b965fdce49.jpg"
    },
    {
     "t": "发光IC卡贴",
     "img": "assets/img/ext/ef5c1fd47205af69.jpg",
     "href": "assets/img/ext/ef5c1fd47205af69.jpg"
    }
   ]
  },
  {
   "date": "2017-02-25",
   "title": "舞台《飙速宅男》新IH篇 起跑线 公演周边",
   "price": "苇木场个人ブロマイド 600円 · 随机ブロマイド 200円 · 随机亚克力钥匙扣 600円 · 随机徽章 400円",
   "image": "assets/img/ext/9a54ce1fb44dae23.jpg",
   "points": [
    "苇木场个人ブロマイド3枚一组，16种全买送集合2L",
    "随机ブロマイド48种，每人3张"
   ],
   "url": "https://www.marv.jp/special/pedal_2017-023/goods.html",
   "publisher": "舞台『弱虫ペダル』官网",
   "status": "已结束",
   "stage": 1,
   "items": [
    {
     "t": "苇木场个人生写真",
     "img": "assets/img/ext/9dd375bbfa918c27.jpg",
     "href": "assets/img/ext/9dd375bbfa918c27.jpg"
    },
    {
     "t": "苇木场个人生写真",
     "img": "assets/img/ext/d5300b9acf62394a.jpg",
     "href": "assets/img/ext/d5300b9acf62394a.jpg"
    },
    {
     "t": "苇木场个人生写真",
     "img": "assets/img/ext/62a4117808b6b998.jpg",
     "href": "assets/img/ext/62a4117808b6b998.jpg"
    },
    {
     "t": "随机生写真（苇木场）",
     "img": "assets/img/ext/dffdfd99c2e214be.jpg",
     "href": "assets/img/ext/dffdfd99c2e214be.jpg"
    }
   ]
  },
  {
   "date": "2017-04-14",
   "title": "音乐剧《薄樱鬼》原田左之助篇 公演周边",
   "price": "原田个人ブロマイド 600円 · 全员14枚 2,800円 · 随机ブロマイド 200円 · 随机徽章 400円",
   "image": "assets/img/ext/fd30660bd3562d5e.jpg",
   "points": [
    "他当主角的一篇，全员ブロマイド第一张就是原田",
    "随机ブロマイド50种、随机徽章20种",
    "高级票特典是票夹"
   ],
   "url": "https://www.marv.jp/special/m-hakuoki-harada/goods.html",
   "publisher": "薄ミュ 官网",
   "status": "已结束",
   "stage": 1,
   "items": [
    {
     "t": "原田个人套组生写真",
     "img": "assets/img/ext/1970492aa805af81.jpg",
     "href": "assets/img/ext/1970492aa805af81.jpg"
    },
    {
     "t": "原田个人套组生写真",
     "img": "assets/img/ext/c2827452d99ea05e.jpg",
     "href": "assets/img/ext/c2827452d99ea05e.jpg"
    },
    {
     "t": "原田个人套组生写真",
     "img": "assets/img/ext/dcdc83afef6b1960.jpg",
     "href": "assets/img/ext/dcdc83afef6b1960.jpg"
    },
    {
     "t": "全员套组生写真（原田）",
     "img": "assets/img/ext/855104524ad57dc2.jpg",
     "href": "assets/img/ext/855104524ad57dc2.jpg"
    },
    {
     "t": "随机生写真（原田）",
     "img": "assets/img/ext/f99716f837d7a4f8.jpg",
     "href": "assets/img/ext/f99716f837d7a4f8.jpg"
    }
   ]
  },
  {
   "date": "2017-06-01",
   "title": "舞台《刀剑乱舞》义传 黎明的独眼龙 公演周边",
   "price": "烛台切个人ブロマイド 600円 · 迷你屏风 700円 · 随机挂饰 600円 · 随机徽章 400円",
   "image": "assets/img/ext/b5cf2965b555a965.jpg",
   "points": [
    "迷你屏风8种可以直接挑烛台切",
    "随机挂饰里有「番伞④（烛台切光忠）」"
   ],
   "url": "https://stage-toukenranbu.jp/archive/giden/goods.html",
   "publisher": "刀ステ 官网",
   "status": "已结束",
   "stage": 1,
   "items": [
    {
     "t": "场刊",
     "img": "assets/img/ext/b5cf2965b555a965.jpg",
     "href": "assets/img/ext/b5cf2965b555a965.jpg"
    },
    {
     "t": "全员生写真",
     "img": "assets/img/ext/68b539a592bb6165.jpg",
     "href": "assets/img/ext/68b539a592bb6165.jpg"
    },
    {
     "t": "个人生写真",
     "img": "assets/img/ext/a2ecdec6ecf48b36.jpg",
     "href": "assets/img/ext/a2ecdec6ecf48b36.jpg"
    },
    {
     "t": "随机生写真",
     "img": "assets/img/ext/a7f7e5802750ab23.jpg",
     "href": "assets/img/ext/a7f7e5802750ab23.jpg"
    },
    {
     "t": "随机挂饰",
     "img": "assets/img/ext/bbd470baa97469e8.jpg",
     "href": "assets/img/ext/bbd470baa97469e8.jpg"
    },
    {
     "t": "随机徽章",
     "img": "assets/img/ext/0bfe8ff115ae63ca.jpg",
     "href": "assets/img/ext/0bfe8ff115ae63ca.jpg"
    },
    {
     "t": "迷你屏风",
     "img": "assets/img/ext/09c9b1ac2a5f6e5b.jpg",
     "href": "assets/img/ext/09c9b1ac2a5f6e5b.jpg"
    }
   ]
  },
  {
   "date": "2017-07-29",
   "title": "残酷剧《グランギニョル》公演周边",
   "price": "随机徽章 400円 · 场刊 2,500円 · 托特包 1,500円",
   "image": "assets/img/ext/be5754a594ff2e37.jpg",
   "points": [
    "随机徽章38种，用役服装照和形象照，里面有他",
    "场刊有每位演员的单独访谈",
    "演出后在WE SHOP表参道店和ワタナベ商店再卖过，另有舞台照套组"
   ],
   "url": "https://grandguignol-170401.themedia.jp/posts/2881923",
   "publisher": "WE SHOP／ワタナベ商店",
   "status": "已结束",
   "stage": 1,
   "items": [
    {
     "t": "李春林个人生写真",
     "img": "assets/img/ext/4538ae124aa8717b.jpg",
     "href": "assets/img/ext/4538ae124aa8717b.jpg"
    },
    {
     "t": "李春林个人生写真",
     "img": "assets/img/ext/51a1b6bb4cfeabfe.jpg",
     "href": "assets/img/ext/51a1b6bb4cfeabfe.jpg"
    },
    {
     "t": "李春林个人生写真",
     "img": "assets/img/ext/9e389c6af0e683a8.jpg",
     "href": "assets/img/ext/9e389c6af0e683a8.jpg"
    },
    {
     "t": "舞台照套组B",
     "img": "assets/img/ext/74dd1c08d80babd5.jpg",
     "href": "assets/img/ext/74dd1c08d80babd5.jpg"
    }
   ],
   "event": "am_gg_goods17"
  },
  {
   "date": "2018-06-02",
   "title": "舞台《刀剑乱舞》悲传 结之目的不如归 公演周边",
   "price": "烛台切个人ブロマイド 600円 · 舞台照ブロマイド 400円 · 随机迷你色纸 500円 · 随机迷你文件夹 400円",
   "image": "assets/img/ext/ae955fa8c0fadb19.jpg",
   "points": [
    "这次多了舞台照个人ブロマイド（2枚一组）",
    "随机徽章、迷你文件夹、迷你色纸都有烛台切"
   ],
   "url": "https://stage-toukenranbu.jp/archive/hiden/goods.html",
   "publisher": "刀ステ 官网",
   "status": "已结束",
   "stage": 1,
   "items": [
    {
     "t": "场刊",
     "img": "assets/img/ext/ae955fa8c0fadb19.jpg",
     "href": "assets/img/ext/ae955fa8c0fadb19.jpg"
    },
    {
     "t": "全员生写真",
     "img": "assets/img/ext/b7a10694f8fb2a1a.jpg",
     "href": "assets/img/ext/b7a10694f8fb2a1a.jpg"
    },
    {
     "t": "个人生写真",
     "img": "assets/img/ext/7c4fc87e72e29368.jpg",
     "href": "assets/img/ext/7c4fc87e72e29368.jpg"
    },
    {
     "t": "舞台照个人生写真",
     "img": "assets/img/ext/eb1e859c837303fa.jpg",
     "href": "assets/img/ext/eb1e859c837303fa.jpg"
    },
    {
     "t": "随机生写真",
     "img": "assets/img/ext/efba04bf85268112.jpg",
     "href": "assets/img/ext/efba04bf85268112.jpg"
    },
    {
     "t": "随机徽章",
     "img": "assets/img/ext/b805729249afff51.jpg",
     "href": "assets/img/ext/b805729249afff51.jpg"
    },
    {
     "t": "迷你文件夹",
     "img": "assets/img/ext/9c4102a3ab15c476.jpg",
     "href": "assets/img/ext/9c4102a3ab15c476.jpg"
    },
    {
     "t": "迷你色纸",
     "img": "assets/img/ext/1bc3e2069067e361.jpg",
     "href": "assets/img/ext/1bc3e2069067e361.jpg"
    }
   ]
  },
  {
   "id": "we_bromide_all",
   "date": "2026-12-01",
   "title": "WE官方生写真 历月一览",
   "status": "已结束",
   "price": "每月4张一套（L判）",
   "image": "assets/img/ext/8db4843f4c3acdf5.jpg",
   "points": [
    "7net官方商品图，每月一张四张合拍，2016年10月到2026年12月一共74期",
    "2026年12月是最后一期，这期印了感谢留言",
    "不是每个月都有他：2026年10月那期就没有他"
   ],
   "url": "list.html?g=goods",
   "publisher": "WE SHOP／ワタナベ商店",
   "items": [
    {
     "t": "2026.12",
     "img": "assets/img/ext/8db4843f4c3acdf5.jpg",
     "href": "assets/img/ext/8db4843f4c3acdf5.jpg",
     "detailUrl": "detail.html?id=bro_202612"
    },
    {
     "t": "2026.11",
     "img": "assets/img/ext/e65e91da7c009505.jpg",
     "href": "assets/img/ext/e65e91da7c009505.jpg",
     "detailUrl": "detail.html?goods=2026-12-02%7CWE%E5%AE%98%E6%96%B9%E7%94%9F%E5%86%99%E7%9C%9F%E3%80%882026%E5%B9%B411%E6%9C%88%E3%80%89"
    },
    {
     "t": "2026.09",
     "img": "assets/img/ext/a4055f4412823168.jpg",
     "href": "assets/img/ext/a4055f4412823168.jpg"
    },
    {
     "t": "2026.08",
     "img": "assets/img/ext/5d91c88fc45c4d1c.jpg",
     "href": "assets/img/ext/5d91c88fc45c4d1c.jpg"
    },
    {
     "t": "2026.07",
     "img": "assets/img/ext/863c4a6f93c92148.jpg",
     "href": "assets/img/ext/863c4a6f93c92148.jpg"
    },
    {
     "t": "2026.06",
     "img": "assets/img/ext/44e05f838a6bda18.jpg",
     "href": "assets/img/ext/44e05f838a6bda18.jpg"
    },
    {
     "t": "2026.05",
     "img": "assets/img/ext/257847010209953c.jpg",
     "href": "assets/img/ext/257847010209953c.jpg"
    },
    {
     "t": "2026.04",
     "img": "assets/img/ext/d7b6b2659fc3425e.jpg",
     "href": "assets/img/ext/d7b6b2659fc3425e.jpg"
    },
    {
     "t": "2026.01",
     "img": "assets/img/ext/45fc562cdb0166e5.jpg",
     "href": "assets/img/ext/45fc562cdb0166e5.jpg"
    },
    {
     "t": "2025.12",
     "img": "assets/img/ext/1fb8473ca8560c74.jpg",
     "href": "assets/img/ext/1fb8473ca8560c74.jpg"
    },
    {
     "t": "2025.11",
     "img": "https://7net.omni7.jp/on/demandware.static/-/Sites-goodsGame-m-catalog/ja_JP/033131/2110679260.jpg",
     "href": "https://7net.omni7.jp/on/demandware.static/-/Sites-goodsGame-m-catalog/ja_JP/033131/2110679260.jpg"
    },
    {
     "t": "2025.10",
     "img": "assets/img/ext/857a2aa9db721ab3.jpg",
     "href": "assets/img/ext/857a2aa9db721ab3.jpg"
    },
    {
     "t": "2025.08",
     "img": "https://7net.omni7.jp/on/demandware.static/-/Sites-goodsGame-m-catalog/ja_JP/033131/2110671844.jpg",
     "href": "https://7net.omni7.jp/on/demandware.static/-/Sites-goodsGame-m-catalog/ja_JP/033131/2110671844.jpg"
    },
    {
     "t": "2025.07",
     "img": "assets/img/ext/41233db5d463bc13.jpg",
     "href": "assets/img/ext/41233db5d463bc13.jpg"
    },
    {
     "t": "2025.06",
     "img": "https://7net.omni7.jp/on/demandware.static/-/Sites-goodsGame-m-catalog/ja_JP/033131/2110667077.jpg",
     "href": "https://7net.omni7.jp/on/demandware.static/-/Sites-goodsGame-m-catalog/ja_JP/033131/2110667077.jpg"
    },
    {
     "t": "2025.05",
     "img": "assets/img/ext/d36097fceb661186.jpg",
     "href": "assets/img/ext/d36097fceb661186.jpg"
    },
    {
     "t": "2025.04",
     "img": "https://7net.omni7.jp/on/demandware.static/-/Sites-goodsGame-m-catalog/ja_JP/033131/2110663420.jpg",
     "href": "https://7net.omni7.jp/on/demandware.static/-/Sites-goodsGame-m-catalog/ja_JP/033131/2110663420.jpg"
    },
    {
     "t": "2025.03",
     "img": "assets/img/ext/0f74c409f2806f2a.jpg",
     "href": "assets/img/ext/0f74c409f2806f2a.jpg"
    },
    {
     "t": "2025.02",
     "img": "https://7net.omni7.jp/on/demandware.static/-/Sites-goodsGame-m-catalog/ja_JP/033131/2110659587.jpg",
     "href": "https://7net.omni7.jp/on/demandware.static/-/Sites-goodsGame-m-catalog/ja_JP/033131/2110659587.jpg"
    },
    {
     "t": "2025.01",
     "img": "https://7net.omni7.jp/on/demandware.static/-/Sites-goodsGame-m-catalog/ja_JP/033131/2110658820.jpg",
     "href": "https://7net.omni7.jp/on/demandware.static/-/Sites-goodsGame-m-catalog/ja_JP/033131/2110658820.jpg"
    },
    {
     "t": "2024.12",
     "img": "https://7net.omni7.jp/on/demandware.static/-/Sites-goodsGame-m-catalog/ja_JP/033131/2110657940.jpg",
     "href": "https://7net.omni7.jp/on/demandware.static/-/Sites-goodsGame-m-catalog/ja_JP/033131/2110657940.jpg"
    },
    {
     "t": "2024.11",
     "img": "https://7net.omni7.jp/on/demandware.static/-/Sites-goodsGame-m-catalog/ja_JP/033131/2110656745.jpg",
     "href": "https://7net.omni7.jp/on/demandware.static/-/Sites-goodsGame-m-catalog/ja_JP/033131/2110656745.jpg"
    },
    {
     "t": "2024.10",
     "img": "https://7net.omni7.jp/on/demandware.static/-/Sites-goodsGame-m-catalog/ja_JP/033131/2110655808.jpg",
     "href": "https://7net.omni7.jp/on/demandware.static/-/Sites-goodsGame-m-catalog/ja_JP/033131/2110655808.jpg"
    },
    {
     "t": "2024.09",
     "img": "assets/img/ext/ce681f1db6fae0b9.jpg",
     "href": "assets/img/ext/ce681f1db6fae0b9.jpg"
    },
    {
     "t": "2024.08",
     "img": "https://7net.omni7.jp/on/demandware.static/-/Sites-goodsGame-m-catalog/ja_JP/033131/2110652908.jpg",
     "href": "https://7net.omni7.jp/on/demandware.static/-/Sites-goodsGame-m-catalog/ja_JP/033131/2110652908.jpg"
    },
    {
     "t": "2024.07",
     "img": "https://7net.omni7.jp/on/demandware.static/-/Sites-goodsGame-m-catalog/ja_JP/033131/2110651558.jpg",
     "href": "https://7net.omni7.jp/on/demandware.static/-/Sites-goodsGame-m-catalog/ja_JP/033131/2110651558.jpg"
    },
    {
     "t": "2024.05",
     "img": "https://7net.omni7.jp/on/demandware.static/-/Sites-goodsGame-m-catalog/ja_JP/033131/2110649206.jpg",
     "href": "https://7net.omni7.jp/on/demandware.static/-/Sites-goodsGame-m-catalog/ja_JP/033131/2110649206.jpg"
    },
    {
     "t": "2024.03",
     "img": "assets/img/ext/f143994d3095fbf6.jpg",
     "href": "assets/img/ext/f143994d3095fbf6.jpg"
    },
    {
     "t": "2024.02",
     "img": "https://7net.omni7.jp/on/demandware.static/-/Sites-goodsGame-m-catalog/ja_JP/033131/2110645934.jpg",
     "href": "https://7net.omni7.jp/on/demandware.static/-/Sites-goodsGame-m-catalog/ja_JP/033131/2110645934.jpg"
    },
    {
     "t": "2024.01",
     "img": "https://7net.omni7.jp/on/demandware.static/-/Sites-goodsGame-m-catalog/ja_JP/033131/2110645476.jpg",
     "href": "https://7net.omni7.jp/on/demandware.static/-/Sites-goodsGame-m-catalog/ja_JP/033131/2110645476.jpg"
    },
    {
     "t": "2023.12",
     "img": "assets/img/ext/66c8703ce71cdfbb.jpg",
     "href": "assets/img/ext/66c8703ce71cdfbb.jpg"
    },
    {
     "t": "2023.11",
     "img": "https://7net.omni7.jp/on/demandware.static/-/Sites-goodsGame-m-catalog/ja_JP/033131/2110643872.jpg",
     "href": "https://7net.omni7.jp/on/demandware.static/-/Sites-goodsGame-m-catalog/ja_JP/033131/2110643872.jpg"
    },
    {
     "t": "2023.09",
     "img": "assets/img/ext/56d95b2c711f80f7.jpg",
     "href": "assets/img/ext/56d95b2c711f80f7.jpg"
    },
    {
     "t": "2023.04",
     "img": "assets/img/ext/1c37b8a5521a336f.jpg",
     "href": "assets/img/ext/1c37b8a5521a336f.jpg"
    },
    {
     "t": "2023.02",
     "img": "https://7net.omni7.jp/on/demandware.static/-/Sites-goodsGame-m-catalog/ja_JP/033131/2110635880.jpg",
     "href": "https://7net.omni7.jp/on/demandware.static/-/Sites-goodsGame-m-catalog/ja_JP/033131/2110635880.jpg"
    },
    {
     "t": "2023.01",
     "img": "assets/img/ext/ac514bd2c7f13b9f.jpg",
     "href": "assets/img/ext/ac514bd2c7f13b9f.jpg"
    },
    {
     "t": "2022.09",
     "img": "assets/img/ext/cb5122286dc561df.jpg",
     "href": "assets/img/ext/cb5122286dc561df.jpg"
    },
    {
     "t": "2022.06",
     "img": "assets/img/ext/78f490f3a5734835.jpg",
     "href": "assets/img/ext/78f490f3a5734835.jpg"
    },
    {
     "t": "2022.05",
     "img": "https://7net.omni7.jp/on/demandware.static/-/Sites-cd-m-catalog/ja_JP/033131/1301507635.jpg",
     "href": "https://7net.omni7.jp/on/demandware.static/-/Sites-cd-m-catalog/ja_JP/033131/1301507635.jpg"
    },
    {
     "t": "2022.04",
     "img": "assets/img/ext/5016cfe31e25eedd.jpg",
     "href": "assets/img/ext/5016cfe31e25eedd.jpg"
    },
    {
     "t": "2022.02",
     "img": "assets/img/ext/750a9ab29f1f5b9c.jpg",
     "href": "assets/img/ext/750a9ab29f1f5b9c.jpg"
    },
    {
     "t": "2022.01",
     "img": "assets/img/ext/15e2a5173979c190.jpg",
     "href": "assets/img/ext/15e2a5173979c190.jpg"
    },
    {
     "t": "2021.11",
     "img": "assets/img/ext/6b8291acc62c3db4.jpg",
     "href": "assets/img/ext/6b8291acc62c3db4.jpg"
    },
    {
     "t": "2021.10",
     "img": "assets/img/ext/f4f344e1528c0e1e.jpg",
     "href": "assets/img/ext/f4f344e1528c0e1e.jpg"
    },
    {
     "t": "2021.08",
     "img": "assets/img/ext/3ce9488cc83c6ea4.jpg",
     "href": "assets/img/ext/3ce9488cc83c6ea4.jpg"
    },
    {
     "t": "2021.04",
     "img": "assets/img/ext/d71a4449e33a4832.jpg",
     "href": "assets/img/ext/d71a4449e33a4832.jpg"
    },
    {
     "t": "2021.01",
     "img": "assets/img/ext/32db50e2ace9a417.jpg",
     "href": "assets/img/ext/32db50e2ace9a417.jpg"
    },
    {
     "t": "2020.10",
     "img": "assets/img/ext/d59e99254473b8e7.jpg",
     "href": "assets/img/ext/d59e99254473b8e7.jpg"
    },
    {
     "t": "2020.09",
     "img": "assets/img/ext/d3f9dd6147e37f1e.jpg",
     "href": "assets/img/ext/d3f9dd6147e37f1e.jpg"
    },
    {
     "t": "2020.08",
     "img": "assets/img/ext/c09cd37288720a08.jpg",
     "href": "assets/img/ext/c09cd37288720a08.jpg"
    },
    {
     "t": "2020.07",
     "img": "assets/img/ext/1e8b71c5458b0de5.jpg",
     "href": "assets/img/ext/1e8b71c5458b0de5.jpg"
    },
    {
     "t": "2020.06",
     "img": "assets/img/ext/f8b7b48a90addb28.jpg",
     "href": "assets/img/ext/f8b7b48a90addb28.jpg"
    },
    {
     "t": "2020.05",
     "img": "assets/img/ext/32204a87d12679dc.jpg",
     "href": "assets/img/ext/32204a87d12679dc.jpg"
    },
    {
     "t": "2019.12",
     "img": "assets/img/ext/a1de293c21c5cabe.jpg",
     "href": "assets/img/ext/a1de293c21c5cabe.jpg"
    },
    {
     "t": "2019.10",
     "img": "assets/img/ext/f91b36c580dc346f.jpg",
     "href": "assets/img/ext/f91b36c580dc346f.jpg"
    },
    {
     "t": "2019.08",
     "img": "assets/img/ext/64cd0d96e57ca77c.jpg",
     "href": "assets/img/ext/64cd0d96e57ca77c.jpg"
    },
    {
     "t": "2019.07",
     "img": "assets/img/ext/b759334f1e1fdf8a.jpg",
     "href": "assets/img/ext/b759334f1e1fdf8a.jpg"
    },
    {
     "t": "2019.06",
     "img": "assets/img/ext/da3a554687febe93.jpg",
     "href": "assets/img/ext/da3a554687febe93.jpg"
    },
    {
     "t": "2019.03",
     "img": "assets/img/ext/f5ae04b7f2b268ba.jpg",
     "href": "assets/img/ext/f5ae04b7f2b268ba.jpg"
    },
    {
     "t": "2018.04",
     "img": "assets/img/ext/da668d69ce6d3e33.jpg",
     "href": "assets/img/ext/da668d69ce6d3e33.jpg"
    },
    {
     "t": "2018.02",
     "img": "assets/img/ext/55b299d6e2fa6ae8.jpg",
     "href": "assets/img/ext/55b299d6e2fa6ae8.jpg"
    },
    {
     "t": "2018.01",
     "img": "assets/img/ext/ab6dd9aa81249557.jpg",
     "href": "assets/img/ext/ab6dd9aa81249557.jpg"
    },
    {
     "t": "2017.12",
     "img": "assets/img/ext/48b95121396c05b0.jpg",
     "href": "assets/img/ext/48b95121396c05b0.jpg"
    },
    {
     "t": "2017.11",
     "img": "assets/img/ext/ffd6275bac84e963.jpg",
     "href": "assets/img/ext/ffd6275bac84e963.jpg"
    },
    {
     "t": "2017.10",
     "img": "assets/img/ext/d4532c9e86c29261.jpg",
     "href": "assets/img/ext/d4532c9e86c29261.jpg"
    },
    {
     "t": "2017.09",
     "img": "assets/img/ext/fe641bb57a32650b.jpg",
     "href": "assets/img/ext/fe641bb57a32650b.jpg"
    },
    {
     "t": "2017.08",
     "img": "assets/img/ext/0806a4b4b3803a02.jpg",
     "href": "assets/img/ext/0806a4b4b3803a02.jpg"
    },
    {
     "t": "2017.07",
     "img": "assets/img/ext/bf4a3471d2d429a6.jpg",
     "href": "assets/img/ext/bf4a3471d2d429a6.jpg"
    },
    {
     "t": "2017.06",
     "img": "assets/img/ext/d72e7e863c875bd6.jpg",
     "href": "assets/img/ext/d72e7e863c875bd6.jpg"
    },
    {
     "t": "2017.05",
     "img": "assets/img/ext/a46068b8841709eb.jpg",
     "href": "assets/img/ext/a46068b8841709eb.jpg"
    },
    {
     "t": "2017.03",
     "img": "assets/img/ext/8de4a9171fece4a9.jpg",
     "href": "assets/img/ext/8de4a9171fece4a9.jpg"
    },
    {
     "t": "2017.02",
     "img": "assets/img/ext/b5767b1fcabd1bce.jpg",
     "href": "assets/img/ext/b5767b1fcabd1bce.jpg"
    },
    {
     "t": "2016.11",
     "img": "assets/img/ext/ea934bca0b57b5b3.jpg",
     "href": "assets/img/ext/ea934bca0b57b5b3.jpg"
    },
    {
     "t": "2016.10",
     "img": "assets/img/ext/a670e03f555c5c4f.jpg",
     "href": "assets/img/ext/a670e03f555c5c4f.jpg"
    }
   ]
  },
  {
   "date": "2013-12-19",
   "title": "音乐剧《网球王子》第二季 青学vs四天宝寺 生写真（千岁千里）",
   "price": "",
   "image": "assets/img/ext/35a94767a3a04942.jpg",
   "points": [
    "千岁千里的角色照、私服照生写真",
    "图为骏河屋商品图"
   ],
   "url": "list.html?g=all#e1",
   "publisher": "",
   "status": "已结束",
   "stage": 1,
   "items": [
    {
     "t": "演出照",
     "img": "assets/img/ext/35a94767a3a04942.jpg",
     "href": "assets/img/ext/35a94767a3a04942.jpg"
    },
    {
     "t": "生写真",
     "img": "assets/img/ext/667057cf81bded05.jpg",
     "href": "assets/img/ext/667057cf81bded05.jpg"
    },
    {
     "t": "角色照",
     "img": "assets/img/ext/f40d9425c4e97d25.jpg",
     "href": "assets/img/ext/f40d9425c4e97d25.jpg"
    },
    {
     "t": "角色照",
     "img": "assets/img/ext/ffbf9138bb2d0d57.jpg",
     "href": "assets/img/ext/ffbf9138bb2d0d57.jpg"
    },
    {
     "t": "私服照",
     "img": "assets/img/ext/d456d02a688c956d.jpg",
     "href": "assets/img/ext/d456d02a688c956d.jpg"
    },
    {
     "t": "私服照",
     "img": "assets/img/ext/2de4da27c8ca77b1.jpg",
     "href": "assets/img/ext/2de4da27c8ca77b1.jpg"
    }
   ],
   "event": "e1"
  },
  {
   "date": "2014-04-26",
   "title": "《网球王子》春季大运动会2014 生写真（千岁千里）",
   "price": "",
   "image": "assets/img/ext/f98c31eacc1263f1.jpg",
   "points": [
    "大运动会的千岁千里生写真",
    "图为骏河屋商品图"
   ],
   "url": "list.html?g=all#e2",
   "publisher": "",
   "status": "已结束",
   "stage": 1,
   "items": [
    {
     "t": "角色照",
     "img": "assets/img/ext/f98c31eacc1263f1.jpg",
     "href": "assets/img/ext/f98c31eacc1263f1.jpg"
    },
    {
     "t": "角色照",
     "img": "assets/img/ext/98b548723e82dcde.jpg",
     "href": "assets/img/ext/98b548723e82dcde.jpg"
    },
    {
     "t": "私服照",
     "img": "assets/img/ext/a36e5f85a6903d08.jpg",
     "href": "assets/img/ext/a36e5f85a6903d08.jpg"
    }
   ],
   "event": "e2"
  },
  {
   "date": "2014-07-12",
   "title": "音乐剧《网球王子》全国大会 青学vs立海 生写真（千岁千里）",
   "price": "",
   "image": "assets/img/ext/bf47da3544175745.jpg",
   "points": [
    "全国大会立海公演的千岁千里生写真（角色照、浴衣私服照等）",
    "图为骏河屋商品图"
   ],
   "url": "list.html?g=all#e3",
   "publisher": "",
   "status": "已结束",
   "stage": 1,
   "items": [
    {
     "t": "演出照",
     "img": "assets/img/ext/bf47da3544175745.jpg",
     "href": "assets/img/ext/bf47da3544175745.jpg"
    },
    {
     "t": "浴衣私服照",
     "img": "assets/img/ext/6eca6a495a7f9cd7.jpg",
     "href": "assets/img/ext/6eca6a495a7f9cd7.jpg"
    },
    {
     "t": "角色照",
     "img": "assets/img/ext/c5cd0c112b7bceb8.jpg",
     "href": "assets/img/ext/c5cd0c112b7bceb8.jpg"
    },
    {
     "t": "生写真",
     "img": "assets/img/ext/3e6a0eb1831ed00c.jpg",
     "href": "assets/img/ext/3e6a0eb1831ed00c.jpg"
    },
    {
     "t": "角色照",
     "img": "assets/img/ext/c1018094c322f1bd.jpg",
     "href": "assets/img/ext/c1018094c322f1bd.jpg"
    },
    {
     "t": "和服私服照",
     "img": "assets/img/ext/8f0b191bd4b1739e.jpg",
     "href": "assets/img/ext/8f0b191bd4b1739e.jpg"
    }
   ],
   "event": "e3"
  },
  {
   "date": "2014-11-15",
   "title": "《网球王子》Dream Live 2014 生写真（千岁千里）",
   "price": "",
   "image": "assets/img/ext/d14ff579723e5130.jpg",
   "points": [
    "Dream Live 2014 的千岁千里生写真",
    "图为骏河屋商品图"
   ],
   "url": "list.html?g=all#e4",
   "publisher": "",
   "status": "已结束",
   "stage": 1,
   "items": [
    {
     "t": "演出照",
     "img": "assets/img/ext/d14ff579723e5130.jpg",
     "href": "assets/img/ext/d14ff579723e5130.jpg"
    },
    {
     "t": "角色照",
     "img": "assets/img/ext/521bded6d61e1f25.jpg",
     "href": "assets/img/ext/521bded6d61e1f25.jpg"
    },
    {
     "t": "西装私服照",
     "img": "assets/img/ext/ac39fd65f5ac3271.jpg",
     "href": "assets/img/ext/ac39fd65f5ac3271.jpg"
    }
   ],
   "event": "e4"
  },
  {
   "date": "2015-02-11",
   "title": "舞台《心灵侦探八云：祈祷之柩》生写真",
   "price": "",
   "image": "assets/img/ext/5648b0a72eb17816.jpg",
   "points": [
    "公演生写真",
    "图为骏河屋商品图"
   ],
   "url": "list.html?g=all#e5",
   "publisher": "",
   "status": "已结束",
   "stage": 1,
   "items": [
    {
     "t": "生写真",
     "img": "assets/img/ext/5648b0a72eb17816.jpg",
     "href": "assets/img/ext/5648b0a72eb17816.jpg"
    },
    {
     "t": "生写真",
     "img": "assets/img/ext/0ce2324b0228ea5e.jpg",
     "href": "assets/img/ext/0ce2324b0228ea5e.jpg"
    }
   ],
   "event": "e5"
  },
  {
   "date": "2015-07-15",
   "title": "舞台《Raspberry Boy 2》再演 公演周边",
   "price": "",
   "image": "assets/img/ext/0e207ba117a1ec1e.jpg",
   "points": [
    "生写真分「衣装」「ライブ」「私服」三种，另有印刷签名留言的A4大判生写真",
    "扭蛋机中奖生写真是和矶贝龙虎的双人照；官网先行购票特典也有生写真",
    "图为骏河屋商品图"
   ],
   "url": "list.html?g=all#e7",
   "publisher": "",
   "status": "已结束",
   "stage": 1,
   "items": [
    {
     "t": "生写真（衣装）",
     "img": "assets/img/ext/0e207ba117a1ec1e.jpg",
     "href": "assets/img/ext/0e207ba117a1ec1e.jpg"
    },
    {
     "t": "生写真（衣装）",
     "img": "assets/img/ext/3d1c7447fe5256b4.jpg",
     "href": "assets/img/ext/3d1c7447fe5256b4.jpg"
    },
    {
     "t": "生写真（衣装）",
     "img": "assets/img/ext/bb782bf2120d67cd.jpg",
     "href": "assets/img/ext/bb782bf2120d67cd.jpg"
    },
    {
     "t": "生写真（衣装）",
     "img": "assets/img/ext/925398db74f28fe6.jpg",
     "href": "assets/img/ext/925398db74f28fe6.jpg"
    },
    {
     "t": "生写真（ライブ）",
     "img": "assets/img/ext/eee1390c15a364f9.jpg",
     "href": "assets/img/ext/eee1390c15a364f9.jpg"
    },
    {
     "t": "生写真（ライブ）",
     "img": "assets/img/ext/2d6a7e4122bcf14c.jpg",
     "href": "assets/img/ext/2d6a7e4122bcf14c.jpg"
    },
    {
     "t": "生写真（ライブ）",
     "img": "assets/img/ext/8eab74c4f3c27848.jpg",
     "href": "assets/img/ext/8eab74c4f3c27848.jpg"
    },
    {
     "t": "生写真（ライブ）",
     "img": "assets/img/ext/bca4925131e01975.jpg",
     "href": "assets/img/ext/bca4925131e01975.jpg"
    },
    {
     "t": "生写真（私服）",
     "img": "assets/img/ext/db2bb820802c0ebf.jpg",
     "href": "assets/img/ext/db2bb820802c0ebf.jpg"
    },
    {
     "t": "生写真（私服）",
     "img": "assets/img/ext/044cd97e6920c50c.jpg",
     "href": "assets/img/ext/044cd97e6920c50c.jpg"
    },
    {
     "t": "生写真（私服）",
     "img": "assets/img/ext/61516bc558743535.jpg",
     "href": "assets/img/ext/61516bc558743535.jpg"
    },
    {
     "t": "生写真（私服）",
     "img": "assets/img/ext/8deafe8e1b572394.jpg",
     "href": "assets/img/ext/8deafe8e1b572394.jpg"
    },
    {
     "t": "生写真（私服）",
     "img": "assets/img/ext/17aaed8bdeaabae8.jpg",
     "href": "assets/img/ext/17aaed8bdeaabae8.jpg"
    },
    {
     "t": "A4大判生写真",
     "img": "assets/img/ext/3ae0259d68ec522e.jpg",
     "href": "assets/img/ext/3ae0259d68ec522e.jpg"
    },
    {
     "t": "A4大判生写真",
     "img": "assets/img/ext/447e98d20a8083cc.jpg",
     "href": "assets/img/ext/447e98d20a8083cc.jpg"
    },
    {
     "t": "A4大判生写真",
     "img": "assets/img/ext/edafdad4045a8fc4.jpg",
     "href": "assets/img/ext/edafdad4045a8fc4.jpg"
    },
    {
     "t": "扭蛋中奖生写真（与矶贝龙虎）",
     "img": "assets/img/ext/c9a64d928322e831.jpg",
     "href": "assets/img/ext/c9a64d928322e831.jpg"
    },
    {
     "t": "扭蛋中奖生写真（与矶贝龙虎）",
     "img": "assets/img/ext/ed9f0df8cbd48072.jpg",
     "href": "assets/img/ext/ed9f0df8cbd48072.jpg"
    },
    {
     "t": "官网先行特典生写真",
     "img": "assets/img/ext/b6f4625652405560.jpg",
     "href": "assets/img/ext/b6f4625652405560.jpg"
    }
   ],
   "event": "e7"
  },
  {
   "date": "2015-08-12",
   "title": "妖～AYAKASHI～《憑き夜に踊れ》animate 特典生写真",
   "price": "",
   "image": "assets/img/ext/8038a94c9dd4eb60.jpg",
   "points": [
    "CD在animate购买的特典生写真",
    "图为骏河屋商品图"
   ],
   "url": "list.html?g=all#ayakashi15",
   "publisher": "",
   "status": "已结束",
   "stage": 1,
   "items": [
    {
     "t": "animate特典生写真",
     "img": "assets/img/ext/8038a94c9dd4eb60.jpg",
     "href": "assets/img/ext/8038a94c9dd4eb60.jpg"
    }
   ],
   "event": "ayakashi15"
  },
  {
   "date": "2016-07-06",
   "title": "舞台《Club SLAZY -Another world-》公演周边",
   "price": "",
   "image": "assets/img/ext/dfefac7ba9663348.jpg",
   "points": [
    "Will的生写真A套组、B套组，另有Special生写真套组",
    "图为骏河屋商品图"
   ],
   "url": "list.html?g=all#e12",
   "publisher": "",
   "status": "已结束",
   "stage": 1,
   "items": [
    {
     "t": "生写真A套组",
     "img": "assets/img/ext/dfefac7ba9663348.jpg",
     "href": "assets/img/ext/dfefac7ba9663348.jpg"
    },
    {
     "t": "生写真A套组",
     "img": "assets/img/ext/b96c551ad639d3be.jpg",
     "href": "assets/img/ext/b96c551ad639d3be.jpg"
    },
    {
     "t": "生写真A套组",
     "img": "assets/img/ext/8c066a695e2f77af.jpg",
     "href": "assets/img/ext/8c066a695e2f77af.jpg"
    },
    {
     "t": "生写真A套组",
     "img": "assets/img/ext/ceabce0a82c4da41.jpg",
     "href": "assets/img/ext/ceabce0a82c4da41.jpg"
    },
    {
     "t": "生写真A套组",
     "img": "assets/img/ext/072c4403b5ddc3e3.jpg",
     "href": "assets/img/ext/072c4403b5ddc3e3.jpg"
    },
    {
     "t": "生写真B套组",
     "img": "assets/img/ext/8a0dcd4005cfdba5.jpg",
     "href": "assets/img/ext/8a0dcd4005cfdba5.jpg"
    },
    {
     "t": "生写真B套组",
     "img": "assets/img/ext/52681176bd28350d.jpg",
     "href": "assets/img/ext/52681176bd28350d.jpg"
    },
    {
     "t": "生写真B套组",
     "img": "assets/img/ext/0f92dab034b1c52a.jpg",
     "href": "assets/img/ext/0f92dab034b1c52a.jpg"
    },
    {
     "t": "生写真B套组",
     "img": "assets/img/ext/9e27b45554e9a85d.jpg",
     "href": "assets/img/ext/9e27b45554e9a85d.jpg"
    },
    {
     "t": "生写真B套组",
     "img": "assets/img/ext/c81f91b27fe61552.jpg",
     "href": "assets/img/ext/c81f91b27fe61552.jpg"
    },
    {
     "t": "Special生写真套组",
     "img": "assets/img/ext/c6b7675624b9f83f.jpg",
     "href": "assets/img/ext/c6b7675624b9f83f.jpg"
    }
   ],
   "event": "e12"
  },
  {
   "date": "2017-11-13",
   "title": "音乐剧《红花侠》生写真",
   "price": "",
   "image": "assets/img/ext/c932ee9a79fc2082.jpg",
   "points": [
    "卡司生写真",
    "图为骏河屋商品图"
   ],
   "url": "list.html?g=all#e21",
   "publisher": "",
   "status": "已结束",
   "stage": 1,
   "items": [
    {
     "t": "卡司生写真",
     "img": "assets/img/ext/c932ee9a79fc2082.jpg",
     "href": "assets/img/ext/c932ee9a79fc2082.jpg"
    },
    {
     "t": "卡司生写真",
     "img": "assets/img/ext/6b8486d803e8efbf.jpg",
     "href": "assets/img/ext/6b8486d803e8efbf.jpg"
    },
    {
     "t": "生写真",
     "img": "assets/img/ext/b18bf6f8cdd0f4ad.jpg",
     "href": "assets/img/ext/b18bf6f8cdd0f4ad.jpg"
    },
    {
     "t": "生写真",
     "img": "assets/img/ext/9adba9dfa4f1d6b3.jpg",
     "href": "assets/img/ext/9adba9dfa4f1d6b3.jpg"
    },
    {
     "t": "生写真",
     "img": "assets/img/ext/ef4c8db5256d9841.jpg",
     "href": "assets/img/ext/ef4c8db5256d9841.jpg"
    }
   ],
   "event": "e21"
  },
  {
   "date": "2018-04-03",
   "title": "摇滚音乐剧《5DAYS：边境的罗密欧与朱丽叶》回头客特典舞台照",
   "price": "",
   "image": "assets/img/ext/d7d17ce18aa98fa6.jpg",
   "points": [
    "回头客（リピーター）购票特典的舞台照",
    "图为骏河屋商品图"
   ],
   "url": "list.html?g=all#e23",
   "publisher": "",
   "status": "已结束",
   "stage": 1,
   "items": [
    {
     "t": "回头客特典舞台照",
     "img": "assets/img/ext/d7d17ce18aa98fa6.jpg",
     "href": "assets/img/ext/d7d17ce18aa98fa6.jpg"
    }
   ],
   "event": "e23"
  },
  {
   "date": "2018-08-25",
   "title": "音乐剧《Marigold》公演周边",
   "price": "",
   "image": "assets/img/ext/7b51f9e0672420c3.jpg",
   "points": [
    "个人生写真；公演后另出了「After」生写真A、B套组",
    "图为骏河屋商品图"
   ],
   "url": "list.html?g=all#e25",
   "publisher": "",
   "status": "已结束",
   "stage": 1,
   "items": [
    {
     "t": "个人生写真",
     "img": "assets/img/ext/7b51f9e0672420c3.jpg",
     "href": "assets/img/ext/7b51f9e0672420c3.jpg"
    },
    {
     "t": "个人生写真",
     "img": "assets/img/ext/2fa55f38be5f2203.jpg",
     "href": "assets/img/ext/2fa55f38be5f2203.jpg"
    },
    {
     "t": "个人生写真",
     "img": "assets/img/ext/d45239a4440dde9a.jpg",
     "href": "assets/img/ext/d45239a4440dde9a.jpg"
    },
    {
     "t": "After生写真A套组",
     "img": "assets/img/ext/50d3559328e0efaf.jpg",
     "href": "assets/img/ext/50d3559328e0efaf.jpg"
    },
    {
     "t": "After生写真A套组",
     "img": "assets/img/ext/4b3c21274320afec.jpg",
     "href": "assets/img/ext/4b3c21274320afec.jpg"
    },
    {
     "t": "After生写真B套组",
     "img": "assets/img/ext/ef6918dffd4fad03.jpg",
     "href": "assets/img/ext/ef6918dffd4fad03.jpg"
    }
   ],
   "event": "e25"
  },
  {
   "date": "2018-11-24",
   "title": "舞台《性命出售》We!プレ 先行购票特典生写真",
   "price": "",
   "image": "assets/img/ext/0c9434e46dd5ebf1.jpg",
   "points": [
    "WE!プレミアム会员先行购票特典生写真",
    "图为骏河屋商品图"
   ],
   "url": "list.html?g=all#e27",
   "publisher": "",
   "status": "已结束",
   "stage": 1,
   "items": [
    {
     "t": "特典生写真",
     "img": "assets/img/ext/0c9434e46dd5ebf1.jpg",
     "href": "assets/img/ext/0c9434e46dd5ebf1.jpg"
    },
    {
     "t": "特典生写真",
     "img": "assets/img/ext/ac46a0b9ba9f0a3f.jpg",
     "href": "assets/img/ext/ac46a0b9ba9f0a3f.jpg"
    },
    {
     "t": "特典生写真",
     "img": "assets/img/ext/e922d9bbfc69f6ed.jpg",
     "href": "assets/img/ext/e922d9bbfc69f6ed.jpg"
    },
    {
     "t": "特典生写真",
     "img": "assets/img/ext/943cb30dc26786d1.jpg",
     "href": "assets/img/ext/943cb30dc26786d1.jpg"
    }
   ],
   "event": "e27"
  },
  {
   "date": "2019-04-26",
   "title": "音乐剧《Color of Life》We!プレ 先行购票特典生写真",
   "price": "",
   "image": "assets/img/ext/097072197d52df7e.jpg",
   "points": [
    "We!プレスタンダード会员先行购票特典生写真",
    "图为骏河屋商品图"
   ],
   "url": "list.html?g=all#e28",
   "publisher": "",
   "status": "已结束",
   "stage": 1,
   "items": [
    {
     "t": "特典生写真",
     "img": "assets/img/ext/097072197d52df7e.jpg",
     "href": "assets/img/ext/097072197d52df7e.jpg"
    }
   ],
   "event": "e28"
  },
  {
   "date": "2018-01-23",
   "title": "《2.5次元男子推しTV》× animate cafe 菜单特典杯垫",
   "price": "",
   "image": "assets/img/ext/8f7ed2682acf1964.jpg",
   "points": [
    "节目和animate cafe合作，点餐送杯垫（前半／后半），2018年和之后的复刻都有",
    "图为骏河屋商品图"
   ],
   "url": "",
   "publisher": "",
   "status": "已结束",
   "stage": 1,
   "items": [
    {
     "t": "杯垫（前半）",
     "img": "assets/img/ext/8f7ed2682acf1964.jpg",
     "href": "assets/img/ext/8f7ed2682acf1964.jpg"
    },
    {
     "t": "杯垫（前半）",
     "img": "assets/img/ext/94e846d598bec4fc.jpg",
     "href": "assets/img/ext/94e846d598bec4fc.jpg"
    },
    {
     "t": "杯垫（后半）",
     "img": "assets/img/ext/3d1585949dcd233f.jpg",
     "href": "assets/img/ext/3d1585949dcd233f.jpg"
    },
    {
     "t": "杯垫（后半）",
     "img": "assets/img/ext/c6b5f7be3c34b50b.jpg",
     "href": "assets/img/ext/c6b5f7be3c34b50b.jpg"
    },
    {
     "t": "复刻 杯垫（前半）",
     "img": "assets/img/ext/079d7ba887527222.jpg",
     "href": "assets/img/ext/079d7ba887527222.jpg"
    },
    {
     "t": "复刻 杯垫（前半）",
     "img": "assets/img/ext/f75d7afaf35ef793.jpg",
     "href": "assets/img/ext/f75d7afaf35ef793.jpg"
    },
    {
     "t": "复刻 杯垫（后半）",
     "img": "assets/img/ext/45f44a7632786a7c.jpg",
     "href": "assets/img/ext/45f44a7632786a7c.jpg"
    }
   ]
  },
  {
   "date": "2020-01-23",
   "title": "《ザテレビジョン SQUARE》随机照片 第1弹",
   "price": "",
   "image": "assets/img/ext/5089c1fce31fc361.jpg",
   "points": [
    "杂志《ザテレビジョン SQUARE》的随机照片第1弹",
    "图为骏河屋商品图"
   ],
   "url": "",
   "publisher": "",
   "status": "已结束",
   "stage": 1,
   "items": [
    {
     "t": "随机照片",
     "img": "assets/img/ext/5089c1fce31fc361.jpg",
     "href": "assets/img/ext/5089c1fce31fc361.jpg"
    },
    {
     "t": "随机照片",
     "img": "assets/img/ext/4a09f7c53dca4647.jpg",
     "href": "assets/img/ext/4a09f7c53dca4647.jpg"
    },
    {
     "t": "随机照片",
     "img": "assets/img/ext/1299e30dff6d0534.jpg",
     "href": "assets/img/ext/1299e30dff6d0534.jpg"
    },
    {
     "t": "随机照片",
     "img": "assets/img/ext/ab4b804f9b488f55.jpg",
     "href": "assets/img/ext/ab4b804f9b488f55.jpg"
    }
   ]
  },
  {
   "date": "2016-05-03",
   "title": "舞台《刀剑乱舞》联动・特典周边（烛台切光忠）",
   "price": "",
   "image": "assets/img/ext/d9e94952cecf2f44.jpg",
   "points": [
    "各店联动和特典：刀剑乱舞2.5D cafe、TOWER RECORDS CAFE、animate cafe、ナムコ、ナンジャタウン、DMM.com限定等",
    "剧场版上映入场特典、5周年纪念展亚克力卡也在这里",
    "图为骏河屋商品图"
   ],
   "url": "",
   "publisher": "",
   "status": "已结束",
   "stage": 1,
   "items": [
    {
     "t": "虚传 DMM.com限定 等身大挂画",
     "img": "assets/img/ext/d9e94952cecf2f44.jpg",
     "href": "assets/img/ext/d9e94952cecf2f44.jpg"
    },
    {
     "t": "虚传×TOWER RECORDS CAFE 杯垫",
     "img": "assets/img/ext/d9327669989a5485.jpg",
     "href": "assets/img/ext/d9327669989a5485.jpg"
    },
    {
     "t": "虚传 2.5D cafe限定",
     "img": "assets/img/ext/46c755686b1da843.jpg",
     "href": "assets/img/ext/46c755686b1da843.jpg"
    },
    {
     "t": "虚传 再演 2.5D cafe特典杯垫",
     "img": "assets/img/ext/0c1c0ff16d240c8c.jpg",
     "href": "assets/img/ext/0c1c0ff16d240c8c.jpg"
    },
    {
     "t": "虚传×ナンジャタウン 皮质卡套",
     "img": "assets/img/ext/6ca856262e79c05e.jpg",
     "href": "assets/img/ext/6ca856262e79c05e.jpg"
    },
    {
     "t": "义传×GOOD SMILE×animate cafe 杯垫",
     "img": "assets/img/ext/53dff907df3e2fb1.jpg",
     "href": "assets/img/ext/53dff907df3e2fb1.jpg"
    },
    {
     "t": "义传 2.5D cafe特典杯垫",
     "img": "assets/img/ext/c5e704c19df927fa.jpg",
     "href": "assets/img/ext/c5e704c19df927fa.jpg"
    },
    {
     "t": "义传 2.5D cafe预约特典",
     "img": "assets/img/ext/b318a6fdb19831c4.jpg",
     "href": "assets/img/ext/b318a6fdb19831c4.jpg"
    },
    {
     "t": "义传 DMM.com限定 迷你伞",
     "img": "assets/img/ext/d66efe911c331b97.jpg",
     "href": "assets/img/ext/d66efe911c331b97.jpg"
    },
    {
     "t": "悲传×TOWER RECORDS CAFE 杯垫",
     "img": "assets/img/ext/4bca8962118eba65.jpg",
     "href": "assets/img/ext/4bca8962118eba65.jpg"
    },
    {
     "t": "悲传 2.5D cafe 扭蛋",
     "img": "assets/img/ext/0b59e9e6394e448c.jpg",
     "href": "assets/img/ext/0b59e9e6394e448c.jpg"
    },
    {
     "t": "悲传 2.5D cafe 扭蛋",
     "img": "assets/img/ext/64a3ae552ec952ad.jpg",
     "href": "assets/img/ext/64a3ae552ec952ad.jpg"
    },
    {
     "t": "悲传 2.5D cafe×刀剑茶寮 迷你钥匙扣",
     "img": "assets/img/ext/964433ccdc7c5b9f.jpg",
     "href": "assets/img/ext/964433ccdc7c5b9f.jpg"
    },
    {
     "t": "悲传×ナムコ 迷你贴纸",
     "img": "assets/img/ext/8262f1a6500e5761.jpg",
     "href": "assets/img/ext/8262f1a6500e5761.jpg"
    },
    {
     "t": "2.5D cafe 圆珠笔",
     "img": "assets/img/ext/15ca0edc289186a3.jpg",
     "href": "assets/img/ext/15ca0edc289186a3.jpg"
    },
    {
     "t": "5周年纪念展 亚克力卡A",
     "img": "assets/img/ext/b3de385765bce352.jpg",
     "href": "assets/img/ext/b3de385765bce352.jpg"
    },
    {
     "t": "剧场版 义传 第3周入场特典",
     "img": "assets/img/ext/62ca8fdc9a771842.jpg",
     "href": "assets/img/ext/62ca8fdc9a771842.jpg"
    },
    {
     "t": "剧场版 悲传 第2周入场特典",
     "img": "assets/img/ext/b1cc81e20af44234.jpg",
     "href": "assets/img/ext/b1cc81e20af44234.jpg"
    }
   ]
  }
 ],
 "goods": [
  {
   "title": "东启介写真集《ECHOES》",
   "date": "2027-01-08",
   "price": "4,400日元（含税）· A4",
   "publisher": "东京新闻通信社",
   "image": "assets/img/ext/d2f57f2da5d57572.jpg",
   "points": [
    "书名《ECHOES》：本人看到成片时觉得能从一张张照片里感受到“演员”和“私下的自己”两个侧面；通常版封面是黑白、突出190cm身形，限定版封面是在床上放松看镜头",
    "内容：去溪谷带着相机、一个人唱K的休息日、公园里像少年一样玩闹、东京夜景下的成熟模样；摄影 KEI OGATA，时隔6年的写真集",
    "Amazon · 乐天：限定封面版",
    "7net：亲笔签名版（发售日后发货）",
    "Animate通贩：附生写真1张",
    "发售纪念活动：1/10 涩谷 SHIBUYA TSUTAYA · 1/17 池袋 HMVエソラ · 1/24 新宿 Book First（各13:00起，网上申请）",
    "活动特典日历（5冊券）：12/18 官方X公开样图，2027年4月开始，涩谷4–7月、池袋8–11月、新宿2027年12月–2028年3月",
    "活动特典：ぷくぷく（立体泡泡）贴纸，10/30 官方X公开设计样本",
    "FC站有写真集告知视频（会员内容）"
   ],
   "url": "https://prtimes.jp/main/html/rd/p/000003588.000006568.html",
   "cat": "写真集·杂志",
   "saleReview": {
    "checked": "2026-11-20",
    "state": "available",
    "source": "https://zasshi.tv/products/62295/",
    "note": "出版社仍提供购买与预约入口；各店特典库存不同。"
   },
   "items": [],
   "event": "e105"
  },
  {
   "title": "刀舞《陽伝》Blu-ray / DVD",
   "date": "2027-05-19",
   "price": "",
   "publisher": "舞台『刀剣乱舞』製作委員会",
   "image": "assets/img/ext/e3868b4f2e727df9.jpg",
   "points": [
    "TOHO animation STORE 期间限定特典附发售纪念活动抽选应募券"
   ],
   "url": "https://stage-toukenranbu.jp/stage/",
   "cat": "影像",
   "event": "add_hiden_bd"
  },
  {
   "title": "刀舞《陽伝》公演周边",
   "date": "2026-10-01",
   "price": "",
   "publisher": "舞台『刀剣乱舞』公式通販 · DMM通販",
   "image": "assets/img/ext/b734089501b02d9e.jpg",
   "points": [
    "10/1起官方通贩和DMM通贩开卖，会场11/10预演起卖",
    "燭台切光忠套组只在通贩卖；三个会场各有限定A4生写真",
    "大阪公演起追加6款：祝装立牌两种，以及4款大阪追加的生写真·立牌（極）；会场之外，官方通贩和DMM通贩12/7 12:00开卖"
   ],
   "url": "https://www.stage-toukenranbu.jp/goods/hiden2/",
   "items": [
    {
     "t": "场刊",
     "img": "assets/img/ext/c0c566ed0528b7d6.jpg",
     "href": "assets/img/ext/c0c566ed0528b7d6.jpg",
     "id": "hiden-4336",
     "group": "通用周边",
     "note": "A4 全彩公演场刊。",
     "source": "https://stage-toukenranbu.jp/goods/hiden2/hiden2_items/4336",
     "price": "2,800日元（含税）",
     "hiddenFromCharacterCatalogue": true
    },
    {
     "t": "个人生写真 A",
     "img": "assets/img/ext/f76587e106707eee.jpg",
     "href": "assets/img/ext/f76587e106707eee.jpg",
     "id": "hiden-4333",
     "group": "角色款",
     "note": "刀剑男士各有 A、B 两版，每版为 L 判两枚组；全系列共 26 款。",
     "source": "https://stage-toukenranbu.jp/goods/hiden2/hiden2_items/4333",
     "price": "400日元（含税）"
    },
    {
     "t": "个人生写真 B",
     "img": "assets/img/ext/324a3d0b01a7a1c2.jpg",
     "href": "assets/img/ext/324a3d0b01a7a1c2.jpg",
     "id": "hiden-4333",
     "group": "角色款",
     "note": "刀剑男士各有 A、B 两版，每版为 L 判两枚组；全系列共 26 款。",
     "source": "https://stage-toukenranbu.jp/goods/hiden2/hiden2_items/4333",
     "price": "400日元（含税）"
    },
    {
     "t": "刀帐生写真",
     "img": "assets/img/ext/6064076aaf313d46.jpg",
     "href": "assets/img/ext/6064076aaf313d46.jpg",
     "id": "hiden-4329",
     "group": "角色款",
     "note": "L 判两枚组，全系列 13 款。",
     "source": "https://stage-toukenranbu.jp/goods/hiden2/hiden2_items/4329",
     "price": "400日元（含税）"
    },
    {
     "t": "明治座限定A4",
     "img": "assets/img/ext/104f58ce0e653d09.jpg",
     "href": "assets/img/ext/104f58ce0e653d09.jpg",
     "id": "hiden-4327",
     "group": "会场限定",
     "note": "东京明治座限定，A4 单张；全系列 13 款。",
     "source": "https://stage-toukenranbu.jp/goods/hiden2/hiden2_items/4327",
     "price": "2,200日元（含税）"
    },
    {
     "t": "新歌舞伎座限定A4",
     "img": "assets/img/ext/59bbe8a861cf3960.jpg",
     "href": "assets/img/ext/59bbe8a861cf3960.jpg",
     "id": "hiden-4325",
     "group": "会场限定",
     "note": "大阪新歌舞伎座限定，A4 单张；全系列 13 款。",
     "source": "https://stage-toukenranbu.jp/goods/hiden2/hiden2_items/4325",
     "price": "2,200日元（含税）"
    },
    {
     "t": "东京凯旋限定A4",
     "img": "",
     "href": "https://stage-toukenranbu.jp/goods/hiden2/hiden2_items/4323",
     "id": "hiden-4323",
     "group": "会场限定",
     "note": "SGC HALL ARIAKE 会场限定，A4 单张；官方商品图仍为印刷中。",
     "source": "https://stage-toukenranbu.jp/goods/hiden2/hiden2_items/4323",
     "price": "2,200日元（含税）",
     "imagePending": true
    },
    {
     "t": "祝装随机亚克力立牌（全身）",
     "img": "assets/img/ext/39fb288f0930338e.jpg",
     "href": "assets/img/ext/39fb288f0930338e.jpg",
     "id": "hiden-4611",
     "group": "大阪追加",
     "note": "祝装版全身立牌，随机一个，全13款（含烛台切光忠）；本体约40×100mm，底座约50×70mm。",
     "source": "https://stage-toukenranbu.jp/goods/hiden2/hiden2_items/4611",
     "price": "900日元（含税）"
    },
    {
     "t": "祝装亚克力立牌（半身）",
     "img": "assets/img/ext/c03c8591e6e33be9.jpg",
     "href": "assets/img/ext/c03c8591e6e33be9.jpg",
     "id": "hiden-4610",
     "group": "大阪追加",
     "note": "祝装版半身立牌，可选角色，全13款；本体约55×85mm，底座约50×50mm。",
     "source": "https://stage-toukenranbu.jp/goods/hiden2/hiden2_items/4610",
     "price": "1,200日元（含税）"
    },
    {
     "t": "个人生写真（大阪追加款）",
     "img": "assets/img/ext/bc17d9b606f7c6fe.jpg",
     "href": "assets/img/ext/bc17d9b606f7c6fe.jpg",
     "id": "hiden-4609",
     "group": "大阪追加",
     "note": "L判两枚组，全13款。",
     "source": "https://stage-toukenranbu.jp/goods/hiden2/hiden2_items/4609",
     "price": "400日元（含税）"
    },
    {
     "t": "亚克力立牌（全身，大阪追加款）",
     "img": "assets/img/ext/42bb5fa8913ca3dc.jpg",
     "href": "assets/img/ext/42bb5fa8913ca3dc.jpg",
     "id": "hiden-4608",
     "group": "大阪追加",
     "note": "全13款；本体约40×100mm，底座约50×70mm。",
     "source": "https://stage-toukenranbu.jp/goods/hiden2/hiden2_items/4608",
     "price": "1,200日元（含税）"
    },
    {
     "t": "亚克力立牌（半身，大阪追加款）",
     "img": "assets/img/ext/45230bc19b901045.jpg",
     "href": "assets/img/ext/45230bc19b901045.jpg",
     "id": "hiden-4607",
     "group": "大阪追加",
     "note": "全13款；本体约55×85mm，底座约50×50mm。",
     "source": "https://stage-toukenranbu.jp/goods/hiden2/hiden2_items/4607",
     "price": "1,200日元（含税）"
    },
    {
     "t": "生写真13枚套组",
     "img": "assets/img/ext/bdc1bdf8ea985d08.jpg",
     "href": "assets/img/ext/bdc1bdf8ea985d08.jpg",
     "id": "hiden-4606",
     "group": "大阪追加",
     "note": "13位刀剑男士各一张，L判13枚一组。",
     "source": "https://stage-toukenranbu.jp/goods/hiden2/hiden2_items/4606",
     "price": "2,600日元（含税）"
    },
    {
     "t": "随机生写真",
     "img": "assets/img/ext/c1cb6af34e58c85a.jpg",
     "href": "assets/img/ext/c1cb6af34e58c85a.jpg",
     "id": "hiden-4321",
     "group": "随机款",
     "note": "L 判，每包随机一枚，全 26 款，不能指定角色。",
     "source": "https://stage-toukenranbu.jp/goods/hiden2/hiden2_items/4321",
     "price": "200日元（含税）"
    },
    {
     "t": "祝装随机生写真",
     "img": "assets/img/ext/71e2ee466fdbc7f5.jpg",
     "href": "assets/img/ext/71e2ee466fdbc7f5.jpg",
     "id": "hiden-4319",
     "group": "随机款",
     "note": "祝装版 L 判生写真，每包随机一枚，全 31 款。",
     "source": "https://stage-toukenranbu.jp/goods/hiden2/hiden2_items/4319",
     "price": "200日元（含税）"
    },
    {
     "t": "随机亚克力立牌",
     "img": "assets/img/hiden-goods/4317.jpg",
     "href": "https://stage-toukenranbu.jp/goods/hiden2/hiden2_items/4317",
     "id": "hiden-4317",
     "group": "随机款",
     "note": "随机一枚，全 13 款；本体约 55×100mm，底座约 50×50mm。",
     "source": "https://stage-toukenranbu.jp/goods/hiden2/hiden2_items/4317",
     "price": "900日元（含税）"
    },
    {
     "t": "亚克力立牌",
     "img": "assets/img/ext/bd5c7d440d1f16a8.jpg",
     "href": "assets/img/ext/bd5c7d440d1f16a8.jpg",
     "id": "hiden-4315",
     "group": "角色款",
     "note": "可选角色款，全 13 款；本体约 55×85mm，底座约 50×50mm。",
     "source": "https://stage-toukenranbu.jp/goods/hiden2/hiden2_items/4315",
     "price": "1,200日元（含税）"
    },
    {
     "t": "变换卡 A",
     "img": "assets/img/ext/055dbed9c1fdbbab.jpg",
     "href": "assets/img/ext/055dbed9c1fdbbab.jpg",
     "id": "hiden-4313",
     "group": "角色款",
     "note": "各角色有 A、B 两版，全系列 26 款；约 100×146mm。",
     "source": "https://stage-toukenranbu.jp/goods/hiden2/hiden2_items/4313",
     "price": "700日元（含税）"
    },
    {
     "t": "变换卡 B",
     "img": "assets/img/ext/2855197679f03121.jpg",
     "href": "assets/img/ext/2855197679f03121.jpg",
     "id": "hiden-4313",
     "group": "角色款",
     "note": "各角色有 A、B 两版，全系列 26 款；约 100×146mm。",
     "source": "https://stage-toukenranbu.jp/goods/hiden2/hiden2_items/4313",
     "price": "700日元（含税）"
    },
    {
     "t": "编成画面钥匙扣",
     "img": "assets/img/ext/3b67a97c4c3d7d29.jpg",
     "href": "assets/img/ext/3b67a97c4c3d7d29.jpg",
     "id": "hiden-4311",
     "group": "角色款",
     "note": "编成画面风设计，附钢丝环；全 13 款，约 39×100mm。",
     "source": "https://stage-toukenranbu.jp/goods/hiden2/hiden2_items/4311",
     "price": "700日元（含税）"
    },
    {
     "t": "随机酒店钥匙扣",
     "img": "assets/img/hiden-goods/4309.jpg",
     "href": "https://stage-toukenranbu.jp/goods/hiden2/hiden2_items/4309",
     "id": "hiden-4309",
     "group": "随机款",
     "note": "随机一枚，全 13 款；本体约 80×20×8mm，附珠链。",
     "source": "https://stage-toukenranbu.jp/goods/hiden2/hiden2_items/4309",
     "price": "900日元（含税）"
    },
    {
     "t": "丝带围巾",
     "img": "assets/img/ext/19a795d2556412a6.jpg",
     "href": "assets/img/ext/19a795d2556412a6.jpg",
     "id": "hiden-4307",
     "group": "角色款",
     "note": "角色配色款，全 13 款；聚酯材质，约 75×1100mm。",
     "source": "https://stage-toukenranbu.jp/goods/hiden2/hiden2_items/4307",
     "price": "1,700日元（含税）"
    },
    {
     "t": "胸针组",
     "img": "assets/img/hiden-goods/4305.jpg",
     "href": "https://stage-toukenranbu.jp/goods/hiden2/hiden2_items/4305",
     "id": "hiden-4305",
     "group": "通用周边",
     "note": "金属胸针组，含番伞、橡实以及月亮、太阳、星星造型。",
     "source": "https://stage-toukenranbu.jp/goods/hiden2/hiden2_items/4305",
     "price": "2,200日元（含税）",
     "hiddenFromCharacterCatalogue": true
    },
    {
     "t": "角色挂饰",
     "img": "assets/img/ext/4cd9f30d65efde99.jpg",
     "href": "assets/img/ext/4cd9f30d65efde99.jpg",
     "id": "hiden-4303",
     "group": "角色款",
     "note": "含金属、亚克力及流苏部件，全 13 款；流苏全长约 100mm。",
     "source": "https://stage-toukenranbu.jp/goods/hiden2/hiden2_items/4303",
     "price": "2,000日元（含税）"
    },
    {
     "t": "时间溯行军大太刀斜挎包",
     "img": "assets/img/hiden-goods/4301.jpg",
     "href": "https://stage-toukenranbu.jp/goods/hiden2/hiden2_items/4301",
     "id": "hiden-4301",
     "group": "通用周边",
     "note": "本体约 210×280mm，肩带全长约 1100mm。",
     "source": "https://stage-toukenranbu.jp/goods/hiden2/hiden2_items/4301",
     "price": "4,000日元（含税）",
     "hiddenFromCharacterCatalogue": true
    },
    {
     "t": "托特包",
     "img": "assets/img/hiden-goods/4299.jpg",
     "href": "https://stage-toukenranbu.jp/goods/hiden2/hiden2_items/4299",
     "id": "hiden-4299",
     "group": "通用周边",
     "note": "本体约 370×400×110mm，手提带约 30×650mm。",
     "source": "https://stage-toukenranbu.jp/goods/hiden2/hiden2_items/4299",
     "price": "4,500日元（含税）",
     "hiddenFromCharacterCatalogue": true
    },
    {
     "t": "会场购买特典贴纸",
     "img": "assets/img/hiden-goods/4297.jpg",
     "href": "https://stage-toukenranbu.jp/goods/hiden2/hiden2_items/4297",
     "id": "hiden-4297",
     "group": "会场限定",
     "note": "异形贴纸，全 13 款；随机发放，约 40×100mm。",
     "source": "https://stage-toukenranbu.jp/goods/hiden2/hiden2_items/4297",
     "price": "会场购买特典（非单卖）"
    },
    {
     "t": "燭台切套组",
     "img": "assets/img/ext/e285bec031a4b119.jpg",
     "href": "assets/img/ext/e285bec031a4b119.jpg",
     "id": "hiden-4287",
     "group": "通贩套组",
     "note": "烛台切光忠角色套组，仅限通贩；会场不售。含单品款、套组限定商品及特典。",
     "source": "https://stage-toukenranbu.jp/goods/hiden2/hiden2_items/4287",
     "price": "15,000日元（含税）",
     "contents": [
      "个人生写真",
      "变换卡",
      "编成画面钥匙扣",
      "丝带围巾",
      "角色挂饰",
      "注油亚克力钥匙扣（套组限定）",
      "三枚组生写真（套组限定）",
      "购物袋（套组限定）",
      "连帽卫衣（套组限定）",
      "异形特典贴纸"
     ]
    }
   ],
   "catalogue": true,
   "checked": "2026-12-01",
   "scope": "烛台切光忠角色款，以及包含烛台切光忠的随机商品与会场特典",
   "sources": [
    {
     "title": "公演周边官网",
     "url": "https://stage-toukenranbu.jp/goods/hiden2/"
    },
    {
     "title": "DMM 官方商品特集",
     "url": "https://pictures.dmm.com/lp/toukenranbu-goods/"
    }
   ],
   "saleReview": {
    "checked": "2026-11-20",
    "state": "available",
    "source": "https://www.stage-toukenranbu.jp/goods/hiden2/",
    "note": "官网公布当前公演会场与通贩销售安排；单品库存以各会场、商店为准。"
   }
  },
  {
   "title": "变身腰带 DX Maou Driver",
   "date": "2026-10-17",
   "price": "7,920円（含税）",
   "publisher": "万代 BANDAI",
   "image": "assets/img/ext/3a8ff0506b007d33.jpg",
   "points": [
    "《假面骑士麦斯》假面骑士Maou的变身玩具；官方TVCM见视频栏",
    "发售时买就先到先得送限定Ride Exs，玩具卖场还能免费领限定卡",
    "附带红猫蛋「ライドエグズ1炎」，放进腰带把蛋敲开会出现带火的猫图案，变身成Maou"
   ],
   "url": "https://toy.bandai.co.jp/ja/series/rider/item/01_21234/",
   "cat": "玩具",
   "work": "骑士",
   "saleReview": {
    "checked": "2026-11-20",
    "state": "unknown",
    "source": "https://toy.bandai.co.jp/ja/series/rider/item/01_21234/",
    "note": "官网保留商品介绍与发售日，未提供当前库存。"
   },
   "items": [
    {
     "t": "腰带",
     "img": "assets/img/ext/3a8ff0506b007d33.jpg",
     "href": "assets/img/ext/3a8ff0506b007d33.jpg"
    },
    {
     "t": "附带的红猫蛋 ライドエグズ1炎",
     "img": "assets/img/ext/4bca8ee486576850.jpg",
     "href": "assets/img/ext/4bca8ee486576850.jpg"
    }
   ]
  },
  {
   "date": "2026-09-05",
   "title": "Rider Hero Series 假面骑士Maou",
   "price": "990円（含税）",
   "publisher": "万代 BANDAI",
   "image": "assets/img/ext/b86a68d17c8d95af.jpg",
   "points": [
    "软胶人偶，赤猫变身后的样子"
   ],
   "url": "https://toy.bandai.co.jp/ja/series/rider/item/01_20954/",
   "cat": "玩具",
   "work": "骑士",
   "saleReview": {
    "checked": "2026-11-20",
    "state": "unknown",
    "source": "https://toy.bandai.co.jp/ja/series/rider/item/01_20954/",
    "note": "官网保留商品介绍与发售日，未提供当前库存。"
   }
  },
  {
   "date": "2026-09-19",
   "title": "TAF 假面骑士Maou",
   "price": "4,400円（含税）",
   "publisher": "万代 BANDAI",
   "image": "assets/img/ext/fa7278dedef7bcaf.jpg",
   "points": [
    "可动人偶，可以和蛋道具联动",
    "Maou Blade没有附在本体里，要另买「TAF 假面骑士Mutton」（4,400円，2026-10-17）才附带Maou Blade和持武器手腕"
   ],
   "url": "https://toy.bandai.co.jp/ja/series/rider/item/01_20955/",
   "cat": "玩具",
   "work": "骑士",
   "saleReview": {
    "checked": "2026-11-20",
    "state": "unknown",
    "source": "https://toy.bandai.co.jp/ja/series/rider/item/01_20955/",
    "note": "官网保留商品介绍与发售日，未提供当前库存。"
   },
   "items": [
    {
     "t": "TAF Maou",
     "img": "assets/img/ext/fa7278dedef7bcaf.jpg",
     "href": "assets/img/ext/fa7278dedef7bcaf.jpg"
    },
    {
     "t": "Mutton附的Maou Blade",
     "img": "assets/img/ext/7f2455d9a21582da.jpg",
     "href": "assets/img/ext/7f2455d9a21582da.jpg"
    }
   ]
  },
  {
   "title": "TAF 假面骑士Mutton（附Maou Blade）",
   "date": "2026-10-17",
   "price": "4,400円（含税）",
   "publisher": "万代 BANDAI",
   "image": "assets/img/ext/4d3d155c4ce016dc.jpg",
   "points": [
    "TAF可动人偶，本体是十二支同盟的羊骑士Mutton（ムトン）",
    "配合DX玩具解禁，附带一把Maou Blade，可以给另售的TAF Maou拿",
    "套装：人偶本体、替换手5种、羊锤、Maou Blade"
   ],
   "url": "https://toy.bandai.co.jp/ja/series/rider/item/01_21078/",
   "cat": "玩具",
   "work": "骑士",
   "saleReview": {
    "checked": "2026-12-16",
    "state": "unknown",
    "source": "https://toy.bandai.co.jp/ja/series/rider/item/01_21078/",
    "note": "官网保留商品介绍与发售日，未提供当前库存。"
   },
   "items": [
    {
     "t": "Mutton本体",
     "img": "assets/img/ext/4d3d155c4ce016dc.jpg",
     "href": "assets/img/ext/4d3d155c4ce016dc.jpg"
    },
    {
     "t": "TAF系列宣传图（上方是Maou）",
     "img": "assets/img/ext/eeaed2acec348840.jpg",
     "href": "assets/img/ext/eeaed2acec348840.jpg"
    }
   ]
  },
  {
   "date": "2026-10-17",
   "title": "变身腰带 DX Maou Driver & Maou Blade 套装",
   "price": "13,750円（含税）",
   "publisher": "万代 BANDAI",
   "image": "assets/img/ext/1329b2d7d5b61513.jpg",
   "points": [
    "腰带和Maou剑一起的套装",
    "腰带的变身语音是他本人配的"
   ],
   "url": "https://toy.bandai.co.jp/ja/series/rider/item/01_21232/",
   "cat": "玩具",
   "work": "骑士",
   "saleReview": {
    "checked": "2026-11-20",
    "state": "unknown",
    "source": "https://toy.bandai.co.jp/ja/series/rider/item/01_21232/",
    "note": "官网保留商品介绍与发售日，未提供当前库存。"
   }
  },
  {
   "title": "DX エグズパック レッドver.（包装盒上有Maou）",
   "date": "2026-11-14",
   "price": "3,080円（含税）",
   "publisher": "万代 BANDAI",
   "image": "assets/img/ext/1146fd687471f086.jpg",
   "points": [
    "《假面骑士麦斯》的红色蛋盒，最多能装6颗Ride Exs，左右可以和其他颜色的蛋盒连起来",
    "包装盒正面印的是假面骑士Maou",
    "附带一颗「キンギョシードエグズ」，插进另售的麦斯腰带会有原创语音"
   ],
   "url": "https://toy.bandai.co.jp/ja/series/rider/item/01_21300/",
   "cat": "玩具",
   "work": "骑士",
   "saleReview": {
    "checked": "2026-12-16",
    "state": "unknown",
    "source": "https://toy.bandai.co.jp/ja/series/rider/item/01_21300/",
    "note": "官网保留商品介绍与发售日，未提供当前库存。"
   },
   "items": [
    {
     "t": "包装盒（印有Maou）",
     "img": "assets/img/ext/1146fd687471f086.jpg",
     "href": "assets/img/ext/1146fd687471f086.jpg"
    },
    {
     "t": "蛋盒本体和附带的蛋",
     "img": "assets/img/ext/59b622dd35707389.jpg",
     "href": "assets/img/ext/59b622dd35707389.jpg"
    }
   ]
  },
  {
   "date": "2026-10-17",
   "title": "DX Maou Blade",
   "price": "5,830円（含税）",
   "publisher": "万代 BANDAI",
   "image": "assets/img/ext/6effc22c4645516d.jpg",
   "points": [
    "Maou的剑单卖版"
   ],
   "url": "https://toy.bandai.co.jp/ja/series/rider/item/01_21233/",
   "cat": "玩具",
   "work": "骑士",
   "saleReview": {
    "checked": "2026-11-20",
    "state": "unknown",
    "source": "https://toy.bandai.co.jp/ja/series/rider/item/01_21233/",
    "note": "官网保留商品介绍与发售日，未提供当前库存。"
   }
  },
  {
   "date": "2027-03",
   "title": "S.H.Figuarts 假面骑士Maou",
   "price": "9,900円（含税）",
   "publisher": "BANDAI SPIRITS 魂ウェブ",
   "image": "assets/img/ext/d717b9cb4dafc8ae.webp",
   "points": [
    "一般店头贩售，2027年3月发售"
   ],
   "url": "https://tamashiiweb.com/item/16020/",
   "cat": "玩具",
   "work": "骑士",
   "saleReview": {
    "checked": "2026-11-20",
    "state": "available",
    "source": "https://tamashiiweb.com/item/16020/",
    "note": "官网列明2026年10月1日起预约、2027年3月发售；各店库存不同。"
   }
  },
  {
   "date": "2026-09-06",
   "title": "岭高华武利 猫 尾戒",
   "price": "8,250円（含税）",
   "publisher": "Premium Bandai",
   "image": "assets/img/ext/614a3daf07eb5570.jpg",
   "points": [
    "剧中华武利戴的细款猫戒指",
    "9/6开订，11/10起又开了一轮受注"
   ],
   "url": "",
   "items": [
    {
     "t": "正面",
     "img": "assets/img/ext/614a3daf07eb5570.jpg",
     "href": "assets/img/ext/614a3daf07eb5570.jpg"
    },
    {
     "t": "侧面",
     "img": "assets/img/ext/5141187a1fda6811.jpg",
     "href": "assets/img/ext/5141187a1fda6811.jpg"
    }
   ],
   "work": "骑士",
   "saleReview": {
    "checked": "2026-11-20",
    "state": "unknown",
    "source": "",
    "note": "已尝试读取官方商品页，但页面未返回可核实的库存或受注信息。"
   }
  },
  {
   "date": "2026-09-06",
   "title": "岭高华武利 猫眼戒指",
   "price": "13,230円（含税）",
   "publisher": "Premium Bandai",
   "image": "assets/img/ext/a51609e6031eca1b.jpg",
   "points": [
    "戒面是黑底猫剪影的那款",
    "和尾戒同一批开订",
    "Premium Bandai前后开了5轮预约：第3–5轮分别是2026年12月、2027年1月、2027年2月发货（第5轮预约中）"
   ],
   "url": "",
   "items": [
    {
     "t": "正面",
     "img": "assets/img/ext/a51609e6031eca1b.jpg",
     "href": "assets/img/ext/a51609e6031eca1b.jpg"
    },
    {
     "t": "侧面",
     "img": "assets/img/ext/ec02918b92947de2.jpg",
     "href": "assets/img/ext/ec02918b92947de2.jpg"
    }
   ],
   "work": "骑士",
   "saleReview": {
    "checked": "2026-11-20",
    "state": "unknown",
    "source": "",
    "note": "已尝试读取官方商品页，但页面未返回可核实的库存或受注信息。"
   }
  },
  {
   "date": "2026-08-28",
   "title": "Hero T恤（假面骑士Maou）",
   "price": "",
   "publisher": "Premium Bandai",
   "image": "assets/img/ext/bb066172ec37d5be.jpg",
   "points": [
    "黑底，印的是Maou",
    "Premium Bandai 受注"
   ],
   "url": "",
   "items": [
    {
     "t": "正面",
     "img": "assets/img/ext/bb066172ec37d5be.jpg",
     "href": "assets/img/ext/bb066172ec37d5be.jpg"
    },
    {
     "t": "细节",
     "img": "assets/img/ext/bb631bf4ee119660.jpg",
     "href": "assets/img/ext/bb631bf4ee119660.jpg"
    }
   ],
   "work": "骑士",
   "saleReview": {
    "checked": "2026-11-20",
    "state": "unknown",
    "source": "",
    "note": "已尝试读取官方商品页，但页面未返回可核实的库存或受注信息。"
   }
  },
  {
   "date": "2026-09-04",
   "title": "亚克力手机支架（假面骑士Maou）",
   "price": "550円（含税）",
   "publisher": "假面骑士商店 东京店・名古屋店",
   "image": "assets/img/ext/1c0b391e3bb4b013.jpg",
   "points": [
    "店铺限定，带钥匙扣，可以立手机",
    "Myth、Nox、Dawn也有"
   ],
   "url": "https://x.com/KamenRiderStore/status/2094696768076464195",
   "imagePos": "50% 100%",
   "work": "骑士",
   "saleReview": {
    "checked": "2026-11-20",
    "state": "unknown",
    "source": "https://x.com/KamenRiderStore/status/2094696768076464195",
    "note": "官方发布链接未能读取，未核实当前店铺库存。"
   }
  },
  {
   "date": "2026-09-06",
   "title": "朝日电视台限定 亚克力钥匙扣（假面骑士Maou）",
   "price": "",
   "publisher": "テレアサショップ 六本木店・东京站店",
   "image": "assets/img/ext/882df97bc48c3969.jpg",
   "points": [
    "只在テレアサショップ两家店卖",
    "Myth、Kuroneko也有"
   ],
   "url": "https://x.com/tv_asahi_shop/status/2096395455735455915",
   "work": "骑士",
   "saleReview": {
    "checked": "2026-11-20",
    "state": "unknown",
    "source": "https://x.com/tv_asahi_shop/status/2096395455735455915",
    "note": "官方发布链接未能读取，未核实当前店铺库存。"
   }
  },
  {
   "date": "2026-11-14",
   "title": "Rider Hero Series 重涂装版（假面骑士Maou）",
   "price": "2,530円",
   "publisher": "假面骑士商店",
   "image": "assets/img/ext/b772dcef8df1b48c.jpg",
   "points": [
    "店铺原创，和Rido一起加入",
    "盒背的图也好看，可以连盒摆"
   ],
   "url": "https://x.com/KamenRiderStore/status/2121790031400783919",
   "cat": "玩具",
   "work": "骑士",
   "saleReview": {
    "checked": "2026-11-20",
    "state": "unknown",
    "source": "https://x.com/KamenRiderStore/status/2121790031400783919",
    "note": "官方发布链接未能读取，未核实当前店铺库存。"
   }
  },
  {
   "title": "假面骑士商店 公仔挂件（假面骑士Maou）",
   "date": "2026-10-16",
   "price": "",
   "publisher": "假面骑士商店",
   "image": "assets/img/ext/597937043b88ad4f.jpg",
   "points": [
    "商店原创的キーチェーンマスコット，首批4款：麦斯、狸断、Maou、先代麦斯",
    "东京店、名古屋店、石卷、太秦映画村、新潟东映酒店、心斋桥店有售；10/31起又加了十二支同盟其他人"
   ],
   "url": "https://x.com/KamenRiderStore/status/2108392012429082659",
   "cat": "周边",
   "work": "骑士",
   "saleReview": {
    "checked": "2026-12-15",
    "state": "unknown",
    "source": "https://x.com/KamenRiderStore/status/2108392012429082659",
    "note": "2026-12-15 汇总红猫周边时补录。"
   }
  },
  {
   "title": "假面骑士商店 粉彩变身毛绒公仔（假面骑士Maou）",
   "date": "2026-10-31",
   "price": "",
   "publisher": "假面骑士商店",
   "image": "assets/img/ext/a263805176fa04f7.jpg",
   "points": [
    "「仮面ライダーパステルへんしんぬいぐるみ」新一批6款之一，《麦斯》只出了Maou",
    "东京店、名古屋店、石卷、太秦映画村、新潟东映酒店有售"
   ],
   "url": "https://x.com/KamenRiderStore/status/2113540936898597250",
   "cat": "周边",
   "work": "骑士",
   "saleReview": {
    "checked": "2026-12-15",
    "state": "unknown",
    "source": "https://x.com/KamenRiderStore/status/2113540936898597250",
    "note": "2026-12-15 汇总红猫周边时补录。"
   },
   "items": [
    {
     "t": "阵容",
     "img": "assets/img/ext/a263805176fa04f7.jpg",
     "href": "assets/img/ext/a263805176fa04f7.jpg"
    },
    {
     "t": "店头实物",
     "img": "assets/img/ext/02824a15b5e75ced.jpg",
     "href": "assets/img/ext/02824a15b5e75ced.jpg"
    }
   ]
  },
  {
   "title": "扭蛋 假面骑士麦斯 标记小挂饰",
   "date": "2026-10",
   "price": "300円（含税）",
   "publisher": "万代 Gashapon",
   "image": "assets/img/ext/83f731bf7cdd1d2b.jpg",
   "points": [
    "めじるしアクセサリー，全4种，其中一款是红色的Maou"
   ],
   "url": "https://gashapon.jp/products/detail.php?jan_code=4582770098419000",
   "cat": "周边",
   "work": "骑士",
   "saleReview": {
    "checked": "2026-12-15",
    "state": "unknown",
    "source": "https://gashapon.jp/products/detail.php?jan_code=4582770098419000",
    "note": "2026-12-15 汇总红猫周边时补录。"
   },
   "items": [
    {
     "t": "Maou款",
     "img": "assets/img/ext/83f731bf7cdd1d2b.jpg",
     "href": "assets/img/ext/83f731bf7cdd1d2b.jpg"
    },
    {
     "t": "全4种",
     "img": "assets/img/ext/7a730948045429f8.jpg",
     "href": "assets/img/ext/7a730948045429f8.jpg"
    }
   ]
  },
  {
   "title": "庙会面具（假面骑士Maou）",
   "date": "2026-11-18",
   "price": "",
   "publisher": "庙会お面",
   "image": "assets/img/ext/7928cc5e64a8541e.jpg",
   "points": [
    "塑料庙会面具「お面」，狸断和Maou同一批出",
    "日期按大阪玩具批发店「かねき商店」11/18到货的推文记；厂商未写"
   ],
   "url": "https://x.com/takoyakikinnta/status/2122886998453289316",
   "cat": "周边",
   "work": "骑士",
   "saleReview": {
    "checked": "2026-12-15",
    "state": "unknown",
    "source": "https://x.com/takoyakikinnta/status/2122886998453289316",
    "note": "2026-12-15 汇总红猫周边时补录。"
   }
  },
  {
   "title": "装动 假面骑士麦斯 EGZ2（12号附Maou Blade）",
   "date": "2026-12-14",
   "price": "649円（含税）",
   "publisher": "万代 Candy",
   "image": "assets/img/ext/81e37bdb9f61b630.jpg",
   "points": [
    "可动拼装食玩第2弾，全12种，2026-12-14发售",
    "11、12号是龙升华形态的麦斯（ドラゴンライジング），其中12号附带Maou Blade，可以给EGZ1的Maou拿",
    "官方图里麦斯旁边就是拿着Maou Blade的Maou",
    "附口香糖"
   ],
   "url": "https://www.bandai.co.jp/candy/products/2026/4570117936272000.html",
   "cat": "食玩",
   "work": "骑士",
   "saleReview": {
    "checked": "2026-12-16",
    "state": "unknown",
    "source": "https://www.bandai.co.jp/candy/products/2026/4570117936272000.html",
    "note": "万代Candy官网商品页；P-Bandai整箱显示无货。"
   },
   "items": [
    {
     "t": "龙升华麦斯和拿着Maou Blade的Maou",
     "img": "assets/img/ext/81e37bdb9f61b630.jpg",
     "href": "assets/img/ext/81e37bdb9f61b630.jpg"
    }
   ]
  },
  {
   "title": "装动 假面骑士麦斯 EGZ1（Maou A／B）",
   "date": "2026-09-21",
   "price": "649円（含税）",
   "publisher": "万代 Candy",
   "image": "assets/img/ext/2baac2881a592b56.jpg",
   "points": [
    "可动拼装食玩，649円（含税），2026-09-21发售",
    "3、4号是Maou A／B，头部的胡须也做出来了",
    "附口香糖"
   ],
   "url": "https://www.bandai.co.jp/candy/products/2026/4570117933905000.html",
   "cat": "食玩",
   "work": "骑士",
   "saleReview": {
    "checked": "2026-12-15",
    "state": "unknown",
    "source": "https://www.bandai.co.jp/candy/products/2026/4570117933905000.html",
    "note": "2026-12-15 汇总红猫周边时补录。"
   },
   "items": [
    {
     "t": "EGZ1",
     "img": "assets/img/ext/2baac2881a592b56.jpg",
     "href": "assets/img/ext/2baac2881a592b56.jpg"
    }
   ]
  },
  {
   "title": "CONVERGE KAMEN RIDER 31（假面骑士Maou）",
   "date": "2027-02",
   "price": "759円（含税）",
   "publisher": "万代 Candy",
   "image": "assets/img/ext/b0b14e2c14c2ead6.jpg",
   "points": [
    "彩色小手办，全8种，2号是假面骑士Maou"
   ],
   "url": "https://www.bandai.co.jp/candy/products/2027/4570117934827000.html",
   "cat": "食玩",
   "work": "骑士",
   "saleReview": {
    "checked": "2026-12-15",
    "state": "unknown",
    "source": "https://www.bandai.co.jp/candy/products/2027/4570117934827000.html",
    "note": "2026-12-15 汇总红猫周边时补录。"
   }
  },
  {
   "title": "抓娃娃机奖品 Posing BIG软胶手办（假面骑士Maou）",
   "date": "2026-12-24",
   "price": "",
   "publisher": "BANDAI SPIRITS 奖品",
   "image": "assets/img/ext/bc1e1e0ea94f2a27.jpg",
   "points": [
    "约30cm的大号软胶手办，组装式",
    "12/24起在游戏中心陆续上机；麦斯也有同款"
   ],
   "url": "https://bsp-prize.jp/item/2881618/",
   "cat": "周边",
   "work": "骑士",
   "saleReview": {
    "checked": "2026-12-15",
    "state": "unknown",
    "source": "https://bsp-prize.jp/item/2881618/",
    "note": "2026-12-15 汇总红猫周边时补录。"
   },
   "items": [
    {
     "t": "商品图",
     "img": "assets/img/ext/bc1e1e0ea94f2a27.jpg",
     "href": "assets/img/ext/bc1e1e0ea94f2a27.jpg"
    },
    {
     "t": "细节",
     "img": "assets/img/ext/79e275abe834d908.jpg",
     "href": "assets/img/ext/79e275abe834d908.jpg"
    }
   ]
  },
  {
   "title": "抓娃娃机奖品 麦斯＆Zeztz 毛绒挂件（含Maou）",
   "date": "2026-10-22",
   "price": "",
   "publisher": "BANDAI SPIRITS 奖品",
   "image": "assets/img/ext/8a31bc74268da0c2.jpg",
   "points": [
    "ぬいぐるみちゃーむ，约8cm，带松紧绳，全6种，红猫那款是Maou"
   ],
   "url": "https://bsp-prize.jp/item/2882047/",
   "cat": "周边",
   "work": "骑士",
   "saleReview": {
    "checked": "2026-12-15",
    "state": "unknown",
    "source": "https://bsp-prize.jp/item/2882047/",
    "note": "2026-12-15 汇总红猫周边时补录。"
   }
  },
  {
   "title": "抓娃娃机奖品 麦斯＆Zeztz 脸型小包（含Maou）",
   "date": "2026-09-25",
   "price": "",
   "publisher": "BANDAI SPIRITS 奖品",
   "image": "assets/img/ext/afab029098b19637.jpg",
   "points": [
    "フェイスポーチ，约10cm，全5种，红猫那款是Maou"
   ],
   "url": "https://bsp-prize.jp/item/2882046/",
   "cat": "周边",
   "work": "骑士",
   "saleReview": {
    "checked": "2026-12-15",
    "state": "unknown",
    "source": "https://bsp-prize.jp/item/2882046/",
    "note": "2026-12-15 汇总红猫周边时补录。"
   }
  },
  {
   "title": "十二支 刺绣贴（猫款）",
   "date": "2027-01",
   "price": "1,320円（含税）· 3个一组",
   "publisher": "Premium Bandai",
   "image": "assets/img/ext/9c291fa6451f7f80.jpg",
   "points": [
    "十二支同盟Ride Exs标志的刺绣贴，全12种，「猫」就是华武利／Maou",
    "背面是魔术贴，可以贴在十二支同盟斗篷风外套上"
   ],
   "url": "",
   "cat": "周边",
   "work": "骑士",
   "saleReview": {
    "checked": "2026-12-15",
    "state": "unknown",
    "source": "",
    "note": "2026-12-15 汇总红猫周边时补录。"
   }
  },
  {
   "title": "HGDG『十二支时计』",
   "date": "2027-01",
   "price": "14,900円（含税）",
   "publisher": "Premium Bandai × HAROLD’S GEAR",
   "image": "assets/img/ext/f264d2b21062e9d3.jpg",
   "points": [
    "和式挂钟造型，12个刻度是十二支同盟的Ride Exs标志，12点的位置是「猫」",
    "30cm见方，电池另购"
   ],
   "url": "",
   "cat": "周边",
   "work": "骑士",
   "saleReview": {
    "checked": "2026-12-15",
    "state": "unknown",
    "source": "",
    "note": "2026-12-15 汇总红猫周边时补录。"
   }
  },
  {
   "title": "丝印T恤（背面十二支标志）",
   "date": "2027-02",
   "price": "3,960円（含税）",
   "publisher": "Premium Bandai",
   "image": "assets/img/ext/159499fd7e9259a1.jpg",
   "points": [
    "背面印了一圈十二支同盟的Ride Exs标志，里面有华武利的「猫」",
    "2027年2月发货"
   ],
   "url": "",
   "cat": "周边",
   "work": "骑士",
   "saleReview": {
    "checked": "2026-12-15",
    "state": "unknown",
    "source": "",
    "note": "2026-12-15 汇总红猫周边时补录。"
   },
   "items": [
    {
     "t": "正背面",
     "img": "assets/img/ext/830c2f29dfad04f3.jpg",
     "href": "assets/img/ext/830c2f29dfad04f3.jpg"
    },
    {
     "t": "背面",
     "img": "assets/img/ext/159499fd7e9259a1.jpg",
     "href": "assets/img/ext/159499fd7e9259a1.jpg"
    }
   ]
  },
  {
   "title": "街头涂鸦T恤（麦斯 × Maou）",
   "date": "2027-02",
   "price": "3,960円（含税）",
   "publisher": "Premium Bandai",
   "image": "assets/img/ext/df339b1d581beaa2.jpg",
   "points": [
    "正面是Maou和麦斯同框的涂鸦风图案",
    "2027年2月发货"
   ],
   "url": "",
   "cat": "周边",
   "work": "骑士",
   "saleReview": {
    "checked": "2026-12-15",
    "state": "unknown",
    "source": "",
    "note": "2026-12-15 汇总红猫周边时补录。"
   }
  },
  {
   "title": "TTFC限定 猫化狸断＆Maou 双人亚克力立牌",
   "date": "2026-09-28",
   "price": "",
   "publisher": "东映特摄粉丝俱乐部（TTFC）",
   "image": "assets/img/ext/1c6183c085c8d5f7.jpg",
   "points": [
    "《十二支十色》「老奶奶与狸断」系列纪念，TTFC会员限定接单生产",
    "9/28–10/12在东映在线商店受理"
   ],
   "url": "https://x.com/tokusatsu_fc/status/2104405755113746484",
   "cat": "周边",
   "work": "骑士",
   "saleReview": {
    "checked": "2026-12-15",
    "state": "unknown",
    "source": "https://x.com/tokusatsu_fc/status/2104405755113746484",
    "note": "2026-12-15 汇总红猫周边时补录。"
   }
  },
  {
   "title": "Gourmandise 手机配件（假面骑士Maou款）",
   "date": "2026-12",
   "price": "2,178–6,028円（含税）",
   "publisher": "Gourmandise",
   "image": "assets/img/ext/e651bc75ab3b4810.jpg",
   "points": [
    "每款都有麦斯、Maou、狸断三种",
    "手机指环支架L 2,178円 · MagSafe卡包 2,508円 · MagSafe无线充电宝5000mAh 6,028円 · 手机降温贴 2,508円",
    "官网没写发售日，12/15确认在售"
   ],
   "url": "",
   "cat": "周边",
   "work": "骑士",
   "saleReview": {
    "checked": "2026-12-15",
    "state": "unknown",
    "source": "",
    "note": "2026-12-15 汇总红猫周边时补录。"
   },
   "items": [
    {
     "t": "手机指环支架 L",
     "img": "assets/img/ext/e651bc75ab3b4810.jpg",
     "href": "assets/img/ext/e651bc75ab3b4810.jpg"
    },
    {
     "t": "MagSafe卡包",
     "img": "assets/img/ext/5daabb48cf294f1f.jpg",
     "href": "assets/img/ext/5daabb48cf294f1f.jpg"
    },
    {
     "t": "MagSafe无线充电宝",
     "img": "assets/img/ext/b073e4c4f50605be.jpg",
     "href": "assets/img/ext/b073e4c4f50605be.jpg"
    },
    {
     "t": "手机降温贴",
     "img": "assets/img/ext/1cd54e56f4cff344.jpg",
     "href": "assets/img/ext/1cd54e56f4cff344.jpg"
    }
   ]
  },
  {
   "title": "Sunstar文具 假面骑士麦斯 表扬贴纸（含Maou）",
   "date": "2026-09",
   "price": "220円 / 660円（含税）",
   "publisher": "Sunstar文具",
   "image": "assets/img/ext/5a5c4407a930e0fa.png",
   "points": [
    "「よくできましたシール」60枚（220円）和「NEW!スペシャルよくできましたシールセット」（660円），圆形贴纸里有红色的Maou",
    "同系列还有涂色本和拼图；官网没写发售日",
    "后面几张是文具店拍的每张贴纸正反面和包装背面（店铺实拍）"
   ],
   "url": "https://www.sun-star-st.jp/items/260820080501/",
   "cat": "周边",
   "work": "骑士",
   "items": [
    {
     "t": "よくできましたシール",
     "img": "assets/img/ext/5a5c4407a930e0fa.png",
     "href": "assets/img/ext/5a5c4407a930e0fa.png"
    },
    {
     "t": "スペシャルシールセット",
     "img": "assets/img/ext/8ccc7ead20d1f47d.png",
     "href": "assets/img/ext/8ccc7ead20d1f47d.png"
    },
    {
     "t": "表扬贴纸 店铺实拍1",
     "img": "assets/img/ext/d4a7d018abb8bd9a.jpg",
     "href": "assets/img/ext/d4a7d018abb8bd9a.jpg"
    },
    {
     "t": "表扬贴纸 店铺实拍2",
     "img": "assets/img/ext/ca0b132e2a62ecf8.jpg",
     "href": "assets/img/ext/ca0b132e2a62ecf8.jpg"
    },
    {
     "t": "表扬贴纸 店铺实拍3",
     "img": "assets/img/ext/25696538213fbd69.jpg",
     "href": "assets/img/ext/25696538213fbd69.jpg"
    },
    {
     "t": "特别版套装 店铺实拍1",
     "img": "assets/img/ext/0c5843dd179b3499.jpg",
     "href": "assets/img/ext/0c5843dd179b3499.jpg"
    },
    {
     "t": "特别版套装 店铺实拍2",
     "img": "assets/img/ext/647979b537d106a4.jpg",
     "href": "assets/img/ext/647979b537d106a4.jpg"
    },
    {
     "t": "特别版套装 店铺实拍3",
     "img": "assets/img/ext/c92a1ee8e9d77ce1.jpg",
     "href": "assets/img/ext/c92a1ee8e9d77ce1.jpg"
    },
    {
     "t": "特别版套装 店铺实拍4",
     "img": "assets/img/ext/da08914d9a043f33.jpg",
     "href": "assets/img/ext/da08914d9a043f33.jpg"
    },
    {
     "t": "特别版套装 店铺实拍5",
     "img": "assets/img/ext/b9c83160b8949405.jpg",
     "href": "assets/img/ext/b9c83160b8949405.jpg"
    },
    {
     "t": "特别版套装 店铺实拍6",
     "img": "assets/img/ext/daa46498d70fb998.jpg",
     "href": "assets/img/ext/daa46498d70fb998.jpg"
    },
    {
     "t": "特别版套装 店铺实拍7",
     "img": "assets/img/ext/0bbc02760abcb8be.jpg",
     "href": "assets/img/ext/0bbc02760abcb8be.jpg"
    },
    {
     "t": "特别版套装 店铺实拍8",
     "img": "assets/img/ext/fe0eed2b4bdedcff.jpg",
     "href": "assets/img/ext/fe0eed2b4bdedcff.jpg"
    },
    {
     "t": "特别版套装 店铺实拍9",
     "img": "assets/img/ext/34a37f3509d7b7f0.jpg",
     "href": "assets/img/ext/34a37f3509d7b7f0.jpg"
    }
   ],
   "saleReview": {
    "checked": "2026-12-15",
    "state": "unknown",
    "source": "https://www.sun-star-st.jp/items/260820080501/",
    "note": "2026-12-15 汇总红猫周边时补录。"
   }
  },
  {
   "title": "丸昌 假面骑士麦斯 闪亮贴纸（含Maou）",
   "date": "2026-11",
   "price": "110円（含税）",
   "publisher": "发售：Sunstar文具／制造：丸昌",
   "image": "assets/img/ext/marusho-kirakira.jpg",
   "points": [
    "キラキラシール，立体闪亮贴纸，每包1张，共4种；红色的Maou在里面",
    "百元店Seria也有卖"
   ],
   "url": "https://marusho-toy.jp/category-rider/",
   "cat": "周边",
   "work": "骑士",
   "saleReview": {
    "checked": "2026-12-15",
    "state": "unknown",
    "source": "https://marusho-toy.jp/category-rider/",
    "note": "2026-12-15 汇总红猫周边时补录；发售日按官网上图月份。"
   },
   "items": [
    {
     "t": "全4种",
     "img": "assets/img/ext/marusho-kirakira.jpg",
     "href": "assets/img/ext/marusho-kirakira.jpg"
    }
   ]
  },
  {
   "title": "Ganba Legends 街机卡（假面骑士Maou）",
   "date": "2026-11-12",
   "price": "",
   "publisher": "万代 Ganba Legends",
   "image": "assets/img/ext/110725779865f774.jpg",
   "points": [
    "官方卡表里Maou一共6张：第5弹VR05-008传说稀有＋平行卡（华武利的角色照片、东启介新录语音）、VR05-009、VR05-010",
    "PVR-056是「Maou赠卡活动」的宣传卡，11/12起到店可领",
    "VR04-070是第4弹「麦斯登场活动」卡，Maou是辅助卡（敌人）",
    "「麦斯特别卡赠送活动」（2026/11/26起）到店可领PVR-057，卡面主角是麦斯，背景上方是Maou的大脸，镭射＋烫金"
   ],
   "url": "https://www.ganbalegends.com/cardlist/",
   "cat": "卡片",
   "work": "骑士",
   "saleReview": {
    "checked": "2026-12-15",
    "state": "unknown",
    "source": "https://www.ganbalegends.com/cardlist/",
    "note": "2026-12-15 汇总红猫周边时补录。"
   },
   "items": [
    {
     "t": "VR05-008 传说稀有",
     "img": "assets/img/ext/e33c42991fb35d45.jpg",
     "href": "assets/img/ext/e33c42991fb35d45.jpg"
    },
    {
     "t": "VR05-008 平行（华武利照片）",
     "img": "assets/img/ext/110725779865f774.jpg",
     "href": "assets/img/ext/110725779865f774.jpg"
    },
    {
     "t": "VR05-009",
     "img": "assets/img/ext/b43ad245726e4156.jpg",
     "href": "assets/img/ext/b43ad245726e4156.jpg"
    },
    {
     "t": "VR05-010",
     "img": "assets/img/ext/84e82e699c9e0c63.jpg",
     "href": "assets/img/ext/84e82e699c9e0c63.jpg"
    },
    {
     "t": "PVR-056 Maou赠卡活动",
     "img": "assets/img/ext/7bd916de26b38f77.jpg",
     "href": "assets/img/ext/7bd916de26b38f77.jpg"
    },
    {
     "t": "PVR-057 麦斯特别卡（背景有Maou）",
     "img": "assets/img/ext/1d326670cde33e56.jpg",
     "href": "assets/img/ext/1d326670cde33e56.jpg"
    },
    {
     "t": "VR04-070 第4弹活动卡（敌人）",
     "img": "assets/img/ext/4dbd8541034c4902.jpg",
     "href": "assets/img/ext/4dbd8541034c4902.jpg"
    },
    {
     "t": "赠卡活动海报",
     "img": "assets/img/ext/4d0bba262fb6ff9f.jpg",
     "href": "assets/img/ext/4d0bba262fb6ff9f.jpg"
    }
   ]
  },
  {
   "title": "太秦映画村「麦斯 with Ex-Aid」会场周边",
   "date": "2026-12-25",
   "price": "640–2,800円（含税）",
   "publisher": "太秦映画村 东映英雄市",
   "image": "assets/img/ext/a98e5fe1f47a1d7b.png",
   "points": [
    "舞台「假面骑士麦斯 with 假面骑士Ex-Aid」（12/25起）会场周边，主视觉上有Maou",
    "B2挂画（2种）、亚克力钥匙扣（2种）、手巾、冰箱贴（2种）、硬糖；随机迷你亚克力立牌6种里有Maou"
   ],
   "url": "https://www.eigamura.com/show/myth_exaid/",
   "cat": "周边",
   "work": "骑士",
   "saleReview": {
    "checked": "2026-12-15",
    "state": "unknown",
    "source": "https://www.eigamura.com/show/myth_exaid/",
    "note": "2026-12-15 汇总红猫周边时补录。"
   },
   "items": [
    {
     "t": "周边一览",
     "img": "assets/img/ext/a98e5fe1f47a1d7b.png",
     "href": "assets/img/ext/a98e5fe1f47a1d7b.png"
    },
    {
     "t": "主视觉",
     "img": "assets/img/ext/c8ff5d1e7579921f.png",
     "href": "assets/img/ext/c8ff5d1e7579921f.png"
    }
   ]
  },
  {
   "title": "ABC-MART × HAWKINS MACH GT 联名童鞋（假面骑士Maou配色）",
   "date": "2026-12-21",
   "price": "7,590日元（含税）",
   "publisher": "ABC-MART",
   "image": "assets/img/ext/dd5283967ed72253.jpg",
   "points": [
    "HAWKINS 儿童鞋 MACH GT 的《麦斯》联名款，变身腰带造型的鞋带扣走路会发光，有开关",
    "三种配色：麦斯（黑蓝）、Maou（红黑）、Lido（黄黑）；17.0–20.0cm、21cm、22cm",
    "附送可插进DX麦斯驱动器玩的「DX Kiva骑驾蛋」",
    "12/21起ABC-MART部分门店和官方网店发售；另有三色一组的联名袜子（1,210日元），网店只能和鞋一起买"
   ],
   "url": "https://prtimes.jp/main/html/rd/p/000001016.000074055.html",
   "cat": "周边",
   "work": "骑士",
   "items": [
    {
     "t": "Maou配色（红黑）",
     "img": "assets/img/ext/dd5283967ed72253.jpg",
     "href": "assets/img/ext/dd5283967ed72253.jpg"
    },
    {
     "t": "三色宣传图",
     "img": "assets/img/ext/700b68bacd8f8c70.jpg",
     "href": "assets/img/ext/700b68bacd8f8c70.jpg"
    }
   ],
   "saleReview": {
    "checked": "2026-12-23",
    "state": "available",
    "source": "https://prtimes.jp/main/html/rd/p/000001016.000074055.html",
    "note": "12/17新闻稿公布，12/21开卖。"
   }
  },
  {
   "title": "《てれびくん》2027年1月号附录 超立体图鉴",
   "date": "2026-11-27",
   "price": "2,090円（含税）",
   "publisher": "小学馆",
   "image": "assets/img/ext/a25af42dbed5e483.jpg",
   "points": [
    "「超立体ずかん」附录，内藏12张可拆的面板，能立在图鉴上摆",
    "面板正面是骑士，背面是音澄宙和十二支同盟成员，其中一张是华武利（正面Maou）"
   ],
   "url": "https://x.com/Televi_Kun/status/2126092385717539310",
   "cat": "杂志附录",
   "work": "骑士",
   "saleReview": {
    "checked": "2026-12-15",
    "state": "unknown",
    "source": "https://x.com/Televi_Kun/status/2126092385717539310",
    "note": "2026-12-15 汇总红猫周边时补录。"
   },
   "event": "mag_televikun2701",
   "items": [
    {
     "t": "立起来的样子",
     "img": "assets/img/ext/f39add35432467bf.jpg",
     "href": "assets/img/ext/f39add35432467bf.jpg"
    },
    {
     "t": "华武利（背面）",
     "img": "assets/img/ext/f8e7b0b3c2c921ad.jpg",
     "href": "assets/img/ext/f8e7b0b3c2c921ad.jpg"
    },
    {
     "t": "12张背面",
     "img": "assets/img/ext/df6deae0d17f0afb.jpg",
     "href": "assets/img/ext/df6deae0d17f0afb.jpg"
    },
    {
     "t": "12张正面",
     "img": "assets/img/ext/a5b74f436a994795.jpg",
     "href": "assets/img/ext/a5b74f436a994795.jpg"
    }
   ]
  },
  {
   "date": "2024-12-07",
   "title": "《我、我喜欢的他，以及你。》亚克力立牌（崎山亮二）",
   "price": "1,650円",
   "publisher": "テレ东本铺 WEB",
   "image": "assets/img/ext/64c9969c0da156f0.webp",
   "points": [
    "三人分开卖，他演的是崎山亮二",
    "三个底座能横着拼在一起，和饭岛宽骑、见津贤摆成一排",
    "先受注，2024/12/7起一般贩售"
   ],
   "url": "https://shop.tv-tokyo.co.jp/shop/g/gDBS009861/",
   "saleReview": {
    "checked": "2026-11-20",
    "state": "available",
    "source": "https://shop.tv-tokyo.co.jp/shop/g/gDBS009861/",
    "note": "电视东京官方商店的崎山亮二款显示有库存并有加入购物车入口。"
   }
  },
  {
   "date": "2024-12-07",
   "title": "《我、我喜欢的他，以及你。》ブロマイド套组",
   "price": "1,100円",
   "publisher": "テレ东本铺 WEB",
   "image": "assets/img/ext/08f8f993e56beda1.webp",
   "points": [
    "L判4枚：三人各一张新拍的单人照，加一张三人合照",
    "先受注，2024/12/7起一般贩售"
   ],
   "url": "https://shop.tv-tokyo.co.jp/shop/g/gDBS009863/",
   "saleReview": {
    "checked": "2026-11-20",
    "state": "unknown",
    "source": "https://shop.tv-tokyo.co.jp/shop/g/gDBS009863/",
    "note": "官方商品资料可读取，但未见可确认的当前库存。"
   }
  },
  {
   "date": "2016-07-13",
   "title": "舞台《飙速宅男》总北新世代，启动",
   "cat": "影像",
   "price": "Blu-ray / DVD",
   "publisher": "",
   "image": "assets/img/ext/8b9675157cf8ac2c.jpg",
   "points": [
    "饰苇木场拓斗"
   ],
   "url": ""
  },
  {
   "date": "2016-09-07",
   "title": "舞台《刀剑乱舞》虚传 燃烧的本能寺",
   "cat": "影像·CD",
   "price": "Blu-ray / DVD ＋ 原声CD",
   "publisher": "Marvelous",
   "image": "assets/img/ext/b5e0cb2a04fcd745.jpg",
   "points": [
    "饰烛台切光忠",
    "原声CD：2枚组：剧中BGM＋剧中歌现场音源"
   ],
   "url": "",
   "items": [
    {
     "t": "影像 2016.09.07",
     "img": "assets/img/ext/b5e0cb2a04fcd745.jpg",
     "href": "assets/img/ext/b5e0cb2a04fcd745.jpg"
    },
    {
     "t": "原声CD 2017.01.25",
     "img": "assets/img/ext/66960ae024f43a44.jpg",
     "href": "https://www.stage-toukenranbu.jp/music/kyoden"
    }
   ]
  },
  {
   "date": "2017-02-22",
   "title": "舞台《飙速宅男》箱根学园新世代，启动",
   "cat": "影像",
   "price": "DVD",
   "publisher": "",
   "image": "assets/img/ext/d7f635d35a7ca3fe.jpg",
   "points": [
    "饰苇木场拓斗"
   ],
   "url": ""
  },
  {
   "date": "2017-04-12",
   "title": "舞台《刀剑乱舞》虚传 再演",
   "cat": "影像",
   "price": "Blu-ray / DVD",
   "publisher": "",
   "image": "assets/img/ext/3aca1c8aacbcbb13.jpg",
   "points": [
    "饰烛台切光忠"
   ],
   "url": ""
  },
  {
   "date": "2017-07-19",
   "title": "刀舞 蔵出し映像集 虚传再演篇",
   "cat": "影像",
   "price": "Blu-ray / DVD",
   "publisher": "",
   "image": "assets/img/ext/8fcbd7aed32571dd.jpg",
   "points": [
    "后台花絮合集"
   ],
   "url": ""
  },
  {
   "date": "2017-10-18",
   "title": "舞台《刀剑乱舞》义传 黎明的独眼龙",
   "cat": "影像·CD",
   "price": "Blu-ray / DVD ＋ 原声CD",
   "publisher": "Marvelous",
   "image": "assets/img/ext/931002ba4b960dc2.jpg",
   "points": [
    "饰烛台切光忠",
    "原声CD：2枚组：剧中BGM＋剧中歌现场音源"
   ],
   "url": "",
   "items": [
    {
     "t": "影像 2017.10.18",
     "img": "assets/img/ext/931002ba4b960dc2.jpg",
     "href": "assets/img/ext/931002ba4b960dc2.jpg"
    },
    {
     "t": "原声CD 2017.11.29",
     "img": "assets/img/ext/8afe7cf32ed84d67.jpg",
     "href": "https://www.stage-toukenranbu.jp/music/giden"
    }
   ]
  },
  {
   "date": "2017-11-29",
   "title": "《2.5次元男子推しTV》BOX",
   "cat": "影像",
   "price": "Blu-ray / DVD",
   "publisher": "",
   "image": "assets/img/ext/e14fc488cac06445.jpg",
   "points": [
    "综艺节目合集"
   ],
   "url": ""
  },
  {
   "date": "2017-12-20",
   "title": "TRUMP系列《グランギニョル》",
   "cat": "影像",
   "price": "DVD",
   "publisher": "",
   "image": "assets/img/ext/6278d4595417f3d5.jpg",
   "points": [
    "饰李春林"
   ],
   "url": ""
  },
  {
   "date": "2018-09-19",
   "title": "摇滚音乐剧《5DAYS 边境的罗密欧与朱丽叶》",
   "cat": "影像",
   "price": "DVD",
   "publisher": "",
   "image": "assets/img/ext/43a8e82aa47b8652.jpg",
   "points": [
    "饰哈瓦尔"
   ],
   "url": "https://www.stagegate.jp/stagegate/performance/2018/5days/"
  },
  {
   "date": "2018-09-26",
   "title": "刀舞 蔵出し映像集 义传／ジョ伝篇",
   "cat": "影像",
   "price": "Blu-ray / DVD",
   "publisher": "",
   "image": "assets/img/ext/8aa7685741efe791.jpg",
   "points": [
    "后台花絮合集"
   ],
   "url": ""
  },
  {
   "date": "2018-10-31",
   "title": "舞台《刀剑乱舞》悲传 结之目的不如归",
   "cat": "影像·CD",
   "price": "Blu-ray / DVD ＋ 原声CD",
   "publisher": "Marvelous",
   "image": "assets/img/ext/af3339dc9a6279ec.jpg",
   "points": [
    "饰烛台切光忠",
    "原声CD：2枚组：剧中BGM＋剧中歌现场音源"
   ],
   "url": "",
   "items": [
    {
     "t": "影像 2018.10.31",
     "img": "assets/img/ext/af3339dc9a6279ec.jpg",
     "href": "assets/img/ext/af3339dc9a6279ec.jpg"
    },
    {
     "t": "原声CD 2018.11.28",
     "img": "assets/img/ext/e041cbbd4e1f062f.jpg",
     "href": "https://www.stage-toukenranbu.jp/music/hiden"
    }
   ]
  },
  {
   "date": "2018-11-28",
   "title": "TRUMP系列 音乐剧《Marigold》",
   "cat": "影像",
   "price": "DVD",
   "publisher": "",
   "image": "assets/img/ext/a64fea4b4439e96c.jpg",
   "points": [
    "饰科利乌斯；2021年出过Blu-ray复刻版"
   ],
   "url": "https://www.ponycanyon.co.jp/visual/PCBP000053909"
  },
  {
   "date": "2018-12-19",
   "title": "刀舞 悲传 密着纪录片 导演剪辑版",
   "cat": "影像",
   "price": "Blu-ray / DVD",
   "publisher": "",
   "image": "assets/img/ext/437270ad1151c028.jpg",
   "points": [
    "幕后纪录"
   ],
   "url": ""
  },
  {
   "date": "2019-03-20",
   "title": "动画电影《薄墨樱 -GARO-》",
   "cat": "影像",
   "price": "DVD",
   "publisher": "",
   "image": "assets/img/ext/a40bd15556f5bad4.jpg",
   "points": [
    "为时丸配音"
   ],
   "url": ""
  },
  {
   "date": "2020-01-22",
   "title": "刀舞 蔵出し映像集 悲传篇",
   "cat": "影像",
   "price": "Blu-ray / DVD",
   "publisher": "",
   "image": "assets/img/ext/379af9e2c3368b52.jpg",
   "points": [
    "后台花絮合集"
   ],
   "url": ""
  },
  {
   "date": "2021-08-25",
   "title": "《我家女儿交不到男朋友!!》BOX",
   "cat": "影像",
   "price": "Blu-ray / DVD",
   "publisher": "",
   "image": "assets/img/ext/92fae3fb21cfeeea.jpg",
   "points": [
    "饰涉周一"
   ],
   "url": ""
  },
  {
   "date": "2022-04-20",
   "title": "剧场版 舞台《刀剑乱舞》虚传",
   "cat": "影像",
   "price": "Blu-ray / DVD",
   "publisher": "",
   "image": "assets/img/ext/ec0dae6e9220cf9f.jpg",
   "points": [
    "剧场上映版"
   ],
   "url": ""
  },
  {
   "date": "2022-07-27",
   "title": "《Fight Song》BOX",
   "cat": "影像",
   "price": "Blu-ray / DVD",
   "publisher": "",
   "image": "assets/img/ext/3a09fc435d1a976c.jpg",
   "points": [
    "饰乌丸薰"
   ],
   "url": ""
  },
  {
   "date": "2023-02-15",
   "title": "剧场版 舞台《刀剑乱舞》悲传",
   "cat": "影像",
   "price": "Blu-ray / DVD",
   "publisher": "",
   "image": "assets/img/ext/4a2a672883cd1b8d.jpg",
   "points": [
    "剧场上映版"
   ],
   "url": ""
  },
  {
   "date": "2024-05-22",
   "title": "JBB《JBB Concert 2023》",
   "cat": "CD",
   "price": "CD",
   "publisher": "",
   "image": "assets/img/ext/0498a67d461bba22.jpg",
   "points": [
    "JBB第一张现场CD"
   ],
   "url": ""
  },
  {
   "date": "2025-08-20",
   "title": "JBB《JBB Concert 2024 in Tokyo》",
   "cat": "CD",
   "price": "CD",
   "publisher": "",
   "image": "assets/img/ext/a228156cc32e56f6.jpg",
   "points": [
    "2024巡演东京场"
   ],
   "url": "",
   "event": "nat_jbb_cd25"
  },
  {
   "date": "2025-12-10",
   "title": "电影《大叔的内裤穿什么都行吧！》",
   "cat": "影像",
   "price": "Blu-ray / DVD",
   "publisher": "",
   "image": "assets/img/ext/0b5de558807bbb4b.jpg",
   "points": [
    "饰砂川圆"
   ],
   "url": ""
  },
  {
   "date": "2014-05-28",
   "title": "音乐剧《网球王子》青学vs四天宝寺",
   "cat": "影像·CD",
   "price": "DVD 8,800円+税 ＋ 原声CD",
   "publisher": "Marvelous",
   "image": "assets/img/ext/81aaca7a387d61e7.jpg",
   "points": [
    "饰千岁千里，他的出道作"
   ],
   "url": "https://www.marv.jp/titles/st/882/",
   "items": [
    {
     "t": "影像 2014.05.28",
     "img": "assets/img/ext/81aaca7a387d61e7.jpg",
     "href": "https://www.marv.jp/titles/st/882/"
    },
    {
     "t": "原声CD 2014.05.28",
     "img": "assets/img/ext/c77d10b1ac7dae04.jpg",
     "href": "assets/img/ext/c77d10b1ac7dae04.jpg"
    }
   ]
  },
  {
   "date": "2014-12-26",
   "title": "音乐剧《网球王子》全国大会 青学vs立海",
   "cat": "影像·CD",
   "price": "DVD 3枚组 ＋ 原声CD",
   "publisher": "Marvelous",
   "image": "assets/img/ext/46b48c6383ef565d.jpg",
   "points": [
    "饰千岁千里",
    "DVD发售活动的登台名单里有他"
   ],
   "url": "https://www.tennimu.com/discography/tennimu/second/mjbd-72095/",
   "items": [
    {
     "t": "影像 2014.12.26",
     "img": "assets/img/ext/46b48c6383ef565d.jpg",
     "href": "https://www.tennimu.com/discography/tennimu/second/mjbd-72095/"
    },
    {
     "t": "原声CD 2015.01.01",
     "img": "assets/img/ext/e7d6b4d7642513c1.jpg",
     "href": "assets/img/ext/e7d6b4d7642513c1.jpg"
    }
   ]
  },
  {
   "date": "2015-02-27",
   "title": "音乐剧《网球王子》Dream Live 2014",
   "cat": "影像·CD",
   "price": "DVD 2枚组 ＋ 原声CD",
   "publisher": "Marvelous",
   "image": "assets/img/ext/7cd759f7af27bd1d.jpg",
   "points": [
    "第二季毕业DL，收录后台和日替影像"
   ],
   "url": "https://www.tennimu.com/discography/tennimu/second/mjbd-72096/",
   "items": [
    {
     "t": "影像 2015.02.27",
     "img": "assets/img/ext/7cd759f7af27bd1d.jpg",
     "href": "https://www.tennimu.com/discography/tennimu/second/mjbd-72096/"
    },
    {
     "t": "原声CD 2015.03.04",
     "img": "assets/img/ext/711902391a526fba.jpg",
     "href": "assets/img/ext/711902391a526fba.jpg"
    }
   ]
  },
  {
   "date": "2015-10-26",
   "title": "音乐剧《薄樱鬼》黎明录",
   "cat": "影像·CD",
   "price": "DVD 8,800円+税 ＋ 原声CD",
   "publisher": "Marvelous",
   "image": "assets/img/ext/1a2daff5268def88.jpg",
   "points": [
    "饰原田左之助"
   ],
   "url": "https://www.marv.jp/titles/st/888/",
   "items": [
    {
     "t": "影像 2015.10.26",
     "img": "assets/img/ext/1a2daff5268def88.jpg",
     "href": "https://www.marv.jp/titles/st/888/"
    },
    {
     "t": "原声CD 2015.12.23",
     "img": "assets/img/ext/97ce1821f6ae879f.jpg",
     "href": "https://www.marv.jp/special/m-hakuoki-harada/disco.html"
    }
   ]
  },
  {
   "date": "2017-07-19",
   "title": "舞台《飙速宅男》新IH篇 起跑线",
   "cat": "影像",
   "price": "Blu-ray 9,800円+税 / DVD 8,800円+税",
   "publisher": "Marvelous",
   "image": "assets/img/ext/e7c5db548771c3e1.jpg",
   "points": [
    "饰苇木场拓斗"
   ],
   "url": "https://www.marv.jp/titles/st/9009/"
  },
  {
   "date": "2016-06-08",
   "title": "音乐剧《薄樱鬼》新选组奇谭",
   "cat": "影像",
   "price": "DVD",
   "publisher": "",
   "image": "assets/img/ext/66c9d07d9d9e4cba.jpg",
   "points": [
    "饰原田左之助"
   ],
   "url": "https://www.marv.jp/special/m-hakuoki-harada/disco.html"
  },
  {
   "date": "2016-11-30",
   "title": "《Club SLAZY -Another World-》",
   "cat": "影像·CD",
   "price": "DVD ＋ 原声CD",
   "publisher": "CLIE",
   "image": "assets/img/ext/4f0f6694de999eb3.jpg",
   "points": [
    "饰Will"
   ],
   "url": "",
   "items": [
    {
     "t": "影像 2016.11.30",
     "img": "assets/img/ext/4f0f6694de999eb3.jpg",
     "href": "assets/img/ext/4f0f6694de999eb3.jpg"
    },
    {
     "t": "原声CD 2016.11.30",
     "img": "assets/img/ext/41ffbad703b9c56a.jpg",
     "href": "assets/img/ext/41ffbad703b9c56a.jpg"
    }
   ]
  },
  {
   "date": "2017-08-23",
   "title": "音乐剧《薄樱鬼》原田左之助篇",
   "cat": "影像",
   "price": "DVD",
   "publisher": "",
   "image": "assets/img/ext/1bcd8fc17388e773.jpg",
   "points": [
    "他担纲主演的一篇，饰原田左之助"
   ],
   "url": ""
  },
  {
   "date": "2015-09-11",
   "title": "舞台版《心灵侦探八云 祈祷之柩》",
   "cat": "影像",
   "price": "DVD",
   "publisher": "",
   "image": "assets/img/ext/7cbfeee914486d3d.jpg",
   "points": [
    "2015年公演，饰织田亮"
   ],
   "url": ""
  },
  {
   "date": "2015-08-12",
   "title": "妖～AYAKASHI～ 出道单曲《憑き夜に踊れ》",
   "cat": "CD",
   "price": "CD",
   "publisher": "EXIT TUNES",
   "image": "assets/img/ext/55a66d328378ed5c.jpg",
   "points": [
    "五人妖怪偶像组合，他是成员之一",
    "作词作曲蝶々P"
   ],
   "url": "https://www.youtube.com/watch?v=orJz2nBzkAs",
   "event": "ayakashi15"
  },
  {
   "title": "1st DVD《東啓介、南へ行く。》",
   "date": "2017-01-18",
   "price": "",
   "publisher": "",
   "image": "assets/img/ext/9013fb1898e9f198.jpg",
   "points": [
    "个人第一张影像作品",
    "发售前公开了宣传PV"
   ],
   "url": "list.html?g=all#e_dvd1",
   "cat": "影像",
   "event": "e_dvd1"
  },
  {
   "title": "1st写真集《K》",
   "date": "2017-03-15",
   "price": "A4・80页",
   "publisher": "Pony Canyon",
   "image": "assets/img/ext/cceb5007ce9d2b4f.jpg",
   "points": [
    "Pony Canyon",
    "首本写真集，发售时办了见面会"
   ],
   "url": "list.html?g=all#e101",
   "cat": "写真集·杂志",
   "saleReview": {
    "checked": "2026-11-20",
    "state": "unknown",
    "source": "https://higashikeisuke.ponycanyon.co.jp/",
    "note": "官网保留旧版购买链接，未能核实当前纸质书库存。"
   },
   "items": [],
   "event": "e101"
  },
  {
   "title": "写真集《何色》",
   "date": "2021-03-10",
   "price": "",
   "publisher": "KADOKAWA",
   "image": "assets/img/ext/9a09a14f457c6c78.webp",
   "points": [
    "KADOKAWA",
    "第二本写真集"
   ],
   "url": "list.html?g=all#e102",
   "cat": "写真集·杂志",
   "saleReview": {
    "checked": "2026-11-20",
    "state": "unknown",
    "source": "",
    "note": "原资料链接未能确认当前纸质书库存。"
   },
   "items": [],
   "event": "e102"
  },
  {
   "title": "日历写真书 2021.04–2022.03",
   "date": "2021-03-02",
   "price": "",
   "publisher": "KADOKAWA",
   "image": "assets/img/ext/9f8c3cf75ccaef67.webp",
   "points": [
    "KADOKAWA"
   ],
   "url": "list.html?g=all#cal_16609471",
   "cat": "写真集·杂志",
   "saleReview": {
    "checked": "2026-11-20",
    "state": "unknown",
    "source": "",
    "note": "原资料链接未能确认当前纸质书库存。"
   },
   "items": [],
   "event": "cal_16609471"
  },
  {
   "title": "日历写真书 2023.04–2024.03",
   "date": "2023-02-27",
   "price": "3,080日元（含税）· B4",
   "publisher": "东京新闻通信社",
   "image": "assets/img/ext/0b8c6c895d353579.jpg",
   "points": [
    "东京新闻出版·TV指南"
   ],
   "url": "list.html?g=all#cal_17434046",
   "cat": "写真集·杂志",
   "saleReview": {
    "checked": "2026-11-20",
    "state": "unknown",
    "source": "https://zasshi.tv/products/24058/",
    "note": "出版社保留商品及旧活动资料，未核实当前库存；活动结束不等于商品售罄。"
   },
   "items": [],
   "event": "cal_17434046"
  },
  {
   "title": "日历写真书 2024.04–2025.03",
   "date": "2024-02-29",
   "price": "3,300日元（含税）· B4",
   "publisher": "东京新闻通信社",
   "image": "assets/img/ext/a0033242274ca94e.jpg",
   "points": [
    "东京新闻出版·TV指南"
   ],
   "url": "list.html?g=all#cal_17792666",
   "cat": "写真集·杂志",
   "saleReview": {
    "checked": "2026-11-20",
    "state": "unknown",
    "source": "https://zasshi.tv/products/35361/",
    "note": "出版社保留商品及旧活动资料，未核实当前库存；活动结束不等于商品售罄。"
   },
   "items": [],
   "event": "cal_17792666"
  },
  {
   "title": "日历写真书 2025.04–2026.03",
   "date": "2025-02-21",
   "price": "3,300日元（含税）· B4",
   "publisher": "东京新闻通信社",
   "image": "assets/img/ext/d3e2185e043ee7ea.jpg",
   "points": [
    "20代最后一本日历书"
   ],
   "url": "list.html?g=all#e103",
   "cat": "写真集·杂志",
   "saleReview": {
    "checked": "2026-11-20",
    "state": "unknown",
    "source": "https://zasshi.tv/products/49756/",
    "note": "出版社保留商品及旧活动资料，未核实当前库存；活动结束不等于商品售罄。"
   },
   "items": [],
   "event": "e103"
  },
  {
   "title": "音乐剧《薄樱鬼》HAKU-MYU LIVE 2",
   "date": "2016-12-07",
   "price": "",
   "publisher": "Marvelous",
   "image": "assets/img/ext/8adf07f5d7699e03.jpg",
   "points": [
    "2016年8月演唱会，东启介以原田左之助出演",
    "Disc1 本篇／Disc2 特典映像"
   ],
   "url": "https://www.marv.jp/special/m-hakuoki-harada/disco.html",
   "cat": "影像"
  },
  {
   "title": "十二支同盟 斗篷风外套",
   "date": "2026-09-27",
   "price": "27,500円（含税）",
   "publisher": "Premium Bandai",
   "image": "assets/img/ext/7d25d6e7eac0b31e.jpg",
   "points": [
    "照剧中十二支同盟的斗篷做的日常款，红色款对应猫（华武利），2027年1月发货",
    "魔术贴徽章可换，徽章另售（全12种，1,320円）"
   ],
   "url": "https://www.kamen-rider-official.com/news_articles/3268",
   "items": [
    {
     "t": "红色款",
     "img": "assets/img/ext/7d25d6e7eac0b31e.jpg",
     "href": "assets/img/ext/7d25d6e7eac0b31e.jpg"
    },
    {
     "t": "猫徽章（另售）",
     "img": "assets/img/ext/3db545a9b811b627.jpg",
     "href": "assets/img/ext/3db545a9b811b627.jpg"
    }
   ],
   "work": "骑士",
   "saleReview": {
    "checked": "2026-11-20",
    "state": "unknown",
    "source": "https://www.kamen-rider-official.com/news_articles/3268",
    "note": "官方商品资料可读取，但未见可确认的当前库存。"
   }
  },
  {
   "title": "猫纹样饰品（项链 · 戒指 · 耳饰）",
   "date": "2026-09-30",
   "price": "",
   "publisher": "Premium Bandai",
   "image": "assets/img/ext/3b785d60e15b25c8.jpg",
   "points": [
    "十二支系列里红色那款就是猫（华武利／Maou）",
    "项链5,500円 · 戒指13,200円 · 耳饰6,600円",
    "之后又开了两轮预约：2027年1月发货、2027年2月发货"
   ],
   "url": "https://www.kamen-rider-official.com/news_articles/3267",
   "items": [
    {
     "t": "项链",
     "img": "assets/img/ext/3b785d60e15b25c8.jpg",
     "href": "assets/img/ext/3b785d60e15b25c8.jpg"
    },
    {
     "t": "戒指",
     "img": "assets/img/ext/4795a81052c3fb92.jpg",
     "href": "assets/img/ext/4795a81052c3fb92.jpg"
    },
    {
     "t": "耳饰",
     "img": "assets/img/ext/b8f323fb33954477.jpg",
     "href": "assets/img/ext/b8f323fb33954477.jpg"
    }
   ],
   "work": "骑士",
   "saleReview": {
    "checked": "2026-11-20",
    "state": "unknown",
    "source": "https://www.kamen-rider-official.com/news_articles/3267",
    "note": "官方商品资料可读取，但未见可确认的当前库存。"
   }
  },
  {
   "title": "刀舞 十周年纪念周边",
   "date": "2026-10",
   "price": "",
   "publisher": "舞台『刀剣乱舞』官网 GOODS",
   "image": "assets/img/ext/8176a1e302ef60d0.jpg",
   "points": [
    "和陽伝公演周边分开的一套，十周年专属",
    "有他的是烫金个人生写真、刀帐生写真、橡果亚克力钥匙扣和和纸风文件夹",
    "橡果亚克力钥匙扣：烛台切在B组，800円，B组10种随机1个",
    "12/4公布再贩：12/7 12:00起官方通贩、DMM通贩再卖烫金个人生写真、橡果亚克力钥匙扣（各组）、和纸风文件夹，数量有限；12/21起Animate通贩也补卖部分商品"
   ],
   "url": "https://www.stage-toukenranbu.jp/goods/10th/",
   "items": [
    {
     "t": "烫金个人生写真",
     "img": "assets/img/ext/89fb32c3db9858de.jpg",
     "href": "assets/img/ext/89fb32c3db9858de.jpg"
    },
    {
     "t": "刀帐生写真",
     "img": "assets/img/ext/3618b76e6b348b27.jpg",
     "href": "assets/img/ext/3618b76e6b348b27.jpg"
    },
    {
     "t": "橡果亚克力钥匙扣（B组）",
     "img": "assets/img/ext/39c20e9628413299.jpg",
     "href": "assets/img/ext/39c20e9628413299.jpg"
    },
    {
     "t": "和纸风文件夹",
     "img": "assets/img/ext/caa125fb36e4866e.jpg",
     "href": "assets/img/ext/caa125fb36e4866e.jpg"
    }
   ],
   "saleReview": {
    "checked": "2026-11-20",
    "state": "unknown",
    "source": "https://www.stage-toukenranbu.jp/goods/10th/",
    "note": "官网仍保留商品目录，未核实当前通贩库存。"
   }
  },
  {
   "title": "Hero T恤 附限定Ride Exs（Maou款）",
   "date": "2026-11",
   "price": "",
   "publisher": "Premium Bandai",
   "image": "assets/img/ext/0b872567808da98c.jpg",
   "points": [
    "每件附一颗限定配色的Ride Exs",
    "骑士各一款，Maou是红色那件"
   ],
   "url": "",
   "items": [
    {
     "t": "全系列",
     "img": "assets/img/ext/f26fb2dd59dba5f4.jpg",
     "href": "assets/img/ext/f26fb2dd59dba5f4.jpg"
    },
    {
     "t": "Maou款",
     "img": "assets/img/ext/0b872567808da98c.jpg",
     "href": "assets/img/ext/0b872567808da98c.jpg"
    },
    {
     "t": "附带的Ride Exs",
     "img": "assets/img/ext/2feb25018de9885d.jpg",
     "href": "assets/img/ext/2feb25018de9885d.jpg"
    }
   ],
   "work": "骑士",
   "saleReview": {
    "checked": "2026-11-20",
    "state": "unknown",
    "source": "",
    "note": "未找到对应的官方商品销售页。"
   }
  },
  {
   "date": "2027-03-01",
   "title": "刀舞十周年 卡片软曲奇（后编）",
   "price": "一盒20个 4,400円（含税，一个220円）",
   "publisher": "Premium Bandai（キャンディオンラインショップ）",
   "image": "assets/img/ext/cookie_mitsutada.jpg",
   "points": [
    "后编35种里有烛台切光忠（东启介）；金属质感卡＋独立包装软曲奇一块",
    "只按盒卖，一盒凑不齐全套；卡约86×59mm",
    "2026/11/20 13:00开始预约，2027年3月发货"
   ],
   "url": "",
   "cat": "食玩",
   "work": "刀舞",
   "items": [
    {
     "t": "烛台切光忠",
     "img": "assets/img/ext/cookie_mitsutada.jpg",
     "href": "assets/img/ext/cookie_mitsutada.jpg"
    }
   ],
   "saleReview": {
    "checked": "2026-11-20",
    "state": "unknown",
    "source": "",
    "note": "已尝试读取官方商品页，但页面未返回可核实的库存或受注信息。"
   }
  },
  {
   "title": "刀舞十周年轨迹展「万里一空刀絵巻」会场周边",
   "date": "2026-12-01",
   "price": "",
   "publisher": "舞台『刀剣乱舞』十年の軌跡展",
   "image": "assets/img/ext/4e66d6805653e575.webp",
   "points": [
    "本展新拍的照片做的周边，以下都有烛台切光忠（东启介）",
    "亚克力立牌 1,800円、手机挂片 1,300円（各70种，可直接挑）",
    "随机徽章 500円、随机伞标 880円（各70种，按组随机，烛台切在B组）",
    "随机视觉卡 530円（70种，分A–E五组、每组14种，可以按组买，一包随机2张；烛台切在B组；东京后期1/5起才卖，12/28公开了卡面）",
    "万里一空刀绘卷 4,400円：70振全员的蛇腹式写真书",
    "只在会场卖，需要入场；一次只能结账一次，有限购",
    "万里一空刀绘卷因生产延迟，12/2起暂停销售，2027/1/5东京后期首日恢复（官方12/4公告）"
   ],
   "url": "https://stage-toukenranbu-10th-expo.jp/goods.html",
   "cat": "周边",
   "work": "刀舞",
   "items": [
    {
     "t": "亚克力立牌（烛台切在这一张里）",
     "img": "assets/img/ext/4e66d6805653e575.webp",
     "href": "assets/img/ext/4e66d6805653e575.webp"
    },
    {
     "t": "手机挂片（70种）",
     "img": "assets/img/ext/ee351033011f402a.webp",
     "href": "assets/img/ext/ee351033011f402a.webp"
    },
    {
     "t": "随机徽章（B组）",
     "img": "assets/img/ext/dd31a3cc1996b038.webp",
     "href": "assets/img/ext/dd31a3cc1996b038.webp"
    },
    {
     "t": "随机伞标（B组）",
     "img": "assets/img/ext/bd3b82f811d4ddee.webp",
     "href": "assets/img/ext/bd3b82f811d4ddee.webp"
    },
    {
     "t": "万里一空刀绘卷（蛇腹写真书）",
     "img": "assets/img/ext/7fca880a26467953.jpg",
     "href": "assets/img/ext/7fca880a26467953.jpg"
    },
    {
     "t": "随机视觉卡（B组）",
     "img": "assets/img/ext/a4218548383ff25f.png",
     "href": "assets/img/ext/a4218548383ff25f.png"
    }
   ]
  },
  {
   "title": "2.5茶屋 亚克力拼图钥匙扣（《陽伝》）",
   "date": "2026-12-11",
   "price": "500日元（含税）· 扭蛋随机",
   "publisher": "刀剣乱舞 2.5茶屋",
   "image": "assets/img/ext/chaya-puzzle-card.jpg",
   "points": [
    "2.5茶屋原创扭蛋，用《陽伝》13振刀剑男士的照片做，烛台切光忠在其中",
    "亚克力材质，约48×48mm；随机一个，不能挑，每个附一条珠链",
    "只在店内和店门口的扭蛋机卖，不走收银台；人多时可能发整理券或限购"
   ],
   "url": "https://x.com/touken_2_5chaya/status/2128776331210973441",
   "cat": "周边",
   "work": "刀舞",
   "items": [
    {
     "t": "烛台切光忠",
     "img": "assets/img/ext/chaya-puzzle-mitsutada.jpg",
     "href": "assets/img/ext/chaya-puzzle-mitsutada.jpg"
    },
    {
     "t": "全13种",
     "img": "assets/img/ext/chaya-puzzle-card.jpg",
     "href": "assets/img/ext/chaya-puzzle-card.jpg"
    },
    {
     "t": "实物照（12/11开卖当天）",
     "img": "assets/img/ext/a94af295bd642687.jpg",
     "href": "assets/img/ext/a94af295bd642687.jpg"
    }
   ]
  },
  {
   "title": "假面骑士麦斯 发带（假面骑士Maou款）",
   "date": "2026-11-29",
   "price": "2,200円（含税）",
   "publisher": "东映 ONLINE STORE",
   "image": "assets/img/ext/e9b3c6afee9f3c62.jpg",
   "points": [
    "立体脸部造型的发带，戴上就是Maou；同系列还有麦斯款",
    "假面骑士相关活动的会场商品，东映ONLINE STORE随「超英雄祭2027」周边分3次网上受理（11/29、12/6、12/13起），12月上旬～中旬发货",
    "官方注明不是「超英雄祭2027」原创周边"
   ],
   "url": "https://www.toei-onlinestore.com/shop/g/gSHF27046/",
   "cat": "周边",
   "work": "骑士",
   "items": [
    {
     "t": "Maou款",
     "img": "assets/img/ext/e9b3c6afee9f3c62.jpg",
     "href": "assets/img/ext/e9b3c6afee9f3c62.jpg"
    }
   ],
   "saleReview": {
    "checked": "2026-12-15",
    "state": "unknown",
    "source": "https://www.toei-onlinestore.com/shop/g/gSHF27046/",
    "note": "东映ONLINE STORE第3次受理到2027/1/31。"
   }
  },
  {
   "title": "超英雄祭2027 原创 飞行标签＆挂饰（假面骑士Maou款）",
   "date": "2026-11-29",
   "price": "1,000円（含税）",
   "publisher": "超英雄祭2027（东映）",
   "image": "assets/img/ext/3d63011af0aeb3ef.jpg",
   "points": [
    "「HERO愛をここに示せ。」系列，飞行标签＋挂饰，每位英雄各一款，这款是Maou",
    "超英雄祭2027原创周边，东映ONLINE STORE网上受理，12月上旬～中旬发货"
   ],
   "url": "https://www.toei-onlinestore.com/shop/g/gSHF27023/",
   "cat": "周边",
   "work": "骑士",
   "items": [
    {
     "t": "Maou款",
     "img": "assets/img/ext/3d63011af0aeb3ef.jpg",
     "href": "assets/img/ext/3d63011af0aeb3ef.jpg"
    },
    {
     "t": "细节",
     "img": "assets/img/ext/504c11fac62d5f9a.jpg",
     "href": "assets/img/ext/504c11fac62d5f9a.jpg"
    }
   ],
   "saleReview": {
    "checked": "2026-12-15",
    "state": "unknown",
    "source": "https://www.toei-onlinestore.com/shop/g/gSHF27023/",
    "note": "2026-12-15 汇总红猫周边时补录。"
   }
  },
  {
   "title": "超英雄祭2027 原创 阶梯亚克力立牌场景（含Maou）",
   "date": "2026-11-29",
   "price": "5,000円（含税）",
   "publisher": "超英雄祭2027（东映）",
   "image": "assets/img/ext/ae4adc944fce0529.jpg",
   "points": [
    "「準備はいいか。」阶梯式亚克力立牌场景，一套多位英雄，Maou在正中间",
    "超英雄祭2027原创周边，东映ONLINE STORE网上受理"
   ],
   "url": "https://www.toei-onlinestore.com/shop/g/gSHF27013/",
   "cat": "周边",
   "work": "骑士",
   "items": [
    {
     "t": "全套",
     "img": "assets/img/ext/ae4adc944fce0529.jpg",
     "href": "assets/img/ext/ae4adc944fce0529.jpg"
    },
    {
     "t": "细节",
     "img": "assets/img/ext/df850e7e788ce243.jpg",
     "href": "assets/img/ext/df850e7e788ce243.jpg"
    }
   ],
   "saleReview": {
    "checked": "2026-12-15",
    "state": "unknown",
    "source": "https://www.toei-onlinestore.com/shop/g/gSHF27013/",
    "note": "2026-12-15 汇总红猫周边时补录。"
   }
  },
  {
   "title": "超英雄祭2027 原创 55周年假面骑士大集合 贴纸套装D（含Maou）",
   "date": "2026-11-29",
   "price": "2,000円（含税）",
   "publisher": "超英雄祭2027（东映）",
   "image": "assets/img/ext/82aade6f5a9d517b.jpg",
   "points": [
    "55周年纪念的骑士异形贴纸，A～D共4套、每套12张，D套最后一张是Maou",
    "超英雄祭2027原创周边，东映ONLINE STORE网上受理"
   ],
   "url": "https://www.toei-onlinestore.com/shop/g/gSHF27038/",
   "cat": "周边",
   "work": "骑士",
   "items": [
    {
     "t": "套装D",
     "img": "assets/img/ext/82aade6f5a9d517b.jpg",
     "href": "assets/img/ext/82aade6f5a9d517b.jpg"
    }
   ],
   "saleReview": {
    "checked": "2026-12-15",
    "state": "unknown",
    "source": "https://www.toei-onlinestore.com/shop/g/gSHF27038/",
    "note": "2026-12-15 汇总红猫周边时补录。"
   }
  },
  {
   "title": "假面骑士商店 假面骑士麦斯 便当餐具系列（印有Maou）",
   "date": "2026-10-12",
   "price": "605–4,400円（含税）",
   "publisher": "假面骑士商店",
   "image": "assets/img/ext/701a87094f2e1cda.jpg",
   "points": [
    "水壶、便当盒、餐具、筷子、杯子、甜点盒、束口袋、杯袋、湿巾盒共9件，图案都是麦斯和红色的Maou",
    "水壶4,400円、便当盒1,870円、筷子套装770円、耐热杯605円、甜点盒715円、杯袋880円、湿巾盒990円"
   ],
   "url": "https://www.toei-onlinestore.com/shop/g/g5526090002/",
   "cat": "周边",
   "work": "骑士",
   "items": [
    {
     "t": "ステンレスボトル 600ml",
     "img": "assets/img/ext/0d850989183cd1b4.jpg",
     "href": "assets/img/ext/0d850989183cd1b4.jpg"
    },
    {
     "t": "便当盒 350ml",
     "img": "assets/img/ext/701a87094f2e1cda.jpg",
     "href": "assets/img/ext/701a87094f2e1cda.jpg"
    },
    {
     "t": "餐具三件套",
     "img": "assets/img/ext/d91032ab48400d88.jpg",
     "href": "assets/img/ext/d91032ab48400d88.jpg"
    },
    {
     "t": "筷子＋筷盒",
     "img": "assets/img/ext/2d4ea66821ed2828.jpg",
     "href": "assets/img/ext/2d4ea66821ed2828.jpg"
    },
    {
     "t": "耐热杯",
     "img": "assets/img/ext/6eb07cdb610cea4e.jpg",
     "href": "assets/img/ext/6eb07cdb610cea4e.jpg"
    },
    {
     "t": "甜点盒",
     "img": "assets/img/ext/d89a80d390def091.jpg",
     "href": "assets/img/ext/d89a80d390def091.jpg"
    },
    {
     "t": "便当束口袋",
     "img": "assets/img/ext/01ba91fa85f099f7.jpg",
     "href": "assets/img/ext/01ba91fa85f099f7.jpg"
    },
    {
     "t": "杯袋",
     "img": "assets/img/ext/bf520d8f30656f88.jpg",
     "href": "assets/img/ext/bf520d8f30656f88.jpg"
    },
    {
     "t": "湿巾盒套装",
     "img": "assets/img/ext/03970d5362523ee4.jpg",
     "href": "assets/img/ext/03970d5362523ee4.jpg"
    }
   ],
   "saleReview": {
    "checked": "2026-12-15",
    "state": "unknown",
    "source": "https://www.toei-onlinestore.com/shop/g/g5526090002/",
    "note": "2026-12-15 汇总红猫周边时补录。"
   }
  },
  {
   "title": "假面骑士商店「おめかしなりきりアニマルズ」毛绒（あかねこ／Maou款）",
   "date": "2026-12-26",
   "price": "",
   "publisher": "假面骑士商店",
   "image": "assets/img/ext/e201db352b917b01.jpg",
   "points": [
    "穿着骑士衣服的动物毛绒，麦斯系列6种：老鼠、红猫、兔子、老虎、狗、羊，红猫穿的是Maou的衣服",
    "《十二支十色》里也出现过；12/26起在假面骑士商店发售"
   ],
   "url": "https://x.com/KamenRiderStore/status/2116002151612686405",
   "cat": "周边",
   "work": "骑士",
   "items": [
    {
     "t": "6种",
     "img": "assets/img/ext/e201db352b917b01.jpg",
     "href": "assets/img/ext/e201db352b917b01.jpg"
    },
    {
     "t": "图2",
     "img": "assets/img/ext/dbd3bf1d0a477a94.jpg",
     "href": "assets/img/ext/dbd3bf1d0a477a94.jpg"
    }
   ],
   "saleReview": {
    "checked": "2026-12-15",
    "state": "unknown",
    "source": "https://x.com/KamenRiderStore/status/2116002151612686405",
    "note": "2026-12-15 汇总红猫周边时补录。"
   }
  },
  {
   "title": "万代 仮面ライダーチョコ 假面骑士麦斯（Maou包装）",
   "date": "2026-09-07",
   "price": "",
   "publisher": "万代 BANDAI",
   "image": "assets/img/ext/a80a02f5532fa8d8.jpg",
   "points": [
    "巧克力威化（チョコウエハース），包装有麦斯、Maou、Lido 3种，红色那盒是Maou",
    "大奖是原创手办，但手办里没有Maou",
    "他本人在IG快拍里也发过「去找找仮面ライダーチョコ，能遇到Maou吗」"
   ],
   "url": "https://x.com/momie_banban/status/2096894413775806958",
   "cat": "食玩",
   "work": "骑士",
   "items": [
    {
     "t": "3种包装",
     "img": "assets/img/ext/a80a02f5532fa8d8.jpg",
     "href": "assets/img/ext/a80a02f5532fa8d8.jpg"
    },
    {
     "t": "麦斯包装",
     "img": "assets/img/ext/8281d39f479c7979.jpg",
     "href": "assets/img/ext/8281d39f479c7979.jpg"
    },
    {
     "t": "内容物",
     "img": "assets/img/ext/229d9a801141ee44.jpg",
     "href": "assets/img/ext/229d9a801141ee44.jpg"
    }
   ],
   "saleReview": {
    "checked": "2026-12-15",
    "state": "unknown",
    "source": "https://x.com/momie_banban/status/2096894413775806958",
    "note": "2026-12-15 汇总红猫周边时补录；图片为网友实物照。"
   }
  },
  {
   "title": "假面骑士麦斯 熨烫贴布（含Maou）",
   "date": "2026-12",
   "price": "各935円（含税）",
   "publisher": "万代 BANDAI",
   "image": "assets/img/ext/7835c15e72d4f77a.jpg",
   "points": [
    "ワッペン，背面是贴纸，也能用熨斗烫在衣服、包包上",
    "A 集合款（约6cm）：麦斯在前面，后面是红色的Maou；B 两枚装（约3.2cm）：麦斯一枚、Maou一枚"
   ],
   "url": "",
   "cat": "周边",
   "work": "骑士",
   "items": [
    {
     "t": "A 集合／B 两枚装",
     "img": "assets/img/ext/7835c15e72d4f77a.jpg",
     "href": "assets/img/ext/7835c15e72d4f77a.jpg"
    },
    {
     "t": "图案",
     "img": "assets/img/ext/25aa53345db74119.jpg",
     "href": "assets/img/ext/25aa53345db74119.jpg"
    },
    {
     "t": "A 集合款",
     "img": "assets/img/ext/d2366803ea26f4b0.jpg",
     "href": "assets/img/ext/d2366803ea26f4b0.jpg"
    }
   ],
   "saleReview": {
    "checked": "2026-12-15",
    "state": "unknown",
    "source": "",
    "note": "2026-12-15 用户提供；发售日未确认，图为网店商品图。"
   }
  },
  {
   "title": "扭蛋 假面骑士系列 视觉艺术亚克力挂件（含Maou）",
   "date": "2026-09",
   "price": "300円（含税）",
   "publisher": "万代 Gashapon",
   "image": "assets/img/ext/ae8e68c14adaded6.jpg",
   "points": [
    "ビジュアルアートコレクション，亚克力挂件，全10种，3号是假面骑士Maou",
    "全部新画的插画，亚克力正反两面印刷，看起来有立体感，约4.5cm"
   ],
   "url": "https://gashapon.jp/products/detail.php?jan_code=4582770122442000",
   "cat": "周边",
   "work": "骑士",
   "items": [
    {
     "t": "Maou款",
     "img": "assets/img/ext/ae8e68c14adaded6.jpg",
     "href": "assets/img/ext/ae8e68c14adaded6.jpg"
    },
    {
     "t": "全10种",
     "img": "assets/img/ext/2584ecf1c5fbe49e.jpg",
     "href": "assets/img/ext/2584ecf1c5fbe49e.jpg"
    }
   ],
   "saleReview": {
    "checked": "2026-12-15",
    "state": "unknown",
    "source": "https://gashapon.jp/products/detail.php?jan_code=4582770122442000",
    "note": "2026-12-15 用户指出后补录；2026年9月第4周发售。"
   }
  },
  {
   "title": "2027 假面骑士麦斯＆假面骑士 挂历（有一页Maou）",
   "date": "2026-11-11",
   "price": "1,595円（含税）",
   "publisher": "东映 ONLINE STORE",
   "image": "assets/img/ext/39cce593a97b8fb2.jpg",
   "points": [
    "A2尺寸、7张的挂墙日历",
    "其中一页是Maou的红色双腿撑满画面、中间站着麦斯的构图"
   ],
   "url": "https://www.toei-onlinestore.com/shop/g/g1326090004/",
   "cat": "周边",
   "work": "骑士",
   "items": [
    {
     "t": "Maou那一页",
     "img": "assets/img/ext/39cce593a97b8fb2.jpg",
     "href": "assets/img/ext/39cce593a97b8fb2.jpg"
    },
    {
     "t": "封面",
     "img": "assets/img/ext/202448ed61855d16.jpg",
     "href": "assets/img/ext/202448ed61855d16.jpg"
    }
   ],
   "saleReview": {
    "checked": "2026-12-15",
    "state": "available",
    "source": "https://www.toei-onlinestore.com/shop/g/g1326090004/",
    "note": "东映ONLINE STORE受理到2027/1/31。"
   }
  },
  {
   "title": "仮面ライダーマイス 刮刮卡活动 第2・3回 限定卡（含Maou）",
   "date": "2026-10-17",
   "price": "免费（来店特典）",
   "publisher": "万代 玩具卖场",
   "image": "assets/img/ext/scratch-photo.jpg",
   "points": [
    "玩具卖场说暗号「マイス」就送一包「スクラッチカードダス 仮面ライダーシリーズ プロモーションカードパック」，每人每天限1包",
    "每包有1张活动限定卡和1张刮刮卡；限定卡分3回发：第2回（10/17起）是麦斯和Maou，第3回（12/5起）是集合图，中间是Maou",
    "刮出3个以上金色标志可以换「ライドエグズ1（金色版）」",
    "第二张是实物照片（左列第2回，右列第3回），后面是官方活动图"
   ],
   "url": "https://toy.bandai.co.jp/ja/topics/01_20765/",
   "cat": "周边",
   "work": "骑士",
   "items": [
    {
     "t": "第2回 限定卡（官方图）",
     "img": "assets/img/ext/scratch-card-oct.jpg",
     "href": "assets/img/ext/scratch-card-oct.jpg"
    },
    {
     "t": "第2・3回 实物",
     "img": "assets/img/ext/scratch-photo.jpg",
     "href": "assets/img/ext/scratch-photo.jpg"
    },
    {
     "t": "活动海报",
     "img": "assets/img/ext/08993a540227d66e.jpg",
     "href": "assets/img/ext/08993a540227d66e.jpg"
    },
    {
     "t": "限定卡 全3种（9月／10月／12月）",
     "img": "assets/img/ext/c004b84eae020901.png",
     "href": "assets/img/ext/c004b84eae020901.png"
    },
    {
     "t": "刮刮卡",
     "img": "assets/img/ext/ce0233ead8ec5176.jpg",
     "href": "assets/img/ext/ce0233ead8ec5176.jpg"
    },
    {
     "t": "大奖 ライドエグズ1（金色版）",
     "img": "assets/img/ext/6deef968e7d25d6a.jpeg",
     "href": "assets/img/ext/6deef968e7d25d6a.jpeg"
    }
   ],
   "saleReview": {
    "checked": "2026-12-16",
    "state": "unknown",
    "source": "https://toy.bandai.co.jp/ja/topics/01_20765/",
    "note": "2026-12-16 汇总红猫周边时补录。"
   }
  },
  {
   "title": "一番赏 仮面ライダーマイス＆仮面ライダーゼッツ（G赏海报・F赏立牌 含Maou）",
   "date": "2026-11-27",
   "price": "1回850円（含税）",
   "publisher": "BANDAI SPIRITS 一番くじ",
   "image": "assets/img/ext/6a7c77638cb02415.webp",
   "points": [
    "G赏是A4透明海报2张一套，全8种（可选）：其中一套是「麦斯＆Maou／麦斯＆Rid」，另一套麦斯集合图里也有Maou",
    "F赏亚克力立牌全8种（可选），其中一款是腰带里插着印猫纹标志的红色蛋",
    "店头在罗森、Ministop等便利店，一番くじONLINE也有卖"
   ],
   "url": "https://1kuji.com/products/rider_zeztz",
   "cat": "周边",
   "work": "骑士",
   "items": [
    {
     "t": "麦斯＆Maou／麦斯＆Rid",
     "img": "assets/img/ext/6a7c77638cb02415.webp",
     "href": "assets/img/ext/6a7c77638cb02415.webp"
    },
    {
     "t": "MYTH 集合图（有Maou）",
     "img": "assets/img/ext/0ffb40ad601d1ad0.webp",
     "href": "assets/img/ext/0ffb40ad601d1ad0.webp"
    },
    {
     "t": "F赏 亚克力立牌（猫纹红蛋）",
     "img": "assets/img/ext/ce71a56906972141.webp",
     "href": "assets/img/ext/ce71a56906972141.webp"
    }
   ],
   "saleReview": {
    "checked": "2026-12-16",
    "state": "unknown",
    "source": "https://1kuji.com/products/rider_zeztz",
    "note": "2026-12-16 汇总红猫周边时补录。"
   }
  },
  {
   "title": "庙会 人形すくい 假面骑士Maou（捞人偶）",
   "date": "2026",
   "price": "",
   "publisher": "庙会用 人形すくい（品番 DICNS51103）",
   "image": "assets/img/ext/sukui-maou.jpg",
   "points": [
    "庙会摊位「捞人偶」用的软胶小人，高约4.5cm",
    "同系列还有麦斯、Rid"
   ],
   "url": "",
   "cat": "周边",
   "work": "骑士",
   "items": [
    {
     "t": "Maou",
     "img": "assets/img/ext/sukui-maou.jpg",
     "href": "assets/img/ext/sukui-maou.jpg"
    }
   ],
   "saleReview": {
    "checked": "2026-12-16",
    "state": "unknown",
    "source": "",
    "note": "2026-12-16 汇总红猫周边时补录。"
   }
  }
 ],
 "channels": {
  "self": [
   {
    "name": "X（Twitter）",
    "handle": "@keisuke_higashi",
    "url": "https://x.com/keisuke_higashi",
    "note": "本人账号，工作告知与日常"
   },
   {
    "name": "Instagram",
    "handle": "keisuke_higashi_official",
    "url": "https://www.instagram.com/keisuke_higashi_official/",
    "note": "照片与直播"
   },
   {
    "name": "官方粉丝俱乐部",
    "handle": "waction.jp",
    "url": "https://waction.jp/higashi_keisuke/",
    "note": "会员内容请自行订阅"
   },
   {
    "name": "事务所资料页",
    "handle": "Watanabe Ent.",
    "url": "https://www.watanabepro.co.jp/mypage/10000062/",
    "note": "最新出演情报与经历"
   },
   {
    "name": "WE Goods Info（X）",
    "handle": "@we_goods_info",
    "url": "https://x.com/we_goods_info",
    "note": "事务所官方周边：生写真等预约告知"
   },
   {
    "name": "WE官方生写真（每月）",
    "handle": "7net · ワタナベ商店",
    "url": "",
    "note": "每月新作生写真套装，限期预约"
   },
   {
    "name": "We!プレ（X）",
    "handle": "@wepremium",
    "url": "https://x.com/wepremium",
    "note": "事务所会员先行票务等资讯"
   },
   {
    "name": "事务所公演日程",
    "handle": "LIVE SCHEDULE",
    "url": "https://www.watanabepro.co.jp/liveinfo/?artist_id=10000062",
    "note": "按日查看演出"
   }
  ],
  "works": [
   {
    "name": "舞台《刀剑乱舞》",
    "url": "https://stage-toukenranbu.jp/"
   },
   {
    "name": "假面骑士麦斯 · 朝日电视台",
    "url": "https://www.tv-asahi.co.jp/my-th/"
   },
   {
    "name": "麦斯演员博客（东启介）",
    "url": "https://www.tv-asahi.co.jp/my-th/castblog/0016/"
   },
   {
    "name": "超英雄祭2027 官网",
    "url": "https://www.tv-asahi.co.jp/my-th/eiyusai2027/"
   },
   {
    "name": "写真集 · 东京新闻通信社",
    "url": "https://zasshi.tv/products/62295/"
   },
   {
    "name": "《Nostalgic Cabaret》· 东宝",
    "url": "https://www.tohostage.com/nostalgic_cabaret/"
   }
  ]
 },
 "says": [
  {
   "topic": "梦想与目标",
   "zh": "问他实现梦想有什么诀窍，他说：“别有梦想。”梦想一旦实现，人就会愣住，不知道下一步干嘛。所以他只定目标，达成一个就换下一个。",
   "ja": "夢を持たないことだと思います／夢じゃなくて目標にしたほうがおもしろい",
   "date": "2017-01-18",
   "src": "模特新闻",
   "url": "https://mdpr.jp/interview/detail/1650040"
  },
  {
   "topic": "梦想与目标",
   "zh": "他本来一直打网球，受伤打不了了，朋友跟他说：“那你进演艺圈，换个方式打网球呗。”于是“演网球王子音乐剧”成了他的第一个目标。",
   "ja": "",
   "date": "2017-01-18",
   "src": "模特新闻",
   "url": "https://mdpr.jp/interview/detail/1650040"
  },
  {
   "topic": "梦想与目标",
   "zh": "21岁那年说：“30岁之前，想站上帝国剧场的舞台。”结果24岁靠《吸血鬼之舞》就站上去了，提前六年。",
   "ja": "30歳までに、帝国劇場のステージに立ちたいです",
   "date": "2017-01-18",
   "src": "模特新闻",
   "url": "https://mdpr.jp/interview/detail/1650040"
  },
  {
   "topic": "角色幕后",
   "zh": "网球他是真会打，挥拍也挺有自信。结果网王给他的千岁千里——是个左撇子（笑）。只好拿左手从头练。",
   "ja": "まさかの左利きのキャラで（笑）",
   "date": "2017-01-18",
   "src": "模特新闻",
   "url": "https://mdpr.jp/interview/detail/1650040"
  },
  {
   "topic": "角色幕后",
   "zh": "听说动画里苇木场拓斗是宫野真守配的，他当场就嗨了。",
   "ja": "テンションが上がりました！",
   "date": "2017-01-18",
   "src": "模特新闻",
   "url": "https://mdpr.jp/interview/detail/1650040"
  },
  {
   "topic": "私下小事",
   "zh": "书道六段。第一张DVD封面上的标题字，就是他自己写的。",
   "ja": "書道6段なんです",
   "date": "2017-01-18",
   "src": "模特新闻",
   "url": "https://mdpr.jp/interview/detail/1650040"
  },
  {
   "topic": "私下小事",
   "zh": "高中修学旅行二月去的冲绳，又冷又阴，海都没下成。所以第一张DVD他自己挑了冲绳，算是把当年的遗憾补上了。",
   "ja": "海にも入れませんでした",
   "date": "2017-01-18",
   "src": "模特新闻",
   "url": "https://mdpr.jp/interview/detail/1650040"
  },
  {
   "topic": "恋爱观",
   "zh": "喜欢什么样的人？“能开开心心跟着我节奏走的人。”他说自己挺随性的，想到什么做什么。",
   "ja": "僕のペースに楽しんでついてきてくれる人",
   "date": "2017-01-18",
   "src": "模特新闻",
   "url": "https://mdpr.jp/interview/detail/1650040"
  },
  {
   "topic": "恋爱观",
   "zh": "“我啊，看声音。”自称声控。长得很可爱、一开口声音却很低的那种反差，他也很吃。",
   "ja": "僕は、声です",
   "date": "2018-05-26",
   "src": "周刊女性PRIME",
   "url": "https://www.jprime.jp/articles/-/12438?page=4"
  },
  {
   "topic": "恋爱观",
   "zh": "理想的相处是：休息日两个人在家各忙各的，却会在同一个瞬间一起笑出来。",
   "ja": "同じタイミングで笑えるみたいな関係",
   "date": "2018-05-26",
   "src": "周刊女性PRIME",
   "url": "https://www.jprime.jp/articles/-/12438?page=4"
  },
  {
   "topic": "私下小事",
   "zh": "去柳下大哥家就跟回自己家一样：大哥在做饭，他啥也不帮，开着电视自己瘫着（笑）。",
   "ja": "勝手にくつろいでます（笑）",
   "date": "2018-05-26",
   "src": "周刊女性PRIME",
   "url": "https://www.jprime.jp/articles/-/12438"
  },
  {
   "topic": "私下小事",
   "zh": "跟人一熟就会一下子贴上去，人家再忙他也要问一句“一起吃个饭？”。他自己也承认，距离拉得太快了（笑）。",
   "ja": "すごく距離を詰めちゃうほうなので（笑）",
   "date": "2018-05-26",
   "src": "周刊女性PRIME",
   "url": "https://www.jprime.jp/articles/-/12438?page=6"
  },
  {
   "topic": "私下小事",
   "zh": "化妆间必备美颜滚轮，但他是拿来滚脖子和头的，唱完歌松松肌肉。经常被人吐槽：“你是不是用错地方了？”",
   "ja": "「用途間違えてない？」って言われる",
   "date": "2018-05-26",
   "src": "周刊女性PRIME",
   "url": "https://www.jprime.jp/articles/-/12438?page=6"
  },
  {
   "topic": "舞台趣事",
   "zh": "《BOY BAND》里一个人演十三个角色。排练时怎么都找不到感觉，被导演点了，躲进厕所哭过（笑）。正式演出时演摄影师，上了台才发现相机忘带了，只能硬着头皮现场圆过去。",
   "ja": "トイレで泣きましたし（笑）",
   "date": "2018-05-26",
   "src": "周刊女性PRIME",
   "url": "https://www.jprime.jp/articles/-/12438?page=6"
  },
  {
   "topic": "身高烦恼",
   "zh": "个子太高，普通直筒裤穿起来轮廓怎么都不对，所以干脆一直穿紧身裤，让腿型清楚一点。",
   "ja": "スキニーを履くようにしています",
   "date": "2019-01-16",
   "src": "FAST",
   "url": "https://fast-tokyo.com/keisuke-higashi-special-contents/"
  },
  {
   "topic": "私下小事",
   "zh": "包是他穿搭里少不了的东西，托特包、斜挎包什么的，买了一堆。",
   "ja": "トートバッグやショルダーバックなど色々",
   "date": "2019-01-16",
   "src": "FAST",
   "url": "https://fast-tokyo.com/keisuke-higashi-special-contents/"
  },
  {
   "topic": "身高烦恼",
   "zh": "日历封面封底他怎么都缩着？因为个子高，一拍照就有种“我必须缩起来才进得了镜头”的使命感（笑）。",
   "ja": "縮こまらないといけないという使命感にかられて…（笑）",
   "date": "2025-02-22",
   "src": "WEBザテレビジョン",
   "url": "https://thetv.jp/news/detail/1247697/"
  },
  {
   "topic": "私下小事",
   "zh": "喜欢老车、老摩托。摩托驾照还没有，要是有了，想骑去箱根、热海，一路走一路拍。",
   "ja": "僕も昔の車が好きなので",
   "date": "2025-02-22",
   "src": "WEBザテレビジョン",
   "url": "https://thetv.jp/news/detail/1247697/"
  },
  {
   "topic": "梦想与目标",
   "zh": "快30了，前辈们都吓他“到了30代就动不了了”。他说要是过几年真的“动不了了……”可就麻烦了，所以现在就开始注意身体。",
   "ja": "「本当に動けなくなっちゃった…」となると困るので",
   "date": "2025-02-22",
   "src": "WEBザテレビジョン",
   "url": "https://thetv.jp/news/detail/1247697/"
  },
  {
   "topic": "角色幕后",
   "zh": "小时候看假面骑士，看得最多的是空我，龙骑、555、剑也都追过。",
   "ja": "『仮面ライダークウガ』をよく見ていました",
   "date": "2026-09-02",
   "src": "animate times",
   "url": "https://www.animatetimes.com/news/details.php?id=1788235894"
  },
  {
   "topic": "角色幕后",
   "zh": "他觉得Maou强到根本不用多余的动作。打起来要带点坏心眼，像猫逮到虫子拿来玩那样，不是单纯把人揍趴下就完事。",
   "ja": "猫が虫を捕まえて遊ぶくらいのイタズラ心",
   "date": "2026-09-02",
   "src": "animate times",
   "url": "https://www.animatetimes.com/news/details.php?id=1788235894"
  },
  {
   "topic": "角色幕后",
   "zh": "演马狼照英时，他想的是那种眼神——“倒也不是美杜莎啦”，但要让人看一眼就定住。",
   "ja": "メデューサじゃないですけど",
   "date": "2026-08-07",
   "src": "animate times",
   "url": "https://www.animatetimes.com/news/details.php?id=1785993354"
  },
  {
   "topic": "角色幕后",
   "zh": "马狼的口头禅“へたくそ（菜鸡）”，他试了好多种不同的说法。",
   "ja": "「へたくそ」はいろんな言い方しました",
   "date": "2026-08-07",
   "src": "animate times",
   "url": "https://www.animatetimes.com/news/details.php?id=1785993354"
  },
  {
   "topic": "角色幕后",
   "zh": "足球完全零基础，为了《蓝色监狱》练了差不多一年半，高桥文哉还陪他加练。",
   "ja": "約1年半のサッカー練習",
   "date": "2026-08-07",
   "src": "animate times",
   "url": "https://www.animatetimes.com/news/details.php?id=1785993354"
  },
  {
   "topic": "身高烦恼",
   "zh": "拍《武士マック》时跟演寿惠的佐藤真弓对戏，他自己先吐槽：“我们俩身高差超级大（笑）。”",
   "ja": "僕と、ものすごく身長差があります（笑）",
   "date": "2022-05-24",
   "src": "マイナビニュース",
   "url": "https://news.mynavi.jp/article/20220524-2349986/"
  },
  {
   "topic": "角色幕后",
   "zh": "以前常看电视剧版《电车男》，这次拍《武士マック》能跟剧里的主角伊藤淳史对戏，他觉得机会很难得。",
   "ja": "『電車男』をよく見ていたので",
   "date": "2022-05-24",
   "src": "マイナビニュース",
   "url": "https://news.mynavi.jp/article/20220524-2349986/"
  },
  {
   "topic": "私下小事",
   "zh": "他自己也玩游戏，所以接到《Chaser Game》很开心，能看看做游戏的人是什么样。原作漫画一口气就看完了。",
   "ja": "原作を一気に読んでしまいました",
   "date": "2022-08-23",
   "src": "东京电视台官网",
   "url": "https://www.tv-tokyo.co.jp/chasergame/cast/"
  },
  {
   "topic": "私下小事",
   "zh": "“とんちゃん”是怎么来的：学校老师跟他说“東”也能读成“とん”，后来老师就一直这么叫他。",
   "ja": "学校の先生が「東」を「とん」と読むと教えてくれて",
   "date": "2024-06-21",
   "src": "ワタナベエンターテインメント官方X",
   "url": "https://x.com/WatanabeEnt/status/1804065936887943392"
  },
  {
   "topic": "私下小事",
   "zh": "2024年日历有什么看点？他卖了个关子：有一张会让你想“咦，这个站姿该不会是……？”",
   "ja": "「あれ、その立ち方はもしかして？」となるものがある",
   "date": "2024-01-12",
   "src": "TVガイドWeb",
   "url": "https://www.tvguide.or.jp/news/news-2659764/"
  },
  {
   "date": "2016-06-17",
   "src": "ライブドアニュース",
   "url": "https://news.livedoor.com/article/detail/11636628/",
   "topic": "梦想与目标",
   "zh": "本来一直想当网球教练，初中到高中都在打网球。高一快结束时受了伤，养伤那阵子在家看电视剧，才对演戏有了兴趣。",
   "ja": "ずっとテニスのインストラクターになりたくて"
  },
  {
   "date": "2016-06-17",
   "src": "ライブドアニュース",
   "url": "https://news.livedoor.com/article/detail/11636628/",
   "topic": "私下小事",
   "zh": "以前特别怕出风头，压根没想过上电视、上杂志。结果高中同学说“早就觉得你会进演艺圈”。他的结论是：好像，也不讨厌（笑）。",
   "ja": "結果、嫌いじゃなかった（笑）"
  },
  {
   "date": "2016-06-17",
   "src": "ライブドアニュース",
   "url": "https://news.livedoor.com/article/detail/11636628/",
   "topic": "角色幕后",
   "zh": "演苇木场拓斗时，他一直在想这人为什么驼背：性子温柔、什么都迁就别人、胆子又有点小，就这么一点点把自己缩起来了。",
   "ja": "なんで猫背なんだろうな？と"
  },
  {
   "date": "2016-06-17",
   "src": "ライブドアニュース",
   "url": "https://news.livedoor.com/article/detail/11636628/",
   "topic": "私下小事",
   "zh": "书桌旁边就放着书法工具，在家闲下来就写两笔。写完整个人都清爽了。",
   "ja": "書いたらスッキリします"
  },
  {
   "date": "2016-06-17",
   "src": "ライブドアニュース",
   "url": "https://news.livedoor.com/article/detail/11636628/",
   "topic": "私下小事",
   "zh": "超喜欢动画《穿越时空的少女》，到现在有空还会翻出来看。钢琴拿手曲就是片里奥华子的《変わらないもの》，能边弹边唱。",
   "ja": "いまでも暇があったら見るくらい"
  },
  {
   "topic": "私下小事",
   "zh": "受哥哥影响，学生时代考前复习都开着《SCHOOL OF LOCK!》和《All Night Nippon》。",
   "ja": "受験勉強とかテスト勉強をしていました",
   "date": "2018-10-10",
   "src": "ステージナタリー",
   "url": "https://natalie.mu/stage/news/303161"
  },
  {
   "topic": "角色幕后",
   "zh": "没踢过足球，为了演马狼练了一年多。教练说球不离脚是捷径，他就在家里从客厅一路带球走到厕所。",
   "ja": "リビングからトイレに行くまでボールを触りながら",
   "date": "2026-08-07",
   "src": "Astage",
   "url": "https://www.astage-ent.com/cinema/bluelock-15.html"
  },
  {
   "topic": "角色幕后",
   "zh": "导演反复叮嘱别演成小混混：真正的老大什么都不用做，靠站姿和气场就够了。",
   "ja": "ボスこそ何もしない",
   "date": "2026-08-07",
   "src": "Astage",
   "url": "https://www.astage-ent.com/cinema/bluelock-15.html"
  },
  {
   "topic": "梦想与目标",
   "zh": "作为演员绝不让步的东西是唱歌。现在每个月还去上一两次课，一直在琢磨怎么让声音再“觉醒”一次。",
   "ja": "歌です",
   "date": "2026-08-07",
   "src": "Astage",
   "url": "https://www.astage-ent.com/cinema/bluelock-15.html"
  },
  {
   "topic": "角色与表演",
   "zh": "华武利不只是个首领，会露出像恶作剧小孩一样的表情；和大家意外地打成一片，又会突然变冷淡，这种落差演起来很开心。",
   "ja": "ただのリーダーではなくて、すごくイタズラっ子のような表情を見せるんです。",
   "date": "2026-09-02",
   "src": "animate times",
   "url": "https://www.animatetimes.com/news/details.php?id=1788235894"
  },
  {
   "topic": "角色与表演",
   "zh": "导演给马狼的要求是“不要变成小混混”。混混反而像小喽啰，真正的老大什么都不用做，靠气场、站姿和存在感。",
   "ja": "ボスこそ何もしない。雰囲気で、立ち方で、存在感で見せるもの",
   "date": "2026-08-07",
   "src": "Astage",
   "url": "https://www.astage-ent.com/cinema/bluelock-15.html"
  },
  {
   "topic": "唱歌",
   "zh": "问他作为演员绝不让步的“エゴ”是什么，他说是唱歌。现在每个月还去上一两次声乐课，一直在找怎么让自己的声音“觉醒”。",
   "ja": "歌です。",
   "date": "2026-08-07",
   "src": "Astage",
   "url": "https://www.astage-ent.com/cinema/bluelock-15.html"
  },
  {
   "topic": "身高",
   "zh": "出道时身高是他的心结，现在反而觉得：能自然地站着就吸引人，是一件了不起的事。",
   "ja": "素で立っていて魅せられることは凄いことなんだと実感した",
   "date": "2026-09-04",
   "src": "体育日本",
   "url": "https://www.sponichi.co.jp/entertainment/news/2026/09/04/articles/20260904s00041000036000c.html"
  },
  {
   "topic": "角色与表演",
   "zh": "连着演强者，常被说光站着就有压迫感。他说接下来想做到的，反而是能把这股压迫感收起来。",
   "ja": "逆に圧を出せないようにできたら、いいですよね",
   "date": "2026-09-04",
   "src": "体育日本",
   "url": "https://www.sponichi.co.jp/entertainment/news/2026/09/04/articles/20260904s00041000036000c.html"
  },
  {
   "topic": "华武利",
   "zh": "华武利的魅力是压倒性的强大，但他又不是一味的BOSS样，有点俏皮，那份可爱也是他的魅力。",
   "ja": "ちょっとお茶目な部分もあって",
   "date": "2026-09-01",
   "src": "Talent Databank",
   "url": "https://www.talent-databank.co.jp/special/interview/56797/"
  },
  {
   "topic": "共演者",
   "zh": "说安宅波飒很会跟人拉近距离，其实却容易紧张，在镜头前手忙脚乱的样子很可爱。",
   "ja": "意外と緊張しい",
   "date": "2026-09-01",
   "src": "Talent Databank",
   "url": "https://www.talent-databank.co.jp/special/interview/56797/"
  },
  {
   "topic": "摄影",
   "zh": "说自己开始拍照以后，被拍的时候也不一样了：更能抓住摄影师的视线，这对演戏也有帮助。",
   "ja": "自分で撮るようになってからは、撮られるときの意識も変わりました",
   "date": "2019-02-19",
   "src": "livedoor新闻",
   "url": "https://news.livedoor.com/article/detail/16039554/"
  },
  {
   "topic": "梦想与目标",
   "zh": "2017年和纳谷健对谈时说，先要在舞台上站稳，“30岁之前站上帝国剧场”是眼下的目标。",
   "ja": "30歳までに帝国劇場に立つっていうのが今の目標かな",
   "date": "2017-06-01",
   "src": "townwork",
   "url": "https://townwork.net/magazine/serial/c_bokura/40240/"
  },
  {
   "topic": "演员这一行",
   "zh": "对想入行的学生说，这一行能被看不见的东西填满内心，也去填满别人，会遇到一辈子的朋友、师父，像第二个父母一样的人，是“给予爱、也被给予爱的美好世界”。",
   "ja": "愛を与え、そして与えてもらいという素敵な世界です",
   "date": "2023-08-19",
   "src": "Watanabe Education",
   "url": "https://www.we-school.net/2023/09/04/watakofes2023-talkshow/"
  }
 ],
 "anniversaries": [
  {
   "md": "07-14",
   "year": 1995,
   "kind": "birthday",
   "title": "生日",
   "text": "1995年7月14日出生于东京都。",
   "head": "今天是东启介的{n}岁生日"
  },
  {
   "md": "12-19",
   "year": 2013,
   "kind": "anniv",
   "title": "出道纪念日",
   "text": "2013年12月19日，音乐剧《网球王子》第二季《青学vs四天宝寺》首演，他以四天宝寺的千岁千里一角第一次站上舞台。",
   "event": "e1",
   "head": "今天是东启介出道{n}周年"
  },
  {
   "md": "05-03",
   "year": 2016,
   "kind": "anniv",
   "title": "初演烛台切光忠纪念日",
   "text": "2016年5月3日，舞台《刀剑乱舞》虚传 燃烧的本能寺首演，第一次以烛台切光忠的身份登台。",
   "event": "e11",
   "head": "今天是他第一次演烛台切光忠{n}周年"
  }
 ]
};
