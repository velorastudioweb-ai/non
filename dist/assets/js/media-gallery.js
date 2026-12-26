'use strict';
(function () {
  var root = document.querySelector('[data-media-gallery]');
  if (!root) return;
  var grid = root.querySelector('[data-media-grid]'), status = root.querySelector('[data-media-status]');
  var load = root.querySelector('[data-media-load]'), search = root.querySelector('[data-media-search]'), currentType = 'all', currentCategory = 'all', query = '', page = 0, pageSize = 12, items = [];
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return ({ '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;' })[c]; }); }
  function filtered() { return items.filter(function (x) { var text = [x.title, x.caption, x.description, x.category].join(' ').toLowerCase(); return (currentType === 'all' || x.kind === currentType) && (currentCategory === 'all' || x.category === currentCategory) && (!query || text.indexOf(query) >= 0); }); }
  var lightbox = document.createElement('div');
  lightbox.className = 'media-lightbox';
  lightbox.setAttribute('role', 'dialog');
  lightbox.setAttribute('aria-modal', 'true');
  lightbox.hidden = true;
  lightbox.innerHTML = '<button type="button" class="media-lightbox__close" aria-label="Close image viewer">×</button><button type="button" class="media-lightbox__prev" aria-label="Previous image">‹</button><figure><img alt=""><figcaption></figcaption></figure><button type="button" class="media-lightbox__next" aria-label="Next image">›</button><div class="media-lightbox__tools"><button type="button" class="media-lightbox__zoom-out" aria-label="Zoom out">−</button><button type="button" class="media-lightbox__zoom-in" aria-label="Zoom in">+</button><span class="media-lightbox__counter" aria-live="polite"></span></div>';
  document.body.appendChild(lightbox);
  var lightboxImage = lightbox.querySelector('img'), lightboxCaption = lightbox.querySelector('figcaption'), counter = lightbox.querySelector('.media-lightbox__counter'), lightboxIndex = 0, zoom = 1, lastFocus = null;
  function imageItems() { return filtered().filter(function (x) { return x.kind === 'image'; }); }
  function showImage(index) {
    var list = imageItems();
    if (!list.length) return;
    lightboxIndex = (index + list.length) % list.length;
    var item = list[lightboxIndex];
    lightboxImage.src = item.src; lightboxImage.alt = item.alt || item.title || item.caption || ''; zoom = 1; lightboxImage.style.transform = 'scale(1)';
    lightboxCaption.textContent = item.caption || item.description || item.title || '';
    counter.textContent = (lightboxIndex + 1) + ' / ' + list.length;
  }
  function openImage(index, focus) { lastFocus = focus || document.activeElement; showImage(index); lightbox.hidden = false; document.body.classList.add('media-lightbox-open'); lightbox.querySelector('.media-lightbox__close').focus(); }
  function closeImage() { lightbox.hidden = true; document.body.classList.remove('media-lightbox-open'); if (lastFocus) lastFocus.focus(); }
  lightbox.querySelector('.media-lightbox__close').addEventListener('click', closeImage);
  lightbox.querySelector('.media-lightbox__prev').addEventListener('click', function () { showImage(lightboxIndex - 1); });
  lightbox.querySelector('.media-lightbox__next').addEventListener('click', function () { showImage(lightboxIndex + 1); });
  lightbox.querySelector('.media-lightbox__zoom-in').addEventListener('click', function () { zoom = Math.min(3, zoom + .25); lightboxImage.style.transform = 'scale(' + zoom + ')'; });
  lightbox.querySelector('.media-lightbox__zoom-out').addEventListener('click', function () { zoom = Math.max(1, zoom - .25); lightboxImage.style.transform = 'scale(' + zoom + ')'; });
  document.addEventListener('keydown', function (event) { if (lightbox.hidden) return; if (event.key === 'Escape') closeImage(); if (event.key === 'ArrowLeft') showImage(lightboxIndex - 1); if (event.key === 'ArrowRight') showImage(lightboxIndex + 1); });
  var touchStart = 0;
  lightbox.addEventListener('touchstart', function (event) { touchStart = event.changedTouches[0].screenX; }, { passive: true });
  lightbox.addEventListener('touchend', function (event) { var delta = event.changedTouches[0].screenX - touchStart; if (Math.abs(delta) > 45) showImage(lightboxIndex + (delta < 0 ? 1 : -1)); }, { passive: true });
  function bindVideoStates() {
    var videos = Array.prototype.slice.call(root.querySelectorAll('.media-gallery__video video'));
    videos.forEach(function (video) {
      var message = video.parentNode.querySelector('.media-gallery__video-error');
      var retry = message && message.querySelector('[data-video-retry]');
      function prepareVideo() {
        var source = video.getAttribute('data-video-src');
        if (source && !video.getAttribute('src')) {
          video.setAttribute('src', source);
          video.load();
        }
      }
      video.addEventListener('pointerdown', prepareVideo, { once: true });
      video.addEventListener('touchstart', prepareVideo, { once: true, passive: true });
      video.addEventListener('play', prepareVideo);
      video.addEventListener('error', function () { if (message) message.hidden = false; });
      if (retry) retry.addEventListener('click', function () {
        if (message) message.hidden = true;
        prepareVideo();
        video.load();
      });
      if (!video.dataset.pauseOthersBound) {
        video.addEventListener('play', function () {
          videos.forEach(function (otherVideo) {
            if (otherVideo !== video) otherVideo.pause();
          });
        });
        video.dataset.pauseOthersBound = 'true';
      }
    });
  }
  function render(reset) {
    var list = filtered(), visible = list.slice(0, (page + 1) * pageSize);
    if (reset) grid.innerHTML = '';
    grid.innerHTML = visible.map(function (x, i) {
      var imageIndex = x.kind === 'image' ? imageItems().indexOf(x) : i;
      var media = x.kind === 'video'
        ? '<div class="media-gallery__video"><span class="media-gallery__play" aria-hidden="true">▶</span><video controls preload="none" data-video-src="' + esc(x.src) + '"' + (x.poster ? ' poster="' + esc(x.poster) + '"' : '') + ' aria-label="Play video: ' + esc(x.title) + '" title="' + esc(x.title) + '" aria-describedby="media-caption-' + i + '"></video><p class="media-gallery__video-error" role="alert" hidden>Video could not be loaded. <button type="button" data-video-retry>Retry</button></p></div>'
        : '<button type="button" data-gallery-open="' + imageIndex + '" aria-label="Open ' + esc(x.title) + '"><img loading="lazy" decoding="async" src="' + esc(x.thumbnail || x.src) + '"' + (x.thumbnailSrcset ? ' srcset="' + esc(x.thumbnailSrcset) + '"' : '') + (x.thumbnailWidth ? ' width="' + x.thumbnailWidth + '"' : '') + (x.thumbnailHeight ? ' height="' + x.thumbnailHeight + '"' : '') + ' sizes="(max-width: 767px) 92vw, (max-width: 1200px) 45vw, 360px" data-full="' + esc(x.src) + '" alt="' + esc(x.alt || x.title || x.caption || '') + '"></button>';
      var caption = x.caption || x.description || x.category || '';
      return '<article class="media-gallery__card' + (x.featured ? ' is-featured' : '') + '">' + media + '<div class="media-gallery__caption" id="media-caption-' + i + '"><strong>' + esc(x.title) + '</strong>' + (caption && caption !== x.title ? '<span>' + esc(caption) + '</span>' : '') + (x.featured ? '<em>Featured</em>' : '') + '</div></article>';
    }).join('');
   load.hidden = visible.length >= list.length;
    if (status) status.textContent = list.length + ' ' + (list.length === 1 ? 'media item' : 'media items') + ' shown';
    bindVideoStates();
  }
  function categories() {
    var names = Array.from(new Set(items.map(function (x) { return x.category; }).filter(Boolean))).sort();
    root.querySelector('[data-media-categories]').innerHTML = ['all'].concat(names).map(function (name, index) { return '<button type="button" role="tab" tabindex="' + (index === 0 ? '0' : '-1') + '" aria-selected="' + (index === 0 ? 'true' : 'false') + '" data-media-category="' + esc(name) + '" class="' + (name === 'all' ? 'is-active' : '') + '">' + esc(name === 'all' ? 'All categories' : name) + '</button>'; }).join('');
  }
  root.addEventListener('click', function (event) {
    var tab = event.target.closest('[data-media-filter]'), cat = event.target.closest('[data-media-category]');
    if (tab) { currentType = tab.getAttribute('data-media-filter'); root.querySelectorAll('[data-media-filter]').forEach(function (b) { var on = b === tab; b.classList.toggle('is-active', on); b.setAttribute('aria-selected', on ? 'true' : 'false'); }); page = 0; render(true); }
    if (cat) { currentCategory = cat.getAttribute('data-media-category'); root.querySelectorAll('[data-media-category]').forEach(function (b) { var on = b === cat; b.classList.toggle('is-active', on); b.setAttribute('aria-selected', on ? 'true' : 'false'); b.setAttribute('tabindex', on ? '0' : '-1'); }); page = 0; render(true); }
    var imageButton = event.target.closest('[data-gallery-open]');
    if (imageButton) openImage(Number(imageButton.getAttribute('data-gallery-open')), imageButton);
  });
  root.addEventListener('keydown', function (event) {
    var tab = event.target.closest('[data-media-category]');
    if (!tab || !['ArrowRight', 'ArrowLeft', 'Home', 'End'].includes(event.key)) return;
    var tabs = Array.prototype.slice.call(root.querySelectorAll('[data-media-category]')), index = tabs.indexOf(tab);
    var next = event.key === 'Home' ? 0 : event.key === 'End' ? tabs.length - 1 : (index + (event.key === 'ArrowRight' ? 1 : -1) + tabs.length) % tabs.length;
    event.preventDefault();
    tabs[next].focus();
    tabs[next].click();
  });
  load.addEventListener('click', function () { page += 1; render(false); });
  if (search) search.addEventListener('input', function () { query = search.value.trim().toLowerCase(); page = 0; render(true); });
  var initial = root.querySelector('[data-media-initial]');
  try {
    items = initial ? JSON.parse(initial.textContent || '[]') : [];
    categories();
    render(true);
  } catch (e) {
    items = [];
  }
  fetch('/api/qh/gallery/').then(function (r) { if (!r.ok) throw new Error('feed'); return r.json(); }).then(function (data) { items = Array.isArray(data.items) ? data.items : []; categories(); render(true); }).catch(function () { if (status) status.textContent = items.length ? 'Showing the public gallery from the local page catalog.' : 'Gallery media is temporarily unavailable. Please try again later.'; });
}());
