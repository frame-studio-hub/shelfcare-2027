(() => {
  function simplifyLocationBadges() {
    for (const badge of document.querySelectorAll('.panel.about .meet-location')) {
      badge.querySelector('.meet-location__copy small')?.remove();
      badge.querySelector('.meet-location__spark')?.remove();
      badge.setAttribute('aria-label', 'Минск');
    }
  }

  simplifyLocationBadges();
  new MutationObserver(simplifyLocationBadges).observe(document.documentElement, {
    childList: true,
    subtree: true
  });
})();
