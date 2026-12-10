// Baut /totalpackage (Übersicht) und /totalpackage/<slug>/ (Folgenseiten) aus totalpackage-data.json.
// Aufruf: node scripts/build-totalpackage.mjs
// Eine Folge bekommt nur dann eine eigene Seite, wenn in den Daten "page": true steht.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const data = JSON.parse(fs.readFileSync(path.join(root, 'scripts/totalpackage-data.json'), 'utf8'));
const SITE = 'https://www.lukasheck.com';
const CAL = 'https://calendar.app.google/8QLqR8UWoCpWDDJw7';

const esc = s => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const de = iso => new Date(iso + 'T12:00:00Z').toLocaleDateString('de-DE', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
const spotifyUrl = id => `https://open.spotify.com/episode/${id}`;
const youtubeUrl = id => `https://www.youtube.com/watch?v=${id}`;

// Schrift und Formular-Stile/Skript aus den bestehenden Dateien übernehmen (alles inline, kein externes CSS)
const home = fs.readFileSync(path.join(root, 'de/index.html'), 'utf8');
const fontFaces = (home.match(/@font-face\{[^}]*\}/g) || []).join('\n');
const formCss = fs.readFileSync(path.join(root, 'assets/insider-form.css'), 'utf8');
const formJs = fs.readFileSync(path.join(root, 'assets/insider-form.js'), 'utf8');

