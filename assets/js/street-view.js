const stage = document.querySelector('.rooftop');
const saveData = navigator.connection?.saveData || matchMedia('(prefers-reduced-data: reduce)').matches;
const requested = new URL(location.href).searchParams.get('scene');
const compact = requested === 'light';

const quality = compact ? 'light' : window.streetBalanced ? 'balanced' : 'full';
for (const button of stage?.querySelectorAll('[data-quality]') || []) {
  const active = button.dataset.quality === quality;
  button.setAttribute('aria-pressed',String(active));
  if (active) continue;
  button.addEventListener('click', () => {
    const next = new URL(location.href);
    next.searchParams.set('scene',button.dataset.quality);
    // This is a new renderer, so closing Settings must stay on the new URL.
    // Reusing the old "from lobby" state would restore the previous quality.
    location.replace(next.href);
  });
}

async function mount(canvas){
  try{
    const {mountStreet}=await import('./street-runtime.js?v=lobby-14');
    await mountStreet(canvas,stage,compact,saveData);
  }catch(error){
    console.warn('Live street unavailable',error);
    stage.querySelector('.scene-status').textContent =
      document.documentElement.lang.startsWith('zh') ? '靜態畫面' : 'Still view';
  }
}
if(stage && window.streetThread){
  const {connectStreetThread}=await import('./street-thread.js?v=lobby-3');
  connectStreetThread(window.streetThread,stage,mount);
}else if(stage)mount(stage.querySelector('canvas'));
