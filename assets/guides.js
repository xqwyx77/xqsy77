/* ============================================================
   小七游戏 · 攻略 / 文章外链卡片
   每个游戏详情页挂载本脚本；数据在下方 GUIDES 数组里维护。
   - 某款游戏的数组留空 [] 时，该游戏页面不显示「攻略 · 文章」板块。
   - 每条字段：
       title    文章标题（必填）
       platform 发布平台：公众号 / 百家号 / 头条 / 小红书 / 知乎（选填）
       url      原文链接（必填，新窗口跳转）
       date     发布日期，如 2026-12-26（选填）
       summary  一两句摘要（选填）
       cover    封面图（选填，建议 webp 放 assets/img/；不填则不显示封面）
   后续补文章：只在对应游戏的数组里追加一条即可，不用改 HTML。
   ============================================================ */
(function () {
  'use strict';

  var GUIDES = {
    er2: [
      // 示例（正式文章替换本注释块即可）：
      // {
      //   title: '《贰点零江湖》开荒五大门派加点路线',
      //   platform: '公众号',
      //   url: 'https://mp.weixin.qq.com/s/xxxx',
      //   date: '2026-12-26',
      //   summary: '刀客前排、剑客爆发，开荒优先升级路线与组队建议。',
      //   cover: 'assets/img/er2-guide1.webp'
      // }
    ],
    quanli: [
      {
        title: '预约礼包怎么领？《权力之望》预约福利领取顺序与常见疑问整理',
        platform: '公众号',
        url: 'https://mp.weixin.qq.com/s/DqaH1gFX7ksmGbdkhwU_hw',
        date: '2026-12-28',
        summary: '按领取顺序整理预约专属礼包与新手福利的获取流程，刚完成预约的玩家可以对照查看。',
        cover: 'assets/img/quanli-guide1.webp'
      },
      {
        title: '登场人物与势力｜《权力之望》领主争霸背景下的角色梳理',
        platform: '公众号',
        url: 'https://mp.weixin.qq.com/s/HWytIgxhT4_ay86KOz19IA',
        date: '2026-12-29',
        summary: '梳理领主争霸背景下的登场人物与各方势力，开局前先了解角色立场与阵营关系。',
        cover: 'assets/img/quanli-guide2.webp'
      },
      {
        title: '进服第一步做什么？国服《权力之望》新手上手流程与时间安排清单',
        platform: '公众号',
        url: 'https://mp.weixin.qq.com/s/wF_NmsOBCOBGjzCBX74Gkg',
        date: '2026-12-30',
        summary: '梳理进服第一步该做什么，按时间安排整理国服新手上手流程清单，新手进服可对照跟进。',
        cover: 'assets/img/quanli-guide3.webp'
      }
    ],
    eternal: [
      {
        title: '《代号永恒》：碧海沙滩之上，一场横版冒险正在启程',
        platform: '公众号',
        url: 'https://mp.weixin.qq.com/s/M2zfNrDPnA4vIAUSheYz5Q',
        date: '2026-12-22',
        summary: '从晴日海滩启程的横版卡通冒险：嘉莉海滩、试炼森林到戈尔戈斯洞窟，多层平台跳跃走位，副本一路推进。',
        cover: 'assets/img/eternal-guide1.webp'
      }
    ],
    luna: [
      {
        title: '露娜2拾光之约加点别抄作业：先弄清三个问题（附资讯入口）',
        platform: '公众号',
        url: 'https://mp.weixin.qq.com/s/RJ_vLMzEJ2cj3jc0Yk2r5A',
        date: '2026-12-28',
        summary: '不给现成加点表，先想清三个问题：大部分时间在做什么、配什么装、跟什么版本，加点才不容易抄错。',
        cover: 'assets/img/luna-guide1.webp'
      },
      {
        title: '《露娜2拾光之约》认准入口，避开四种假页面',
        platform: '公众号',
        url: 'https://mp.weixin.qq.com/s/X3qrSxqpdkJwgs0ydz7N-g',
        date: '2026-12-29',
        summary: '教玩家认准正规入口，避开“高速下载”“一键安装”等四种仿冒假页面，下载前先核对。',
        cover: 'assets/img/luna-guide2.webp'
      },
      {
        title: '露娜2坐骑和宠物不是装饰：养成先看这几点',
        platform: '公众号',
        url: 'https://mp.weixin.qq.com/s/MfTkWQlzcXFdI7MJpuvqXg',
        date: '2026-12-30',
        summary: '坐骑和宠物不只是装饰，养成前先看这几点，避免资源点错、走弯路。',
        cover: 'assets/img/luna-guide3.webp'
      }
    ],
    elf: [],
    ice: [
      {
        title: '从新手村无名小卒到一战封神，小小屠龙冰雪传奇把青春那套又搬回来了',
        platform: '公众号',
        url: 'https://mp.weixin.qq.com/s/0Ez4hZ4nM2vU3kc8W-AJuA',
        date: '2026-11-20',
        summary: '怀旧向冰雪复古：从新手村无名小卒慢慢熬到土城成名，老传奇的成长氛围又回来了。',
        cover: 'assets/img/ice-guide1.webp'
      }
    ],
    lian: [],
    taoyuan: [
      {
        title: '找个能随时组队的三国手游，《桃园将帅录》这几点挺省心',
        platform: '公众号',
        url: 'https://mp.weixin.qq.com/s/bGVvvbKdfs4MW_YlY0Xtdg',
        date: '2026-11-29',
        summary: '主打随时组队的三国手游：从组队节奏到日常福利，聊聊《桃园将帅录》适合休闲玩家的几点。',
        cover: 'assets/img/taoyuan-guide1.webp'
      }
    ],
    cq: [
      {
        title: '3D传奇下载路径与新手福利：参加行会活动前可以先看这篇',
        platform: '公众号',
        url: 'https://mp.weixin.qq.com/s/1eaBB75Thy1uHHTdveht1A',
        date: '2026-12-10',
        summary: '梳理下载路径与新手福利，从组队集结到攻城配合，参加行会活动前可以先看这篇。',
        cover: 'assets/img/cq-guide1.webp'
      }
    ]
  };

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  function gameIdFromPath() {
    var m = location.pathname.match(/game-([a-z0-9]+)\.html/);
    return m ? m[1] : null;
  }

  function render() {
    var id = gameIdFromPath();
    var box = document.getElementById('guideList');
    var sec = document.getElementById('guides');
    if (!box || !sec || !id) return;

    var list = GUIDES[id] || [];
    if (!list.length) { sec.hidden = true; return; }
    sec.hidden = false;

    box.innerHTML = list.map(function (g) {
      var cover = g.cover
        ? '<figure class="guide-cover"><img src="' + esc(g.cover) + '" alt="' + esc(g.title) + ' 封面" loading="lazy" decoding="async"></figure>'
        : '';
      var meta = '<span class="guide-meta">' +
        (g.platform ? '<span class="guide-tag">' + esc(g.platform) + '</span>' : '') +
        (g.date ? '<time class="guide-date">' + esc(g.date) + '</time>' : '') +
        '</span>';
      var summary = g.summary ? '<span class="guide-sum">' + esc(g.summary) + '</span>' : '';
      return '<a class="guide-card" href="' + esc(g.url) + '" target="_blank" rel="noopener noreferrer">' +
        cover +
        '<span class="guide-body">' + meta +
        '<b class="guide-title">' + esc(g.title) + '</b>' + summary +
        '<span class="guide-go">查看原文<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h13M13 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></span>' +
        '</span></a>';
    }).join('');
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', render);
  } else {
    render();
  }
})();