const css = `
:root{--bg:#0A191C;--surface:#10272B;--fg:#E7EEEB;--muted:#93A8A6;--line:#23403F;--accent:#43B8C1;--accent-hover:#6BCBD2;--on-accent:#04181B;--deep:#061113;--on-deep:#E7EEEB;--deep-muted:#8FA5A3;--deep-line:#1E3A3C;
--font:'Raleway',system-ui,-apple-system,'Segoe UI',sans-serif;--mono:'IBM Plex Mono',ui-monospace,Menlo,monospace;color-scheme:dark}
*{box-sizing:border-box}
html{background:#0A191C;scroll-behavior:smooth}
body{margin:0;background:var(--bg);color:var(--fg);font-family:var(--font);font-size:17px;line-height:1.65;font-variant-numeric:lining-nums;-webkit-font-smoothing:antialiased;overflow-x:hidden}
a{color:inherit}img{max-width:100%}[hidden]{display:none!important}
h1,h2,h3{font-weight:400;line-height:1.12;letter-spacing:-.02em;margin:0;text-wrap:balance}
p{margin:0}
:focus-visible{outline:2px solid var(--accent);outline-offset:3px;border-radius:4px}
.wrap{width:100%;max-width:1000px;margin-inline:auto;padding-inline:20px}
.skip{position:absolute;left:-9999px;top:8px}.skip:focus{left:12px;z-index:100;background:var(--accent);color:var(--on-accent);padding:10px 18px;border-radius:999px;font:600 .9rem var(--font);text-decoration:none}
a,button,input,label{touch-action:manipulation}
.btn{display:inline-flex;align-items:center;justify-content:center;gap:.6em;min-height:52px;padding:14px 26px;border-radius:999px;font:600 .98rem/1.2 var(--font);text-decoration:none;border:1.5px solid transparent;cursor:pointer;transition:background .2s,color .2s,border-color .2s;text-align:center}
.btn-primary{background:var(--accent);color:var(--on-accent)}.btn-primary:hover{background:var(--accent-hover)}
.btn-secondary{background:transparent;color:var(--fg);border-color:var(--fg)}.btn-secondary:hover{background:var(--fg);color:var(--bg)}
.btn-sm{min-height:42px;padding:9px 20px;font-size:.9rem}
.btns{display:flex;flex-wrap:wrap;gap:12px}
.fine{font-size:.86rem;color:var(--muted)}
.nav{position:sticky;top:0;z-index:50;background:color-mix(in srgb,var(--bg) 88%,transparent);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);border-bottom:1px solid var(--line)}
.nav .wrap{display:flex;align-items:center;justify-content:flex-end;gap:16px;min-height:68px;max-width:1160px}
.brand{font-weight:700;letter-spacing:.32em;text-decoration:none;font-size:1.05rem}
.top{padding-top:18px;font:500 .85rem var(--font)}.top a{color:var(--muted);text-decoration:none}.top a:hover{color:var(--fg)}
.sec{padding-block:clamp(48px,7vw,96px)}
.hero{padding-block:clamp(36px,7vw,96px) clamp(32px,5vw,56px)}
.hero h1{font-size:clamp(2.1rem,5.4vw,3.9rem);font-weight:300;max-width:20ch}
.lead{color:var(--muted);max-width:62ch;font-size:1.08rem}
.hero .lead{margin-top:24px}
.hero .btns{margin-top:34px}
.back{display:inline-block;margin-bottom:26px;color:var(--muted);text-decoration:none;font-size:.92rem}.back:hover{color:var(--fg)}
.meta{font-family:var(--mono);font-size:.8rem;color:var(--muted);margin-bottom:14px}
h2{font-size:clamp(1.6rem,3.4vw,2.4rem)}
.about{max-width:62ch}.about p+p{margin-top:16px}.about p{color:var(--muted)}
.eps{list-style:none;margin:36px 0 0;padding:0;border-top:1px solid var(--line)}
.ep{padding:30px 0;border-bottom:1px solid var(--line);display:grid;gap:12px}
.ep h3{font-size:clamp(1.25rem,2.4vw,1.6rem);font-weight:500;letter-spacing:-.01em}
.ep h3 a{text-decoration:none}.ep h3 a:hover{color:var(--accent)}
.ep p{color:var(--muted);max-width:64ch}
.links{display:flex;flex-wrap:wrap;gap:8px 22px;font-size:.92rem;font-weight:600}
.links a{color:var(--accent);text-decoration:none;border-bottom:1px solid transparent}.links a:hover{border-color:var(--accent)}
.list{margin:22px 0 0;padding-left:1.2em;max-width:62ch}.list li{margin-bottom:10px;color:var(--fg)}
.chap{list-style:none;margin:22px 0 0;padding:0;max-width:62ch}.chap li{display:flex;gap:18px;padding:10px 0;border-bottom:1px solid var(--line)}.chap b{font:500 .85rem var(--mono);color:var(--accent);flex:none;padding-top:.2em}
.box{border:1px solid var(--line);border-radius:10px;background:var(--surface);padding:clamp(26px,4vw,44px);display:grid;gap:22px}
.box h2{font-size:clamp(1.4rem,2.8vw,2rem)}
.box{gap:30px}
.box h2+.lead{margin-top:14px}
.box .lead{font-size:1rem;line-height:1.6}
.box .ins-form{max-width:560px;gap:18px}
.box .ins-form label.ins-c{margin-block:2px 8px;line-height:1.55}
.box .ins-form .ins-msg{min-height:0}
.dl{margin-top:4px}
.deep{background:var(--deep);color:var(--on-deep)}
.final{text-align:center}.final h2{font-weight:300;max-width:20ch;margin-inline:auto;font-size:clamp(1.9rem,4.6vw,3.2rem)}
.final .lead{margin:18px auto 0;color:var(--deep-muted)}
.final .btns{justify-content:center;margin-top:32px}
.final .btn-primary{background:var(--on-deep);color:var(--deep)}.final .btn-primary:hover{background:#fff}
.legal{margin-top:clamp(48px,7vw,80px);padding-top:26px;border-top:1px solid var(--deep-line);display:grid;gap:16px;text-align:left;color:var(--deep-muted);font-size:.82rem}
.legal p{max-width:90ch}
.foot{display:flex;flex-wrap:wrap;gap:12px 28px;justify-content:space-between}.foot a{text-decoration:none}.foot a:hover{color:var(--on-deep)}
@media(prefers-reduced-motion:reduce){*{transition:none!important;scroll-behavior:auto!important}}
`;

