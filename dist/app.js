const content = document.querySelector('#markdownContent');
const searchInput = document.querySelector('#searchInput');
const stageNav = document.querySelector('#stageNav');
const sidebar = document.querySelector('#sidebar');
const emptyState = document.querySelector('#emptyState');
const visited = new Set(JSON.parse(localStorage.getItem('visitedStages') || '[]'));
const params = new URLSearchParams(location.search);
const readyTopics = new Set([
  'python-syntax',
  'python-collections',
  'python-functions',
  'python-oop',
  'python-exceptions',
  'python-modules-packages',
  'python-files-json',
  'python-type-hints',
  'python-iterators-generators',
  'python-decorators',
  'python-context-managers',
]);
const requestedTopic = params.get('topic');
const topic = readyTopics.has(requestedTopic) ? requestedTopic : null;

const escapeHtml = (value) => value.replace(/[&<>]/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;'}[char]));
const slugify = (value) => value.toLowerCase().trim().replace(/[‘’']/g, '').replace(/[^\p{L}\p{N}]+/gu, '-').replace(/^-|-$/g, '');
const inline = (value) => escapeHtml(value)
  .replace(/`([^`]+)`/g, '<code>$1</code>')
  .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
  .replace(/\[([^\]]+)\]\(([^)]+)\)/g, (match, label, href) => {
    const external = /^https?:\/\//.test(href);
    return `<a href="${href}"${external ? ' target="_blank" rel="noopener"' : ''}>${label}</a>`;
  })
  .replace(/genui[^]+/g, '');

function markdownToHtml(markdown) {
  const lines = markdown.replace(/\r/g, '').split('\n');
  let html = '';
  let sectionOpen = false;
  let list = null;
  let quote = false;
  let code = false;
  let codeLang = '';
  let codeBuffer = [];
  const closeList = () => { if (list) { html += `</${list}>`; list = null; } };
  const closeQuote = () => { if (quote) { html += '</blockquote>'; quote = false; } };

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    if (line.startsWith('```')) {
      closeList(); closeQuote();
      if (!code) { code = true; codeLang = line.slice(3).trim(); codeBuffer = []; }
      else {
        const value = escapeHtml(codeBuffer.join('\n'));
        const isTree = codeBuffer.some(line => /[├└]──/.test(line));
        if (isTree) {
          const nodes = codeBuffer.filter(line => line.trim()).map((line, index) => {
            const depth = Math.max(0, (line.match(/│/g) || []).length + Math.floor((line.match(/^\s*/)?.[0].length || 0) / 4));
            const label = line.replace(/[├└│─]+/g, '').trim();
            return `<span class="tree-node tree-depth-${Math.min(depth, 4)} ${index === 0 ? 'tree-root' : ''}">${inline(label)}</span>`;
          }).join('');
          html += `<div class="tree-map" role="img" aria-label="${escapeHtml(codeBuffer[0].trim())} mind map">${nodes}</div>`;
        } else html += codeLang === 'mermaid' ? `<pre class="mermaid-fallback">${value}</pre>` : `<pre><code>${value}</code></pre>`;
        code = false;
      }
      continue;
    }
    if (code) { codeBuffer.push(line); continue; }
    if (/^\|.+\|$/.test(line) && /^\|?\s*:?-+/.test(lines[i + 1] || '')) {
      closeList(); closeQuote();
      const headers = line.split('|').slice(1,-1).map(x => x.trim());
      i += 2;
      const rows = [];
      while (i < lines.length && /^\|.+\|$/.test(lines[i])) { rows.push(lines[i].split('|').slice(1,-1).map(x => x.trim())); i++; }
      i--;
      html += `<table><thead><tr>${headers.map(h => `<th>${inline(h)}</th>`).join('')}</tr></thead><tbody>${rows.map(row => `<tr>${row.map(c => `<td>${inline(c)}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
      continue;
    }
    const heading = line.match(/^(#{1,3})\s+(.+)$/);
    if (heading) {
      closeList(); closeQuote();
      const level = heading[1].length;
      const text = heading[2];
      const id = slugify(text);
      if (level === 1) {
        if (sectionOpen) html += '</section>';
        const stage = /^Stage\s+(\d+)/i.exec(text);
        html += `<section id="${id}" class="${stage ? 'is-stage' : ''}"${stage ? ` data-index="0${stage[1]}"` : ''}><h1>${inline(text)}</h1>`;
        sectionOpen = true;
      } else html += `<h${level} id="${id}">${inline(text)}</h${level}>`;
      continue;
    }
    const bullet = line.match(/^\s*[-*]\s+(.+)$/);
    const number = line.match(/^\s*\d+\.\s+(.+)$/);
    if (bullet || number) {
      closeQuote();
      const type = number ? 'ol' : 'ul';
      if (list !== type) { closeList(); list = type; html += `<${type}>`; }
      html += `<li>${inline((bullet || number)[1])}</li>`;
      continue;
    }
    if (line.startsWith('> ')) {
      closeList();
      if (!quote) { html += '<blockquote>'; quote = true; }
      html += `<p>${inline(line.slice(2))}</p>`;
      continue;
    }
    if (/^---+$/.test(line.trim())) { closeList(); closeQuote(); html += '<hr>'; continue; }
    if (!line.trim()) { closeList(); closeQuote(); continue; }
    closeList(); closeQuote();
    html += `<p>${inline(line)}</p>`;
  }
  closeList(); closeQuote();
  if (sectionOpen) html += '</section>';
  return html;
}

function enhanceContent() {
  const stages = [...content.querySelectorAll('.is-stage')];
  stages.forEach((section, index) => {
    const title = section.querySelector('h1').textContent.replace(/^Stage\s+\d+\s+[—-]\s+/, '');
    const link = document.createElement('a');
    link.href = `#${section.id}`;
    link.innerHTML = `<span>0${index + 1}</span>${title}`;
    link.addEventListener('click', () => sidebar.classList.remove('open'));
    stageNav.append(link);
  });
  const resources = content.querySelector('#o‘rganish-uchun-resurslar') || content.querySelector('#organish-uchun-resurslar');
  if (resources) resources.querySelectorAll('ul').forEach(list => list.classList.add('resource-grid'));
  enhanceTopicLinks();
  observeStages(stages);
  updateProgress();
}

function enhanceTopicLinks() {
  content.querySelectorAll('a[href*="topic.html?topic="]').forEach(link => {
    const item = link.closest('li');
    if (!item || item.classList.contains('topic-card')) return;

    const originalLabel = link.innerHTML;
    const plainLabel = link.textContent.trim();
    const topicUrl = new URL(link.href, location.href);
    const topicSlug = topicUrl.searchParams.get('topic');
    const isReady = readyTopics.has(topicSlug);
    const title = document.createElement('div');
    title.className = 'topic-card-copy';
    title.innerHTML = `<strong>${originalLabel}</strong><span>${isReady ? 'Mavzu rejasi, tushuntirish, kod misollari va amaliy mashqlar' : 'Dars kontenti hali tayyorlanmagan'}</span>`;

    link.className = 'topic-view-button';
    link.setAttribute('aria-label', `${plainLabel} mavzusini ko‘rish`);
    link.classList.toggle('is-pending', !isReady);
    if (!isReady) {
      link.removeAttribute('href');
      link.setAttribute('aria-disabled', 'true');
    } else {
      link.addEventListener('click', event => {
        event.preventDefault();
        openTopicDrawer(topicSlug, plainLabel);
      });
    }
    link.innerHTML = `
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M2.5 12s3.4-6 9.5-6 9.5 6 9.5 6-3.4 6-9.5 6-9.5-6-9.5-6Z"></path>
        <circle cx="12" cy="12" r="2.75"></circle>
      </svg>
      <span>${isReady ? 'Ko‘rish' : 'Tayyorlanmoqda'}</span>`;

    item.classList.add('topic-card');
    item.insertBefore(title, link);
  });
}

function ensureTopicDrawer() {
  let drawer = document.querySelector('#topicDrawer');
  if (drawer) return drawer;

  document.body.insertAdjacentHTML('beforeend', `
    <div class="topic-drawer-backdrop" id="topicDrawerBackdrop" hidden></div>
    <aside class="topic-drawer" id="topicDrawer" aria-hidden="true" aria-label="Mavzu darsi">
      <header class="topic-drawer-head">
        <div><span class="topic-drawer-eye">◉</span><h2 id="topicDrawerTitle">Mavzu</h2></div>
        <button id="topicDrawerClose" type="button" aria-label="Dars panelini yopish">×</button>
      </header>
      <div class="topic-drawer-progress"><span id="topicDrawerStatus">Dars rejasi</span><b>0%</b></div>
      <div class="topic-drawer-body" id="topicDrawerBody"></div>
    </aside>`);

  drawer = document.querySelector('#topicDrawer');
  const close = () => {
    drawer.classList.remove('open');
    drawer.setAttribute('aria-hidden', 'true');
    document.querySelector('#topicDrawerBackdrop').hidden = true;
    document.body.classList.remove('topic-drawer-open');
  };
  document.querySelector('#topicDrawerClose').addEventListener('click', close);
  document.querySelector('#topicDrawerBackdrop').addEventListener('click', close);
  document.addEventListener('keydown', event => { if (event.key === 'Escape') close(); });
  return drawer;
}

function openTopicDrawer(topicSlug, title) {
  if (!readyTopics.has(topicSlug)) return;
  const drawer = ensureTopicDrawer();
  const drawerBody = document.querySelector('#topicDrawerBody');
  document.querySelector('#topicDrawerTitle').textContent = title;
  drawerBody.innerHTML = '<div class="loader"><span></span><p>Dars yuklanmoqda…</p></div>';
  document.querySelector('#topicDrawerBackdrop').hidden = false;
  drawer.classList.add('open');
  drawer.setAttribute('aria-hidden', 'false');
  document.body.classList.add('topic-drawer-open');

  fetch(`topics/${topicSlug}.md`)
    .then(response => { if (!response.ok) throw new Error('Dars topilmadi'); return response.text(); })
    .then(markdown => { drawerBody.innerHTML = markdownToHtml(markdown); })
    .catch(() => { drawerBody.innerHTML = '<p>Darsni yuklab bo‘lmadi. Sahifani yangilab ko‘ring.</p>'; });
}

function observeStages(stages) {
  const navLinks = [...stageNav.querySelectorAll('a')];
  const observer = new IntersectionObserver(entries => entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    const index = stages.indexOf(entry.target);
    navLinks.forEach(link => link.classList.toggle('active', link.hash === `#${entry.target.id}`));
    if (index >= 0) {
      visited.add(index + 1);
      localStorage.setItem('visitedStages', JSON.stringify([...visited]));
      updateProgress();
    }
  }), { rootMargin: '-20% 0px -68% 0px' });
  stages.forEach(stage => observer.observe(stage));
}

