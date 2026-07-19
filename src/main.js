import { artists, artworks, categories, exhibitions } from './data/gallery-data.js';

const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => [...document.querySelectorAll(selector)];
const featured = artworks[0];
let selectedFilter = 'all';
let isShowingAll = false;

function compact(value) { return new Intl.NumberFormat('en', { notation: 'compact', maximumFractionDigits: 1 }).format(value); }
function findArtwork(id) { return id === 'featured' ? featured : artworks.find((artwork) => artwork.id === id); }
function useFallback(image, fallback) { image.addEventListener('error', () => { if (image.src !== fallback) image.src = fallback; }, { once: true }); }
function cardImage(image, fallback, alt) { return `<img src="${image}" data-fallback="${fallback}" alt="${alt}" loading="lazy">`; }
function wireImageFallbacks(root = document) { root.querySelectorAll('img[data-fallback]').forEach((image) => useFallback(image, image.dataset.fallback)); }

function setFeature() {
  $('#hero-artwork-title').textContent = featured.title;
  $('#hero-artist').textContent = featured.artist;
  $('#featured-title').textContent = featured.title;
  $('#feature-description').textContent = featured.description;
  $('#feature-image').style.backgroundImage = `url("${featured.image}"), url("${featured.fallbackImage}")`;
}

function renderCategories() {
  $('#category-grid').innerHTML = categories.map((category, index) => `<article class="category-card ${index === 0 ? 'category-card--wide' : ''}" style="--accent:${category.accent}"><button type="button" data-filter="${category.id}" aria-label="Explore ${category.name}">${cardImage(category.image, category.fallbackImage, `${category.name} collection cover`)}<span class="category-overlay"></span><span class="category-copy"><span class="category-number">${String(index + 1).padStart(2, '0')}</span><strong>${category.name}</strong><small>${category.artworks.length} works <i>↗</i></small></span></button></article>`).join('');
  wireImageFallbacks($('#category-grid'));
  $$('#category-grid [data-filter]').forEach((button) => button.addEventListener('click', () => { selectedFilter = button.dataset.filter; isShowingAll = false; renderFilters(); renderArtworks(); $('#gallery-title').scrollIntoView({ behavior: 'smooth', block: 'start' }); }));
}

function renderFilters() {
  const options = [{ id: 'all', label: 'All works' }, ...categories.map(({ id, name }) => ({ id, label: name }))];
  $('#filter-bar').innerHTML = options.map(({ id, label }) => `<button class="filter-button ${selectedFilter === id ? 'active' : ''}" data-filter="${id}" type="button">${label}</button>`).join('');
  $$('#filter-bar button').forEach((button) => button.addEventListener('click', () => { selectedFilter = button.dataset.filter; isShowingAll = false; renderFilters(); renderArtworks(); }));
}

function renderArtworks() {
  const selected = selectedFilter === 'all' ? artworks : artworks.filter((artwork) => artwork.categorySlug === selectedFilter);
  const visible = isShowingAll || selectedFilter !== 'all' ? selected : selected.slice(0, 12);
  $('#artwork-grid').innerHTML = visible.map((artwork, index) => `<article class="artwork-card artwork-card--${(index % 5) + 1}"><button data-open-artwork="${artwork.id}" type="button">${cardImage(artwork.image, artwork.fallbackImage, artwork.title)}<span class="artwork-hover"><span>View work ↗</span></span></button><div class="artwork-info"><div><h3>${artwork.title}</h3><p>${artwork.artist}</p></div><span>${artwork.category}</span></div></article>`).join('');
  wireImageFallbacks($('#artwork-grid'));
  $$('#artwork-grid [data-open-artwork]').forEach((button) => button.addEventListener('click', () => openArtwork(button.dataset.openArtwork)));
  $('#show-more').hidden = selectedFilter !== 'all' || isShowingAll;
}

function renderExhibitions() {
  $('#exhibition-grid').innerHTML = exhibitions.map((exhibition) => `<article class="exhibition-card"><div class="exhibition-image">${cardImage(exhibition.banner, exhibition.fallbackImage, `${exhibition.title} exhibition banner`)}</div><div><p class="eyebrow ink">Exhibition</p><h3>${exhibition.title}</h3><p>${exhibition.description}</p><button class="text-button exhibition-note" data-note="${exhibition.id}" type="button">Curator note <span>→</span></button><p class="curator-note" id="note-${exhibition.id}" hidden>${exhibition.curatorNote}</p></div></article>`).join('');
  wireImageFallbacks($('#exhibition-grid'));
  $$('.exhibition-note').forEach((button) => button.addEventListener('click', () => { const note = $(`#note-${button.dataset.note}`); note.hidden = !note.hidden; button.querySelector('span').textContent = note.hidden ? '→' : '↑'; }));
}

function renderArtists(expanded = false) {
  const visible = expanded ? artists : artists.slice(0, 5);
  $('#artist-grid').innerHTML = visible.map((artist) => `<article class="artist-card"><img src="${artist.avatar}" data-fallback="${artist.avatarFallback}" alt="Illustrated avatar of ${artist.name}" loading="lazy"><div><h3>${artist.name}</h3><p>${artist.specialization}</p><small>${artist.country} · ${artist.followers} followers</small></div></article>`).join('');
  wireImageFallbacks($('#artist-grid'));
}

function openArtwork(id) {
  const artwork = findArtwork(id); if (!artwork) return;
  const dialog = $('#artwork-dialog');
  $('#dialog-category').textContent = artwork.category;
  $('#dialog-title').textContent = artwork.title;
  $('#dialog-description').textContent = artwork.description;
  $('#dialog-image').style.backgroundImage = `url("${artwork.image}"), url("${artwork.fallbackImage}")`;
  $('#dialog-prompt').textContent = artwork.prompt;
  $('#dialog-tags').innerHTML = artwork.tags.map((tag) => `<span>${tag}</span>`).join('');
  $('#dialog-meta').innerHTML = [['Artist', artwork.artist], ['Model', artwork.model], ['Resolution', artwork.resolution], ['Created', artwork.creationDate], ['Engagement', `${compact(artwork.likes)} likes · ${compact(artwork.views)} views · ${compact(artwork.bookmarks)} saves`]].map(([term, definition]) => `<div><dt>${term}</dt><dd>${definition}</dd></div>`).join('');
  dialog.showModal();
}

setFeature(); renderCategories(); renderFilters(); renderArtworks(); renderExhibitions(); renderArtists();
$('#show-more').addEventListener('click', () => { isShowingAll = true; renderArtworks(); });
$$('[data-open-artwork="featured"]').forEach((button) => button.addEventListener('click', () => openArtwork('featured')));
$('#dialog-close').addEventListener('click', () => $('#artwork-dialog').close());
$('#artwork-dialog').addEventListener('click', (event) => { if (event.target === $('#artwork-dialog')) $('#artwork-dialog').close(); });
$('#toggle-artists').addEventListener('click', (event) => { const expanded = event.currentTarget.dataset.expanded !== 'true'; event.currentTarget.dataset.expanded = expanded; event.currentTarget.innerHTML = expanded ? 'Show fewer <span>↑</span>' : 'Meet all 20 <span>→</span>'; renderArtists(expanded); });
$('#newsletter-form').addEventListener('submit', (event) => { event.preventDefault(); $('#form-message').textContent = 'You’re on the list. The next opening awaits.'; event.currentTarget.reset(); });