const form = source => `
<form class="ins-form" data-source="${esc(source)}" novalidate>
  <input type="email" name="email" placeholder="Deine E-Mail-Adresse" autocomplete="email" inputmode="email" autocapitalize="off" spellcheck="false" required aria-label="Deine E-Mail-Adresse">
  <input class="ins-hp" type="text" name="website" tabindex="-1" autocomplete="off" aria-hidden="true">
  <label class="ins-c"><input type="checkbox" name="consent"><span>Ich möchte den HECK Insider per E-Mail erhalten. Abmeldung ist jederzeit möglich. Mehr in der <a href="/datenschutz.html" target="_blank" rel="noopener">Datenschutzerklärung</a>.</span></label>
  <button class="btn btn-primary" type="submit">HECK Insider beitreten</button>
  <div class="ins-msg" role="status" aria-live="polite"></div>
</form>`;

const layout = ({ title, description, path: urlPath, body, jsonld, extraJs = '' }) => `<!doctype html>
<html lang="de">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<link rel="canonical" href="${SITE}${urlPath}">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="icon" href="/assets/favicon-32.png" sizes="32x32" type="image/png">
<link rel="apple-touch-icon" href="/assets/apple-touch-icon.png">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Lukas Heck">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${SITE}${urlPath}">
<meta property="og:image" content="${SITE}/assets/og-de.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:locale" content="de_DE">
<meta name="twitter:card" content="summary_large_image">
<meta name="color-scheme" content="dark">
<meta name="theme-color" content="#0A191C">
<script type="application/ld+json">${JSON.stringify(jsonld)}</script>
<link rel="preload" href="/fonts/raleway-latin-wght-normal.woff2" as="font" type="font/woff2" crossorigin>
<style>
${fontFaces}
</style>
<style>${css}</style>
<style>${formCss}</style>
</head>
<body>
<a class="skip" href="#top">Zum Inhalt springen</a>
<div class="wrap top"><a href="/de/">← Zur Startseite</a></div>
<main id="top">
${body}
<section class="sec deep final">
  <div class="wrap">
    <h2>Wie sieht deine Biologie aus?</h2>
    <p class="lead">Im kostenlosen Erstgespräch schauen wir 15 Minuten gemeinsam, wo du stehst und ob das Clarity Protocol zu dir passt.</p>
    <div class="btns"><a class="btn btn-primary" href="${CAL}" target="_blank" rel="noopener">Kostenloses Erstgespräch</a></div>
    <div class="legal">
      <p>Die Folgen zeigen einen Einzelfall. Das Angebot dient der Förderung von Wohlbefinden und Leistungsfähigkeit. Es ersetzt keine ärztliche Diagnose oder Behandlung und ist nicht zur Erkennung oder Behandlung von Krankheiten bestimmt. Bei Beschwerden oder Verdacht auf eine Erkrankung wende dich an eine Ärztin oder einen Arzt.</p>
      <div class="foot"><span>© HECK Health &amp; Performance · Lukas Heck</span><span><a href="/de/">Startseite</a> · <a href="/impressum.html">Impressum</a> · <a href="/datenschutz.html">Datenschutz</a></span></div>
    </div>
  </div>
</section>
</main>
<script>
${formJs}
${extraJs}
</script>
</body>
</html>
`;

