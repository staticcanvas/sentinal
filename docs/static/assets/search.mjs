const form = document.querySelector('#search');
const status = document.querySelector('#search-status');
const results = document.querySelector('#search-results');
let engine;
let request = 0;

form.addEventListener('submit', async (event) => {
  event.preventDefault();
  const query = form.elements.q.value.trim();
  if (!query) return;
  const current = ++request;
  status.textContent = 'Searching…';
  results.replaceChildren();
  try {
    engine ??= import(form.dataset.index)
      .then(async (pagefind) => {
        await pagefind.options({ baseUrl: form.dataset.base });
        return pagefind;
      })
      .catch((error) => {
        engine = undefined;
        throw error;
      });
    const { results: matches } = await (await engine).search(query);
    const entries = await Promise.all(matches.slice(0, 8).map((item) => item.data()));
    if (current !== request) return;
    status.textContent = entries.length ? `${entries.length} results shown` : 'No results';
    for (const entry of entries) {
      const item = document.createElement('li');
      const link = document.createElement('a');
      link.href = entry.url;
      link.textContent = entry.meta.title || entry.url;
      item.append(link);
      results.append(item);
    }
  } catch {
    if (current === request) status.textContent = 'Search is unavailable.';
  }
});
