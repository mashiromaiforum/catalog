(function () {
  'use strict';

  var STORAGE_KEY = 'ny2027_wish_seen_v1';
  var COOKIE_KEY = 'ny2027_wish_seen';
  // Auto-expire cleanly after New Year week (Jan 10, 2027 23:59:59 UTC)
  var EXPIRE_AT = Date.UTC(2027, 0, 10, 23, 59, 59);

  var forcePreview = false;
  try {
    forcePreview = /(?:^|[?&])ny2027=1(?:&|$)/.test(window.location.search || '');
  } catch (_) {}

  if (!forcePreview && Date.now() > EXPIRE_AT) return;

  function hasSeen() {
    if (forcePreview) return false;
    try {
      if (localStorage.getItem(STORAGE_KEY) === '1') return true;
    } catch (_) {}
    try {
      if (document.cookie && document.cookie.indexOf(COOKIE_KEY + '=1') !== -1) return true;
    } catch (_) {}
    return false;
  }

  function markSeen() {
    try { localStorage.setItem(STORAGE_KEY, '1'); } catch (_) {}
    try {
      document.cookie = COOKIE_KEY + '=1; max-age=31536000; path=/; SameSite=Lax';
    } catch (_) {}
  }

  if (hasSeen()) return;

  function showPopup() {
    if (document.getElementById('mny27Overlay')) return;
    if (!forcePreview) markSeen();

    var style = document.createElement('style');
    style.id = 'mny27Style';
    style.textContent =
      '#mny27Overlay{position:fixed;inset:0;z-index:1650;display:flex;align-items:center;justify-content:center;padding:16px;' +
      'background:rgba(5,8,15,0.62);backdrop-filter:blur(5px);-webkit-backdrop-filter:blur(5px);' +
      'opacity:0;transition:opacity .28s ease;font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,Inter,sans-serif;}' +
      '#mny27Overlay.mny27-in{opacity:1;}' +
      '#mny27Card{position:relative;width:368px;max-width:100%;border-radius:18px;overflow:hidden;text-align:center;' +
      'background:radial-gradient(circle at 50% -10%,rgba(245,166,35,0.22),rgba(19,25,38,0.97) 58%),linear-gradient(180deg,#151d2e 0%,#0d121d 100%);' +
      'border:1px solid rgba(245,166,35,0.48);' +
      'box-shadow:0 24px 60px rgba(0,0,0,0.72),0 0 0 1px rgba(255,215,120,0.14),0 0 36px rgba(245,166,35,0.16);' +
      'color:#f8fafc;padding:24px 22px 20px;' +
      'transform:translateY(14px) scale(0.95);transition:transform .34s cubic-bezier(0.22,1,0.36,1);}' +
      '#mny27Overlay.mny27-in #mny27Card{transform:translateY(0) scale(1);}' +
      'html[data-theme="light"] #mny27Card{background:radial-gradient(circle at 50% -10%,rgba(245,166,35,0.2),#ffffff 60%),linear-gradient(180deg,#fffdf8 0%,#ffffff 100%);' +
      'color:#0f172a;border-color:rgba(217,119,6,0.42);box-shadow:0 22px 54px rgba(15,23,42,0.24),0 0 28px rgba(245,166,35,0.18);}' +
      'html[data-theme="warm"] #mny27Card{background:radial-gradient(circle at 50% -10%,rgba(245,166,35,0.24),#f7efe0 62%),linear-gradient(180deg,#fbf5e9 0%,#f1e5ce 100%);' +
      'color:#231b12;border-color:rgba(180,112,24,0.48);box-shadow:0 22px 54px rgba(35,27,18,0.32);}' +
      '.mny27-ribbon{position:absolute;top:0;left:0;right:0;height:3px;' +
      'background:linear-gradient(90deg,#f59e0b,#fef08a,#ec4899,#fbbf24,#f59e0b);background-size:220% 100%;animation:mny27Shim 3.2s linear infinite;}' +
      '@keyframes mny27Shim{0%{background-position:0% 50%}100%{background-position:220% 50%}}' +
      '.mny27-close{position:absolute;top:11px;right:11px;z-index:3;width:28px;height:28px;border-radius:50%;' +
      'border:1px solid rgba(255,255,255,0.14);background:rgba(255,255,255,0.07);color:#cbd5e1;font-size:15px;line-height:1;' +
      'cursor:pointer;display:inline-flex;align-items:center;justify-content:center;transition:background .15s,color .15s,transform .15s;}' +
      '.mny27-close:hover{background:rgba(239,68,68,0.26);border-color:rgba(239,68,68,0.6);color:#fff;transform:scale(1.06);}' +
      'html[data-theme="light"] .mny27-close,html[data-theme="warm"] .mny27-close{background:rgba(15,23,42,0.06);border-color:rgba(15,23,42,0.14);color:#475569;}' +
      'html[data-theme="light"] .mny27-close:hover,html[data-theme="warm"] .mny27-close:hover{background:rgba(239,68,68,0.14);color:#dc2626;}' +
      '.mny27-fx{position:absolute;inset:0;pointer-events:none;overflow:hidden;}' +
      '.mny27-dot{position:absolute;top:-10px;border-radius:2px;opacity:0;animation:mny27Fall var(--d,3.6s) ease-in var(--dl,0s) infinite;}' +
      '@keyframes mny27Fall{0%{transform:translateY(0) rotate(0deg) scale(0.9);opacity:0}12%{opacity:.9}85%{opacity:.7}100%{transform:translateY(250px) rotate(290deg) scale(0.6);opacity:0}}' +
      '.mny27-badge{position:relative;z-index:2;display:inline-flex;align-items:center;gap:6px;padding:4px 12px;border-radius:999px;' +
      'background:linear-gradient(135deg,rgba(245,166,35,0.2),rgba(236,72,153,0.16));border:1px solid rgba(251,191,36,0.52);' +
      'color:#fde68a;font-size:11px;font-weight:800;letter-spacing:1.1px;text-transform:uppercase;margin-bottom:10px;}' +
      'html[data-theme="light"] .mny27-badge,html[data-theme="warm"] .mny27-badge{color:#b45309;background:rgba(245,158,11,0.14);border-color:rgba(217,119,6,0.4);}' +
      '.mny27-year{position:relative;z-index:2;font-size:38px;font-weight:900;letter-spacing:2px;line-height:1.05;margin:2px 0 6px;' +
      'background:linear-gradient(135deg,#fff7cc 0%,#fbbf24 42%,#f97316 78%,#fde68a 100%);' +
      '-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent;' +
      'filter:drop-shadow(0 4px 14px rgba(245,166,35,0.34));}' +
      'html[data-theme="light"] .mny27-year,html[data-theme="warm"] .mny27-year{background:linear-gradient(135deg,#d97706 0%,#f59e0b 45%,#dc2626 100%);-webkit-background-clip:text;background-clip:text;filter:none;}' +
      '.mny27-title{position:relative;z-index:2;font-size:19px;font-weight:800;letter-spacing:-0.2px;margin:0 0 8px;}' +
      '.mny27-msg{position:relative;z-index:2;font-size:13px;line-height:1.52;color:#cbd5e1;margin:0 auto 16px;max-width:308px;}' +
      'html[data-theme="light"] .mny27-msg{color:#475569;}' +
      'html[data-theme="warm"] .mny27-msg{color:#5c4b37;}' +
      '.mny27-btn{position:relative;z-index:2;display:inline-flex;align-items:center;justify-content:center;gap:7px;' +
      'padding:9px 22px;border-radius:999px;border:none;cursor:pointer;font-size:13px;font-weight:800;letter-spacing:0.2px;' +
      'color:#111827;background:linear-gradient(135deg,#fde68a 0%,#f5a623 55%,#f97316 100%);' +
      'box-shadow:0 6px 20px rgba(245,166,35,0.36);transition:transform .15s ease,box-shadow .15s ease,filter .15s ease;}' +
      '.mny27-btn:hover{transform:translateY(-1px) scale(1.02);box-shadow:0 10px 24px rgba(245,166,35,0.48);filter:brightness(1.05);}' +
      '.mny27-btn:active{transform:scale(0.98);}' +
      '.mny27-star{display:inline-block;animation:mny27Twinkle 1.8s ease-in-out infinite alternate;}' +
      '@keyframes mny27Twinkle{0%{transform:scale(0.88);opacity:.65}100%{transform:scale(1.16);opacity:1}}' +
      '@media (prefers-reduced-motion:reduce){.mny27-dot,.mny27-ribbon,.mny27-star{animation:none!important;}}';
    document.head.appendChild(style);

    var colors = ['#fde68a', '#f5a623', '#f472b6', '#60a5fa', '#34d399', '#fb923c'];
    var dotsHtml = '';
    for (var i = 0; i < 14; i++) {
      var left = (5 + ((i * 7 + (i % 3) * 3) % 90)).toFixed(1);
      var w = (4 + (i % 3) * 2);
      var h = (i % 2 === 0 ? w : w + 3);
      var dur = (2.8 + (i % 5) * 0.45).toFixed(2);
      var del = ((i % 7) * 0.38).toFixed(2);
      var col = colors[i % colors.length];
      dotsHtml += '<span class="mny27-dot" style="left:' + left + '%;width:' + w + 'px;height:' + h + 'px;background:' + col + ';--d:' + dur + 's;--dl:' + del + 's;"></span>';
    }

    var overlay = document.createElement('div');
    overlay.id = 'mny27Overlay';
    overlay.setAttribute('role', 'dialog');
    overlay.setAttribute('aria-modal', 'true');
    overlay.setAttribute('aria-labelledby', 'mny27Title');
    overlay.innerHTML =
      '<div id="mny27Card">' +
        '<div class="mny27-ribbon"></div>' +
        '<div class="mny27-fx" aria-hidden="true">' + dotsHtml + '</div>' +
        '<button type="button" class="mny27-close" id="mny27Close" aria-label="Close">&times;</button>' +
        '<div class="mny27-badge"><span class="mny27-star">&#10022;</span> New Year Wishes <span class="mny27-star">&#10022;</span></div>' +
        '<div class="mny27-year">2027</div>' +
        '<h2 class="mny27-title" id="mny27Title">Happy New Year!</h2>' +
        '<p class="mny27-msg">Wishing you joy, good health, and an amazing year ahead. Thank you for visiting &mdash; enjoy fresh daily uploads all through 2027!</p>' +
        '<button type="button" class="mny27-btn" id="mny27Cta">&#10024; Celebrate &amp; Continue</button>' +
      '</div>';

    document.body.appendChild(overlay);
    requestAnimationFrame(function () {
      requestAnimationFrame(function () {
        overlay.classList.add('mny27-in');
      });
    });

    function closePopup() {
      markSeen();
      overlay.classList.remove('mny27-in');
      document.removeEventListener('keydown', onKey);
      setTimeout(function () {
        if (overlay.parentNode) overlay.parentNode.removeChild(overlay);
        if (style.parentNode) style.parentNode.removeChild(style);
      }, 280);
    }

    function onKey(e) {
      if (e.key === 'Escape') closePopup();
    }

    document.getElementById('mny27Close').addEventListener('click', closePopup);
    document.getElementById('mny27Cta').addEventListener('click', closePopup);
    overlay.addEventListener('click', function (e) {
      if (e.target === overlay) closePopup();
    });
    document.addEventListener('keydown', onKey);
  }

  function schedule() {
    setTimeout(showPopup, 650);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', schedule, { once: true });
  } else {
    schedule();
  }
})();