const eps = [...data.episodes].sort((a, b) => b.date.localeCompare(a.date));
const epHref = e => (e.page ? `/totalpackage/${e.slug}/` : e.marcel_url);
const epLinks = e => [
  e.page ? `<a href="/totalpackage/${e.slug}/">Zur Folgenseite</a>` : '',
  e.spotify_id ? `<a href="${spotifyUrl(e.spotify_id)}" target="_blank" rel="noopener">Auf Spotify</a>` : '',
  e.youtube_id ? `<a href="${youtubeUrl(e.youtube_id)}" target="_blank" rel="noopener">Auf YouTube</a>` : '',
  !e.page && e.marcel_url ? `<a href="${esc(e.marcel_url)}" target="_blank" rel="noopener">Folge bei Marcel</a>` : ''
].filter(Boolean).join('');

// ---------- Übersicht ----------
function overview() {
  const s = data.show;
  const body = `
<section class="hero"><div class="wrap">
  <h1>Lukas zu Gast bei Total Package</h1>
  <p class="lead">Total Package ist der Podcast von ${esc(s.host)}. Marcel ist seit Jahren mein Kunde, wir arbeiten gemeinsam an seiner Biologie und an seinem Training. Im Rahmen dieser Zusammenarbeit teilen wir einige der Ergebnisse und sprechen über bestimmte Themen.</p>
  <div class="btns">
    <a class="btn btn-secondary" href="${s.spotify}" target="_blank" rel="noopener">Spotify</a>
    <a class="btn btn-secondary" href="${s.youtube}" target="_blank" rel="noopener">YouTube</a>
    <a class="btn btn-secondary" href="${s.apple}" target="_blank" rel="noopener">Apple Podcasts</a>
  </div>
</div></section>
<section class="sec" style="padding-top:clamp(24px,4vw,48px)"><div class="wrap">
  <h2>Die Folgen mit mir</h2>
  <ol class="eps">
${eps.map(e => `    <li class="ep">
      <div class="meta">Folge ${e.number} · ${de(e.date)}</div>
      <h3><a href="${esc(epHref(e))}"${e.page ? '' : ' target="_blank" rel="noopener"'}>${esc(e.title)}</a></h3>
      <p>${esc(e.summary)}</p>
      <div class="links">${epLinks(e)}</div>
    </li>`).join('\n')}
  </ol>
</div></section>
<section class="sec" style="padding-top:0"><div class="wrap">
  <div class="box">
    <div>
      <h2>Keine neue Folge verpassen</h2>
      <p class="lead">Trag dich in den HECK Insider ein und bekomme frische Updates und exklusive Inhalte direkt per E-Mail.</p>
    </div>
    ${form('podcast')}
  </div>
</div></section>`;
  const jsonld = {
    '@context': 'https://schema.org', '@type': 'CollectionPage',
    name: 'Lukas zu Gast bei Total Package', url: `${SITE}/totalpackage/`, inLanguage: 'de',
    about: { '@type': 'PodcastSeries', name: s.name, url: s.website, author: { '@type': 'Person', name: s.host } },
    mainEntity: { '@type': 'ItemList', itemListElement: eps.map((e, i) => ({ '@type': 'ListItem', position: i + 1, url: e.page ? `${SITE}/totalpackage/${e.slug}/` : e.marcel_url, name: e.title })) }
  };
  return layout({ title: 'Total Package: Lukas Heck im Podcast von Marcel Grasschopp', description: 'Alle Folgen von Total Package mit Lukas Heck: Marcels Blutbild, Supplements, Darmgesundheit und mehr. Dazu Hintergründe und Mehrwert zu jeder Folge.', path: '/totalpackage/', body, jsonld });
}

