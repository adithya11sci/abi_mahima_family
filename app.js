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
    }
    $('#gateBtn').addEventListener('click', openGate);
    gate.addEventListener('click', openGate);
    setTimeout(openGate, 2600);               // opens by itself; a tap opens it sooner
  }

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
