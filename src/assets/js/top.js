const newsSection = document.querySelector('#news');
const newsItems = newsSection ? [...newsSection.querySelectorAll('.news-item')] : [];

if (newsSection && newsItems.length > 1) {
  const mobileViewport = window.matchMedia('(max-width: 768px)');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let currentIndex = 0;
  let timer;
  let pointerOverNews = false;

  function updateVisibleNews() {
    const showAll = mobileViewport.matches || reducedMotion.matches;

    newsItems.forEach((item, index) => {
      item.hidden = !showAll && index !== currentIndex;
    });

    if (showAll) {
      newsSection.removeAttribute('aria-roledescription');
    } else {
      newsSection.setAttribute('aria-roledescription', 'カルーセル');
    }
  }

  function updateTimer() {
    window.clearInterval(timer);

    if (mobileViewport.matches || reducedMotion.matches || document.hidden
      || pointerOverNews || newsSection.contains(document.activeElement)) {
      return;
    }

    timer = window.setInterval(() => {
      currentIndex = (currentIndex + 1) % newsItems.length;
      updateVisibleNews();
    }, 5000);
  }

  function updateNewsLayout() {
    updateVisibleNews();
    updateTimer();
  }

  newsSection.addEventListener('pointerenter', ({ pointerType }) => {
    if (pointerType === 'mouse') {
      pointerOverNews = true;
      updateTimer();
    }
  });
  newsSection.addEventListener('pointerleave', ({ pointerType }) => {
    if (pointerType === 'mouse') {
      pointerOverNews = false;
      updateTimer();
    }
  });
  newsSection.addEventListener('focusin', updateTimer);
  newsSection.addEventListener('focusout', () => window.setTimeout(updateTimer, 0));
  document.addEventListener('visibilitychange', updateTimer);
  mobileViewport.addEventListener('change', updateNewsLayout);
  reducedMotion.addEventListener('change', updateNewsLayout);

  updateNewsLayout();
}
