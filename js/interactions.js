(() => {
  const menuButton = document.querySelector('.menu-toggle');
  const navigation = document.querySelector('.primary-nav');
  const mobileNavigation = window.matchMedia('(max-width: 640px)');

  const setMenuOpen = (isOpen) => {
    const closedOnMobile = mobileNavigation.matches && !isOpen;
    menuButton?.setAttribute('aria-expanded', String(isOpen));
    menuButton?.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
    navigation?.classList.toggle('is-open', isOpen);
    navigation?.setAttribute('aria-hidden', String(closedOnMobile));
    if (navigation) navigation.inert = closedOnMobile;
  };

  const closeMenu = () => setMenuOpen(false);

  setMenuOpen(false);
  mobileNavigation.addEventListener('change', closeMenu);

  menuButton?.addEventListener('click', () => {
    const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
    setMenuOpen(!isOpen);
  });

  navigation?.querySelectorAll('a').forEach((link) => link.addEventListener('click', closeMenu));
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') closeMenu();
  });
  document.addEventListener('click', (event) => {
    if (menuButton && navigation && !menuButton.contains(event.target) && !navigation.contains(event.target)) closeMenu();
  });

  const heroArt = document.querySelector('.hero-art');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia('(pointer: fine)').matches;
  if (heroArt && !reducedMotion && finePointer) {
    let frame = 0;
    heroArt.addEventListener('pointermove', (event) => {
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        const bounds = heroArt.getBoundingClientRect();
        const x = ((event.clientX - bounds.left) / bounds.width) * 100;
        const y = ((event.clientY - bounds.top) / bounds.height) * 100;
        heroArt.style.setProperty('--pointer-x', `${x}%`);
        heroArt.style.setProperty('--pointer-y', `${y}%`);
        frame = 0;
      });
    }, { passive: true });
    heroArt.addEventListener('pointerleave', () => {
      heroArt.style.removeProperty('--pointer-x');
      heroArt.style.removeProperty('--pointer-y');
    }, { passive: true });
  }
})();