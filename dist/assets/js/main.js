/* ==========================================================================
 QuantumHealth — main.js
 Nav,mobile menu,FAQ accordion,gallery lightbox,
 consultation form validation & submission states.
 Vanilla JS,no dependencies. Progressive enhancement only.
 ========================================================================== */
(function (){
 'use strict';
 var $ = function (s,c){ return (c || document).querySelector(s); };
 var $$ = function (s,c){ return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
 /* Content is marked ready synchronously in <head>; keep the class present
    after bfcache restores so animations never hide content. */
  document.documentElement.classList.add('page-ready');
  window.addEventListener('pageshow', function () { document.documentElement.classList.add('page-ready'); });
 // Incoming source-library links reveal their collapsed collection.
 function revealSourceHash(){
  var id;
  try { id = decodeURIComponent(window.location.hash.slice(1)); } catch (e) { return; }
  if (!id) return;
  var target = document.getElementById(id);
  if (!target) return;
  var parent = target.closest('details');
  var openedCollection = Boolean(parent);
  if (parent) parent.open = true;
  if (target.classList.contains('source-group')) {
   var details = target.querySelector('details');
   if (details) details.open = true;
   openedCollection = true;
  }
  // Only the research archive needs an immediate jump after opening a collapsed
  // collection. Every other same-page anchor is eased by smooth-scroll.js.
  if (!openedCollection) return;
  target.scrollIntoView({ behavior: 'instant', block: 'start' });
 }
 revealSourceHash();
 window.addEventListener('hashchange', revealSourceHash);
 /* ---------------- Topic dropdowns ---------------- */
 (function initTopicMenus(){
  var nav = document.querySelector('.nav');
  if (!nav) return;
  var items = nav.querySelectorAll('.nav__item--has-menu');
  function closeAll(except){
   items.forEach(function (item){
    if (item === except) return;
    item.classList.remove('is-open');
    var btn = item.querySelector('.nav__dropdown-toggle');
    if (btn) btn.setAttribute('aria-expanded','false');
   });
  }
  items.forEach(function (item){
   var toggle = item.querySelector('.nav__dropdown-toggle');
   var menu = item.querySelector('.nav__menu');
   if (!toggle || !menu) return;
   toggle.addEventListener('click',function (e){
    e.preventDefault();
    var open = !item.classList.contains('is-open');
    closeAll(open ? item : null);
    item.classList.toggle('is-open', open);
    toggle.setAttribute('aria-expanded', String(open));
   });
   item.addEventListener('keydown',function (e){
    if (e.key === 'Escape') { item.classList.remove('is-open'); toggle.setAttribute('aria-expanded','false'); toggle.focus(); }
   });
  });
  document.addEventListener('click',function (e){ if (!nav.contains(e.target)) closeAll(null); });
  document.addEventListener('keydown',function (e){ if (e.key === 'Escape') closeAll(null); });
 })();
 /* ---------------- Lazy Google Maps ----------------
    The map is not requested until a visitor explicitly chooses Show map.
    The anchor remains a normal Google Maps link when JavaScript is absent. */
 $$('[data-map-load]').forEach(function (link) {
  link.addEventListener('click', function (event) {
   if (link.getAttribute('data-map-loaded') === 'true') return;
   event.preventDefault();
   var frame = document.createElement('iframe');
   frame.src = link.getAttribute('data-map-load') || '';
   frame.title = link.getAttribute('data-map-label') || 'Google map';
   frame.loading = 'lazy';
   frame.referrerPolicy = 'no-referrer-when-downgrade';
   frame.setAttribute('allowfullscreen', '');
   var maps = link.closest('.location-card__maps');
   if (!maps) return;
   maps.appendChild(frame);
   link.setAttribute('data-map-loaded', 'true');
   link.setAttribute('aria-expanded', 'true');
   link.querySelector('span').textContent = 'Map loaded below';
  });
 });
 /* ---------------- Header scroll state ---------------- */
 var header = $('.site-header');
 if (header){
  var wasScrolled = false;
  var setHeaderScrolled = function (scrolled){
   if (scrolled === wasScrolled) return;
   wasScrolled = scrolled;
   header.classList.toggle('is-scrolled', scrolled);
  };
   if ('IntersectionObserver' in window){
   var marker = document.createElement('span');
   marker.setAttribute('aria-hidden','true');
   marker.style.cssText = 'position:absolute;top:40px;left:0;width:1px;height:1px;pointer-events:none';
   document.body.appendChild(marker);
   var headerObserver = new IntersectionObserver(function (entries){
    var entry = entries[0];
    setHeaderScrolled(!entry.isIntersecting && entry.boundingClientRect.top < 0);
   });
    headerObserver.observe(marker);
   }
   // Keep an explicit scroll fallback as well as the marker observer. This
   // avoids stale header state when a browser restores or programmatically
   // changes the scroll position without delivering the observer callback.
   var onScroll = function (){ setHeaderScrolled(window.scrollY > 40); };
   window.addEventListener('scroll',onScroll,{ passive: true });
   window.addEventListener('pageshow',onScroll);
   onScroll();
  }
 /* ---------------- Mobile navigation ---------------- */
 var toggle = $('.nav-toggle');
 var drawer = $('#mobile-nav');
 var lastFocused = null;
 function focusables(){
  return $$('a[href], button:not([disabled])', drawer).filter(function (el){
  return el.offsetWidth > 0 || el.offsetHeight > 0 || el.getClientRects().length > 0;
  });
 }
 function openNav(){
  if (!drawer || !toggle) return;
  lastFocused = document.activeElement;
  drawer.removeAttribute('inert');
  drawer.removeAttribute('aria-hidden');
  drawer.classList.add('is-open');
  toggle.setAttribute('aria-expanded','true');
  document.body.classList.add('nav-open');
  var first = focusables()[0];
  if (first) first.focus(); else toggle.focus();
  /* visibility may lag one frame on some engines — re-assert focus */
  requestAnimationFrame(function (){
  if (!drawer.contains(document.activeElement)){
   var again = focusables()[0];
   if (again) again.focus();
  }
  });
 }
 function closeNav(returnFocus){
  if (!drawer || !toggle) return;
  drawer.classList.remove('is-open');
  drawer.setAttribute('inert','');
  drawer.setAttribute('aria-hidden','true');
  toggle.setAttribute('aria-expanded','false');
  document.body.classList.remove('nav-open');
  if (returnFocus && lastFocused && lastFocused.focus) lastFocused.focus();
 }
 if (toggle && drawer){
  drawer.setAttribute('inert','');
  drawer.setAttribute('aria-hidden','true');
  toggle.addEventListener('click',function (){
  if (drawer.classList.contains('is-open')) closeNav(true); else openNav();
  });
  $$('a',drawer).forEach(function (a){
  a.addEventListener('click',function (){ closeNav(false); });
  });
  document.addEventListener('keydown',function (e){
  if (e.key === 'Escape' && drawer.classList.contains('is-open')) closeNav(true);
  });
  /* focus trap: Tab cycles inside the open drawer */
  drawer.addEventListener('keydown',function (e){
  if (e.key !== 'Tab' || !drawer.classList.contains('is-open')) return;
  var f = focusables();
  if (!f.length) return;
  var first = f[0],last = f[f.length - 1];
  if (e.shiftKey && (document.activeElement === first || !drawer.contains(document.activeElement))){
   e.preventDefault(); last.focus();
  }else if (!e.shiftKey && document.activeElement === last){
   e.preventDefault(); first.focus();
  }
  });
  /* close the drawer if the layout crosses into desktop nav */
  var desktop = window.matchMedia('(min-width: 1024px)');
  var onDesktop = function (e){ if (e.matches) closeNav(false); };
  if (desktop.addEventListener) desktop.addEventListener('change', onDesktop);
  else if (desktop.addListener) desktop.addListener(onDesktop);
  window.addEventListener('resize',function (){
  if (desktop.matches && drawer.classList.contains('is-open')) closeNav(false);
  });
  }
 /* ---------------- FAQ accordion ---------------- */
 $$('.faq__item').forEach(function (item){
 var btn = $('.faq__q',item);
 var panel = $('.faq__a',item);
 if (!btn || !panel) return;
 var id = btn.getAttribute('aria-controls');
 btn.addEventListener('click',function (){
 var open = item.classList.toggle('is-open');
 btn.setAttribute('aria-expanded',open ? 'true' : 'false');
 panel.style.height = open ? panel.scrollHeight + 'px' : '0px';
 if (open){
 // allow sibling collapse for a tidy single-open accordion
 $$('.faq__item',item.parentNode).forEach(function (sib){
 if (sib !== item && sib.classList.contains('is-open')){
 sib.classList.remove('is-open');
 var sbtn = $('.faq__q',sib),span = $('.faq__a',sib);
 if (sbtn) sbtn.setAttribute('aria-expanded','false');
 if (span) span.style.height = '0px';
 }
 });
 }
 });
 });
 window.addEventListener('resize',function (){
 $$('.faq__item.is-open .faq__a').forEach(function (p){ p.style.height = p.scrollHeight + 'px'; });
 });
 /* ---------------- Gallery lightbox ---------------- */
 var galleryItems = $$('[data-lightbox]');
 if (galleryItems.length){
 var lb = document.createElement('div');
 lb.className = 'lightbox';
 lb.setAttribute('role','dialog');
 lb.setAttribute('aria-modal','true');
 lb.setAttribute('aria-label','Image viewer');
 lb.innerHTML =
 '<button class="lightbox__close" type="button" aria-label="Close image viewer">&times;</button>' +
 '<button class="lightbox__btn lightbox__btn--prev" type="button" aria-label="Previous image">&#8249;</button>' +
 '<button class="lightbox__btn lightbox__btn--next" type="button" aria-label="Next image">&#8250;</button>' +
 '<div><img class="lightbox__img" alt=""><p class="lightbox__cap"></p></div>' +
 '<p class="lightbox__count" aria-live="polite"></p>';
 document.body.appendChild(lb);
 var lbImg = $('.lightbox__img',lb);
 var lbCap = $('.lightbox__cap',lb);
 var lbCount = $('.lightbox__count',lb);
 var idx = 0;
 var opener = null;
 function render(){
 var item = galleryItems[idx];
 var full = item.getAttribute('data-full') || ($('img',item) && $('img',item).src) || '';
 var cap = item.getAttribute('data-caption') || '';
 if (full){
 lbImg.style.display = '';
 lbImg.src = full;
 lbImg.alt = ($('img',item) && $('img',item).alt) || cap;
 }else{
 lbImg.style.display = 'none';
 lbImg.removeAttribute('src');
 lbImg.alt = '';
 }
 lbCap.textContent = cap + (full ? '' : ' — not yet published');
 lbCount.textContent = (idx + 1) + ' / ' + galleryItems.length;
 }
 function open(i){
 idx = i; opener = document.activeElement;
 render(); lb.classList.add('is-open');
 document.body.style.overflow = 'hidden';
 $('.lightbox__close',lb).focus();
 }
 function close(){
 lb.classList.remove('is-open');
 document.body.style.overflow = '';
 if (opener) opener.focus();
 }
 function step(d){ idx = (idx + d + galleryItems.length) % galleryItems.length; render(); }
 galleryItems.forEach(function (item,i){
 item.addEventListener('click',function (e){ e.preventDefault(); open(i); });
 item.addEventListener('keydown',function (e){
 if (e.key === 'Enter' || e.key === ' '){ e.preventDefault(); open(i); }
 });
 });
 $('.lightbox__close',lb).addEventListener('click',close);
 $('.lightbox__btn--prev',lb).addEventListener('click',function (){ step(-1); });
 $('.lightbox__btn--next',lb).addEventListener('click',function (){ step(1); });
 lb.addEventListener('click',function (e){ if (e.target === lb) close(); });
 document.addEventListener('keydown',function (e){
 if (!lb.classList.contains('is-open')) return;
 if (e.key === 'Escape') close();
 else if (e.key === 'ArrowRight') step(1);
 else if (e.key === 'ArrowLeft') step(-1);
  });
  }
  /* ---------------- Blog search and category filters ---------------- */
  var blogHub = $('.blog-hub');
  if (blogHub){
  var blogSearch = $('#blog-search',blogHub);
   var blogResults = $('#blog-results',blogHub);
   var blogEmpty = $('#blog-empty',blogHub);
   var blogCards = $$('.blog-card',blogHub);
   var blogFilters = $$('[data-blog-filter]',blogHub);
   var activeBlogFilter = 'All Articles';
   var hasAppliedBlogFilter = false;
   /* The filter animation owns transform while it runs. Remove its class at
      completion so the reusable reveal transform and hover lift take over. */
   blogCards.forEach(function (card){
    card.addEventListener('animationend', function (event){
     if (event.animationName === 'blog-card-filter-in') card.classList.remove('filter-enter');
    });
   });
   function blogPlural(count){ return count === 1 ? 'article' : 'articles'; }
   function applyBlogFilter(){
  var query = blogSearch ? blogSearch.value.trim().toLowerCase() : '';
  var visible = 0;
   var revealIndex = 0;
   blogCards.forEach(function (card){
  var category = card.getAttribute('data-category') || '';
  var searchable = card.getAttribute('data-search') || '';
  var matchesCategory = activeBlogFilter === 'All Articles' || category === activeBlogFilter;
  var matchesSearch = !query || searchable.indexOf(query) !== -1;
  var show = matchesCategory && matchesSearch;
   if (show) {
    card.hidden = false;
    if (hasAppliedBlogFilter) {
     card.style.setProperty('--filter-delay', Math.min(revealIndex, 5) * 45 + 'ms');
     card.classList.remove('filter-enter');
     void card.offsetWidth;
     card.classList.add('filter-enter');
    }
    revealIndex += 1;
    visible += 1;
   } else {
    card.classList.remove('filter-enter');
    card.hidden = true;
   }
   });
    if (blogResults) blogResults.textContent = visible + ' ' + blogPlural(visible) + (query || activeBlogFilter !== 'All Articles' ? ' matching your filters' : '');
    if (blogEmpty) blogEmpty.hidden = visible !== 0;
   hasAppliedBlogFilter = true;
   }
   function selectBlogFilter(button){
   activeBlogFilter = button.getAttribute('data-blog-filter') || 'All Articles';
   blogFilters.forEach(function (item){ item.setAttribute('aria-selected',item === button ? 'true' : 'false'); item.setAttribute('tabindex',item === button ? '0' : '-1'); });
   applyBlogFilter();
   }
   blogFilters.forEach(function (button, index){
   button.addEventListener('click',function (){
   selectBlogFilter(button);
   });
   button.addEventListener('keydown',function (event){
    if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft' && event.key !== 'Home' && event.key !== 'End') return;
    event.preventDefault();
    var next = event.key === 'Home' ? 0 : event.key === 'End' ? blogFilters.length - 1 : (index + (event.key === 'ArrowRight' ? 1 : -1) + blogFilters.length) % blogFilters.length;
    blogFilters[next].focus();
    selectBlogFilter(blogFilters[next]);
   });
   });
  if (blogSearch) blogSearch.addEventListener('input',applyBlogFilter);
  applyBlogFilter();
  }
  /* ---------------- Consultation form ---------------- */
 var form = $('[data-consult-form]');
 if (form){
 var status = $('[data-status]',form);
 var submitBtn = $('[type="submit"]',form);
  var endpoint = form.getAttribute('data-endpoint') || '';
  var fallbackEmail = form.getAttribute('data-fallback-email') || '';
 var countrySelect = $('#cf-preferred-country',form);
 var branchSelect = $('#cf-preferred-branch',form);
 var dateInput = $('#cf-date',form);
 var validators = {
 name: function (v){ return v.trim().length >= 2 || 'Please enter your full name.'; },
 email: function (v){ return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()) || 'Please enter a valid email address.'; },
  country_code: function (v){ return v !== '' || 'Please choose your country calling code.'; },
  phone: function (v){
   var digits = v.replace(/[^\d]/g,'').length;
   var code = $('[name="country_code"]',form);
   var fullDigits = ((code ? code.value : '') + v).replace(/[^\d]/g,'').length;
   return (digits >= 7 && digits <= 15 && fullDigits <= 15) || 'Please enter a valid mobile number for the selected country code.';
  },
 preferred_country: function (v){ return v !== '' || 'Please choose your preferred country.'; },
  preferred_branch: function (v){ return v !== '' || 'Please choose your preferred branch.'; },
  topic: function (v){ return v !== '' || 'Please choose a treatment or consultation topic.'; },
  preferred_date: function (v){
    if (!v) return true;
   if (!/^\d{4}-\d{2}-\d{2}$/.test(v)) return 'Please choose a preferred date.';
   var today = new Date();
   var todayUtc = Date.UTC(today.getUTCFullYear(), today.getUTCMonth(), today.getUTCDate());
   var parts = v.split('-').map(Number);
   var dateUtc = Date.UTC(parts[0], parts[1] - 1, parts[2]);
   return dateUtc >= todayUtc || 'Please choose a date from today onwards.';
  },
  preferred_time: function (){ return true; },
  message: function (v){ return v.length <= 4000 || 'Please keep your message to 4,000 characters or fewer.'; },
  consent: function (v){ return v === true || v === 'on' || 'Please confirm you agree to be contacted.'; }
 };
 function fieldWrap(input){ return input.closest('.field') || input.closest('.checkbox'); }
 function showError(input,msg){
 var w = fieldWrap(input); if (!w) return;
 w.classList.add('field--error');
 var e = $('.field__error',w); if (e) e.textContent = msg;
 input.setAttribute('aria-invalid','true');
 }
 function clearError(input){
 var w = fieldWrap(input); if (!w) return;
 w.classList.remove('field--error');
 var e = $('.field__error',w); if (e) e.textContent = '';
 input.removeAttribute('aria-invalid');
 }
  function validateField(input){
  var rule = validators[input.name]; if (!rule) return true;
  var val = input.type === 'checkbox' ? input.checked : input.value;
  var res = rule(val);
  if (res !== true){ showError(input,res); return false; }
  clearError(input); return true;
  }
  function filterBranches(){
   if (!countrySelect || !branchSelect) return;
   var country = countrySelect.value;
   $$('option',branchSelect).forEach(function (option){
    if (!option.value || option.value === 'no-preference'){
     option.hidden = false;
     option.disabled = false;
     return;
    }
    var available = !country || option.getAttribute('data-country') === country;
    option.hidden = !available;
    option.disabled = !available;
   });
   var selected = branchSelect.options[branchSelect.selectedIndex];
   if (selected && selected.disabled) branchSelect.value = '';
  }
  if (countrySelect) countrySelect.addEventListener('change',filterBranches);
  filterBranches();
  $$('input,select,textarea',form).forEach(function (input){
 if (!validators[input.name]) return;
 input.addEventListener('blur',function (){ validateField(input); });
 input.addEventListener('input',function (){ if (fieldWrap(input).classList.contains('field--error')) validateField(input); });
 input.addEventListener('change',function (){ validateField(input); });
 });
 function setStatus(type,msg){
 if (!status) return;
 status.textContent = msg;
 status.className = 'form__status is-visible form__status--' + (type === 'ok' || type === 'pending' ? type : 'err');
 }
 form.addEventListener('submit',function (e){
 e.preventDefault();
 var valid = true,firstBad = null;
 $$('input,select,textarea',form).forEach(function (input){
 if (!validators[input.name]) return;
 if (!validateField(input)){ valid = false; if (!firstBad) firstBad = input; }
 });
 if (!valid){ if (firstBad) firstBad.focus(); setStatus('err','Please correct the highlighted fields and try again.'); return; }
 // Honeypot spam trap
 var hp = $('[name="company_website"]',form);
 if (hp && hp.value.trim() !== ''){ setStatus('ok','Thank you — your enquiry has been received.'); form.reset(); return; }
  if (!endpoint){
  // No delivery service configured — do NOT fake success.
   setStatus('err',
   'This message form is not connected yet, so your enquiry has not been sent. ' +
    'Please email ' + fallbackEmail + ' instead.');
  return;
  }
 var payload = {
  name: $('#cf-name',form) ? $('#cf-name',form).value : '',
  email: $('#cf-email',form) ? $('#cf-email',form).value : '',
  country_code: $('[name="country_code"]',form) ? $('[name="country_code"]',form).value : '',
  phone: $('#cf-phone',form) ? $('#cf-phone',form).value : '',
  preferred_country: countrySelect ? countrySelect.value : '',
  preferred_branch: branchSelect ? branchSelect.value : '',
  topic: $('#cf-topic',form) ? $('#cf-topic',form).value : '',
  preferred_date: dateInput ? dateInput.value : '',
  preferred_time: $('#cf-time',form) ? $('#cf-time',form).value : '',
  message: $('#cf-message',form) ? $('#cf-message',form).value : '',
  consent: $('#cf-consent',form) ? $('#cf-consent',form).checked : false,
  company_website: hp ? hp.value : ''
 };
 var original = submitBtn.innerHTML;
 submitBtn.classList.add('is-loading');
 submitBtn.disabled = true;
 submitBtn.innerHTML = '<span class="spinner" aria-hidden="true"></span><span class="btn__label">Sending…</span>';
 setStatus('pending','Sending your enquiry…');
 fetch(endpoint,{
  method: 'POST',
  body: JSON.stringify(payload),
  headers: { 'Content-Type': 'application/json',Accept: 'application/json' }
 })
 .then(function (r){
  return r.json().catch(function (){ return {}; }).then(function (body){
   return { ok: r.ok,status: r.status,body: body };
  });
 })
 .then(function (result){
  if (!result.ok){
   var message = result.body && result.body.message;
   if (result.status === 422 && result.body && result.body.errors){
    Object.keys(result.body.errors).forEach(function (field){
     var input = $('[name="' + field + '"]',form);
     if (input) showError(input,result.body.errors[field]);
    });
    var first = $('.field--error input, .field--error select, .field--error textarea',form);
    if (first) first.focus();
   }
    setStatus('err',message || 'We could not send your enquiry right now. Please try again or email ' + fallbackEmail + '.');
   return;
  }
   var successMessage = 'Thank you — your enquiry has been received. The team will follow up using the contact details you provided.';
   if (result.body && result.body.storage === 'stored' && result.body.delivery === 'pending-email-configuration') {
    successMessage = 'Your enquiry has been received and stored securely. Email notification is not configured on this deployment; the team must review the stored enquiry.';
   } else if (result.body && result.body.storage === 'stored' && result.body.delivery === 'delivery-failed') {
    successMessage = 'Your enquiry has been received and stored securely, but email notification failed. The team must review the stored enquiry.';
   }
   setStatus('ok',successMessage);
 form.reset();
 })
 .catch(function (){
   setStatus('err','We could not send your enquiry right now. Please try again or email ' + fallbackEmail + '.');
 })
 .then(function (){
 submitBtn.classList.remove('is-loading');
 submitBtn.disabled = false;
 submitBtn.innerHTML = original;
 });
 });
 }
  /* ---------------- Footer year ---------------- */
  $$('[data-year]').forEach(function (el){ el.textContent = String(new Date().getFullYear()); });
})();
