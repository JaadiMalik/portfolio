/* Adds new public GitHub repositories to the page by itself. If GitHub can't be reached, the list built into the page stays. */
(async () => {
  const list = document.getElementById('repos'), cfg = JSON.parse(list.dataset.config);
  let repos;
  try {
    const r = await fetch(`https://api.github.com/users/${cfg.github}/repos?per_page=100&sort=pushed`);
    if (!r.ok) return;
    repos = await r.json();
  } catch { return; }
  const show = repos.filter((r) => !r.fork && !r.archived && r.name !== cfg.featured && !cfg.hide.includes(r.name)).slice(0, 6);
  if (!show.length) return;
  const add = (parent, tag, text) => { const e = document.createElement(tag); e.textContent = text; parent.append(e); return e; };
  list.replaceChildren(...show.map((r) => {
    const own = cfg.rename[r.name] || {}, li = document.createElement('li');
    const name = r.name.replace(/[-_]+/g, ' ');
    add(li, 'h3', own.title || name[0].toUpperCase() + name.slice(1));
    if (own.text || r.description) add(li, 'p', own.text || r.description);
    add(li, 'p', 'Updated ' + new Date(r.pushed_at).toLocaleDateString('en-GB', { month: 'long', year: 'numeric', timeZone: 'UTC' })).className = 'uses';
    const a = add(li, 'a', 'View on GitHub'); a.href = r.html_url; a.className = 'more'; a.setAttribute('aria-label', 'View on GitHub: ' + (own.title || name));
    return li;
  }));
})();
