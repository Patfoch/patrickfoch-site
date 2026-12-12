// Renders a category page from data/site.json. <body data-cat="shorts">
{
const catId = document.body.dataset.cat;
loadSite().then(d => {
  const cat = d.categories.find(c => c.id === catId);
  const items = d.projects.filter(p => p.cat === catId);
  document.getElementById('t').textContent = cat.title;
  document.getElementById('i').textContent = cat.intro;
  document.title = cat.title + ' | Patrick Foch';
  const out = document.getElementById('g');
  if (cat.sections) {
    out.innerHTML = cat.sections.map(s => {
      const list = items.filter(p => p.section === s);
      return list.length ? `<h2 class="stitle">${esc(s)}</h2><div class="tgrid">${list.map(thumbHTML).join('')}</div>` : '';
    }).join('');
  } else {
    out.innerHTML = `<div class="tgrid">${items.map(thumbHTML).join('')}</div>`;
  }
}).catch(() => { document.getElementById('g').textContent = 'Contenu indisponible.'; });
}
