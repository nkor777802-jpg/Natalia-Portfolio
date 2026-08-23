(function () {
  'use strict';

  const THEME_STORAGE_KEY = 'excel_trainer_theme';
  const DB_STORAGE_KEY = 'ne_besi_excel_sqlite_base64_v1';
  const FALLBACK_KEY = 'ne_besi_excel_fallback_v1';

  function applyTheme(theme) {
    const normalizedTheme = theme === 'dark' ? 'dark' : 'light';
    document.documentElement.dataset.theme = normalizedTheme;

    const button = document.getElementById('themeToggle');
    const icon = document.getElementById('themeToggleIcon');
    if (!button || !icon) return;

    const darkModeEnabled = normalizedTheme === 'dark';
    icon.textContent = darkModeEnabled ? '☀️' : '🌙';
    button.setAttribute(
      'aria-label',
      darkModeEnabled ? 'Включить светлую тему' : 'Включить тёмную тему'
    );
    button.title = darkModeEnabled
      ? 'Переключить на светлую тему'
      : 'Переключить на тёмную тему';

    localStorage.setItem(THEME_STORAGE_KEY, normalizedTheme);
  }

  function initTheme() {
    const savedTheme = localStorage.getItem(THEME_STORAGE_KEY);
    const systemPrefersDark = window.matchMedia?.('(prefers-color-scheme: dark)').matches;
    applyTheme(savedTheme || (systemPrefersDark ? 'dark' : 'light'));

    document.getElementById('themeToggle')?.addEventListener('click', () => {
      const currentTheme = document.documentElement.dataset.theme;
      applyTheme(currentTheme === 'dark' ? 'light' : 'dark');
    });
  }

  function readProgressSummary() {
    const summary = {
      name: '',
      score: null,
      assessments: 0,
      requests: 0
    };

    try {
      const fallbackRaw = localStorage.getItem(FALLBACK_KEY);
      if (fallbackRaw) {
        const fallback = JSON.parse(fallbackRaw);
        summary.name = fallback.settings?.student_name || '';
        summary.assessments = fallback.assessments?.length || 0;
        summary.requests = (fallback.activity || []).filter(
          item => item.activity_type === 'formula_request' || item.activity_type === 'shortcut_request'
        ).length;
        if (fallback.assessments?.length) {
          summary.score = fallback.assessments[fallback.assessments.length - 1].score;
        }
      }
    } catch {
      /* ignore malformed fallback */
    }

    return summary;
  }

  function renderProgressCard() {
    const progress = readProgressSummary();
    const card = document.getElementById('progressPreview');
    if (!card) return;

    const hasProgress =
      progress.score !== null ||
      progress.assessments > 0 ||
      progress.requests > 0 ||
      progress.name;

    if (!hasProgress) {
      card.classList.add('hidden');
      return;
    }

    card.classList.remove('hidden');

    const greeting = progress.name
      ? `С возвращением, ${progress.name}!`
      : 'Вы уже начинали обучение';

    document.getElementById('progressGreeting').textContent = greeting;
    document.getElementById('progressScore').textContent =
      progress.score !== null ? `${progress.score}/10` : '—';
    document.getElementById('progressAssessments').textContent = String(progress.assessments);
    document.getElementById('progressRequests').textContent = String(progress.requests);
  }

  function initCursorTestKey() {
    const key = document.getElementById('cursorTestKey');
    if (!key) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isCoarsePointer = window.matchMedia('(pointer: coarse)').matches;

    if (prefersReducedMotion || isCoarsePointer) {
      key.classList.add('cursor-test-key--static');
      return;
    }

    let targetX = window.innerWidth * 0.5;
    let targetY = window.innerHeight * 0.45;
    let currentX = targetX;
    let currentY = targetY;
    let width = key.offsetWidth || 220;
    let height = key.offsetHeight || 52;
    let paused = false;

    const offsetX = 28;
    const offsetY = 28;
    const ease = 0.14;

    function clampPosition(x, y) {
      const margin = 12;
      return {
        x: Math.min(Math.max(x, margin), window.innerWidth - width - margin),
        y: Math.min(Math.max(y, margin), window.innerHeight - height - margin)
      };
    }

    function setPosition(x, y) {
      key.style.left = `${x}px`;
      key.style.top = `${y}px`;
    }

    key.classList.add('cursor-test-key--follow');

    document.addEventListener('mousemove', (event) => {
      if (paused) return;
      targetX = event.clientX + offsetX;
      targetY = event.clientY + offsetY;
    });

    key.addEventListener('mouseenter', () => {
      paused = true;
      key.classList.add('cursor-test-key--paused');
    });

    key.addEventListener('mouseleave', () => {
      paused = false;
      key.classList.remove('cursor-test-key--paused');
    });

    window.addEventListener('resize', () => {
      width = key.offsetWidth || width;
      height = key.offsetHeight || height;
      const clamped = clampPosition(currentX, currentY);
      currentX = clamped.x;
      currentY = clamped.y;
      targetX = clamped.x;
      targetY = clamped.y;
      setPosition(currentX, currentY);
    });

    function animate() {
      if (!paused) {
        currentX += (targetX - currentX) * ease;
        currentY += (targetY - currentY) * ease;
      }

      const clamped = clampPosition(currentX, currentY);
      setPosition(clamped.x, clamped.y);
      requestAnimationFrame(animate);
    }

    const initial = clampPosition(targetX, targetY);
    currentX = initial.x;
    currentY = initial.y;
    setPosition(currentX, currentY);
    animate();
  }

  initTheme();
  renderProgressCard();
  initCursorTestKey();
})();
