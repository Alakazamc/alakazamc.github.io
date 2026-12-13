const fs = require('fs');
const path = require('path');
const { esc } = require('./md.js');
const safeJSON = data => JSON.stringify(data).replace(/</g, '\\u003c');
const labels = { week: '本周', all: '所有时间' };

/* 每行的序号格就是播放键：不新增列、不动版式，点一下播/暂停。
   序号 → 悬停冒出播放三角 → 播放中变成暂停竖条 → 没音源时变灰。
   （ℹ️ 音源是网易云的公开外链重定向：https://music.163.com/song/media/outer/url?id=<id>.mp3
     免登录、免密钥、不含糊 —— 浏览器自己跟随 302 到 126 的 CDN。缺点是
     受版权限制的部分歌曲取不到音频，这时按失败处理，落到网易云的页面去。） */
function rows(tracks) {
  return tracks.map(track => `<li class="music-row"><button type="button" class="music-play" data-music-play="${esc(track.id)}" aria-label="试听 ${esc(track.title)}"><span class="music-rank">${track.rank.toString().padStart(2, '0')}</span><svg class="ic music-ic music-ic-play" viewBox="0 0 16 16" aria-hidden="true"><use href="#px-play"></use></svg><svg class="ic music-ic music-ic-pause" viewBox="0 0 16 16" aria-hidden="true"><use href="#px-pause"></use></svg></button><a href="${esc(track.url)}" title="${esc(track.title + ' · ' + track.artist)}" target="_blank" rel="noopener noreferrer"><span class="music-track"><b>${esc(track.title)}</b><small>${esc(track.artist)}</small></span></a></li>`).join('');
}

function render() {
  const data = JSON.parse(fs.readFileSync(path.join(__dirname, 'data/netease.json'), 'utf8'));
  const first = data.week[0];
  return `<div class="record-player" aria-hidden="true"><div class="record-deck"><div class="record-disc"><img class="record-label" ${first ? 'src="' + esc(first.cover + '?param=96y96') + '"' : ''} width="36" height="36" alt="" referrerpolicy="no-referrer" ${first ? '' : 'hidden'}></div><i class="record-arm"></i><i class="record-light"></i></div><div class="record-speaker"></div></div>
  <div class="music-bar" role="group" aria-label="试听控制"><button type="button" class="music-transport" data-music-toggle aria-label="播放${first ? ' ' + esc(first.title) : ''}"><svg class="music-ic music-ic-play" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path transform="translate(1 0)" d="M2 1 15 8 2 15Z"/></svg><svg class="music-ic music-ic-pause" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d="M3 1h3.5v14H3zM9.5 1H13v14H9.5z"/></svg></button><span class="music-seek" data-music-seek aria-hidden="true"><span class="music-seek-fill" data-music-fill></span></span><span class="music-time" data-music-time>试听</span></div>
  <p class="music-now" role="status" aria-live="polite">${first ? esc(first.title + ' · ' + first.artist) : '还没有听歌记录'}</p>
  <details class="music-ranking"><summary>听歌排行<span aria-hidden="true">＋</span></summary>
  <div class="music-tabs" role="group" aria-label="音乐收藏与排行">${Object.entries(labels).map(([key, label]) => `<button type="button" data-music-period="${key}" aria-pressed="${key === 'week'}">${label}</button>`).join('')}</div>
  <p class="music-selection"><span data-music-heading>本周听歌排行</span><a class="music-listen" href="${first ? esc(first.url) : 'https://music.163.com/#/user/home?id=' + data.uid}" target="_blank" rel="noopener noreferrer">去网易云听 ↗</a></p>
  <ol class="music-list">${rows(data.week.slice(0, 5))}</ol><p class="music-empty" ${data.week.length ? 'hidden' : ''}>这段时间还没有听歌记录。</p>
  <div class="music-pager"><button type="button" data-music-prev aria-label="上一页听歌排行" disabled>上一页</button><span data-music-page role="status" aria-live="polite">${data.week.length ? '1–' + Math.min(5, data.week.length) : '0'} / ${data.week.length}</span><button type="button" data-music-next aria-label="下一页听歌排行" ${data.week.length <= 5 ? 'disabled' : ''}>下一页</button></div></details>
  <p class="music-source"><a href="https://music.163.com/#/user/home?id=${data.uid}" target="_blank" rel="noopener noreferrer">网易云 · Alakazam__ ↗</a><span>更新 <time data-music-updated datetime="${esc(data.updatedAt)}">${esc(data.updatedAt.slice(0, 10))}</time></span></p>
  <script id="music-data" type="application/json">${safeJSON(data)}</script>`;
}

