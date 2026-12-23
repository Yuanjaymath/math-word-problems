(function () {
  const app = document.getElementById('app');
  const STEPS = ['瞭解題意', '設未知數', '列方程式', '解方程式', '驗算作答'];
  const list = window.QUADRATIC;
  const ICON = {
    home: '<path d="M3 11.5 12 4l9 7.5M6 10v10h12V10M10 20v-6h4v6"/>',
    list: '<path d="M9 6h12M9 12h12M9 18h12M4 6h.01M4 12h.01M4 18h.01"/>',
    book: '<path d="M12 6.5C10 5 7 4.5 3 5v13.5c4-.5 7 0 9 1.5 2-1.5 5-2 9-1.500V5c-4-.5-7 0-9 1.500zM12 6.500V20"/>',
    play: '<path d="M7 4.500v15l12.500-7.500z" fill="currentColor"/>'
  };
  const nav = (href, icon, label) => `<a class="nav ${icon}" href="${href}"><svg viewBox="0 0 24 24" aria-hidden="true">${ICON[icon]}</svg>${label}</a>`;
  const HOME = nav('#/', 'home', '回首頁');
  const LIST = nav('#/quadratic', 'list', '回題目列表');

  function menu() {
    return `<div class="menu"><div class="menu-pic">
      <img src="docs/images/menu.jpg" width="1672" height="941" alt="應用問題選單">
      <a class="hot1" href="#/linear" aria-label="一元一次應用問題"></a>
      <a class="hot2" href="#/quadratic" aria-label="一元二次應用問題"></a></div></div>`;
  }
  function linear() {
    return `<div class="wrap"><nav class="crumb">${HOME}</nav><h1>一元一次應用問題</h1><p class="q">題目準備中</p></div>`;
  }
  function btn(ok, n, kind, label, cls) {
    return ok ? `<a class="btn ${cls}" href="#/quadratic/${n}/${kind}" aria-label="第 ${n} 題${label}">${label}</a>`
              : `<span class="btn off">${label}製作中</span>`;
  }
  function quadratic() {
    return `<div class="wrap wide"><nav class="crumb">${HOME}</nav><h1>一元二次應用問題</h1>
      <div class="heads" aria-hidden="true"><b>第 1～16 題</b><b>第 17～32 題</b></div><ol class="list" style="--rows:${Math.ceil(list.length / 2)}">` +
      list.map((p, i) => `<li class="item"><span class="num">${i + 1}</span><p>${p.q}</p><div class="btns">
        ${btn(p.solution, i + 1, 'solution', '詳解', '')}${btn(p.video, i + 1, 'video', '教學影片', 'v')}</div></li>`).join('') + '</ol></div>';
  }
  function solution(p, n) {
    const other = p.video ? nav(`#/quadratic/${n}/video`, 'play', '看教學影片') : '';
    return `<div class="wrap"><nav class="crumb">${LIST}${other}</nav><h1>第 ${n} 題　詳解</h1><p class="q">${p.q}</p>` +
      p.solution.map((h, i) => `<section class="step"><h2>${i + 1}. ${STEPS[i]}</h2>${h}</section>`).join('') + '</div>';
  }
  function video(p, n) {
    const ch = (window.CHAPTERS || {})[p.video] || [];
    const other = p.solution ? nav(`#/quadratic/${n}/solution`, 'book', '看詳解') : '';
    return `<div class="wrap"><nav class="crumb">${LIST}${other}</nav><h1>第 ${n} 題　教學影片</h1>
      <video controls playsinline preload="metadata" src="docs/videos/${p.video}" poster="docs/videos/${p.video.replace('.mp4', '.jpg')}"></video>
      <div class="chaps">${ch.map((t, i) => `<button type="button" data-t="${t}">${i + 1}. ${STEPS[i]}</button>`).join('')}</div></div>`;
  }
  function bindVideo() {
    const v = app.querySelector('video');
    if (!v) return;
    const bs = [...app.querySelectorAll('.chaps button')];
    bs.forEach(b => b.addEventListener('click', () => { v.currentTime = +b.dataset.t; v.play(); }));
    v.addEventListener('timeupdate', () => {
      let k = 0;
      bs.forEach((b, i) => { if (v.currentTime >= +b.dataset.t - 0.05) k = i; });
      bs.forEach((b, i) => b.classList.toggle('on', i === k));
    });
  }
  function route() {
    const [, sec, n, kind] = location.hash.split('/');
    const p = list[n - 1];
    if (sec === 'linear') app.innerHTML = linear();
    else if (sec === 'quadratic' && p && p[kind] && kind === 'solution') app.innerHTML = solution(p, n);
    else if (sec === 'quadratic' && p && p[kind] && kind === 'video') app.innerHTML = video(p, n);
    else if (sec === 'quadratic') app.innerHTML = quadratic();
    else app.innerHTML = menu();
    bindVideo();
    window.scrollTo(0, 0);
  }
  window.addEventListener('hashchange', route);
  route();
})();
