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
    quanli: [],
    eternal: [],
    luna: [],
    elf: [],
    ice: [],
    lian: [],
    taoyuan: [],
    cq: []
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
