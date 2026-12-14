import { MICRO_HISTOIRES } from './micro-histoires-data.js';

function escapeHtml(str) {
    const div = document.createElement('div');
    div.textContent = str;
    return div.innerHTML;
}

function renderArticle(article) {
    document.title = `${article.title} — Stéphane Wagner`;

    document.getElementById('mhTitle').textContent = article.title;
    document.getElementById('mhMeta').textContent =
        [article.episode, article.episodeTitle, article.date].filter(Boolean).join(' — ');

    const hero = document.getElementById('mhHero');
    hero.src = article.hero;
    hero.alt = article.title;

    const body = document.getElementById('mhBody');
    body.innerHTML = article.blocks.map(block => {
        if (block.type === 'image') {
            return `<img class="mh-image my-8" src="${escapeHtml(block.src)}" alt="${escapeHtml(article.title)}">`;
        }
        return `<p class="m-0 mb-4">${escapeHtml(block.content)}</p>`;
    }).join('');
}

window.addEventListener('DOMContentLoaded', () => {
    const slug = new URLSearchParams(window.location.search).get('slug');
    const article = MICRO_HISTOIRES.find(a => a.slug === slug);

    if (!article) {
        document.getElementById('mhTitle').textContent = 'Micro-histoire introuvable';
        document.getElementById('mhMeta').textContent = '';
        return;
    }

    renderArticle(article);
});
