/* Mahimaa weds Abimanyu — family invitation */
(function () {
  'use strict';

  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  /* ── toast ───────────────────────────────────────────── */
  var toastEl = $('#toast'), toastTimer;
  function toast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add('on');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.classList.remove('on'); }, 2600);
  }

  /* ── opening curtains ────────────────────────────────── */
  var gate = $('#gate');
  if (gate) {
    document.body.classList.add('locked');
    var opened = false;
    function openGate() {
      if (opened) return;
      opened = true;
      gate.classList.add('open');
      document.body.classList.remove('locked');
      setTimeout(function () { gate.remove(); }, 1800);
      playSong();
    }
    $('#gateBtn').addEventListener('click', openGate);
    gate.addEventListener('click', openGate);   // the whole curtain is forgiving too
  }                                             // nothing opens on its own: it waits for a tap

  /* -- the song --------------------------------------------
     A browser will not start audio on its own, so it starts on the same tap
     that opens the curtains. If the file is missing the promise rejects and
     the whole thing quietly disappears: the invitation never depends on it. */
  var song = $('#song'), musicBtn = $('#musicBtn');
  function playSong() {
    if (!song) return;
    song.volume = 0;
    var go = song.play();
    if (!go || !go.then) { fadeIn(); return; }
    go.then(function () {
      fadeIn();
      if (musicBtn) { musicBtn.hidden = false; musicBtn.classList.remove("off"); }
    }, function () {
      // The browser refused the start -- an iPhone on silent will. Leave the button
      // sitting there switched off so it can be tapped by hand. Only a real failure
      // to load the file takes it away, because then there is nothing to tap for.
      if (musicBtn) musicBtn.hidden = !!song.error;
    });
    song.addEventListener('error', function () {
      if (musicBtn) musicBtn.hidden = true;
    });
  }
  function fadeIn() {
    var t0 = Date.now();
    (function step() {
      var k = Math.min(1, (Date.now() - t0) / 1600);
      song.volume = k * 0.55;                   // soft: it sits under the page, not over it
      if (k < 1 && !song.paused) requestAnimationFrame(step);
    })();
  }
  if (musicBtn) {
    musicBtn.addEventListener('click', function (e) {
      e.stopPropagation();
      if (song.paused) { song.play(); fadeIn(); }
      else song.pause();
      musicBtn.classList.toggle('off', song.paused);
      musicBtn.setAttribute('aria-label', song.paused ? 'Play the song' : 'Pause the song');
    });
  }

  /* ── parent names: one line each, every card at the same size ────────── */
  var MAXPX = 24, MINPX = 13, MINSCALE = 0.72, EDGE = 14;   // EDGE keeps names off the card's inner rule
  function fitNames() {
    var heads = $$('.fam-ta');
    if (!heads.length) return;
    // measure clean: full size, no condensing
    heads.forEach(function (h) { h.style.fontSize = MAXPX + 'px'; });
    $$('.fam-ta .nm').forEach(function (n) { n.style.transform = 'none'; });

    // one shared size, driven by the longest name in any card
    var ratio = 1;
    heads.forEach(function (h) {
      var avail = h.clientWidth - EDGE;
      if (avail <= 0) return;
      $$('.nm', h).forEach(function (n) {
        var w = n.getBoundingClientRect().width;
        if (w) ratio = Math.min(ratio, avail / w);
      });
    });
    // `ideal` is the size that would fit with no condensing at all.
    // Above MINPX we just use it. Below, we hold the size up to MINPX and make up
    // the difference by condensing -- but never past MINSCALE, so on a 320px screen
    // the size has to come down the rest of the way or the name breaks the border.
    var ideal = MAXPX * ratio;
    var size = ideal >= MINPX ? Math.min(MAXPX, ideal)
                              : Math.min(MINPX, ideal / MINSCALE);
    size = Math.round(size * 10) / 10;
    heads.forEach(function (h) { h.style.fontSize = size + 'px'; });

    // Shrinking alone would drop the longest name under 11px on a small phone -
    // smaller than the English line beneath it. Hold the size and condense instead.
    // One scale for every name, not one each: two names in a card squeezed by
    // different amounts read as uneven, even though both are centred.
    var scale = 1;
    heads.forEach(function (h) {
      var avail = h.clientWidth - EDGE;
      if (avail <= 0) return;
      $$('.nm', h).forEach(function (n) {
        var w = n.getBoundingClientRect().width;
        if (w > avail) scale = Math.min(scale, avail / w);
      });
    });
    scale = Math.max(MINSCALE, scale);
    $$('.fam-ta .nm').forEach(function (n) {
      n.style.transform = scale < 1 ? 'scaleX(' + scale.toFixed(3) + ')' : 'none';
    });
  }
  var fitTimer;
  function fitSoon() { clearTimeout(fitTimer); fitTimer = setTimeout(fitNames, 120); }
  fitNames();
  window.addEventListener('resize', fitSoon);
  window.addEventListener('orientationchange', fitSoon);
  // Tamil glyph widths are only known once the webfont lands
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(fitNames);
  window.addEventListener('load', fitNames);

  /* ── countdown to the muhurtham ──────────────────────── */
  var TARGET = new Date('2027-02-01T06:00:00+05:30').getTime();
  var cd = $('#cd'), ch = $('#ch'), cm = $('#cm'), cs = $('#cs');
  function pad(n) { return n < 10 ? '0' + n : String(n); }
  function tick() {
    if (!cd) return;
    var left = TARGET - Date.now();
    if (left <= 0) {
      var box = $('#count');
      if (box) box.innerHTML = '<p style="grid-column:1/-1;font-family:var(--serif);font-size:1.6rem;color:var(--gold-300)">The celebration has begun 🎉</p>';
      clearInterval(timer);
      return;
    }
    var s = Math.floor(left / 1000);
    cd.textContent = Math.floor(s / 86400);
    ch.textContent = pad(Math.floor(s / 3600) % 24);
    cm.textContent = pad(Math.floor(s / 60) % 60);
    cs.textContent = pad(s % 60);
  }
  var timer = setInterval(tick, 1000);
  tick();

  /* ── venue tabs ──────────────────────────────────────── */
  $$('.tab').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var v = btn.dataset.v;
      $$('.tab').forEach(function (b) { b.classList.toggle('on', b === btn); });
      $$('.venue').forEach(function (p) { p.classList.toggle('on', p.dataset.v === v); });
    });
  });

  /* ── scroll reveal ───────────────────────────────────── */
  var reveals = $$('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add('in'); });
  }

  /* ── share ───────────────────────────────────────────── */
  var shareBtn = $('#share');
  if (shareBtn) {
    shareBtn.addEventListener('click', function () {
      var data = {
        title: 'Mahimaa weds Abimanyu',
        text: 'திருமண அழைப்பிதழ் — Monday, 1st February 2027, Veppampattu, Chennai.',
        url: location.href
      };
      if (navigator.share) {
        navigator.share(data).catch(function () {});
      } else if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(location.href).then(function () { toast('Link copied'); });
      } else {
        toast(location.href);
      }
    });
  }
})();
