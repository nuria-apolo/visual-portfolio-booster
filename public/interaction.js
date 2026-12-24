(() => {
  if (window.serifaFeedback) return;
  let volume = 0, lastSound = -Infinity, audio;
  function play(rate) {
    if (!volume || performance.now() - lastSound < 65) return;
    lastSound = performance.now();
    audio ??= new Audio("/media/toque.wav");
    audio.volume = volume * .004;
    audio.preservesPitch = false;
    audio.playbackRate = rate;
    audio.currentTime = 0;
    audio.play().catch(() => {});
  }
  window.serifaFeedback = true;
  try { volume = Number(localStorage.getItem("serifa-volume")) || 0; } catch {}
  if (!(volume >= 0 && volume <= 100)) volume = 0;
  window.addEventListener("serifa-volume", e => {
    volume = Math.max(0, Math.min(100, Number(e.detail) || 0));
    try { localStorage.setItem("serifa-volume", String(volume)); } catch {}
    if (!volume) audio?.pause();
    else play(1);
  });
  document.addEventListener("click", e => {
    const target = e.target.closest?.("button,a,summary,input[type=checkbox],[role=button],.construction-tag");
    if (!target || target.closest(".sound-control") || target.matches(":disabled")) return;
    play(target.matches("a") ? .93 : target.matches("input,[aria-pressed],[role=switch]") ? 1.12 : 1);
  }, true);

  // Only interpolate discrete wheel steps. Leave nested scroll areas and gestures native.
  let frame = 0, goal = 0, last = 0;
  function stop() { cancelAnimationFrame(frame); frame = 0; }
  function tick(now) {
    const delta = goal - scrollY;
    const step = 1 - Math.exp(-Math.max(1, now - last) / 58);
    last = now;
    if (Math.abs(delta) < 3) {
      window.scrollTo({top:goal, behavior:"instant"});
      frame = 0;
      return;
    }
    const before = scrollY;
    window.scrollBy({top:Math.sign(delta)*Math.max(1, Math.abs(delta)*step),behavior:"instant"});
    frame = scrollY === before ? 0 : requestAnimationFrame(tick);
  }
  for (const event of ["pointerdown","touchstart","keydown","pagehide","serifa-motion","popstate"])
    window.addEventListener(event,stop,{passive:true});
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  reduced.addEventListener("change",stop);
  window.addEventListener("wheel", e => {
    if (reduced.matches || document.documentElement.hasAttribute("data-reduce") || !e.cancelable ||
        e.defaultPrevented || e.ctrlKey || e.metaKey || e.shiftKey || e.deltaX ||
        e.deltaMode === 2 || !e.deltaY || (!e.deltaMode && (Math.abs(e.deltaY)<80 || !Number.isInteger(e.deltaY))) ||
        e.target.closest?.("dialog,textarea,select,input,[contenteditable]")) return stop();
    for(let n=e.target;n && n!==document.body;n=n.parentElement)
      if(n.scrollHeight>n.clientHeight && /auto|scroll/.test(getComputedStyle(n).overflowY)) return stop();
    const dy = e.deltaY * (e.deltaMode ? 16 : 1);
    const max = document.documentElement.scrollHeight - innerHeight;
    if (max<=0) return;
    e.preventDefault();
    if (!frame || (goal-scrollY)*dy<0) goal=scrollY;
    goal=Math.max(0,Math.min(max,goal+dy));
    if (!frame) { last=performance.now(); frame=requestAnimationFrame(tick); }
  },{passive:false});
})();
