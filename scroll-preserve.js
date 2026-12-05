(function () {
  const STORAGE_PREFIX = 'oss:scroll:';

  function normalizePath(pathname) {
    let clean = (pathname || '/').replace(/\/+$/, '') || '/';
    if (clean === '/index.html' || clean === '/index') return '/';
    if (clean.endsWith('.html')) clean = clean.slice(0, -5);
    return clean || '/';
  }

  function getStorageKey(pathname) {
    return STORAGE_PREFIX + normalizePath(pathname || window.location.pathname);
  }

  function saveCurrentScroll() {
    try {
      const y = Math.max(0, Math.round(window.scrollY || window.pageYOffset || 0));
      sessionStorage.setItem(getStorageKey(window.location.pathname), String(y));
    } catch (_) {
      // Ignore storage errors (e.g., private browsing quota)
    }
  }

  function scrollToInstant(y) {
    const targetY = Math.max(0, Number(y) || 0);
    const html = document.documentElement;
    const prevBehavior = html.style.scrollBehavior;

    html.style.scrollBehavior = 'auto';
    window.scrollTo({ top: targetY, left: 0, behavior: 'instant' });

    requestAnimationFrame(() => {
      html.style.scrollBehavior = 'auto';
      window.scrollTo({ top: targetY, left: 0, behavior: 'instant' });
      requestAnimationFrame(() => {
        html.style.scrollBehavior = prevBehavior;
      });
    });
  }

  // Expose helper for modal open/close scroll stability
  window.ossScrollToInstant = scrollToInstant;

  if ('scrollRestoration' in history) {
    history.scrollRestoration = 'manual';
  }

  let pendingRestoreY = null;
  let userInteracted = false;

  function markUserInteraction() {
    userInteracted = true;
    pendingRestoreY = null;
  }

  window.addEventListener('wheel', markUserInteraction, { passive: true, once: true });
  window.addEventListener('touchstart', markUserInteraction, { passive: true, once: true });
  window.addEventListener('keydown', (e) => {
    if (['ArrowDown', 'ArrowUp', 'PageDown', 'PageUp', 'Space', 'Home', 'End'].includes(e.code)) {
      markUserInteraction();
    }
  }, { passive: true });

  function consumeSavedScroll() {
    const key = getStorageKey(window.location.pathname);
    try {
      const raw = sessionStorage.getItem(key);
      if (raw === null) return null;
      sessionStorage.removeItem(key);
      // Respect explicit hash navigation rather than overriding it
      if (window.location.hash && window.location.hash.length > 1) {
        return null;
      }
      const parsed = parseInt(raw, 10);
      return Number.isFinite(parsed) && parsed > 0 ? parsed : null;
    } catch (_) {
      return null;
    }
  }

  function restoreSavedScroll() {
    const savedY = consumeSavedScroll();
    if (savedY === null) return;
    pendingRestoreY = savedY;
    scrollToInstant(savedY);
  }

  // Save scroll position when clicking any internal link to another page on this site
  document.addEventListener('click', (event) => {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
      return;
    }
    const anchor = event.target && event.target.closest ? event.target.closest('a[href]') : null;
    if (!anchor) return;
    if (anchor.target && anchor.target !== '_self') return;
    if (anchor.hasAttribute('download')) return;

    const rawHref = anchor.getAttribute('href');
    if (!rawHref || rawHref.startsWith('#')) return;

    let destination;
    try {
      destination = new URL(anchor.href, window.location.href);
    } catch (_) {
      return;
    }

    if (destination.origin !== window.location.origin) return;
    if (normalizePath(destination.pathname) === normalizePath(window.location.pathname)) return;

    saveCurrentScroll();
  }, true);

  // Also capture scroll position on browser Back/Forward or page leave
  window.addEventListener('pagehide', saveCurrentScroll);
  window.addEventListener('beforeunload', saveCurrentScroll);

  // Restore on initial load (after DOM is ready) and re-snap on window.load if late assets shifted layout
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', restoreSavedScroll, { once: true });
  } else {
    restoreSavedScroll();
  }

  window.addEventListener('load', () => {
    if (pendingRestoreY !== null && !userInteracted) {
      scrollToInstant(pendingRestoreY);
    }
    pendingRestoreY = null;
  });

  // Restore when returning via bfcache (browser Back/Forward button)
  window.addEventListener('pageshow', (event) => {
    if (event.persisted) {
      userInteracted = false;
      restoreSavedScroll();
    }
  });
})();
