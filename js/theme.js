(() => {
  const root = document.documentElement;
  const selector = document.querySelector('#theme-select');
  const themeColor = document.querySelector('meta[name="theme-color"]');
  const boundaries = [5, 11, 16, 19];
  let choice = 'auto';
  let boundaryTimer;

  const themeForTime = (date = new Date()) => {
    const hour = date.getHours();
    if (hour >= 5 && hour < 11) return 'morning';
    if (hour >= 11 && hour < 16) return 'afternoon';
    if (hour >= 16 && hour < 19) return 'evening';
    return 'night';
  };

  const applyTheme = () => {
    const activeTheme = choice === 'auto' ? themeForTime() : choice;
    root.dataset.theme = activeTheme;
    if (themeColor) themeColor.content = activeTheme === 'night' ? '#091426' : activeTheme === 'evening' ? '#fbf0f0' : activeTheme === 'afternoon' ? '#fff8e9' : '#fff7ed';
    if (selector && selector.value !== choice) selector.value = choice;
  };

  const scheduleNextChange = () => {
    window.clearTimeout(boundaryTimer);
    if (choice !== 'auto') return;
    const now = new Date();
    const next = new Date(now);
    const nextHour = boundaries.find((hour) => hour > now.getHours());
    if (nextHour === undefined) {
      next.setDate(next.getDate() + 1);
      next.setHours(boundaries[0], 0, 0, 0);
    } else {
      next.setHours(nextHour, 0, 0, 0);
    }
    boundaryTimer = window.setTimeout(() => {
      applyTheme();
      scheduleNextChange();
    }, Math.max(1000, next.getTime() - now.getTime() + 100));
  };

  try {
    const stored = window.localStorage.getItem('bn-theme');
    if (stored && ['auto', 'morning', 'afternoon', 'evening', 'night'].includes(stored)) choice = stored;
  } catch { /* Storage can be unavailable in private browsing; automatic mode still works. */ }

  selector?.addEventListener('change', () => {
    choice = selector.value;
    try { window.localStorage.setItem('bn-theme', choice); } catch { /* Keep the choice for this page view. */ }
    applyTheme();
    scheduleNextChange();
  });

  document.addEventListener('visibilitychange', () => {
    document.body.classList.toggle('is-hidden', document.hidden);
    if (!document.hidden) {
      applyTheme();
      scheduleNextChange();
    }
  });
  window.addEventListener('focus', () => {
    applyTheme();
    scheduleNextChange();
  });

  applyTheme();
  scheduleNextChange();
})();