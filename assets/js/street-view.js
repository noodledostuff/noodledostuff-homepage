const stage = document.querySelector('.rooftop');
const switchView = stage.querySelector('[data-switch-scene]');
const zh = document.documentElement.lang.startsWith('zh');
const saveData = navigator.connection?.saveData || matchMedia('(prefers-reduced-data: reduce)').matches;
const requested = new URL(location.href).searchParams.get('scene');
const compact = requested === 'light' || (requested !== 'full' &&
  (saveData || matchMedia('(pointer: coarse), (max-width: 760px)').matches));

switchView.hidden = false;
switchView.textContent = compact
  ? (zh ? '使用高畫質 3D' : 'Use high-detail 3D')
  : (zh ? '使用輕量 3D' : 'Use lightweight 3D');
switchView.addEventListener('click', () => {
  const next = new URL(location.href);
  next.searchParams.set('scene', compact ? 'full' : 'light');
  location.replace(next);
});

import('./hong-kong-street.js?v=live-2')
  .then(({mountStreet}) => mountStreet(stage.querySelector('canvas'), stage, compact, saveData))
  .catch(error => console.warn('Live street unavailable', error));
