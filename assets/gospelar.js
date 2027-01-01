// gospelar.com: site behaviour. No dependencies. Scroll motion lives in CSS; the only
// scripted motion is the hero card changing language (paused off screen, stoppable).
// Everything here is an enhancement: without it the pages read in full, the
// FAQ opens (native <details>) and every link works.
(function () {
  var doc = document.documentElement;
  doc.classList.remove('no-js');

  // Header: a shadow once the page has scrolled.
  var header = document.querySelector('.site-header');
  if (header) {
    var onScroll = function () { header.classList.toggle('scrolled', window.scrollY > 8); };
    document.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  // Dropdown menus: click to toggle, hover on pointer devices, Esc or a click outside closes.
  var items = Array.prototype.slice.call(document.querySelectorAll('.nav-item'));
  var setOpen = function (item, open) {
    item.classList.toggle('open', open);
    var b = item.querySelector('.nav-trigger');
    if (b) b.setAttribute('aria-expanded', String(open));
  };
  var closeAll = function (except) { items.forEach(function (it) { if (it !== except) setOpen(it, false); }); };
  var hover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  items.forEach(function (it) {
    var btn = it.querySelector('.nav-trigger');
    if (!btn) return;
    btn.addEventListener('click', function (e) {
      e.stopPropagation();
      var open = !it.classList.contains('open');
      closeAll(it);
      setOpen(it, open);
    });
    if (hover) {
      var t;
      it.addEventListener('mouseenter', function () { clearTimeout(t); closeAll(it); setOpen(it, true); });
      it.addEventListener('mouseleave', function () { t = setTimeout(function () { setOpen(it, false); }, 160); });
    }
    it.addEventListener('focusout', function (e) { if (!it.contains(e.relatedTarget)) setOpen(it, false); });
  });
  document.addEventListener('click', function () { closeAll(); });

  // Mobile menu.
  var toggle = document.querySelector('.nav-toggle');
  var setMenu = function (open) {
    document.body.classList.toggle('menu-open', open);
    if (!toggle) return;
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  };
  if (toggle) {
    toggle.addEventListener('click', function () { setMenu(!document.body.classList.contains('menu-open')); });
    document.querySelectorAll('.mobile-panel a').forEach(function (a) { a.addEventListener('click', function () { setMenu(false); }); });
  }
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    var inMenu = document.activeElement && document.activeElement.closest && document.activeElement.closest('.nav-item.open');
    closeAll();
    if (inMenu) { var t = inMenu.querySelector('.nav-trigger'); if (t) t.focus(); }
    if (document.body.classList.contains('menu-open')) { setMenu(false); if (toggle) toggle.focus(); }
  });

  // Tabs (Student / Teacher / Church admin). Without this script every panel shows.
  document.querySelectorAll('[data-tabs]').forEach(function (group) {
    var tabs = Array.prototype.slice.call(group.querySelectorAll('[role="tab"]'));
    var select = function (tab, focus) {
      tabs.forEach(function (t) {
        var on = t === tab;
        t.setAttribute('aria-selected', String(on));
        t.tabIndex = on ? 0 : -1;
        var panel = document.getElementById(t.getAttribute('aria-controls'));
        if (panel) panel.hidden = !on;
      });
      if (focus) tab.focus();
    };
    tabs.forEach(function (t, i) {
      t.addEventListener('click', function () { select(t); });
      t.addEventListener('keydown', function (e) {
        var n = null;
        if (e.key === 'ArrowRight') n = tabs[(i + 1) % tabs.length];
        else if (e.key === 'ArrowLeft') n = tabs[(i + tabs.length - 1) % tabs.length];
        else if (e.key === 'Home') n = tabs[0];
        else if (e.key === 'End') n = tabs[tabs.length - 1];
        if (n) { e.preventDefault(); select(n, true); }
      });
    });
    var first = tabs.filter(function (t) { return t.getAttribute('aria-selected') === 'true'; })[0] || tabs[0];
    if (first) select(first);
  });

  // Busy: a link that leaves for an app store or a dashboard in this tab says so
  // until the page goes, and resets if the visitor comes back.
  var leaving = [];
  document.querySelectorAll('a[data-leave]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      if (a.getAttribute('aria-busy') === 'true') return;
      a.dataset.label = a.innerHTML;
      a.style.minWidth = a.offsetWidth + 'px';
      a.setAttribute('aria-busy', 'true');
      a.innerHTML = '<span class="spin" aria-hidden="true"></span>Opening…';
      leaving.push(a);
    });
  });
  window.addEventListener('pageshow', function () {
    leaving.forEach(function (a) { a.innerHTML = a.dataset.label; a.removeAttribute('aria-busy'); a.style.minWidth = ''; });
    leaving = [];
  });

  // Legal pages: mark the section in view in the contents list.
  var tocLinks = document.querySelectorAll('.toc a[href^="#"]');
  if (tocLinks.length && 'IntersectionObserver' in window) {
    var map = {};
    tocLinks.forEach(function (a) { map[a.getAttribute('href').slice(1)] = a; });
    var tio = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        tocLinks.forEach(function (a) { a.classList.remove('active'); a.removeAttribute('aria-current'); });
        var a = map[en.target.id];
        if (a) { a.classList.add('active'); a.setAttribute('aria-current', 'true'); }
      });
    }, { rootMargin: '-20% 0px -70% 0px' });
    Object.keys(map).forEach(function (id) { var el = document.getElementById(id); if (el) tio.observe(el); });
  }

  // Hero card: the lesson title changes language, as the app does.
  // Only with motion allowed; pauses off screen; the button stops it (WCAG 2.2.2).
  var still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.querySelectorAll('[data-cycle]').forEach(function (box) {
    var items = box.querySelectorAll('[data-cycle-item]');
    var btn = box.querySelector('[data-cycle-toggle]');
    var line = items.length ? items[0].parentNode : null;
    if (still || items.length < 2 || !btn || !('IntersectionObserver' in window)) return;
    var i = 0, timer = null, paused = false, inView = false;
    line.classList.add('is-live');
    btn.hidden = false;
    function show(n) {
      items[i].classList.remove('on'); items[i].classList.add('off');
      var prev = items[i];
      setTimeout(function () { prev.classList.remove('off'); }, 450);
      i = n % items.length; items[i].classList.add('on');
    }
    function run() {
      if (timer) { clearInterval(timer); timer = null; }
      if (!paused && inView && !document.hidden) timer = setInterval(function () { show(i + 1); }, 2600);
    }
    btn.addEventListener('click', function () {
      paused = !paused;
      btn.setAttribute('aria-pressed', String(paused));
      btn.setAttribute('aria-label', paused ? 'Play the language change' : 'Pause the language change');
      run();
    });
    new IntersectionObserver(function (e) { inView = e[0].isIntersecting; run(); }).observe(box);
    document.addEventListener('visibilitychange', run);
  });

  document.querySelectorAll('[data-year]').forEach(function (el) { el.textContent = new Date().getFullYear(); });
})();
