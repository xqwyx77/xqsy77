/* ============================================================
   小七游戏 · 集合站脚本
   所有内容由下方 GAMES 数组驱动：新增游戏 = 数组里追加一条
   ============================================================ */
(function () {
  'use strict';

  var GAMES = [
    {
      id: 'quanli',
      index: '01',
      name: '权力之望',
      short: '权力之望',
      latin: 'LORDNINE',
      accent: '#C8A24B',
      genre: '无固定职业 · 魔幻 MMO',
      tags: ['无固定职业', '九武器切换', '魔幻大世界', '预约中'],
      hook: '九种武器自由切换，54 种能力自由搭配，第十位领主等你来。',
      cardHook: '无固定职业成长，九武器随心切换，中世纪奇幻大世界预约开启。',
      hero: { src: 'assets/img/quanli-hero.webp', alt: '《权力之望》主视觉：黑旗龙骑士与晨曦城堡大军列阵，权力之望 LORDNINE，无固定职业魔幻 MMO 预约开启' },
      card: { src: 'assets/img/quanli-card.webp', alt: '《权力之望》三主角海报：剑士、弓手与女法师立于雪山城堡前，九种武器自由切换、54 种能力自由搭配、60+ 战斗流派' },
      icon: 'assets/img/quanli-icon.webp',
      desc: '无固定职业的魔幻大世界：九种武器随心切换，54 种能力自由搭配，60+ 战斗流派任你组合。城堡、山脉与巨龙的中世纪奇幻版图上，剑士、弓手、法师只是起点，第十位领主的位置留给你。目前预约开启，开服时间与下载入口以客服通知为准。',
      feats: [
        ['无固定职业', '九种武器随心切换，能力流派自由组合，不用被一个职业绑死，想怎么玩就怎么玩。'],
        ['60+ 战斗流派', '54 种能力自由搭配，近战、远程、法术各有打法，一套技能玩出多种节奏。'],
        ['魔幻大世界', '城堡、山脉、巨龙与军团，中世纪奇幻版图逐步展开，世界首领与领地争斗等你加入。'],
        ['预约福利', '史诗坐骑、传说装备、限时福利与专属称号待领，预约成功后开服第一时间通知。']
      ],
      gallery: [
        { src: 'assets/img/quanli-g1.webp', alt: '《权力之望》夕阳河谷城堡海报：四名角色沿石阶望向城堡与河谷，九武器自由切换 · 60+ 战斗流派 · 第十位领主等你来', cap: '领主集结 · 河谷城堡' },
        { src: 'assets/img/quanli-g2.webp', alt: '《权力之望》双剑徽章方形海报：黑金盾徽与交叉利剑，预约开启 · 福利待领', cap: '预约开启 · 福利待领' },
        { src: 'assets/img/quanli-g3.webp', alt: '《权力之望》竖版海报：紫披风女剑士持剑立于月下城堡前，无固定职业成长 · 九种武器随心切换 · 中世纪奇幻大世界', cap: '月下女剑士 · 竖版海报' },
        { src: 'assets/img/quanli-g4.webp', alt: '《权力之望》方形标题海报：蓝甲与红袍两名角色，LN 權力之望标识', cap: 'LN · 权力之望' }
      ],
      video: {
        segments: [
          { label: '预告片一 · 军团列阵', poster: 'assets/img/quanli-v1.webp', src: 'assets/video/quanli-demo-1.mp4' },
          { label: '预告片二 · 女法师登场', poster: 'assets/img/quanli-v2.webp', src: 'assets/video/quanli-demo-2.mp4' }
        ],
        len: '两段预告 · 约 1 分 49 秒',
        note: '《权力之望》预约宣传片两段，已压缩为 720p，取自官方宣传素材。'
      },
      reserve: true,
      reserveQr: 'assets/img/kefu-qr.webp',
      reserveQrFallback: 'assets/img/kefu-qr-720.jpg',
      dlStatus: '预约中 · 待上线',
      downloads: [],
      dlNote: '游戏尚未上线，暂不提供下载；点击「立即预约」扫码添加客服，登记预约并接收开服通知。'
    },
    {
      id: 'er2',
      index: '02',
      name: '贰点零江湖群攻版',
      short: '贰点零江湖',
      latin: 'ER DIAN LING',
      accent: '#C8532F',
      genre: 'Q版武侠 · 群攻 MMORPG',
      tags: ['全职业群攻', '五大门派', '自由交易', '公测中'],
      hook: '一刀清屏，全屏混战。五大门派并肩闯江湖。',
      cardHook: '刀客、剑客、枪客、弓手、医生，五个门派一起下场群刷。',
      hero: { src: 'assets/img/er2-hero.webp', alt: '《贰点零江湖群攻版》主视觉：红发枪客持枪立于江湖山水之间，金色标题写贰点零江湖 群攻版，标语一刀清屏 全屏混战' },
      card: { src: 'assets/img/er2-card.webp', alt: '《贰点零江湖群攻版》职业横幅：五大门派 Q 版立绘并肩而立，金色标题写五大门派 并肩闯江湖' },
      icon: 'assets/img/er2-icon.webp',
      desc: 'Q 版武侠向的群攻 MMORPG：刀客、剑客、枪客、弓手、医生五大门派并肩闯江湖，全职业群攻一刀清屏、全屏混战，刷怪不再一个一个点。押镖跑商、摆摊自由交易，打出来的东西能卖能换；经验副本、BOSS 竞赛、正邪之战与门派团战轮着开，灵宠伴战、翅膀幻武披风与挂机养成一路跟上。2026 年 12 月 22 日 10:00 公测（删档），12 月 27 日 10:00 正式开服。',
      feats: [
        ['全职业群攻', '五个职业全部带群攻，一刀清屏、全屏混战，清小怪、抢 BOSS 都是满屏数字。'],
        ['五大门派', '刀客高血高防稳居前排，剑客身法灵动剑出如风，枪客雷霆突刺爆发当先，弓手远程狙杀百步穿杨，医生悬壶济世团队后盾。'],
        ['自由交易', '押镖跑商、摆摊自由交易，打出来的装备材料能直接卖，以游养游。'],
        ['挂机养成', '经验副本、BOSS 竞赛、正邪之战、门派团战轮着开；灵宠伴战、翅膀幻武披风与挂机养成一路跟上，通勤也能挂。']
      ],
      gallery: [
        { src: 'assets/img/er2-g1.webp', alt: '《贰点零江湖群攻版》五职群像：湖畔剑客与刀客对拼、弓手远程压阵，群战背景，标语句群攻开战 秒刷全屏', cap: '五大门派 · 并肩闯江湖' },
        { src: 'assets/img/er2-g2.webp', alt: '《贰点零江湖群攻版》门派团战实拍：正邪两派混战于城门前，满屏群攻特效', cap: '正邪争锋 · 门派团战' },
        { src: 'assets/img/er2-g3.webp', alt: '《贰点零江湖群攻版》实机截图：Q版角色在怀旧地图群刷小怪，任务追踪与右下功能栏齐全', cap: '怀旧地图 · 群怪狂刷' },
        { src: 'assets/img/er2-g4.webp', alt: '《贰点零江湖群攻版》方形主视觉：红发枪客持枪特写，标语组队围杀 全域压制', cap: '红发枪客 · 组队围杀' }
      ],
      video: {
        segments: [
          { label: '实机 · 全屏群攻', poster: 'assets/img/er2-v1.webp', src: 'assets/video/er2-demo-1.mp4' }
        ],
        len: '约 2 分 35 秒',
        note: '《贰点零江湖群攻版》实机录屏一段，已压缩为 1280 宽，取自游戏战斗画面。'
      },
      reserve: true,
      reserveQr: 'assets/img/kefu-qr.webp',
      reserveQrFallback: 'assets/img/kefu-qr-720.jpg',
      qrCaption: '微信扫码 · 加客服领专属礼包码',
      reserveTip: '微信扫码添加小七客服，报游戏名领《贰点零江湖群攻版》专属礼包码；12·27 开服当天的下载入口与活动细则也通过客服通知。',
      reserveLabel: '加客服领码',
      dlStatus: '公测中 · 12·27 开服',
      downloads: [],
      dlNote: '12 月 22 日 10:00 公测删档，12 月 27 日 10:00 正式开服；本站不代发安装包，加客服报游戏名领专属礼包码，开服入口由客服通知。'
    },
    {
      id: 'eternal',
      index: '03',
      name: '代号永恒',
      short: '代号永恒',
      latin: 'THE ETERNAL',
      accent: '#8F9BF5',
      genre: '横版动作 · Q版 MMO',
      tags: ['三人同行', '横版动作', '五阶转职', '预约中'],
      hook: '三人同行闯浮空大陆，赴一场青春之约。',
      cardHook: '三人同行的横版动作副本，从基础转职一路练到觉醒。',
      hero: { src: 'assets/img/eternal-hero.webp', alt: '《代号永恒》主视觉：星夜之下的浮空城堡与瀑布，代号永恒 THE ETERNAL，星夜之下 · 永恒相约，预约开启' },
      card: { src: 'assets/img/eternal-card.webp', alt: '《代号永恒》主推海报：红发女剑士逆光而立，浮空城与漫天花瓣，代号永恒 THE ETERNAL 赴一场青春之约' },
      icon: 'assets/img/eternal-icon.webp',
      desc: '浮空大陆的青春冒险：三人同行的横版动作副本，从基础转职一路 1 转、2 转、3 转到觉醒，剑、弓、法杖各有流派；封印珠解锁 S2/S3/S4 形象，天狼、机娘、龙骑随心换。赛尔丁大陆从试炼森林一路打到戈尔戈斯洞窟，活动副本与追逐通行证持续推进。目前预约开启，开服时间与下载入口以客服通知为准。',
      feats: [
        ['三人同行', '组队下本的横版动作副本，三人配合推进，一个人也能刷，人多才是原汁原味。'],
        ['五阶转职', '基础转职之后还有 1 转、2 转、3 转与觉醒，一条线练下去，武器与技能跟着换代。'],
        ['封印珠形象', '封印珠解锁 S2/S3/S4 形象，天狼、机娘、龙骑随心换，造型和战力一起长。'],
        ['副本与通行证', '从噩梦剧团到次元追击者，活动副本轮着开；追逐通行证与新英雄签到奖励持续推进。']
      ],
      gallery: [
        {
          src: 'assets/img/eternal-g1.webp',
          alt: '《代号永恒》三人小队海报：红发女剑士、紫发剑客与红发少年立于浮空大陆崖边，代号永恒 THE ETERNAL 三人同行 冒险启程',
          cap: '三人同行 · 冒险启程'
        },
        {
          src: 'assets/img/eternal-g2.webp',
          alt: '《代号永恒》世界观海报：云海之上的白色城堡与长桥瀑布，三名冒险者远眺，代号永恒 THE ETERNAL 浮空大陆的青春冒险',
          cap: '浮空大陆 · 世界观'
        },
        {
          src: 'assets/img/eternal-g3.webp',
          alt: '《代号永恒》角色选择界面实拍：爱利西思基础转职与 1 转、2 转、3 转、觉醒分支，右侧 MP、AP 与多功能角色列表',
          cap: '角色选择 · 五阶转职'
        },
        {
          src: 'assets/img/eternal-g4.webp',
          alt: '《代号永恒》赛尔丁大陆副本地图实拍：试炼森林、试炼塔、赛尔丁城堡、嘉莉海滩、半兽人寺院、戈尔戈斯洞窟路线',
          cap: '赛尔丁大陆 · 副本路线'
        }
      ],
      video: {
        segments: [
          { label: '实机 · 试炼塔战斗', poster: 'assets/img/eternal-v1.webp', src: 'assets/video/eternal-demo-1.mp4' }
        ],
        len: '一段实机 · 约 1 分 54 秒',
        note: '《代号永恒》实机演示一段，已压缩为 720p，取自游戏战斗画面。'
      },
      reserve: true,
      reserveQr: 'assets/img/kefu-qr.webp',
      reserveQrFallback: 'assets/img/kefu-qr-720.jpg',
      dlStatus: '预约中 · 待上线',
      downloads: [],
      dlNote: '游戏尚未上线，暂不提供下载；点击「立即预约」扫码添加客服，登记预约并接收开服通知。'
    },
    {
      id: 'luna',
      index: '04',
      name: '露娜2：拾光之约',
      short: '露娜2',
      latin: 'LUNA 2',
      accent: '#5BA8E8',
      genre: 'Q版卡通 · MMORPG',
      tags: ['Q版治愈', '自由转职', '社交冒险', '正版续作'],
      hook: '月光落回艾里温，这一次，我们再拾一次光。',
      cardHook: '战士、刺客、法师三系自由转，一个角色玩出三种江湖。',
      hero: { src: 'assets/img/luna-hero.webp', alt: '《露娜2：拾光之约》主视觉：粉翼橘猫伫立湖畔草地，城堡风车与弯月相映，月光归航·冒险重燃' },
      card: { src: 'assets/img/luna-card.webp', alt: '《露娜2：拾光之约》冒险家大集结海报：五位主角与启程礼包面板' },
      icon: 'assets/img/luna-icon.webp',
      desc: '当年那款 Q 版卡通 MMORPG 回来了。战士前排硬刚、刺客匕首背刺、法师元素群攻，三系分支自由转；家族、组队、亲密配对一步到位，老朋友圈子还在原地等你。正版授权不魔改，童话城堡骑宠穿搭，一口回到十几年前的夏天。',
      feats: [
        ['自由转职', '战士、刺客、法师三系多分支，战士能转坦克、法师能转奶妈，一个号玩出三种职业体验。'],
        ['社交满格', '家族、组队、亲密配对样样齐全，当年一起蹲村口的朋友，这一次再喊一次就上线。'],
        ['原汁原味', '正版授权深耕，数值不魔改、活动不堆氪，老玩家进游戏不用重新学一遍。'],
        ['Q 萌画风', '治愈系童话城堡、骑宠穿搭随便搭，红发剑士、白发刺客、绿弓手各有各的萌点。']
      ],
      gallery: [
        { src: 'assets/img/luna-n1.webp', alt: '红车驶过黄昏小镇石板路，白发翼女孩坐在车里挥手，标题治愈萌系冒险·轻松启程', cap: '治愈萌系 · 轻松启程' },
        { src: 'assets/img/luna-n2.webp', alt: '粉翼橘猫伫立湖畔草地，城堡风车与弯月相映，标题月光归航·冒险重燃', cap: '月光归航 · 冒险重燃' },
        { src: 'assets/img/luna-n3.webp', alt: '法师立于宝石合成盘前，九宫格材料环绕城镇水岸，标题材料怎么用·先看合成', cap: '材料合成 · 避坑提示' },
        { src: 'assets/img/luna-n4.webp', alt: '紫发粉翼精灵站在草坪图纸桌旁，白绒宠物与绿芽精相伴，标题图纸宠物都安排', cap: '图纸宠物 · 一并安排' },
        { src: 'assets/img/luna-n5.webp', alt: '粉发恶魔少女持法杖立于锻造台旁，白胖宠物与绿芽精随行，标题图纸打造·宠物相伴', cap: '图纸打造 · 宠物相伴' }
      ],
      promos: ['公测定档 · 12 月 10 日', '预约开启 · 享多重福利', '冒险家启程 · 登录领好礼'],
      dlStatus: 'PC 客户端 · 直达',
      downloads: [
        { platform: 'PC 客户端', label: '下载 PC 端安装包（约 82.5 MB）', url: 'https://sdkn-ldy.zhangyu39.com/index/downGamePc?app=44818', primary: true }
      ],
      dlNote: '链接为 PC 客户端安装包，Windows 系统下载后按提示安装；安卓与 iOS 入口开放后本站会在此补齐。'
    },
    {
      id: 'elf',
      index: '05',
      name: '精灵永恒',
      short: '精灵永恒',
      latin: 'JINGLING YONGHENG',
      accent: '#9C7BD8',
      genre: '西方魔幻 · MMORPG',
      tags: ['西方魔幻', 'MMORPG', '组队副本'],
      hook: '老味道的西方魔幻。组队进本，特化靠手打。',
      cardHook: '圣物、时装、坐骑，一样都得自己攒。',
      hero: { src: 'assets/img/dark-ph.webp', alt: '《精灵永恒》宣传素材筹备中' },
      card: { src: 'assets/img/dark-ph.webp', alt: '《精灵永恒》宣传素材筹备中' },
      icon: 'assets/img/dark-icon.webp',
      desc: '天使、骑士、精灵女王同框的暗紫魔幻。魔族入侵、日常副本轮着打，装备与材料从怪身上掉；圣物、时装、坐骑一级一级往上堆。',
      feats: [
        ['副本', '魔族入侵、日常副本，装备材料靠打。'],
        ['组队', '世界频道随时喊人，人不够就再喊。'],
        ['养成', '圣物、时装、坐骑，战力一点点堆起来。']
      ],
      gallery: [
        { src: 'assets/img/dark-ph.webp', alt: '图片筹备中', cap: '素材筹备中 · 待更新' },
        { src: 'assets/img/dark-ph.webp', alt: '图片筹备中', cap: '素材筹备中 · 待更新' },
        { src: 'assets/img/dark-ph.webp', alt: '图片筹备中', cap: '素材筹备中 · 待更新' }
      ],
      maintenance: true,
      dlStatus: '维护中 · 暂未开放',
      downloads: [],
      dlNote: '该游戏正在维护调整，下载入口暂时关闭，恢复时间以小七直播间公告为准。'
    },
    {
      id: 'ice',
      index: '06',
      name: '小小屠龙 · 冰雪传奇',
      short: '小小屠龙',
      latin: 'BINGXUE CHUANQI',
      accent: '#5FA8D3',
      genre: '传奇 · 冰雪复古',
      tags: ['传奇', '冰雪复古', '攻沙'],
      hook: '首杀抢宝，攻沙夺鼎。行会一喊人，沙城就热闹。',
      cardHook: '千人同屏的攻城，屠龙之路从这里开始。',
      hero: { src: 'assets/img/ice-hero.webp', alt: '《小小屠龙·冰雪传奇》主视觉：冰雪沙城前的攻沙夺鼎' },
      card: { src: 'assets/img/ice-card.webp', alt: '《小小屠龙·冰雪传奇》首杀抢宝海报' },
      icon: 'assets/img/ice-icon.webp',
      desc: '冰雪复古那一套热血：世界 BOSS 首杀抢宝、行会集结攻沙夺鼎、龙域秘境开荒。神装、坐骑、灵姬，一路打一路收。',
      feats: [
        ['首杀', '世界 BOSS 首杀抢宝，稀罕材料先到先得。'],
        ['攻沙', '行会集结攻沙夺鼎，千人同屏。'],
        ['秘境', '龙域秘境开荒，神装与坐骑一并收。']
      ],
      gallery: [
        { src: 'assets/img/ice-g1.webp', alt: '冰雪传奇新区集结海报', cap: '新区集结 · 开服海报' },
        { src: 'assets/img/ice-g2.webp', alt: '寒月剑仙职业立绘', cap: '寒月剑仙 · 职业立绘' },
        { src: 'assets/img/ice-g3.webp', alt: '霜华龙神的神装与龙翼', cap: '霜华龙神 · 龙域神装' }
      ],
      video: { src: 'assets/video/ice-demo.mp4', poster: 'assets/video/ice-demo.webp', len: '12 秒' },
      dlStatus: '渠道下载页 · 直达',
      downloads: [
        { platform: '渠道下载页', label: '打开页面选择安装包下载', url: 'https://231287.youxin75.com/qudao.php?s=/Download/f/WzUxOTEsNTE5MCwyMzEyODdd', primary: true }
      ],
      dlNote: '链接为渠道服下载页，打开后按页面提示选择版本下载；开服活动与版本更新以小七直播间公告为准。'
    },
    {
      id: 'lian',
      index: '07',
      name: '英雄连城',
      short: '英雄连城',
      latin: 'YINGXIONG LIANCHENG',
      accent: '#3FA88F',
      genre: '奇迹怀旧 · 西方魔幻 MMORPG',
      tags: ['奇迹怀旧', '六大职业', '冰风谷'],
      hook: '那个夏天，我们在冰风谷相遇。经典回归，只为奇迹情怀发烧友而生。',
      cardHook: '六大经典职业重聚，老玩家一眼泪目。',
      hero: { src: 'assets/img/dark-ph.webp', alt: '《英雄连城》宣传素材筹备中' },
      card: { src: 'assets/img/dark-ph.webp', alt: '《英雄连城》宣传素材筹备中' },
      icon: 'assets/img/dark-icon.webp',
      desc: '剑士、魔法师、弓箭手、魔剑士、圣导师、召唤师——奇迹里那六大经典职业一个不少。冰风谷的雪、勇者大陆的风，老地图原汁原味搬回来。怀旧服无广子纯干货，攻城守连城，行会一喊人就开。',
      feats: [
        ['职业', '六大经典职业重聚，剑士、法师、弓手、魔剑、圣导、召唤，当年选哪个现在还选哪个。'],
        ['怀旧', '冰风谷、勇者大陆那些老地图原汁原味回来，老玩家一眼认出那个夏天。'],
        ['经典', '奇迹情怀老服，无广子纯干货，不堆乱七八糟的新系统。'],
        ['城战', '连城攻守争夺，行会集结，主城是你的也是兄弟们的。']
      ],
      gallery: [
        { src: 'assets/img/dark-ph.webp', alt: '图片筹备中', cap: '素材筹备中 · 待更新' },
        { src: 'assets/img/dark-ph.webp', alt: '图片筹备中', cap: '素材筹备中 · 待更新' },
        { src: 'assets/img/dark-ph.webp', alt: '图片筹备中', cap: '素材筹备中 · 待更新' },
        { src: 'assets/img/dark-ph.webp', alt: '图片筹备中', cap: '素材筹备中 · 待更新' },
        { src: 'assets/img/dark-ph.webp', alt: '图片筹备中', cap: '素材筹备中 · 待更新' },
        { src: 'assets/img/dark-ph.webp', alt: '图片筹备中', cap: '素材筹备中 · 待更新' }
      ],
      promos: ['七日登录 · 领专属好礼', '首充8元 · 龙魂神器', '150级三转 · 经典回归'],
      maintenance: true,
      dlStatus: '维护中 · 暂未开放',
      downloads: [],
      dlNote: '该游戏正在维护调整，下载入口暂时关闭，恢复时间以小七直播间公告为准。'
    },
    {
      id: 'taoyuan',
      index: '08',
      name: '桃园将帅录',
      short: '桃园将帅录',
      latin: 'TAOYUAN JIANGSHUALU',
      accent: '#C4453A',
      genre: 'Q版三国 · 卡牌回合',
      tags: ['Q版三国', '卡牌回合', '三端互通'],
      hook: '点将封侯，萌宠随行。Q 版三国，把桃园结义搬进口袋。',
      cardHook: '50 抽保底五星，开局就有一队能打的人。',
      hero: { src: 'assets/img/ty-hero.webp', alt: '《桃园将帅录》主视觉：桃园花海、石桥与两侧的 Q 版萌将' },
      card: { src: 'assets/img/ty-card.webp', alt: '《桃园将帅录》桃园结义主题海报' },
      icon: 'assets/img/ty-icon.webp',
      desc: '点将台 50 抽保底五星，宠物蛋四选一；回合二倍速挂机，通勤十分钟也能推完一轮。安卓、iOS、PC 三端同服，换设备接着打。',
      feats: [
        ['点将台', '50 抽保底五星，开局就有一队能打的人。'],
        ['宠物', '宠物蛋四选一，萌宠随行，养成不只看数值。'],
        ['节奏', '回合二倍速挂机，碎片时间也能推图。'],
        ['三端', '安卓 / iOS / PC 互通，换设备接着打。']
      ],
      gallery: [
        { src: 'assets/img/ty-g1.webp', alt: '妙计指点江山的玩法界面', cap: '妙计指点江山 · 玩法界面' },
        { src: 'assets/img/ty-g2.webp', alt: '沙场兄弟并肩的组队画面', cap: '沙场兄弟并肩 · 组队画面' },
        { src: 'assets/img/ty-g3.webp', alt: '点将台保底五星的界面', cap: '点将台 · 保底 5 星' },
        { src: 'assets/img/ty-g4.webp', alt: '宠物蛋四选一界面', cap: '宠物蛋 · 四选一' }
      ],
      video: { src: 'assets/video/ty-demo.mp4', poster: 'assets/video/ty-demo.webp', len: '10 秒' },
      dlStatus: '官方双端 · 直达',
      downloads: [
        { platform: '安卓 APK', label: '下载安装包（官方直链）', url: 'https://sdkn-res.39sdk.com/GamePack/1793758200game_package321-2026.apk', primary: true },
        { platform: 'App Store', label: 'iPhone / iPad 官方页', url: 'https://apps.apple.com/cn/app/id6812216260' }
      ],
      dlNote: '安卓包与 App Store 入口均来自官方渠道，下载前请确认设备型号与系统版本。'
    },
    {
      id: 'cq',
      index: '09',
      name: '3D传奇点卡版',
      short: '3D传奇',
      latin: '3D LEGEND',
      accent: '#C0622B',
      genre: '热血传奇 · MMORPG',
      tags: ['三职业', '点卡计时', '搬砖打金', '兄弟攻沙'],
      hook: '玛法大陆重开，点卡计时不堆氪，三职业再聚沙城。',
      cardHook: '战士法师道士自由搭配，打金搬砖、攻沙夺城，老传奇味道回来了。',
      hero: { src: 'assets/img/cq-hero.webp', alt: '《3D传奇点卡版》主视觉：铠甲剑士持剑立于落日城堡前，红袍猎猎，三职业集结玛法大陆' },
      card: { src: 'assets/img/cq-card.webp', alt: '《3D传奇点卡版》卡片封面：披红袍剑士背影伫立荒漠高崖，远眺落日沙城与战旗' },
      icon: 'assets/img/cq-icon.webp',
      desc: '经典传奇 3D 视角复刻玛法大陆，战士、法师、道士三职业任选。点卡计时不堆战力，搬砖打金交易自由，行会组队再聚沙城攻伐，老玩家上手就是当年的味道。',
      feats: [
        ['三职业', '战士高攻高爆近战硬刚，法师群攻走位远程输出，道士治疗召唤毒符辅助，男女角色任选。'],
        ['点卡计时', '按时长计费，不堆战力不逼氪，打金搬砖所得可在交易行自由流通。'],
        ['经典复刻', '玛法地图、沙城攻伐、极品掉落一一还原，老玩家上手即熟。'],
        ['兄弟并肩', '行会组队、摆摊交易，约上当年的兄弟再打一次沙城。']
      ],
      gallery: [
        { src: 'assets/img/cq-g1.webp', alt: '红衣法师周身火焰法环，骷髅狼群围拢废墟战场，标题点卡计时·搬砖打金', cap: '点卡计时 · 搬砖打金' },
        { src: 'assets/img/cq-g2.webp', alt: '蓝甲长枪角色引动雷光，骷髅狼怪与掉落装备环绕夜战城堡', cap: '玛法大陆 · 等你凯旋' },
        { src: 'assets/img/cq-g3.webp', alt: '深衣法师火墙群攻，兽人狼怪环绕燃烧战场', cap: '火墙群攻 · 法师清怪' },
        { src: 'assets/img/cq-g4.webp', alt: '蓝甲持杖法师雷光爆发，骷髅兵与掉落盔甲装备散落沙地', cap: '雷光爆发 · 极品掉落' },
        { src: 'assets/img/cq-g5.webp', alt: '披红袍剑士背影伫立荒漠高崖，远眺落日沙城与战旗', cap: '3D传奇归来 · 福利开服' },
        { src: 'assets/img/cq-g6.webp', alt: '铠甲剑士持剑立于落日城堡前，红袍猎猎，三职业集结玛法大陆', cap: '三职业集结 · 玛法大陆' }
      ],
      promos: ['点卡计时 · 福利开服', '三职业集结 · 玛法归来', '搬砖打金 · 交易自由'],
      dlStatus: '渠道下载页 · 直达',
      downloads: [
        { platform: '渠道下载页', label: '打开页面选择安装包下载', url: 'https://231287.youxin75.com/qudao.php?s=/Download/f/WzUyMjEsNTIyMCwyMzEyODdd', primary: true }
      ],
      dlNote: '链接为渠道服下载页，打开后按页面提示选择版本下载；开服活动与版本更新以小七直播间公告为准。'
    }
  ];

  /* ---------- 下载入口工具：首选链接与渠道类型（由现有字段派生，无需新增数据） ---------- */
  function primaryEntry(g) {
    if (!g.downloads || !g.downloads.length) return null;
    for (var k = 0; k < g.downloads.length; k++) {
      if (g.downloads[k].primary) return g.downloads[k];
    }
    return g.downloads[0];
  }
  function entryKind(d) {
    var p = d.platform || '';
    if (p.indexOf('App Store') >= 0) return 'iOS 商店';
    if (p.indexOf('渠道') >= 0) return '渠道下载页';
    if (p.indexOf('APK') >= 0 || p.indexOf('安卓') >= 0) return '安卓直装';
    if (p.indexOf('PC') >= 0) return 'PC 客户端';
    return '下载入口';
  }
  function heroMainLabel(d) {
    var k = entryKind(d);
    if (k === 'iOS 商店') return '下载 iOS 版';
    if (k === '渠道下载页') return '前往下载页';
    if (k === '安卓直装') return '下载安卓版';
    if (k === 'PC 客户端') return '下载 PC 版';
    return '立即下载';
  }
  /* iOS 设备优先打开 App Store；其余设备沿用 primary 首选；档案下载面板始终列出全部渠道 */
  var isIOS = (function () {
    var ua = navigator.userAgent || '';
    if (/iPad|iPhone|iPod/.test(ua)) return true;
    if (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1) return true;
    return false;
  })();
  function preferredEntry(g) {
    if (!g.downloads || !g.downloads.length) return null;
    if (isIOS) {
      for (var k = 0; k < g.downloads.length; k++) {
        if ((g.downloads[k].platform || '').indexOf('App Store') >= 0) return g.downloads[k];
      }
    }
    return primaryEntry(g);
  }
  function shortKind(k) {
    if (k === 'iOS 商店') return 'iOS';
    if (k === '安卓直装') return '安卓';
    if (k === '渠道下载页') return '渠道页';
    if (k === 'PC 客户端') return 'PC';
    return '下载';
  }
  function cardPlatforms(g) {
    var out = [], seen = [];
    (g.downloads || []).forEach(function (d) {
      var k = entryKind(d);
      if (seen.indexOf(k) < 0) { seen.push(k); out.push(shortKind(k)); }
    });
    return out;
  }

  /* ---------- 元素 ---------- */
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var screening = $('#screening');
  var stage = $('#stage');
  var stripTrack = $('#stripTrack');
  var reelNo = $('#reelNo');
  var heroTitle = $('#heroTitle');
  var heroLatin = $('#heroLatin');
  var heroTags = $('#heroTags');
  var heroHook = $('#heroHook');
  var copy = $('#heroCopy');
  var progressBar = $('#progressBar');
  var readBar = $('#readBar');
  var cardsBox = $('#cards');
  var filterChips = $('#filterChips');
  var dossiersBox = $('#dossiers');
  var heroDlBtn = $('#heroDlBtn');
  var heroDlMain = $('#heroDlMain');
  var heroDlSub = $('#heroDlSub');
  var dlBand = $('#dlBand');
  var modal = $('#modal');
  var mEyebrow = $('#mEyebrow');
  var mTitle = $('#mTitle');
  var mBody = $('#mBody');
  var toast = $('#toast');
  var header = $('#head');
  var burger = $('#burger');
  var navLinks = Array.prototype.slice.call(document.querySelectorAll('.nav a'));

  var current = 0;
  var paused = false;
  var heroVisible = true;
  var modalOpen = false;
  var lastFocus = null;
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- 构建放映厅 ---------- */
  stage.innerHTML = GAMES.map(function (g, i) {
    return '<div class="shot' + (i === 0 ? ' active' : '') + '" data-i="' + i + '">' +
      '<img src="' + g.hero.src + '" alt="' + g.hero.alt + '"' + (i === 0 ? ' fetchpriority="high"' : ' loading="lazy"') + ' decoding="async">' +
      '</div>';
  }).join('');
  var shots = Array.prototype.slice.call(stage.querySelectorAll('.shot'));

  stripTrack.innerHTML = GAMES.map(function (g, i) {
    return '<button type="button" class="strip-item' + (i === 0 ? ' active' : '') + '" ' +
      'aria-pressed="' + (i === 0) + '" data-i="' + i + '" aria-label="切换到 ' + g.name + '">' +
      '<img src="' + g.card.src + '" alt="" loading="lazy" decoding="async">' +
      '<span class="si-meta"><b>' + g.index + '</b><span>' + (g.short || g.name) + '</span></span>' +
      '</button>';
  }).join('');

  /* ---------- 构建游戏矩阵 ---------- */
  var nextNo = String(GAMES.length + 1).padStart(2, '0');
  cardsBox.innerHTML = GAMES.map(function (g, i) {
    return '<article class="card reveal' + (i === 0 ? ' featured' : '') + '" data-i="' + i + '" data-tags="' + g.tags.join(' ') + '" tabindex="0" aria-label="查看《' + g.name + '》档案" style="--accent:' + g.accent + '">' +
      '<div class="card-figure"><img src="' + g.card.src + '" alt="' + g.card.alt + '" loading="lazy" decoding="async">' +
      '<span class="card-flag">' + g.index + '</span></div>' +
      '<div class="card-body">' +
      (g.icon ? '<img class="card-icon" src="' + g.icon + '" alt="" loading="lazy" decoding="async">' : '') +
      '<p class="card-genre">' + g.genre + '</p>' +
      '<h3 class="card-title">' + g.name + '</h3>' +
      '<p class="card-hook">' + g.cardHook + '</p>' +
      '<div class="card-meta"><span class="card-status' + (g.maintenance ? ' is-maint' : '') + '"><i aria-hidden="true"></i>' + g.dlStatus + '</span>' +
        cardPlatforms(g).map(function (p) { return '<span class="card-plat">' + p + '</span>'; }).join('') + '</div>' +
      '<ul class="card-tags">' + g.tags.map(function (t) { return '<li>' + t + '</li>'; }).join('') + '</ul>' +
      '<span class="card-more"><span>查看档案</span>' +
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h13M13 6l6 6-6 6"></path></svg></span>' +
      '<div class="card-actions">' +
        '<button type="button" class="card-act" data-card-act="video" data-i="' + i + '">实机演示</button>' +
        (g.reserve
          ? '<button type="button" class="card-act alt" data-card-act="reserve" data-i="' + i + '">' + (g.reserveLabel || '立即预约') + '</button>'
          : g.maintenance
            ? '<button type="button" class="card-act alt disabled" disabled>暂未开放</button>'
            : '<button type="button" class="card-act alt" data-card-act="download" data-i="' + i + '">直接下载</button>') +
      '</div>' +
      '</div></article>';
  }).join('') +
  '<div class="card add reveal" aria-label="席位预留">' +
    '<span class="add-cover"><img src="assets/img/brand-card.webp" alt="小七游戏品牌封面：米色手绘纸感，掌机图标与品牌名" loading="lazy" decoding="async"></span>' +
    '<div class="add-body">' +
      '<span class="add-plus" aria-hidden="true"></span>' +
      '<span class="add-no">' + nextNo + ' · 席位预留</span>' +
      '<p class="add-title">下一款作品<br>在这里就位</p>' +
      '<p class="add-note">主视觉、一句钩子、一段实机，按同一套版式补齐即可。</p>' +
    '</div>' +
  '</div>';

  /* ---------- 构建游戏档案 ---------- */
  /* 今日运势话术池：骰子点数 1–6 对应 */
  var FORTUNES = [
    { level: '下下签', text: '今日宜攒资源不宜上头，首充明天再氪。' },
    { level: '平签', text: '运势平平，适合挂机收菜，别跟 Boss 硬刚。' },
    { level: '小吉', text: '小吉临门，单抽可能出金，十连看脸。' },
    { level: '中吉', text: '中吉！今日组队胜率偏高，喊上兄弟发车。' },
    { level: '大吉', text: '大吉！爆率暗改今日份，刷哪哪掉装。' },
    { level: '欧皇签', text: '欧皇附体！今日全服最靓的仔，放心冲。' }
  ];

  dossiersBox.innerHTML = GAMES.map(function (g, i) {
    var total = String(g.gallery.length).padStart(2, '0');
    return '<article class="dossier reveal" id="game-' + g.id + '" style="--accent:' + g.accent + '">' +
      '<div class="d-copy">' +
        '<div class="d-head"><span class="d-index">' + g.index + '</span><span class="d-rule"></span>' +
        '<span class="d-genre">' + g.genre + '</span></div>' +
        '<h3 class="d-title">' + (g.icon ? '<img class="d-icon" src="' + g.icon + '" alt="" loading="lazy" decoding="async">' : '') + g.name + '</h3>' +
        '<p class="d-latin">' + g.latin + '</p>' +
        '<p class="d-desc">' + g.desc + '</p>' +
        '<ul class="d-feats">' + g.feats.map(function (f) {
          return '<li><b>' + f[0] + '</b><span>' + f[1] + '</span></li>';
        }).join('') + '</ul>' +
        (g.promos ? '<ul class="d-promos">' + g.promos.map(function (p) { return '<li>' + p + '</li>'; }).join('') + '</ul>' : '') +
        '<div class="d-actions">' +
          (g.video ? '<button class="btn solid small" type="button" data-i="' + i + '" data-act="video">实机演示' +
          '<span style="font-family:var(--cond);letter-spacing:.1em;opacity:.72">' + g.video.len + '</span></button>' : '<button class="btn ghost small" type="button" disabled>实机演示 · 待录制</button>') +
          '<button class="btn ghost small" type="button" data-i="' + i + '" data-act="gallery">图集 ' + total + '</button>' +
        '</div>' +
        '<div class="dl-panel' + (g.maintenance ? ' is-maint' : '') + '">' +
          '<div class="dl-head"><span class="dl-eyebrow"><i></i>' + (g.reserve ? '预约与入口 · RESERVE' : '下载与入口 · DOWNLOAD') + '</span>' +
          '<span class="dl-status' + (g.maintenance ? ' is-maint' : '') + '"><i></i>' + g.dlStatus + '</span></div>' +
          (g.reserve
            ? '<div class="dl-reserve"><button class="btn solid small" type="button" data-i="' + i + '" data-act="reserve">' + (g.reserveLabel || '立即预约') + '</button>' +
              '<figure class="dl-qr">' + qrHtml(g) + '<figcaption>' + (g.qrCaption || '微信扫码 · 添加客服预约') + '</figcaption></figure></div>'
            : g.maintenance
              ? '<div class="dl-maint">该游戏正在维护调整，下载入口暂时关闭，恢复时间以小七直播间公告为准。</div>'
              : '<div class="dl-rows">' + g.downloads.map(function (d, k) {
            return '<a class="dl-btn' + (d.primary ? ' primary' : '') + '" href="' + d.url + '" target="_blank" rel="noopener noreferrer">' +
              '<span class="dl-text">' +
                '<span class="dl-topline"><b class="dl-platform">' + d.platform + '</b><i class="dl-kind">' + entryKind(d) + '</i></span>' +
                '<span class="dl-label">' + d.label + '</span>' +
              '</span>' +
              '<span class="dl-go"><em>' + (k === 0 ? '下载' : '前往') + '</em>' +
              '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4v11m0 0l-4.5-4.5M12 15l4.5-4.5M5 19h14"/></svg></span>' +
            '</a>';
          }).join('') + '</div>') +
          '<p class="dl-note">' + g.dlNote + '</p>' +
        '</div>' +
        '<div class="d-fortune">' +
          '<div class="dice" id="dice-' + g.id + '" aria-hidden="true">?</div>' +
          '<div class="f-body"><span class="f-title">今日运势 · LUCKY DICE</span>' +
          '<p class="f-result" id="fres-' + g.id + '">点「摇一摇」，测测今天适不适合冲</p></div>' +
          '<button class="btn ghost small f-roll" type="button" data-i="' + i + '">摇一摇</button>' +
        '</div>' +
      '</div>' +
      '<div class="d-media">' +
        '<figure class="still"><img id="still-' + g.id + '" src="' + g.gallery[0].src + '" alt="' + g.gallery[0].alt + '" loading="lazy" decoding="async">' +
        '<figcaption id="cap-' + g.id + '">' + g.gallery[0].cap + '</figcaption>' +
        '<span class="still-idx" id="idx-' + g.id + '">01 / ' + total + '</span></figure>' +
        '<div class="thumbs" id="thumbs-' + g.id + '" style="grid-template-columns:repeat(' + g.gallery.length + ',1fr)">' +
        g.gallery.map(function (im, j) {
          return '<button type="button" class="' + (j === 0 ? 'active' : '') + '" data-i="' + i + '" data-j="' + j + '" ' +
            'aria-label="查看：' + im.cap + '"><img src="' + im.src + '" alt="" loading="lazy" decoding="async"></button>';
        }).join('') +
        '</div>' +
      '</div></article>';
  }).join('');

  /* ---------- 筛选 chips：由各款 tags 去重派生，新增游戏自动出现 ---------- */
  if (filterChips) {
    var allTags = [];
    GAMES.forEach(function (g) {
      g.tags.forEach(function (t) { if (allTags.indexOf(t) < 0) allTags.push(t); });
    });
    filterChips.innerHTML = '<button type="button" class="chip active" data-tag="" aria-pressed="true">全部</button>' +
      allTags.map(function (t) {
        return '<button type="button" class="chip" data-tag="' + t + '" aria-pressed="false">' + t + '</button>';
      }).join('');
  }

  /* ---------- 收尾下载带：随 GAMES 数组自动增减 ---------- */
  if (dlBand) {
    dlBand.innerHTML = GAMES.map(function (g, i) {
      if (g.reserve) {
        return '<button type="button" class="dl-chip reveal" data-band-reserve="' + i + '" style="--accent:' + g.accent + '" aria-label="' + g.name + ' 立即预约">' +
          '<span class="dc-index">' + g.index + '</span>' +
          '<span class="dc-body"><b>' + g.name + '</b><span>预约通道 · ' + g.genre + '</span></span>' +
          '<span class="dc-go">' + (g.reserveLabel ? '领礼包码' : '预约') +
          '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h13M13 6l6 6-6 6"></path></svg></span>' +
        '</button>';
      }
      var d = preferredEntry(g);
      if (!d) return '';
      var kind = entryKind(d);
      var verb = kind === '渠道下载页' ? '前往' : '下载';
      return '<a class="dl-chip reveal" href="' + d.url + '" target="_blank" rel="noopener noreferrer" style="--accent:' + g.accent + '" aria-label="' + g.name + ' ' + kind + '">' +
        '<span class="dc-index">' + g.index + '</span>' +
        '<span class="dc-body"><b>' + g.name + '</b><span>' + kind + ' · ' + g.genre + '</span></span>' +
        '<span class="dc-go">' + verb +
        '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h13M13 6l6 6-6 6"></path></svg></span>' +
      '</a>';
    }).filter(Boolean).join('');
  }

  /* ---------- 切换游戏 ---------- */
  function activate(i, restart) {
    i = (i + GAMES.length) % GAMES.length;
    current = i;
    var g = GAMES[i];

    shots.forEach(function (s, k) {
      if (k === i) { s.classList.remove('leaving'); s.classList.add('active'); }
      else {
        if (s.classList.contains('active')) s.classList.add('leaving');
        s.classList.remove('active');
      }
    });
    Array.prototype.forEach.call(stripTrack.children, function (b, k) {
      b.classList.toggle('active', k === i);
      b.setAttribute('aria-pressed', String(k === i));
    });

    screening.style.setProperty('--accent', g.accent);
    reelNo.textContent = 'REEL ' + g.index;
    heroTitle.textContent = g.name;
    heroLatin.textContent = g.latin;
    heroTags.innerHTML = g.tags.map(function (t) { return '<li>' + t + '</li>'; }).join('');
    heroHook.textContent = g.hook;

    var pd = preferredEntry(g);
    if (heroDlBtn) {
      if (g.reserve) {
        heroDlBtn.style.display = '';
        heroDlBtn.dataset.reserve = '1';
        heroDlBtn.removeAttribute('data-url');
        heroDlMain.textContent = g.reserveLabel || '立即预约';
        heroDlSub.textContent = '预约通道';
      } else if (pd && pd.url) {
        heroDlBtn.style.display = '';
        heroDlBtn.dataset.url = pd.url;
        heroDlBtn.dataset.reserve = '';
        heroDlMain.textContent = heroMainLabel(pd);
        heroDlSub.textContent = entryKind(pd);
      } else {
        heroDlBtn.style.display = 'none';
      }
    }

    copy.classList.remove('anim');
    void copy.offsetWidth;
    copy.classList.add('anim');

    if (restart !== false) restartBar();
  }

  function restartBar() {
    progressBar.classList.remove('run');
    progressBar.style.animationPlayState = '';
    void progressBar.offsetWidth;
    if (!reduced && !paused && !modalOpen && heroVisible) {
      progressBar.classList.add('run');
    }
  }

  function nextGame() { activate(current + 1); }
  function prevGame() { activate(current - 1); }

  progressBar.addEventListener('animationend', function () {
    if (!paused && !modalOpen && heroVisible) nextGame();
  });

  stripTrack.addEventListener('click', function (e) {
    var b = e.target.closest('.strip-item');
    if (b) activate(Number(b.dataset.i));
  });
  $('#nextBtn').addEventListener('click', nextGame);
  $('#prevBtn').addEventListener('click', prevGame);

  /* 悬停暂停，移开继续 */
  var frame = $('.frame');
  frame.addEventListener('pointerenter', function () {
    if (modalOpen) return;
    paused = true;
    progressBar.style.animationPlayState = 'paused';
  });
  frame.addEventListener('pointerleave', function () {
    paused = false;
    if (!modalOpen) progressBar.style.animationPlayState = '';
  });

  /* 首屏海报跟手微视差：仅精细指针且未减弱动效时启用 */
  if (window.matchMedia('(hover:hover) and (pointer:fine)').matches && !reduced) {
    stage.style.transition = 'transform .25s ease-out';
    frame.addEventListener('pointermove', function (e) {
      var r = stage.getBoundingClientRect();
      var x = (e.clientX - r.left) / r.width - 0.5;
      var y = (e.clientY - r.top) / r.height - 0.5;
      stage.style.transform = 'translate3d(' + (x * 10).toFixed(1) + 'px,' + (y * 7).toFixed(1) + 'px,0) scale(1.02)';
    });
    frame.addEventListener('pointerleave', function () {
      stage.style.transform = '';
    });
  }

  /* ---------- 滚动跳转 ---------- */
  function gotoDossier(i) {
    var g = GAMES[i];
    var el = document.getElementById('game-' + g.id);
    if (!el) return;
    var top = el.getBoundingClientRect().top + window.pageYOffset - 92;
    window.scrollTo({ top: top, behavior: reduced ? 'auto' : 'smooth' });
  }

  /* ---------- 档案内图集 ---------- */
  function setStill(i, j) {
    var g = GAMES[i];
    var im = g.gallery[j];
    var img = document.getElementById('still-' + g.id);
    var cap = document.getElementById('cap-' + g.id);
    var idx = document.getElementById('idx-' + g.id);
    if (!img) return;
    img.src = im.src;
    img.alt = im.alt;
    cap.textContent = im.cap;
    idx.textContent = String(j + 1).padStart(2, '0') + ' / ' + String(g.gallery.length).padStart(2, '0');
    Array.prototype.forEach.call(document.querySelectorAll('#thumbs-' + g.id + ' button'), function (b, k) {
      b.classList.toggle('active', k === j);
    });
  }

  /* ---------- 弹层 ---------- */
  function lockBody(on) {
    document.body.style.overflow = on ? 'hidden' : '';
  }

  function openModal(eyebrow, title, content) {
    lastFocus = document.activeElement;
    mEyebrow.textContent = eyebrow;
    mTitle.textContent = title;
    mBody.innerHTML = content;
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    modalOpen = true;
    lockBody(true);
    progressBar.style.animationPlayState = 'paused';
    var closeBtn = modal.querySelector('.m-close');
    if (closeBtn) closeBtn.focus();
  }

  function closeModal() {
    if (!modalOpen) return;
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    modalOpen = false;
    var vid = mBody.querySelector('video');
    if (vid) { vid.pause(); vid.removeAttribute('src'); }
    mBody.innerHTML = '';
    lockBody(false);
    progressBar.style.animationPlayState = '';
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  modal.addEventListener('click', function (e) {
    if (e.target.closest('[data-close]')) closeModal();
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') { closeModal(); closeMenu(); return; }
    if (!modalOpen) {
      if ((e.key === 'Enter' || e.key === ' ') && e.target && e.target.closest) {
        var cardEl = e.target.closest('.card[data-i]');
        if (cardEl && e.target === cardEl) {
          e.preventDefault();
          gotoDossier(Number(cardEl.dataset.i));
        }
      }
      return;
    }
    var prev = modal.querySelector('#gPrev'), nxt = modal.querySelector('#gNext');
    if (e.key === 'ArrowLeft' && prev) prev.click();
    if (e.key === 'ArrowRight' && nxt) nxt.click();
  });

  /* 实机演示 */
  function openVideo(i) {
    var g = GAMES[i];
    if (!g.video) { alert(g.name + ' 的实机演示还在录制中，敬请期待。'); return; }
    var body;
    if (g.video.segments) {
      body = g.video.segments.map(function (s, k) {
        return '<div class="video-wrap"><div class="v-seg">' + s.label + '</div><video controls muted playsinline preload="metadata" ' +
          'poster="' + s.poster + '" src="' + s.src + '"></video></div>';
      }).join('');
    } else {
      body = '<div class="video-wrap"><video controls autoplay muted playsinline preload="metadata" ' +
        'poster="' + g.video.poster + '" src="' + g.video.src + '"></video></div>';
    }
    openModal('实机演示 / GAMEPLAY', g.name, body +
      '<p class="video-note">' + (g.video.note || (g.name + ' · 实机录屏 ' + g.video.len + '，取自小七直播片段，已压缩为 720p。')) + '</p>');
  }

  /* 客服二维码：webp 优先、jpg 兜底，不懒加载，固定尺寸避免空白帧 */
  function qrHtml(g, variant) {
    var alt = variant === 'modal'
      ? '《' + g.name + '》客服预约二维码，微信扫码添加客服登记预约'
      : '《' + g.name + '》客服预约二维码：微信扫码添加客服登记预约';
    return '<picture><source srcset="' + g.reserveQr + '" type="image/webp">' +
      '<img src="' + (g.reserveQrFallback || g.reserveQr) + '" alt="' + alt + '" width="720" height="720" decoding="async"></picture>';
  }

  /* 预约：弹出客服二维码 */
  function openReserve(i) {
    var g = GAMES[i];
    var body = '<div class="reserve-qr">' + qrHtml(g, 'modal') +
      '<p class="reserve-tip">' + (g.reserveTip || ('微信扫码添加客服，登记《' + g.name + '》预约；开服时间、下载入口与预约福利将通过客服通知。')) + '</p>' +
      '<p class="reserve-alt"><a href="' + g.reserveQr + '" target="_blank" rel="noopener">图片没显示？点这里直接打开二维码大图</a></p></div>';
    openModal('预约 / RESERVE', g.name, body);
  }

  /* 图集 */
  function openGallery(i, start) {
    var g = GAMES[i];
    start = start || 0;
    openModal('图集 / STILLS', g.name,
      '<div class="g-main"><img id="gImg" src="' + g.gallery[start].src + '" alt="' + g.gallery[start].alt + '">' +
      '<button class="g-nav prev" type="button" id="gPrev" aria-label="上一张"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"></path></svg></button>' +
      '<button class="g-nav next" type="button" id="gNext" aria-label="下一张"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"></path></svg></button></div>' +
      '<div class="g-cap"><span id="gCapText">' + g.gallery[start].cap + '</span>' +
      '<span class="g-count" id="gCount">' + String(start + 1).padStart(2, '0') + ' / ' + String(g.gallery.length).padStart(2, '0') + '</span></div>' +
      '<div class="g-thumbs" id="gThumbs" style="grid-template-columns:repeat(' + g.gallery.length + ',1fr)">' +
      g.gallery.map(function (im, j) {
        return '<button type="button" class="' + (j === start ? 'active' : '') + '" data-j="' + j + '">' +
          '<img src="' + im.src + '" alt="" loading="lazy"></button>';
      }).join('') + '</div>');

    var pos = start;
    function show(j) {
      pos = (j + g.gallery.length) % g.gallery.length;
      var im = g.gallery[pos];
      $('#gImg').src = im.src;
      $('#gImg').alt = im.alt;
      $('#gCapText').textContent = im.cap;
      $('#gCount').textContent = String(pos + 1).padStart(2, '0') + ' / ' + String(g.gallery.length).padStart(2, '0');
      Array.prototype.forEach.call(document.querySelectorAll('#gThumbs button'), function (b, k) {
        b.classList.toggle('active', k === pos);
      });
    }
    $('#gPrev').addEventListener('click', function () { show(pos - 1); });
    $('#gNext').addEventListener('click', function () { show(pos + 1); });
    $('#gThumbs').addEventListener('click', function (e) {
      var b = e.target.closest('button');
      if (b) show(Number(b.dataset.j));
    });
  }

  /* ---------- 全局点击 ---------- */
  document.addEventListener('click', function (e) {
    var chip = e.target.closest('.chip[data-tag]');
    if (chip) {
      Array.prototype.forEach.call(document.querySelectorAll('.chip[data-tag]'), function (b) {
        var on = b === chip;
        b.classList.toggle('active', on);
        b.setAttribute('aria-pressed', String(on));
      });
      var sel = chip.dataset.tag;
      Array.prototype.forEach.call(document.querySelectorAll('.card[data-i]'), function (c) {
        var tags = (c.dataset.tags || '').split(' ');
        c.classList.toggle('hide', !(!sel || tags.indexOf(sel) >= 0));
      });
      if (!reduced) {
        var popIdx = 0;
        Array.prototype.forEach.call(document.querySelectorAll('.card[data-i]'), function (c) {
          c.classList.remove('pop');
          if (!c.classList.contains('hide')) {
            c.style.animationDelay = (popIdx * 60) + 'ms';
            popIdx++;
            void c.offsetWidth;
            c.classList.add('pop');
          } else {
            c.style.animationDelay = '';
          }
        });
      }
      return;
    }

    var thumb = e.target.closest('.thumbs button');
    if (thumb) { setStill(Number(thumb.dataset.i), Number(thumb.dataset.j)); return; }

    var froll = e.target.closest('.f-roll');
    if (froll) { rollFortune(Number(froll.dataset.i)); return; }

    var bandR = e.target.closest('[data-band-reserve]');
    if (bandR) { openReserve(Number(bandR.dataset.bandReserve)); return; }

    var act = e.target.closest('[data-act]');
    if (act) {
      var i = act.dataset.i ? Number(act.dataset.i) : current;
      var kind = act.dataset.act;
      if (kind === 'video') openVideo(i);
      else if (kind === 'gallery') openGallery(i);
      else if (kind === 'archive') gotoDossier(i);
      else if (kind === 'reserve') openReserve(i);
      else if (kind === 'download') {
        if (GAMES[i].reserve) openReserve(i);
        else if (act.dataset.url) window.open(act.dataset.url, '_blank', 'noopener');
      }
      return;
    }

    var cact = e.target.closest('[data-card-act]');
    if (cact) {
      var ci = Number(cact.dataset.i);
      if (cact.dataset.cardAct === 'video') openVideo(ci);
      else if (cact.dataset.cardAct === 'reserve') openReserve(ci);
      else if (cact.dataset.cardAct === 'download') {
        var cd = preferredEntry(GAMES[ci]);
        if (cd && cd.url) window.open(cd.url, '_blank', 'noopener');
      }
      return;
    }

    var card = e.target.closest('.card[data-i]');
    if (card) { gotoDossier(Number(card.dataset.i)); return; }
  });

  /* ---------- 今日运势摇骰 ---------- */
  function rollFortune(i) {
    var g = GAMES[i];
    var dice = $('#dice-' + g.id);
    var res = $('#fres-' + g.id);
    var n = 1 + Math.floor(Math.random() * 6);
    if (reduced) {
      dice.textContent = n;
      res.innerHTML = '<b>' + FORTUNES[n - 1].level + '</b> · ' + FORTUNES[n - 1].text;
      return;
    }
    dice.classList.add('rolling');
    var ticks = 0;
    var spin = setInterval(function () {
      dice.textContent = 1 + Math.floor(Math.random() * 6);
      if (++ticks >= 6) {
        clearInterval(spin);
        dice.classList.remove('rolling');
        dice.textContent = n;
        res.innerHTML = '<b>' + FORTUNES[n - 1].level + '</b> · ' + FORTUNES[n - 1].text;
      }
    }, 90);
  }

  /* ---------- 导航与页头 ---------- */
  var menuOpen = false;
  function closeMenu() {
    if (!menuOpen) return;
    menuOpen = false;
    header.classList.remove('menu-open');
    if (burger) burger.setAttribute('aria-expanded', 'false');
  }
  if (burger) {
    burger.addEventListener('click', function () {
      menuOpen = !menuOpen;
      header.classList.toggle('menu-open', menuOpen);
      burger.setAttribute('aria-expanded', String(menuOpen));
    });
  }
  navLinks.forEach(function (a) { a.addEventListener('click', closeMenu); });

  var ticking = false;
  window.addEventListener('scroll', function () {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(function () {
      header.classList.toggle('scrolled', window.pageYOffset > 40);
      if (readBar) {
        var docH = document.documentElement;
        var max = docH.scrollHeight - window.innerHeight;
        var p = max > 0 ? window.pageYOffset / max : 0;
        readBar.style.transform = 'scaleX(' + p + ')';
      }
      if (!reduced) {
        var py = Math.min(window.pageYOffset * 0.05, 42);
        screening.style.setProperty('--par', py + 'px');
      }
      ticking = false;
    });
  }, { passive: true });

  /* 导航高亮 */
  if ('IntersectionObserver' in window) {
    var navIO = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          navLinks.forEach(function (a) {
            a.classList.toggle('active', a.dataset.nav === en.target.id);
          });
        }
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    ['screening', 'lineup', 'archive', 'about'].forEach(function (id) {
      var el = document.getElementById(id);
      if (el) navIO.observe(el);
    });

    /* 入场动画 */
    var revIO = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          en.target.classList.add('in');
          revIO.unobserve(en.target);
        }
      });
    }, { threshold: 0.12 });
    Array.prototype.forEach.call(document.querySelectorAll('.reveal'), function (el) { revIO.observe(el); });

    /* 放映厅离开视口时暂停 */
    var heroIO = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        heroVisible = en.isIntersecting;
        if (heroVisible) {
          if (!paused && !modalOpen) { progressBar.style.animationPlayState = ''; }
        } else {
          progressBar.style.animationPlayState = 'paused';
        }
      });
    }, { threshold: 0.25 });
    heroIO.observe(screening);
  } else {
    Array.prototype.forEach.call(document.querySelectorAll('.reveal'), function (el) { el.classList.add('in'); });
  }

  /* ---------- 启动 ---------- */
  function setCounts() {
    var n = String(GAMES.length).padStart(2, '0');
    var seat = String(GAMES.length + 1).padStart(2, '0');
    var ids = { totalCount: n, cornerCount: n, lineupCount: n, seatCount: seat };
    Object.keys(ids).forEach(function (id) {
      var el = document.getElementById(id);
      if (el) el.textContent = ids[id];
    });
  }
  setCounts();

  /* 预约二维码预热：进站即拉取，点「立即预约」时秒出图 */
  GAMES.forEach(function (g) {
    if (g.reserve && g.reserveQr) {
      var warm = new Image();
      warm.src = g.reserveQr;
    }
  });

  activate(0);
  restartBar();
})();