function updateProgress() {
  const count = Math.min(visited.size, 7);
  document.querySelector('#visitedCount').textContent = count;
  document.querySelector('#progressBar').style.width = `${count / 7 * 100}%`;
}

function filterContent(query) {
  const normalized = query.trim().toLocaleLowerCase('uz');
  let visible = 0;
  content.querySelectorAll(':scope > section').forEach(section => {
    const match = !normalized || section.textContent.toLocaleLowerCase('uz').includes(normalized);
    section.classList.toggle('search-hidden', !match);
    if (match) visible++;
  });
  emptyState.hidden = visible > 0;
}

const project = params.get('project');
const contentUrl = project ? `projects/${project}.md` : topic ? `topics/${topic}.md` : 'content.md';
fetch(contentUrl)
  .then(response => { if (!response.ok) throw new Error('Content yuklanmadi'); return response.text(); })
  .then(markdown => {
    content.innerHTML = markdownToHtml(markdown);
    if (project || topic) {
      document.querySelector('.hero')?.remove();
      document.querySelector('.intro-strip')?.remove();
      document.querySelector('.content-head h2').textContent = project ? 'Portfolio loyiha yo‘riqnomasi' : 'Mavzu mind map va yo‘riqnomasi';
      if (topic) document.querySelector('.content-head')?.insertAdjacentHTML('beforeend', '<button class="topic-back" type="button">← Orqaga</button>');
      document.querySelector('.topic-back')?.addEventListener('click', () => { location.href = './'; });
    }
    enhanceContent();
  })
  .catch(() => { content.innerHTML = '<section><h1>Kontentni yuklab bo‘lmadi</h1><p>Sahifani qayta yuklab ko‘ring.</p></section>'; });

