// Thin line controls on the frame, pixel sprites on the railway.
function glyph(name) {
  const paths = {
    sun:'M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.4 1.4m11.2 11.2L19 19M5 19l1.4-1.4M17.6 6.4L19 5M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0',
    moon:'M20.8 14A9 9 0 0 1 10 3.2 9 9 0 1 0 20.8 14Z',
    pause:'M9 6v12m6-12v12',play:'M7 5v14l11-7Z'
  };
  return `<svg aria-hidden="true" class="glyph ${name}" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="${paths[name]}"/></svg>`;
}
function stage(scene, social) {
  return `<div class="hero">
  <section class="stage" data-stage data-paused="false" aria-label="风景">
    <div class="frame">${scene}</div>
    <div class="caption">
      <p class="stage-plate"><span class="plate-sakura">No. 01　樱花书屋</span><span class="plate-coast">No. 02　海边夏日</span><span class="plate-observatory">No. 03　星夜观测站</span><span class="plate-farm">No. 04　原野农场</span></p>
      <div class="stage-ctrl" role="group" aria-label="风景控制">
        <button class="stage-btn" data-stage-light="day" aria-label="午后" aria-pressed="true">${glyph('sun')}</button>
        <button class="stage-btn" data-stage-light="night" aria-label="入夜" aria-pressed="false">${glyph('moon')}</button>
        <button class="stage-btn" data-stage-pause aria-label="暂停风景" aria-pressed="false">${glyph('pause')}${glyph('play')}</button>
      </div>
    </div>
  </section>
  <div class="sign">
    <p class="folio">深圳　/　深圳大学智能科学与技术硕士在读</p>
    <h1>陈柯羲<i>柯西</i> <span>Alakazam</span></h1>
    <p class="discipline">AI　/　AGENT　/　RAG</p>
    <p class="intro">我做 AI Agent 和检索系统。也喜欢做游戏、听音乐、写长文，把古怪的想法做成能逛的小世界。</p>
    <p class="open-now">书屋营业中　·　深圳 <time id="dash-clock"></time>　·　<span id="dash-meta"></span></p>
    <div class="actions"><a href="#projects">看代表作品　↓</a><a href="posts/index.html">技术文章 ↗</a></div>
    ${social}
  </div>
</div>`;
}
const css = `
.stage-plate span{display:none}
html[data-skin="sakura"] .plate-sakura,html[data-skin="coast"] .plate-coast,
html[data-skin="observatory"] .plate-observatory,html[data-skin="farm"] .plate-farm{display:inline}
.dash{display:grid;grid-template-columns:minmax(0,1fr) 306px;gap:var(--s8) var(--s9)}
.dash-head{grid-column:1/-1;position:relative;min-width:0;scroll-margin-top:16px}
.dash-side{min-width:0;position:sticky;top:var(--side-top,16px);align-self:start}
.dash-body{min-width:0}
.dash-tabs{display:grid;grid-template-columns:repeat(5,minmax(0,1fr))}
.dash-tab{position:relative;height:80px;color:var(--ink);font-size:17px;text-decoration:none;letter-spacing:.1em}
.dash-tab::before{content:'';position:absolute;left:0;right:0;top:43px;height:3px;background:var(--rail)}
.dash-tab:first-child::before{left:50%}.dash-tab:last-child::before{right:50%}
.dash-tab::after{content:'';position:absolute;left:50%;transform:translateX(-50%);top:37px;width:11px;height:11px;background:var(--surface);border:2px solid var(--rail);border-radius:50%}
.dash-tab .stn{position:absolute;left:50%;bottom:0;transform:translateX(-50%);white-space:nowrap}
.dash-tab[aria-selected="true"]::after{background:var(--mark);border-color:var(--paper);outline:2px solid var(--mark)}
.dash-tab[aria-selected="true"] .stn,.dash-tab:hover{color:var(--mark);font-weight:600}
.branch{display:flex;justify-content:center;gap:var(--s5);margin-top:var(--s4)}
.branch a{color:var(--ink-2);text-decoration:none;padding:4px 0}
.branch a[aria-current]{color:var(--rail);border-bottom:2px solid}
.dash-track{position:absolute;inset:0;pointer-events:none}
.dash-walk{position:absolute;left:0;top:0;width:40px;height:40px;pointer-events:none;transform:translate(var(--x,0),var(--y,0));image-rendering:pixelated}
.dash-walk .art{display:block;width:40px;height:40px;transform-origin:center bottom;animation:hop 280ms steps(2) infinite;animation-play-state:paused}
.dash-walk.walking .art{animation-play-state:running}
.tabpane:not(.on){display:none}
.tabpane.on{animation:px-pane-in .22s cubic-bezier(.22,1,.36,1) backwards}
.tabpane>.panel{border:0;box-shadow:none;margin-bottom:0;padding:0;background:none}
.dash-side .panel{margin-bottom:var(--s6)}.dash-side .panel:last-child{margin-bottom:0}
@keyframes hop{0%,100%{transform:translateY(0)}50%{transform:translateY(-2px)}}
@keyframes px-pane-in{from{opacity:.35;transform:translateY(6px)}to{opacity:1;transform:none}}
@media(max-width:1080px){
  .dash{grid-template-columns:minmax(0,1fr)}
  .dash-side{position:static;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:var(--s6)}
  .wgrid{grid-template-columns:repeat(2,minmax(0,1fr))}
}
.museum-more{line-height:24px}.museum-more a,.more a{color:var(--ink);text-underline-offset:5px}
/* 「查看全部仓库」与仓库汇总行同一行、靠右 */
#projects .museum-more{justify-content:flex-end;margin-top:-24px}
/* ---------- 精选项目与开源贡献（工坊顶部，柯西 2026-10-03；V20 第 6.9 节）----------
   精选是**显式两列**、第一张跨满两列左图右文（auto-fit 在宽主栏会变 3 列，第三张的跨列放不进第一行剩下的 1 列）；
   ≤760 回到单列上图下文。不给卡片加类名：check-workshop.js 按 class="pjcard" 精确计数。
   封面统一 16:10（assets/projects/*.jpg，由 build/_make-covers.py 生成），object-fit:cover 只是兜底。
   卡片是海报材质（纸卡）；文字只用 projects.js 里 10-03 确认过的内容（B03）。 */
.pjblock{margin:0 0 var(--s6)}
.pjhead{display:flex;align-items:center;gap:8px;margin:0 0 var(--s3)}
.pjgrid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr))}
.pjgrid>.pjcard:first-child{grid-column:1/-1;display:grid}

.pjcard{display:flex;flex-direction:column;background:var(--surface);border:1px solid var(--line);box-shadow:var(--lift);
  color:var(--ink);text-decoration:none;transition:background .12s}
.pjcard:hover{background:var(--raised)}
.pjshot{display:block;aspect-ratio:16/10;overflow:hidden;background:var(--raised);border-bottom:1px solid var(--line)}
.pjshot img{display:block;width:100%;height:100%;object-fit:cover}
.pjbody{display:flex;flex:1;flex-direction:column;gap:var(--s2);padding:var(--s4)}
.pjh{display:flex;align-items:baseline;justify-content:space-between;gap:var(--s2);flex-wrap:wrap}
.pjname{line-height:32px;overflow-wrap:anywhere}
.pjrole{line-height:24px;font-style:normal;white-space:nowrap}
.pjevent{margin:0;font-family:var(--read);font-size:14px;line-height:22px;color:var(--ink-2)}
.pjtag{margin:0;font-family:var(--read);font-size:16px;line-height:26px;color:var(--ink)}
.pjstack{display:flex;flex-wrap:wrap;gap:4px}
.pjstack i{font-size:12px;line-height:24px;font-style:normal;padding:0 8px;background:var(--raised);color:var(--tx-tag)}
/* 事实列表 */
.pjfacts{display:flex;flex-direction:column;margin:0}
.pjfacts i{display:block;font-family:var(--read);font-style:normal;font-size:14px;line-height:22px;color:var(--ink-2)}

.pjgo{display:flex;align-items:center;gap:var(--s2);width:fit-content;margin-top:auto;padding-top:var(--s3);font-size:12px;line-height:24px;
  color:var(--ink);text-decoration:underline;text-underline-offset:5px}
/* 开源贡献：无封面、1px 虚线控件边（虚线表示「参与别人的项目」），视觉上比精选弱一档 —— 作者和贡献者不能长得一样 */
.pjcontrib{margin-top:var(--s6)}

.pjcname{display:flex;align-items:baseline;gap:var(--s2);flex-wrap:wrap;margin:0 0 var(--s2)}
.pjcname b{font-size:24px;line-height:32px;font-weight:normal;color:var(--ink)}
.pjcname i{font-style:normal;font-family:var(--read);font-size:14px;line-height:22px;color:var(--ink-2)}
.pjcbox .pjgo{padding-top:var(--s2)}
#calendar .se{min-height:58px;gap:8px}
#calendar .se .ic{width:24px;height:24px}
.museum-zone-title{margin:8px 0 16px;gap:12px;line-height:24px}
.shelf-tab,.museum-filter{padding:8px 12px}
.shelf-status,.gfoot{line-height:24px}
.is-article .artpage,.is-article .cmtpanel{max-width:860px}.is-article .artbody{max-width:42rem;line-height:1.9}
/* 有目录的文章（柯西 2026-09-20：目录放左边）面板放宽到 1000px：
   860 - 48(面板内边距) - 200(目录栏) - 28(栏间距) = 584px，比从前的阅读宽度
   42rem(672px) 还窄；放宽后正文正好拿回 672px。 specificity 必须比上面那条
   .is-article .artpage 高一级（多个 .has-toc），否则同特异性下还是 860 赢。 */
.is-article .artpage.has-toc{max-width:1000px}
.is-article .artcover img{border:0;box-shadow:none}
@media(max-width:760px){
.dash{gap:var(--s5)}
.dash-walk,.dash-walk .art{width:32px;height:32px}
.dash-tab{height:70px;font-size:15px}
.dash-tab::before{top:35px}.dash-tab::after{top:29px}
.dash-side{grid-template-columns:minmax(0,1fr)}
.panel{padding:var(--s4);margin-bottom:var(--s7)}
.rgrid,.wgrid{grid-template-columns:minmax(0,1fr)}.rfoot{display:none}#projects .museum-more{margin-top:20px;justify-content:center}
.pjgrid{grid-template-columns:minmax(0,1fr)}.pjgrid>.pjcard:first-child{display:flex;flex-direction:column}

.gstrip img{height:96px}.museum-zone-title{flex-wrap:wrap}.douban-mark-link{margin-left:0}}
/* ===== 窄屏横向溢出的源头（2026-09-20 量出来的，别再当"环境问题"） =====
   ⚠️ 这条**必须留在本文件**：本文件是样式表里最后一份，写进 gen.js 会被上面的
   .shelf-tab 覆盖（同特异性、后来者胜），看着改了其实没生效。
   （另一个源头「面板底部作物架」.dc-shelf 随 V20 删了。）

   博物馆的 5 个分类按钮（全部1198 / 影287 / 书44 / 音乐571 / 游戏296）
      一行天然要 354px，而它所在面板的内容宽只有 320px→242 / 360px→282 /
      375px→297 / 390px→312。实测 360px 就已经顶出面板外（页面横向溢出 9px）。
      先收紧内边距（375px 以上这样就是一行了），再允许折行兜底 ——
      折行只在真的放不下时发生，不是把窄屏都变成两行。
      ⚠️ 不能用 overflow-x:auto：内容会藏进滚动条后面，DOM 里查得到、屏幕上看不见。 */
@media(max-width:430px){
  .shelf-bar{flex-wrap:wrap;gap:4px}
  .shelf-tab{padding:8px 4px}
  .shelf-tab i{padding:0 2px}
  /* 书架固定 3 列（第 6.8 节）；海报名「szuDesktop · 荔枝庭院」像素 24 要 264px，320 屏卡内只有约 220（第 6.9 节） */
  .shelf{grid-template-columns:repeat(3,minmax(0,1fr))}
}
/* ===== 按压反馈（2026-09-22，对标 jonbrown66/pixel-portfolio 的 .pixel-button）=====
   像素按钮的三态手感：hover 上浮 ▸ active 下沉 + 落影收缩，"按得下去"。
   gen.js 里 .tool/.soc/.share-btn 各写过 :active，但全部被本文件同特异性、
   后加载的 hover 规则压住（.toolbar .tool:hover 是 0,3,0，.tool:active 只有
   0,2,0）—— 首页工具栏和社交牌其实一直按不下去；项目卡、相馆图、侧栏果实、
   翻页按钮等其余可点元素则一个 :active 都没有，点下去毫无回馈。
   ⚠️ :active 必须写在本文件：这里是样式表最后一份，写 gen.js 会被上面的
      hover 压掉，看着改了其实不生效（同特异性、后来者胜）。
   ⚠️ .tool 的生效层在 .toolbar .tool:hover（0,3,0），active 也要带上前缀；
      文字链（.more a / .museum-more a）是 inline，transform 不生效，
      用 position:relative + top 偏移。
   ⚠️ 同位移值的合并成一条选择器列表：规则总数有 1900 的棘轮预算
      （check-css-budget），一个控件一条 :active 放不下。 */
/* V20 第 6.15 节：所有按下态统一成「下沉 2px + 收起落影」，一条规则管完（含页脚快捷栏 .hb）。 */
.dash-tab:active,.sign .soc:active,.stage-btn:active,.cbtn:active,.gal-item:active,
.museum-item a:active,.gstrip .gp:active,.exc > a:active,.apg:active,.museum-page-btn:active:not(:disabled),
.shelf-tab:active,.museum-filter:active,.copy-code:active,
.rcard:active,.wcard-link:active,.pjcard:active,.abtn:active,.hb:active{transform:translateY(2px);box-shadow:none}
.more a:active,.museum-more a:active{position:relative;top:1px}
/* 触屏没有"悬停"：tap 之后 :hover 会粘在元素上（卡片一直浮着、一直黄底），
   桌面看不出、手机必现。参照项目用 @media (hover:hover) 正向包 hover；
   本站 hover 横跨 gen.js 与本文件两份样式表，改用中和法：一个块把位移类
   hover 在触屏上一律摁平（背景色粘滞比位移轻，留着不动）。
   ⚠️ 同样必须写在本文件：.toolbar .tool:hover / .rcard:hover 的生效层在这里。 */
@media (hover:none){
  .dash-tab:hover,.sign .soc:hover,.cbtn:hover,.rcard:hover,.pjcard:hover,
  .wcard-link:hover,.gal-item:hover,.gstrip .gp:hover,.exc > a:hover,
  .abtn:hover,.apg:hover,.tool:hover,.tool:focus-visible,.soc:hover,.soc:focus-visible,
  .share-btn:hover,.hb:hover,.tl-item:hover{transform:none}
}
/* 卡片轻微上移并渐显：280ms，35ms 交错且最多等待 175ms。
   backwards 只管理入场，不占住 hover/active；减少动效时内容保持可见。 */
@keyframes px-card-in{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}
.rcard,.pjcard,.tl-card,.gstrip .gp,.exc,.gal-item,.museum-item,.wcard{animation:px-card-in .28s cubic-bezier(.22,1,.36,1) backwards;animation-delay:min(calc(var(--i,0)*35ms),175ms)}
`;

module.exports = {glyph, stage, css};
