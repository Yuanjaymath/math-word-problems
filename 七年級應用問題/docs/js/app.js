(function () {
  const app = document.getElementById('app');
  const STEPS = ['瞭解題意', '設方程式', '列方程式', '解方程式', '驗算作答'];
  const list = window.LINEAR;
  const ICON = {
    home: '<path d="M3 11.5 12 4l9 7.5M6 10v10h12V10M10 20v-6h4v6"/>',
    list: '<path d="M9 6h12M9 12h12M9 18h12M4 6h.01M4 12h.01M4 18h.01"/>',
    book: '<path d="M12 6.5C10 5 7 4.5 3 5v13.5c4-.5 7 0 9 1.5 2-1.5 5-2 9-1.500V5c-4-.5-7 0-9 1.500zM12 6.500V20"/>',
    play: '<path d="M7 4.500v15l12.500-7.500z" fill="currentColor"/>'
  };
  const nav = (href, icon, label) => `<a class="nav ${icon}" href="${href}"><svg viewBox="0 0 24 24" aria-hidden="true">${ICON[icon]}</svg>${label}</a>`;
  const HOME = nav('../index.html', 'home', '回首頁');
  const LIST = nav('#/linear', 'list', '回題目列表');

  function btn(ok, n, kind, label, cls) {
    return ok ? `<a class="btn ${cls}" href="#/linear/${n}/${kind}" aria-label="第 ${n} 題${label}">${label}</a>`
              : `<span class="btn off">${label}製作中</span>`;
  }
  function linear() {
    const column = (start,end) => {
      const rows = list.slice(start-1,end).map((p,i)=>{
        const n=start+i;
        return `<li class="item"><span class="num">${n}</span><p>${p.q}</p><div class="btns">
        ${btn(p.solution,n,'solution','詳解','')}${btn(p.video,n,'video','教學影片','v')}</div></li>`;
      }).join('');
      return `<section><h2>第 ${start}～${end} 題</h2><ol class="list" start="${start}">${rows}</ol></section>`;
    };
    return `<div class="wrap wide"><nav class="crumb">${HOME}</nav><h1>一元一次應用問題</h1>
      <div class="ranges">${column(1,20)}${column(21,40)}</div></div>`;
  }
  function solution(p, n) {
    const other = p.video ? nav(`#/linear/${n}/video`, 'play', '看教學影片') : '';
    return `<div class="wrap"><nav class="crumb">${LIST}${other}</nav><h1>第 ${n} 題　詳解</h1><p class="q">${p.q}</p>` +
      p.solution.map((h, i) => `<section class="step"><h2>${i + 1}. ${STEPS[i]}</h2>${h}</section>`).join('') + '</div>';
  }
  function video(p, n) {
    const ch = (window.CHAPTERS || {})[p.video] || [];
    const other = p.solution ? nav(`#/linear/${n}/solution`, 'book', '看詳解') : '';
    return `<div class="vpage"><div class="vbar"><nav class="vnav">${LIST}${other}</nav><h1 aria-label="第 ${n} 題　教學影片">第 ${n} 題</h1>
      <div class="chaps">${ch.map((t, i) => `<button type="button" data-t="${t}">${i + 1}. ${STEPS[i]}</button>`).join('')}</div><b class="vby">鍾元杰 老師 製作</b></div>
      <div class="vbox"><video controls playsinline preload="metadata" src="docs/videos/${p.video}" poster="docs/videos/${p.video.replace('.mp4', '.jpg')}"></video></div></div>`;
  }
  function bindVideo() {
    const v = app.querySelector('video');
    if (!v) return;
    const bs = [...app.querySelectorAll('.chaps button')];
    bs.forEach(b => b.addEventListener('click', () => { v.currentTime = +b.dataset.t; v.play().catch(e=>{if(e.name!=='AbortError')console.error(e)}); }));
    v.addEventListener('timeupdate', () => {
      let k = 0;
      bs.forEach((b, i) => { if (v.currentTime >= +b.dataset.t - 0.05) k = i; });
      bs.forEach((b, i) => b.classList.toggle('on', i === k));
    });
  }
  function route() {
    const [, sec, n, kind] = location.hash.split('/');
    const p = list[n - 1];
    if(sec==='linear' && p && kind==='solution') app.innerHTML=solution(p,n);
    else if(sec==='linear' && p && kind==='video') app.innerHTML=video(p,n);
    else app.innerHTML=linear();
    document.body.classList.toggle('watching', !!app.querySelector('.vpage'));
    bindVideo();
    window.scrollTo(0, 0);
  }
  window.addEventListener('hashchange', route);
  route();
})();
/* route21 */
document.addEventListener('click',event=>{
 const b=event.target.closest('.travel21 button[data-hour]');
 if(!b)return;
 const section=b.closest('section');
 section.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));
 section.querySelectorAll('figure').forEach((x,j)=>x.hidden=j!==Number(b.dataset.hour));
});