searchInput.addEventListener('input', event => filterContent(event.target.value));
document.addEventListener('keydown', event => {
  if (event.key === '/' && document.activeElement !== searchInput) { event.preventDefault(); searchInput.focus(); }
  if (event.key === 'Escape') { searchInput.value = ''; filterContent(''); searchInput.blur(); sidebar.classList.remove('open'); }
});
document.querySelector('#menuButton').addEventListener('click', () => sidebar.classList.toggle('open'));
document.querySelector('#themeButton').addEventListener('click', () => {
  const next = document.documentElement.dataset.theme === 'light' ? 'dark' : 'light';
  document.documentElement.dataset.theme = next;
  localStorage.setItem('theme', next);
});
const savedTheme = localStorage.getItem('theme');
if (savedTheme) document.documentElement.dataset.theme = savedTheme;
const backTop = document.querySelector('#backTop');
window.addEventListener('scroll', () => backTop.classList.toggle('visible', scrollY > 700), { passive: true });
backTop.addEventListener('click', () => scrollTo({ top: 0, behavior: 'smooth' }));

let installPrompt = null;
const installButton = document.querySelector('#installButton');

window.addEventListener('beforeinstallprompt', event => {
  event.preventDefault();
  installPrompt = event;
  installButton.hidden = false;
});

installButton.addEventListener('click', async () => {
  if (!installPrompt) return;
  installPrompt.prompt();
  await installPrompt.userChoice;
  installPrompt = null;
  installButton.hidden = true;
});

window.addEventListener('appinstalled', () => {
  installPrompt = null;
  installButton.hidden = true;
});

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js').catch(error => {
      console.error('Service worker ro‘yxatdan o‘tmadi:', error);
    });
  });
}
