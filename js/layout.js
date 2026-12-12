// Shared header, footer and data helpers. Each page sets <body data-page="...">.
{
const page = document.body.dataset.page || '';
const NAV = [
  ['home', 'HOME', 'index.html'],
  ['shorts', 'SHORTS', 'shorts.html'],
  ['documentaries', 'DOCUMENTARIES', 'documentaries.html'],
  ['ads', 'ADS/CORPORATES/EVENTS', 'ads-corporate-events.html'],
  ['ai', 'AI GALLERY', 'ai-gallery.html'],
  ['contact', 'CONTACT', 'contact.html']
];
const AI_SUB = ['fashion','portraits','motion','flowers','zombies','architecture'];
const cap = s => s[0].toUpperCase() + s.slice(1);

const header = `
<div class="note">Version de test du nouveau site. <a href="admin.html" style="color:#e7cf9f">Back office</a></div>
<header class="site">
 <div class="bar">
  <a class="brand" href="index.html" aria-label="Patrick Foch, accueil">
   <svg viewBox="0 0 40 40" fill="none" stroke="#a8916b" stroke-width="1.3"><circle cx="20" cy="20" r="18"/><path d="M20 2v36M7 7l26 26M2 20h18M20 9h11"/></svg>
   <span class="bt">PATRICK FOCH</span>
  </a>
  <button class="burger" aria-label="Menu" aria-expanded="false" aria-controls="menu"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M3 6h18M3 12h18M3 18h18"/></svg></button>
  <nav id="menu" aria-label="Site"><ul>
   ${NAV.map(([id, label, href]) => {
     const cur = id === page ? ' aria-current="page"' : '';
     if (id !== 'ai') return `<li><a href="${href}"${cur}>${label}</a></li>`;
     return `<li class="sub"><a href="${href}"${cur}>${label}</a><ul>${AI_SUB.map(s => `<li><a href="gallery.html#${s}">${cap(s)}</a></li>`).join('')}</ul></li>`;
   }).join('')}
  </ul></nav>
 </div>
</header>`;

const footer = `
<div class="wrap sig"><h2>Patrick Foch</h2><p>Director / Filmmaker / Storyteller / Creative director</p></div>
<footer class="wrap site" id="contact">
 <div class="cols">
  <div><h3>ABOUT ME</h3><p>I am a director of videos and documentaries. Most importantly, I am passionate about storytelling through imagery. I strive to tell stories by utilizing all the specificities offered by the mediums and formats available to me.</p></div>
  <div><h3>MY WORK</h3><ul><li><a href="shorts.html">SHORTS</a></li><li><a href="documentaries.html">DOCUMENTARIES</a></li><li><a href="ads-corporate-events.html">ADS, CORPORATES, EVENTS</a></li><li><a href="ai-gallery.html">AI GALLERY</a></li></ul></div>
  <div><h3>CONTACT</h3><p><a href="mailto:patfoch@gmail.com">patfoch@gmail.com</a><br>+33 6 62 36 25 43</p>
   <div class="soc">
    <a href="https://www.youtube.com/channel/UCRWCB3kIDNQFb9fVvQr0_FA" aria-label="YouTube"><svg viewBox="0 0 24 24"><rect x="1" y="4.5" width="22" height="15" rx="4.5" fill="#f00"/><path d="m10 9 5.5 3-5.5 3Z" fill="#fff"/></svg></a>
    <a href="https://www.instagram.com/patfoch_ia/" aria-label="Instagram"><svg viewBox="0 0 24 24" fill="none" stroke="#e1306c" stroke-width="2.2"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.3" cy="6.7" r=".6" fill="#e1306c"/></svg></a>
    <a href="https://www.facebook.com/patrick.foch" aria-label="Facebook"><svg viewBox="0 0 24 24" fill="#fff"><path d="M13.5 22v-8h2.7l.4-3.2h-3.1V8.8c0-.9.3-1.5 1.6-1.5h1.6V4.4a22 22 0 0 0-2.4-.1c-2.4 0-4 1.4-4 4.1v2.4H7.6V14h2.7v8Z"/></svg></a>
    <a href="https://vimeo.com/channels/patfoch" aria-label="Vimeo"><svg viewBox="0 0 24 24" fill="#fff"><path d="M22 7.4c-.1 2-1.5 4.6-4.2 8-2.8 3.6-5.1 5.4-7 5.4-1.2 0-2.2-1.1-3-3.3L6.2 11.5c-.6-2.2-1.2-3.3-1.9-3.3-.1 0-.7.3-1.6 1L1.8 8c1-.9 2-1.8 3-2.6 1.3-1.2 2.3-1.8 3-1.8 1.6-.2 2.6.9 3 3.3.4 2.6.7 4.2.9 4.8.5 2.1 1 3.2 1.5 3.2.4 0 1.1-.7 1.9-2 .9-1.4 1.3-2.4 1.4-3.1.1-1.2-.4-1.8-1.4-1.8-.5 0-1 .1-1.5.3 1-3.3 2.9-4.9 5.7-4.8 2.1.1 3.1 1.4 2.9 4.1Z"/></svg></a>
    <a href="https://www.linkedin.com/in/patrick-foch-8a28b748/" aria-label="LinkedIn"><svg viewBox="0 0 24 24" fill="#fff"><path d="M3.5 8.5h3.8V21H3.5ZM5.4 2.6a2.2 2.2 0 1 1 0 4.4 2.2 2.2 0 0 1 0-4.4ZM9.6 8.5h3.6v1.7c.5-1 1.8-2 3.7-2 3.9 0 4.6 2.6 4.6 5.9V21h-3.8v-6.1c0-1.5 0-3.3-2-3.3s-2.3 1.6-2.3 3.2V21H9.6Z"/></svg></a>
   </div>
  </div>
  <div><h3>FOLLOW ME</h3><div class="ig"><a href="https://www.instagram.com/patfoch_ia/"><img src="img/ig1.jpg" alt="Image IA, danseuse en rouge" loading="lazy"></a><a href="https://www.instagram.com/patfoch_ia/"><img src="img/ig2.jpg" alt="Image IA, danseuse en blanc" loading="lazy"></a><a href="https://www.instagram.com/patfoch_ia/"><img src="img/ig3.jpg" alt="Image IA, portrait" loading="lazy"></a></div></div>
 </div>
 <p class="copy">© Patrick Foch, 2026 · <a href="mentions-legales.html">Mentions légales</a></p>
</footer>`;

document.getElementById('hd').outerHTML = header;
document.getElementById('ft').outerHTML = footer;

const b = document.querySelector('.burger'), n = document.getElementById('menu');
b.addEventListener('click', () => { const o = n.classList.toggle('open'); b.setAttribute('aria-expanded', o); });
n.addEventListener('click', e => { if (e.target.closest('a') && !e.target.closest('.sub>a')) { n.classList.remove('open'); b.setAttribute('aria-expanded', false); } });

window.PREVIEW = false; // site réel : les vidéos se lisent dans la page
// real proportions of a Vimeo video, read from Vimeo's public oEmbed service (cached for the visit)
window.vimeoSize = (id, h) => { const k = 'vs2:' + id; try { const c = sessionStorage.getItem(k); if (c) return Promise.resolve(JSON.parse(c)); } catch (e) {}
  const url = 'https://vimeo.com/' + encodeURIComponent(id) + (h ? '/' + encodeURIComponent(h) : '');
  return fetch('https://vimeo.com/api/oembed.json?width=1920&url=' + encodeURIComponent(url)).then(r => r.ok ? r.json() : null)
    .then(o => { let s = o && o.width && o.height ? { w: o.width, h: o.height } : null; if (s && Math.abs(s.w / s.h - 16 / 9) < 0.02) s = { w: 16, h: 9 }; if (s) try { sessionStorage.setItem(k, JSON.stringify(s)); } catch (e) {} return s; })
    .catch(() => null); };
// helpers shared by page scripts
window.esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const readDraft = () => new Promise(res => { try { const r = indexedDB.open('pf-admin', 1);
  r.onupgradeneeded = () => r.result.createObjectStore('kv');
  r.onsuccess = () => { try { const q = r.result.transaction('kv').objectStore('kv').get('pf-draft-v1'); q.onsuccess = () => res(q.result || null); q.onerror = () => res(null); } catch (e) { res(null); } };
  r.onerror = () => res(null); } catch (e) { res(null); } })
  .then(d => { if (d) return d; try { return JSON.parse(localStorage.getItem('pf-draft-v1') || 'null'); } catch (e) { return null; } });
window.loadSite = () => Promise.all([readDraft(), fetch('data/site.json', { cache: 'no-cache' }).then(r => r.json())])
  .then(([d, base]) => d && d.D ? fillVimeo(d.D, base) : base);
// a saved draft keeps its own edits, but picks up Vimeo links added to the base data since
window.fillVimeo = (draft, base) => { const b = Object.fromEntries(base.projects.map(p => [p.slug, p]));
  draft.projects.forEach(p => { const q = b[p.slug]; if (!q) return; if (!p.vimeo && q.vimeo) p.vimeo = q.vimeo; if (!p.episodes && q.episodes) p.episodes = q.episodes; }); return draft; };
window.thumbHTML = p => `<a class="thumb" href="project.html#${esc(p.slug)}">${
  p.thumb ? `<img src="${esc(p.thumb)}" alt="${esc(p.title)}" loading="lazy">`
          : `<span class="ph">${esc(p.title)}<small>vignette à fournir</small></span>`
}${p.episodes && p.episodes.length ? `<span class="ser">Série · ${p.episodes.length} épisode${p.episodes.length > 1 ? 's' : ''}</span>` : ''}<span class="cap">${esc(p.title)}${p.sub ? `<br><small>${esc(p.sub)}</small>` : ''}</span></a>`;
}
