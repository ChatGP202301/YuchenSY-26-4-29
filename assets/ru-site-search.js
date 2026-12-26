(() => {
  'use strict';
  const root = document.querySelector('[data-index-version]');
  const core = window.YuchenDiscoveryCore;
  const query = new URLSearchParams(location.search).get('q')?.trim().slice(0, 120);
  if (!root || !core || !query) return;
  root.querySelector('input').value = query;
  const status = root.querySelector('[role=status]');
  const list = root.querySelector('#results');
  const more = root.querySelector('#more');
  const fold = value => String(value || '').replace(/ё/g, 'е').replace(/Ё/g, 'Е');
  status.textContent = 'Поиск…';
  fetch('/assets/search/ru.json?v=' + encodeURIComponent(root.dataset.indexVersion))
    .then(response => {
      if (!response.ok) throw Error('index');
      return response.json();
    })
    .then(data => {
      if (data.locale !== 'ru' || !Array.isArray(data.documents)) throw Error('index');
      const docs = data.documents.filter(doc => core.safePath(doc.url, location.href)?.startsWith('/ru/'));
      const ranked = core.search(core.prepare(docs.map(doc => ({
        ...doc, title: fold(doc.title), headings: fold(doc.headings), text: fold(doc.text)
      }))), fold(query));
      const original = new Map(docs.map(doc => [doc.url, doc]));
      let offset = 0;
      const render = () => {
        const start = offset;
        for (const hit of ranked.slice(offset, offset + 15)) {
          const doc = original.get(hit.url);
          const item = document.createElement('li');
          const link = document.createElement('a');
          const snippet = document.createElement('p');
          link.href = core.safePath(doc.url, location.href);
          link.textContent = doc.title;
          if (hit.matchedCards) {
            link.href += '#' + hit.matchedCards[0];
            link.textContent += ' · ' + hit.matchedCards.join(' / ');
          }
          snippet.textContent = doc.description || doc.headings;
          item.append(link, snippet);
          list.append(item);
          offset++;
        }
        more.hidden = offset >= ranked.length;
        if (start) list.children[start]?.querySelector('a').focus();
      };
      status.textContent = ranked.length ? 'Найдено: ' + ranked.length : 'По вашему запросу ничего не найдено.';
      more.addEventListener('click', render);
      render();
    })
    .catch(() => {
      status.textContent = 'Поиск временно недоступен. Попробуйте ещё раз или откройте каталог.';
    });
})();