const css = `
#music{scroll-margin-top:24px;font-size:12px;line-height:20px}
.music-tabs{display:grid;grid-template-columns:repeat(auto-fit,minmax(64px,1fr));gap:8px;margin:8px 0}
/* V20 第 6.6 节：功能与标记不变，只换材质。按钮是搪瓷徽章（选中站牌色，悬停浮起色只给未选中的那枚，
   免得选中键悬停时站牌色字压在浮起色上）；唱片盘、唱臂、指示灯仍是像素画。 */
#music button:where(:not([data-music-play],[data-music-toggle])){font:inherit;line-height:20px;color:var(--ink);background:var(--surface);border:1px solid var(--line);box-shadow:none;padding:4px 8px}
#music button:where(:not([data-music-play],[data-music-toggle])):not([aria-pressed="true"]):hover:not(:disabled){background:var(--raised)}
#music button[aria-pressed="true"]{background:var(--plate);color:var(--on-plate);border-color:var(--plate)}
#music button:disabled{opacity:.4;cursor:default}#music button:active:not(:disabled){transform:translateY(2px);box-shadow:none}
#music a:focus-visible,#music button:focus-visible{outline:2px solid var(--rail);outline-offset:3px}
.record-player{padding:8px;background:var(--raised);border-radius:10px;box-shadow:inset 0 0 0 1px var(--line),var(--lift)}
.record-deck{height:164px;position:relative;background:var(--surface);border-radius:6px}
.record-disc{position:absolute;left:42%;top:10px;margin-left:-72px;width:144px;height:144px;border-radius:50%;display:grid;place-items:center;
 background:repeating-radial-gradient(circle,transparent 0 2px,#ffffff12 2px 3px),conic-gradient(#141620,#45454b,#11141e,#24232a,#10121a,#494950,#13141e);
 box-shadow:0 3px 6px #1114;animation:vinyl 8s linear infinite paused}
@keyframes vinyl{to{transform:rotate(360deg)}}
.record-deck.playing .record-disc{animation-play-state:running}
.record-disc::before{content:"♪";position:absolute;display:grid;place-items:center;width:54px;height:54px;border-radius:50%;background:var(--mark);color:var(--surface);font:28px Georgia}
.record-label.loaded{opacity:1;position:relative}
.record-disc::after{content:'';position:absolute;width:6px;height:6px;border-radius:50%;background:var(--surface)}
.record-label{opacity:0;width:56px;height:56px;border-radius:50%;background:var(--mark);object-fit:cover}
.record-arm{position:absolute;right:12%;top:24px;width:5px;height:89px;background:linear-gradient(90deg,#797779,#eee,#898587);transform:rotate(8deg);transform-origin:50% 0;transition:transform .8s}
.record-arm::before,.record-arm::after{content:'';position:absolute;background:var(--ink);border-radius:50%;width:20px;height:20px;left:-7px;top:-8px}
.record-arm::after{top:82px;width:10px;height:18px;left:-3px;border-radius:2px;background:var(--wood)}
.record-light{position:absolute;bottom:12px;right:12px;border-radius:50%;width:6px;height:6px;background:var(--leaf)}
.record-speaker{height:8px;margin:8px auto 0;width:70%;background:radial-gradient(var(--edge) 1px,transparent 1px) 0 0/4px 4px}
.music-ranking{margin-top:8px;border-top:1px solid var(--line)}
.music-ranking>summary{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:8px 0;list-style:none;color:var(--ink)}
.music-ranking>summary::-webkit-details-marker{display:none}
.music-ranking>summary span{font-size:12px;line-height:12px;transition:transform .18s ease}
/* ⚠️ 这里曾是 16px —— 违反像素字号硬规矩（12/24/36）。旧布局里它躺在右栏深处、
   恰好在 check-layout 的取样视口外逃了检；搬进仪表盘侧栏后被量到（2026-09-26）。
   不是新引入的字号，是旧违规的合规化。 */
.music-ranking[open]>summary span{transform:rotate(45deg)}
.music-ranking>summary:hover{color:var(--rail)}.music-ranking>summary:active{transform:translateY(1px)}
.music-ranking>summary:focus-visible{outline:2px solid var(--rail);outline-offset:3px}
@media(prefers-reduced-motion:reduce){.music-ranking>summary span{transition:none}}
.music-selection{margin:8px 0 4px;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:4px 8px}.music-listen{color:var(--ink);font-size:12px;text-underline-offset:3px}
.music-list{list-style:none;padding:0;margin:0}.music-row{display:grid;grid-template-columns:24px minmax(0,1fr);gap:8px;align-items:center;border-bottom:1px dashed var(--line)}
.music-row:hover{background:var(--raised)}
.music-row a{display:block;min-width:0;padding:8px 0;text-decoration:none;color:var(--ink)}
/* 名次像素 12；曲名与歌手会被截断，用阅读字 14 */
.music-rank{color:var(--rail)}.music-track{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,.65fr);gap:8px;min-width:0}
.music-track b,.music-track small{display:block;font-family:var(--read);font-size:14px;line-height:22px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.music-track b{font-weight:normal}.music-track small{color:var(--ink-2);text-align:right}
/* ---- 序号格 = 试听键 ----
   ⚠️⚠️ 上面那条木牌按钮用 :not([data-music-play]) 排除了它 —— 但排除之后
   **浏览器默认的按钮样式**（灰底、2px outset 黑边、13.33px 字号）会顶上来，
   实测量出来的（第一版只排不管，柯西：「放歌 UI 不好看」的元凶之一）。
   所以这里 reset 必须自己写全，一个都不能省。 */
#music button[data-music-play]{position:relative;width:24px;height:24px;display:grid;place-items:center;padding:0;border:0;background:none;font:inherit;line-height:12px;color:var(--rail)}
/* 排行保留像素图标，主控使用矢量图标。 */
#music .music-ic{display:none}
#music .music-play .music-ic{width:16px;height:16px}
#music .music-transport .music-ic{width:16px;height:16px}
/* 播控条：大按钮 + 进度条 + 时间。⚠️ 唱片机那层是 aria-hidden 的装饰，
   这行必须放在它**外面**，否则键盘和无障碍用户摸不到播放键。 */
.music-bar{display:grid;grid-template-columns:auto minmax(0,1fr) auto;align-items:center;gap:8px;margin-top:8px}
#music .music-transport{display:grid;place-items:center;padding:4px}
#music .music-transport .music-ic-play{display:inline-block}
#music[data-playing="1"] .music-transport .music-ic-play{display:none}
#music[data-playing="1"] .music-transport .music-ic-pause{display:inline-block}
/* 进度条：8px 高的木框槽 + 实心填充，点/拖都能跳（cursor 见 gen.js 的可点光标名单） */
.music-seek{display:block;height:8px;background:var(--raised);border:0}
.music-seek-fill{display:block;height:100%;width:0;background:var(--rail)}
.music-time{font-size:12px;line-height:24px;color:var(--ink-2);font-variant-numeric:tabular-nums;white-space:nowrap}
#music .music-row:not([data-state="playing"]):not([data-state="paused"]) .music-play:hover .music-ic-play{display:inline-block}
#music .music-row[data-state="paused"] .music-ic-play{display:inline-block}
#music .music-row[data-state="playing"] .music-ic-pause{display:inline-block}
#music .music-row[data-state="playing"] .music-rank,#music .music-row[data-state="paused"] .music-rank,#music .music-play:hover .music-rank{visibility:hidden}
.music-row[data-state="failed"] .music-play{opacity:.5}
/* 播放反馈：唱臂从右边摆到唱片上 + 指示灯闪。
   ⚠️ 别让唱片本体转 —— 它是 clip-path 的八角形，一转就成了斜着的方块
   （第一版实测截图很难看）。摆臂 + 闪灯才是唱片机的母语。
   ⚠️ 角度方向：正角把臂尖往**左**推（CSS 屏幕坐标），唱臂在唱片右侧，
   所以「停=8°（收在右边）→ 播=25°（摆上唱片）」。第一版写成 4° 是反的，
   臂立到唱片外面去了 —— 截图量出来的。 */
.record-deck.playing .record-arm{transform:rotate(25deg)}
@keyframes mu-blink{50%{opacity:.15}}
.record-deck.playing .record-light{animation:mu-blink 1s steps(2,end) infinite}
.music-now{margin:8px 0 0;font-family:var(--read);font-size:14px;line-height:22px;color:var(--ink-2)}
.music-pager{display:flex;align-items:center;justify-content:space-between;gap:4px;margin:8px 0}.music-pager [data-music-page]{white-space:nowrap;font-variant-numeric:tabular-nums}
.music-source{display:flex;flex-wrap:wrap;justify-content:space-between;gap:2px 8px;margin:8px 0 0;color:var(--ink-2);line-height:18px}.music-source a{color:var(--ink);text-underline-offset:3px}.music-source>span{white-space:nowrap}.music-empty{margin:12px 0;color:var(--ink-2)}
#music [hidden]{display:none!important}
`;

