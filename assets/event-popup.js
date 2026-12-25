/* Event-Pop-up: Twitch live am 28.12.2026. Entfernen: die <script>-Zeile in index.html und de/index.html loeschen. */
(function () {
  if (Date.now() > Date.parse('2026-12-29T00:00:00+01:00')) return;
  var de = (document.documentElement.lang || '').indexOf('de') === 0;
  var t = de
    ? { eye: 'Ein neuer Spieler betritt das Feld', h: 'Es kommt ein <em>Event</em> auf euch zu.', date: 'Montag · 28.12.', live: 'Ich spiele live auf Twitch', foot: 'Bleibt gespannt.', ok: 'Ich bin gespannt', close: 'Schließen', replay: 'Nochmal ansehen' }
    : { eye: 'A new player enters the field', h: 'An <em>event</em> is coming your way.', date: 'Monday · Dec 28', live: 'I’m playing live on Twitch', foot: 'Stay tuned.', ok: 'Can’t wait', close: 'Close', replay: 'Watch again' };

  var css = '' +
  '.ep{position:fixed;inset:0;z-index:999;display:grid;place-items:center;padding:16px;background:rgba(3,10,11,.82);backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);overflow:auto;animation:epFade .4s both}' +
  '.ep-card{position:relative;width:min(420px,100%);margin:auto;background:radial-gradient(120% 75% at 50% 18%,#15393E 0%,#0A191C 62%,#061113 100%);border:1px solid #23403F;border-radius:18px;padding:22px 22px 24px;text-align:center;color:#E7EEEB;font-family:var(--font,Raleway,system-ui,sans-serif);box-shadow:0 30px 80px -20px #000,0 0 60px -20px rgba(67,184,193,.45);animation:epUp .6s cubic-bezier(.2,.9,.25,1.1) both}' +
  '.ep-x{position:absolute;top:10px;right:10px;width:36px;height:36px;border-radius:50%;border:1px solid #23403F;background:#0A191C;color:#93A8A6;font-size:20px;line-height:1;cursor:pointer;z-index:2}' +
  '.ep-x:hover{color:#E7EEEB;border-color:#43B8C1}' +
  '.ep-eye{font:500 .68rem/1.4 var(--mono,monospace);letter-spacing:.16em;text-transform:uppercase;color:#43B8C1;padding:6px 40px 0}' +
  '.ep svg{display:block;width:100%;height:auto;max-height:42vh;margin:4px 0}' +
  '.ep h2{font-size:1.75rem;font-weight:300;line-height:1.15;margin:0;text-wrap:balance}' +
  '.ep h2 em{font-style:normal;font-weight:700;color:#43B8C1}' +
  '.ep-date{display:inline-block;margin-top:14px;padding:7px 16px;border:1px solid #CDAA6E;border-radius:999px;color:#CDAA6E;font:500 .82rem/1.2 var(--mono,monospace);letter-spacing:.08em}' +
  '.ep-live{margin-top:12px;font-weight:600;display:flex;gap:10px;justify-content:center;align-items:center}' +
  '.ep-dot{width:9px;height:9px;border-radius:50%;background:#ff4d5e;animation:epPulse 1.3s infinite}' +
  '.ep-foot{margin:4px 0 16px;color:#93A8A6}' +
  '.ep-btns{display:flex;flex-direction:column;gap:8px;align-items:center}' +
  '.ep-ok{width:100%;min-height:48px;border:0;border-radius:999px;background:#43B8C1;color:#04181B;font:700 .98rem var(--font,sans-serif);cursor:pointer}' +
  '.ep-ok:hover{background:#6BCBD2}' +
  '.ep-re{background:none;border:0;color:#93A8A6;font:500 .74rem var(--mono,monospace);cursor:pointer;text-decoration:underline}' +
  '.ep-in{opacity:0;animation:epUp .6s ease forwards}' +
  '.ep-hex{stroke-dasharray:520;stroke-dashoffset:520;animation:epDraw 1s .2s ease forwards}' +
  '.ep-fig{opacity:0;animation:epDrop .8s .7s cubic-bezier(.3,.7,.3,1) forwards}' +
  '.ep-ring{opacity:0;transform-origin:180px 300px;animation:epRing .9s 1.25s ease-out forwards}' +
  '.ep-arm{transform-origin:222px 175px;transform:rotate(52deg);animation:epRaise .9s 1.7s cubic-bezier(.3,1.5,.4,1) forwards}' +
  '.ep-eyes{opacity:0;animation:epEyes 1s 2.4s forwards}' +
  '.ep-breathe{animation:epBreathe 3s 2.8s ease-in-out infinite}' +
  '.ep-cape{transform-origin:180px 140px;animation:epCape 3.4s ease-in-out infinite}' +
  '.ep-flag{transform-origin:262px 70px;animation:epFlag 2.2s ease-in-out infinite}' +
  '.ep-spark{opacity:0;animation:epSpark 2.6s ease-in infinite}' +
  '@keyframes epFade{from{opacity:0}}' +
  '@keyframes epUp{from{opacity:0;transform:translateY(18px)}to{opacity:1;transform:none}}' +
  '@keyframes epDraw{to{stroke-dashoffset:0}}' +
  '@keyframes epDrop{0%{opacity:0;transform:translateY(-150px)}65%{opacity:1;transform:translateY(6px)}82%{transform:translateY(-4px)}100%{opacity:1;transform:none}}' +
  '@keyframes epRing{0%{opacity:.9;transform:scale(.4)}100%{opacity:0;transform:scale(1.7)}}' +
  '@keyframes epRaise{to{transform:rotate(0)}}' +
  '@keyframes epEyes{0%{opacity:0}20%{opacity:1}35%{opacity:.15}55%,100%{opacity:1}}' +
  '@keyframes epBreathe{50%{transform:translateY(-3px)}}' +
  '@keyframes epCape{50%{transform:skewX(3deg)}}' +
  '@keyframes epFlag{50%{transform:skewY(5deg) scaleX(.93)}}' +
  '@keyframes epPulse{50%{opacity:.25}}' +
  '@keyframes epSpark{0%{opacity:0;transform:translateY(20px)}30%{opacity:1}100%{opacity:0;transform:translateY(-70px)}}' +
  '@media(prefers-reduced-motion:reduce){.ep *,.ep{animation:none!important}.ep-fig,.ep-in,.ep-eyes{opacity:1}.ep-hex{stroke-dashoffset:0}.ep-arm{transform:none}}';

  /* Eigene Tabletop-Miniatur "Der Waechter" auf Hex-Base */
  var svg = '<svg viewBox="0 0 360 350" role="img" aria-label="' + (de ? 'Wächter-Miniatur hebt ihr Banner' : 'Guardian miniature raising its banner') + '">' +
  '<g fill="#43B8C1"><circle class="ep-spark" style="animation-delay:2.2s" cx="72" cy="250" r="2.5"/><circle class="ep-spark" style="animation-delay:3s" cx="300" cy="270" r="2"/><circle class="ep-spark" style="animation-delay:3.7s" cx="110" cy="200" r="1.8"/><circle class="ep-spark" style="animation-delay:2.6s" cx="250" cy="220" r="2.2"/></g>' +
  '<path d="M80 300 L130 272 H230 L280 300 L230 328 H130 Z" fill="#10272B"/>' +
  '<path d="M80 300 V312 L130 340 H230 L280 312 V300 L230 328 H130 Z" fill="#061113" stroke="#23403F"/>' +
  '<path class="ep-hex" d="M80 300 L130 272 H230 L280 300 L230 328 H130 Z" fill="none" stroke="#43B8C1" stroke-width="2.5"/>' +
  '<ellipse class="ep-ring" cx="180" cy="300" rx="80" ry="24" fill="none" stroke="#6BCBD2" stroke-width="3"/>' +
  '<g class="ep-fig"><g class="ep-breathe">' +
    '<path class="ep-cape" d="M146 138 L214 138 L250 292 L222 282 L204 298 L180 284 L156 298 L136 282 L110 292 Z" fill="#6d5631" stroke="#CDAA6E" stroke-width="2"/>' +
    '<path d="M158 222 L146 296 H172 L180 240 L188 296 H214 L202 222 Z" fill="#1d474d"/>' +
    '<path d="M142 284 H172 L174 302 H136 Z M188 284 H218 L224 302 H186 Z" fill="#2a666d" stroke="#061113" stroke-width="2"/>' +
    '<path d="M148 140 L180 128 L212 140 L204 214 L180 226 L156 214 Z" fill="#2f7a82" stroke="#061113" stroke-width="2.5"/>' +
    '<path d="M180 150 l17 10 v20 l-17 10 l-17 -10 v-20 Z" fill="#0A191C" stroke="#CDAA6E" stroke-width="2.5"/>' +
    '<path d="M174 160 v20 M186 160 v20 M174 170 h12" stroke="#E7EEEB" stroke-width="3" fill="none"/>' +
    '<path d="M155 208 H205 L202 222 H158 Z" fill="#CDAA6E"/>' +
    '<path d="M168 222 H192 L188 262 L180 272 L172 262 Z" fill="#10272B" stroke="#43B8C1"/>' +
    '<path d="M148 140 L126 156 L132 176 L154 162 Z" fill="#43B8C1" stroke="#061113" stroke-width="2"/>' +
    '<path d="M133 171 L122 208 L136 214 L150 172 Z" fill="#245a61"/>' +
    '<circle cx="128" cy="214" r="10" fill="#CDAA6E"/>' +
    '<path d="M180 66 C210 64 222 84 214 98 C206 88 196 88 184 90 Z" fill="#CDAA6E"/>' +
    '<path d="M158 98 Q160 76 180 74 Q200 76 202 98 L198 130 L180 138 L162 130 Z" fill="#3d949c" stroke="#061113" stroke-width="2.5"/>' +
    '<path d="M164 102 L180 107 L196 102 L195 110 L180 116 L165 110 Z" fill="#061113"/>' +
    '<g class="ep-eyes"><path d="M168 106 L177 109 M192 106 L183 109" stroke="#B8FBFF" stroke-width="3.5" stroke-linecap="round" style="filter:drop-shadow(0 0 5px #43B8C1)"/></g>' +
    '<path d="M180 116 V134" stroke="#061113" stroke-width="2"/>' +
    '<g class="ep-arm">' +
      '<path d="M264 44 V268" stroke="#CDAA6E" stroke-width="6" stroke-linecap="round"/>' +
      '<path d="M264 30 l9 14 l-9 14 l-9 -14 Z" fill="#B8FBFF"/>' +
      '<g class="ep-flag"><path d="M267 66 H326 L312 92 L326 118 H267 Z" fill="#43B8C1" stroke="#CDAA6E" stroke-width="2"/><text x="290" y="99" text-anchor="middle" font-family="Raleway,sans-serif" font-weight="800" font-size="20" fill="#04181B">LIVE</text></g>' +
      '<path d="M210 142 L236 156 L262 160 L260 178 L228 178 L206 162 Z" fill="#245a61" stroke="#061113" stroke-width="2"/>' +
      '<path d="M212 140 L236 154 L228 176 L206 162 Z" fill="#43B8C1" stroke="#061113" stroke-width="2"/>' +
      '<circle cx="264" cy="169" r="11" fill="#CDAA6E"/>' +
    '</g>' +
  '</g></g></svg>';

  function show() {
    var el = document.createElement('div');
    el.className = 'ep';
    el.setAttribute('role', 'dialog');
    el.setAttribute('aria-modal', 'true');
    el.setAttribute('aria-labelledby', 'ep-title');
    el.innerHTML = '<div class="ep-card"><button class="ep-x" type="button" aria-label="' + t.close + '">×</button>' +
      '<div class="ep-eye">' + t.eye + '</div>' + svg +
      '<h2 id="ep-title" class="ep-in" style="animation-delay:2.6s">' + t.h + '</h2>' +
      '<div class="ep-in" style="animation-delay:3.2s"><span class="ep-date">' + t.date + '</span><div class="ep-live"><span class="ep-dot"></span>' + t.live + '</div><div class="ep-foot">' + t.foot + '</div></div>' +
      '<div class="ep-btns ep-in" style="animation-delay:3.7s"><button class="ep-ok" type="button">' + t.ok + '</button><button class="ep-re" type="button">' + t.replay + '</button></div></div>';
    var prev = document.activeElement, overflow = document.documentElement.style.overflow;
    function close() {
      el.remove();
      document.removeEventListener('keydown', key);
      document.documentElement.style.overflow = overflow;
      if (prev && prev.focus) prev.focus();
    }
    function key(e) {
      if (e.key === 'Escape') return close();
      if (e.key !== 'Tab') return;
      var b = el.querySelectorAll('button'), first = b[0], last = b[b.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
    el.addEventListener('click', function (e) { if (e.target === el || e.target.closest('.ep-x,.ep-ok')) close(); });
    el.querySelector('.ep-re').addEventListener('click', function () { close(); show(); });
    document.addEventListener('keydown', key);
    document.body.appendChild(el);
    document.documentElement.style.overflow = 'hidden';
    el.querySelector('.ep-x').focus({ preventScroll: true });
  }

  var style = document.createElement('style');
  style.textContent = css;
  document.head.appendChild(style);
  setTimeout(show, 700);
})();
