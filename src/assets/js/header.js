const header = document.querySelector('.site-header');
const menuButton = header?.querySelector('.menu-toggle');
const navigation = header?.querySelector('.header-nav');

if (header && menuButton && navigation) {
  const mobileViewport = window.matchMedia('(max-width: 768px)');

  function updateHeaderBackground() {
    header.classList.toggle('is-scrolled', window.scrollY > 48);
  }

  function setMenuOpen(isOpen) {
    header.classList.toggle('menu-open', isOpen);
    menuButton.setAttribute('aria-expanded', String(isOpen));
    menuButton.setAttribute('aria-label', isOpen ? 'メニューを閉じる' : 'メニューを開く');
  }

  menuButton.addEventListener('click', () => {
    setMenuOpen(!header.classList.contains('menu-open'));
  });

  navigation.addEventListener('click', (event) => {
    if (event.target instanceof Element && event.target.closest('a')) {
      setMenuOpen(false);
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && header.classList.contains('menu-open')) {
      setMenuOpen(false);
      menuButton.focus();
    }
  });

  document.addEventListener('pointerdown', (event) => {
    if (event.target instanceof Node && !header.contains(event.target)) {
      setMenuOpen(false);
    }
  });

  header.addEventListener('focusout', (event) => {
    if (!header.contains(event.relatedTarget)) {
      setMenuOpen(false);
    }
  });

  mobileViewport.addEventListener('change', () => setMenuOpen(false));
  window.addEventListener('scroll', updateHeaderBackground, { passive: true });
  window.addEventListener('pageshow', updateHeaderBackground);
  updateHeaderBackground();
  header.classList.add('menu-ready');
}