const script = `(function(){
const root=document.getElementById('music'), data=JSON.parse(document.getElementById('music-data').textContent);
const list=root.querySelector('.music-list'), previous=root.querySelector('[data-music-prev]'), next=root.querySelector('[data-music-next]');
const now=root.querySelector('.music-now'), deck=root.querySelector('.record-deck'), cover=root.querySelector('.record-label');
function renderCover(){ cover.classList.toggle('loaded',cover.naturalWidth>0); }
cover.addEventListener('load',renderCover);
cover.addEventListener('error',renderCover);
renderCover();
const toggle=root.querySelector('[data-music-toggle]'), seek=root.querySelector('[data-music-seek]'), fill=root.querySelector('[data-music-fill]'), timeEl=root.querySelector('[data-music-time]');
if(new URLSearchParams(location.search).get('music')==='albums'){location.replace('museum/index.html?kind=music');return;}
let period='week',page=0;

/* ---- 试听 ----
   音源来自网易云的**公开外链重定向**（outer/url?id=xxx.mp3）：免登录、免密钥，
   浏览器自己跟随 302 跳到 126 的 CDN 拿 mp3。代价是受版权限制的部分歌曲取不到
   音频 —— 那种情况按失败处理，提示去网易云听（每行末尾本来就有这个链接）。 */
const audio=new Audio(); audio.preload='none';
let currentId=null, currentTrack=null, mode='';   // mode: '' | loading | playing | paused | failed

function urlOf(track){ return 'https://music.163.com/song/media/outer/url?id='+track.id+'.mp3'; }
function mmss(s){
 if(!isFinite(s)||s<0)s=0; s=Math.floor(s);
 return Math.floor(s/60)+':'+String(s%60).padStart(2,'0');
}
function paintTime(){
 var d=audio.duration, t=audio.currentTime;
 if(!isFinite(d)||!d){ fill.style.width='0%'; timeEl.textContent=mode==='loading'?'加载中':mode==='failed'?'重试':'试听'; return; }
 fill.style.width=Math.round((t||0)/d*100)+'%';
 timeEl.textContent=mmss(t)+' / '+mmss(d);
}
function paint(){
 list.querySelectorAll('.music-row').forEach(row=>{
  const btn=row.querySelector('[data-music-play]'); if(!btn) return;
  const mine=btn.dataset.musicPlay===String(currentId)&&!!mode;
  row.dataset.state=mine?mode:'';
  btn.setAttribute('aria-label',(mine&&mode==='playing'?'暂停 ':'试听 ')+btn.dataset.trackTitle);
 });
 const on=mode==='playing'||mode==='loading';
 deck.classList.toggle('playing',mode==='playing');
 root.dataset.playing=on?'1':'';
 toggle.setAttribute('aria-label',(mode==='playing'?'暂停 ':'播放 ')+(currentTrack?currentTrack.title:''));
 paintTime();
 if(currentTrack&&(mode==='playing'||mode==='paused')){
  cover.src=currentTrack.cover+'?param=96y96';cover.hidden=false;
  now.textContent=(mode==='playing'?'正在放 · ':'暂停 · ')+currentTrack.title+' — '+currentTrack.artist;
 }else if(mode==='failed'){ now.textContent='这首没有在线音源，去网易云听 ↗'; }
 else{ const first=data[period][page*5];now.textContent=first?first.title+' · '+first.artist:'还没有听歌记录'; }
}
function stop(){ audio.pause(); try{audio.removeAttribute('src');audio.load();}catch(e){} currentId=null;currentTrack=null;mode='';paint(); }
function fail(){ if(mode==='loading'||mode==='playing'||mode==='paused'){mode='failed';paint();} }
function play(track){
 if(!track) return;
 if(track.id===currentId){
  if(mode==='playing'){audio.pause();mode='paused';paint();return;}
  var again=audio.play();if(again&&again.catch)again.catch(fail);return;
 }
 currentId=track.id;currentTrack=track;mode='loading';paint();
 audio.src=urlOf(track);
 var started=audio.play();if(started&&started.catch)started.catch(fail);
}
audio.addEventListener('playing',function(){if(currentTrack){mode='playing';paint();}});
audio.addEventListener('pause',function(){if(currentTrack&&mode==='playing'){mode='paused';paint();}});
audio.addEventListener('error',fail);
audio.addEventListener('timeupdate',paintTime);
audio.addEventListener('loadedmetadata',paintTime);
/* 进度条：按下/拖动都能跳。⚠️ 用 pointer 事件：一套代码覆盖鼠标和触屏 */
function seekTo(clientX){
 var d=audio.duration; if(!isFinite(d)||!d) return;
 var box=seek.getBoundingClientRect();
 if(!box.width) return;
 audio.currentTime=Math.min(1,Math.max(0,(clientX-box.left)/box.width))*d;
 paintTime();
}
seek.addEventListener('pointerdown',function(e){
 if(seek.setPointerCapture)try{seek.setPointerCapture(e.pointerId)}catch(err){}
 seekTo(e.clientX);
});
seek.addEventListener('pointermove',function(e){ if(e.buttons===1) seekTo(e.clientX); });
/* 播控条那颗大按钮：没选过就播当前页第一首，否则播/暂停当前这首 */
toggle.addEventListener('click',function(){
 if(!currentTrack){ play(data[period][page*5]||data[period][0]); return; }
 if(mode==='playing'){audio.pause();mode='paused';paint();return;}
 play(currentTrack);
});
audio.addEventListener('ended',function(){
 const tracks=data[period];if(!currentTrack)return;
 const at=tracks.indexOf(currentTrack), following=tracks[at+1];
 if(following){page=Math.floor((at+1)/5);show();play(following);}else{stop();}
});
list.addEventListener('click',function(event){
 const btn=event.target.closest('[data-music-play]');if(!btn)return;
 play(data[period].find(function(t){return String(t.id)===btn.dataset.musicPlay;}));
});
/* sprite 图标必须走 createElementNS（XHTML 里 innerHTML 塞 <svg> 不解析，
   见 TECH-NOTES 的图标坑）。 */
const SVGNS='http://www.w3.org/2000/svg';
function icon(name){
 const s=document.createElementNS(SVGNS,'svg');s.setAttribute('class','ic music-ic music-ic-'+name);
 s.setAttribute('viewBox','0 0 16 16');s.setAttribute('aria-hidden','true');
 const u=document.createElementNS(SVGNS,'use');u.setAttribute('href','#px-'+name);
 s.appendChild(u);return s;
}
function show(){
 const tracks=data[period],start=page*5,visible=tracks.slice(start,start+5);
 list.replaceChildren();
 visible.forEach(track=>{
  const li=document.createElement('li'),toggle=document.createElement('button'),rank=document.createElement('span'),a=document.createElement('a'),copy=document.createElement('span'),title=document.createElement('b'),artist=document.createElement('small');
  li.className='music-row';
  toggle.type='button';toggle.className='music-play';toggle.dataset.musicPlay=String(track.id);toggle.dataset.trackTitle=track.title;toggle.setAttribute('aria-label','试听 '+track.title);
  rank.className='music-rank';rank.textContent=String(track.rank).padStart(2,'0');
  toggle.append(rank,icon('play'),icon('pause'));
  a.href=track.url;a.target='_blank';a.rel='noopener noreferrer';a.title=track.title+' · '+track.artist;
  copy.className='music-track';title.textContent=track.title;artist.textContent=track.artist;
  copy.append(title,artist);a.append(copy);li.append(toggle,a);list.append(li);
 });
 root.querySelectorAll('[data-music-period]').forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.musicPeriod===period)));
 root.querySelector('[data-music-heading]').textContent=(period==='week'?'本周':'所有时间')+'听歌排行';
 root.querySelector('[data-music-page]').textContent=(tracks.length?(start+1)+'–'+Math.min(start+5,tracks.length):'0')+' / '+tracks.length;
 root.querySelector('.music-empty').hidden=tracks.length>0;
 root.querySelector('.music-empty').textContent='这段时间还没有听歌记录。';
 const updated=data.updatedAt,time=root.querySelector('[data-music-updated]');time.dateTime=updated;time.textContent=updated.slice(0,10);
 previous.disabled=page===0;next.disabled=start+5>=tracks.length;
 const link=root.querySelector('.music-listen');cover.hidden=!visible.length;link.textContent='去网易云听 ↗';
 if(visible.length){cover.src=visible[0].cover+'?param=96y96';link.href=visible[0].url;link.title=visible[0].title;}else{cover.removeAttribute('src');link.href='https://music.163.com/#/user/home?id='+data.uid;link.removeAttribute('title');}
 paint();
}
root.querySelectorAll('[data-music-period]').forEach(button=>button.addEventListener('click',()=>{period=button.dataset.musicPeriod;page=0;show();}));
previous.addEventListener('click',()=>{page--;show();});next.addEventListener('click',()=>{page++;show();});show();
})();`;
module.exports = { render, css, script };