// ---------- Folgenseite ----------
function episodePage(e) {
  const s = data.show;
  const hasDl = e.freebie && e.freebie.file;
  const body = `
<section class="hero" style="padding-bottom:clamp(24px,4vw,40px)"><div class="wrap">
  <a class="back" href="/totalpackage/">← Total Package</a>
  <div class="meta">Folge ${e.number} · ${de(e.date)}</div>
  <h1 style="font-size:clamp(2rem,5vw,3.4rem);max-width:22ch">${esc(e.title)}</h1>
  <p class="lead">${esc(e.intro || e.summary)}</p>
  <div class="btns">
    ${e.spotify_id ? `<a class="btn btn-primary" href="${spotifyUrl(e.spotify_id)}" target="_blank" rel="noopener">Auf Spotify anhören</a>` : ''}
    ${e.youtube_id ? `<a class="btn btn-secondary" href="${youtubeUrl(e.youtube_id)}" target="_blank" rel="noopener">Auf YouTube ansehen</a>` : ''}
    ${e.report_pdf ? `<a class="btn btn-secondary" href="${esc(e.report_pdf)}" target="_blank" rel="noopener">Bericht als PDF</a>` : ''}
  </div>
</div></section>
${e.points && e.points.length ? `<section class="sec" style="padding-block:clamp(24px,4vw,48px)"><div class="wrap"><h2>Das Wichtigste in Kürze</h2><ul class="list">${e.points.map(p => `<li>${esc(p)}</li>`).join('')}</ul></div></section>` : ''}
${e.timestamps && e.timestamps.length ? `<section class="sec" style="padding-block:clamp(24px,4vw,48px)"><div class="wrap"><h2>Kapitel</h2><ul class="chap">${e.timestamps.map(t => `<li><b>${esc(t.t)}</b><span>${esc(t.label)}</span></li>`).join('')}</ul></div></section>` : ''}
${e.freebie ? `<section class="sec" style="padding-block:clamp(24px,4vw,48px)"><div class="wrap"><div class="box">
  <div><h2>${esc(e.freebie.title)}</h2><p class="lead">${esc(e.freebie.text)}</p></div>
  ${form('podcast-' + e.slug)}
  ${hasDl ? `<div class="dl" id="dl" hidden><a class="btn btn-primary" href="${esc(e.freebie.file)}" download>${esc(e.freebie.button || 'Jetzt herunterladen')}</a></div>` : ''}
</div></div></section>` : ''}
`;
  const extraJs = hasDl ? `document.addEventListener('ins:ok',function(){var d=document.getElementById('dl');if(d)d.hidden=false;});` : '';
  const jsonld = {
    '@context': 'https://schema.org', '@type': 'PodcastEpisode',
    name: e.title, description: e.summary, datePublished: e.date, episodeNumber: e.number, inLanguage: 'de',
    url: `${SITE}/totalpackage/${e.slug}/`,
    partOfSeries: { '@type': 'PodcastSeries', name: s.name, url: s.website },
    ...(e.spotify_id ? { sameAs: [spotifyUrl(e.spotify_id)] } : {})
  };
  return layout({ title: `${e.title} | Total Package mit Lukas Heck`, description: e.summary, path: `/totalpackage/${e.slug}/`, body, jsonld, extraJs });
}

// ---------- schreiben ----------
const out = (rel, html) => { const f = path.join(root, rel); fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, html); console.log('geschrieben:', rel); };
out('totalpackage/index.html', overview());
for (const e of data.episodes.filter(x => x.page)) out(`totalpackage/${e.slug}/index.html`, episodePage(e));

// Sitemap: Einträge zwischen den Markern ersetzen
const smPath = path.join(root, 'sitemap.xml');
let sm = fs.readFileSync(smPath, 'utf8');
const urls = ['/totalpackage/', ...data.episodes.filter(x => x.page).map(x => `/totalpackage/${x.slug}/`)];
const block = `<!-- totalpackage:start -->\n${urls.map(u => `  <url><loc>${SITE}${u}</loc></url>`).join('\n')}\n  <!-- totalpackage:end -->`;
if (sm.includes('<!-- totalpackage:start -->')) sm = sm.replace(/<!-- totalpackage:start -->[\s\S]*?<!-- totalpackage:end -->/, block);
else sm = sm.replace('</urlset>', `  ${block}\n</urlset>`);
fs.writeFileSync(smPath, sm);
console.log('sitemap aktualisiert');
