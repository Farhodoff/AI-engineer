const content = document.querySelector('#markdownContent');
const searchInput = document.querySelector('#searchInput');
const stageNav = document.querySelector('#stageNav');
const sidebar = document.querySelector('#sidebar');
const emptyState = document.querySelector('#emptyState');
const visited = new Set(JSON.parse(localStorage.getItem('visitedStages') || '[]'));

const escapeHtml = (value) => value.replace(/[&<>]/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;'}[char]));
const slugify = (value) => value.toLowerCase().trim().replace(/[‘’']/g, '').replace(/[^\p{L}\p{N}]+/gu, '-').replace(/^-|-$/g, '');
const inline = (value) => escapeHtml(value)
  .replace(/`([^`]+)`/g, '<code>$1</code>')
  .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
  .replace(/\[([^\]]+)\]\((https?:\/\/[^)]+)\)/g, '<a href="$2" target="_blank" rel="noopener">$1</a>')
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
        html += codeLang === 'mermaid' ? `<pre class="mermaid-fallback">${value}</pre>` : `<pre><code>${value}</code></pre>`;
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
  observeStages(stages);
  updateProgress();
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

fetch('content.md')
  .then(response => { if (!response.ok) throw new Error('Content yuklanmadi'); return response.text(); })
  .then(markdown => { content.innerHTML = markdownToHtml(markdown); enhanceContent(); })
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
