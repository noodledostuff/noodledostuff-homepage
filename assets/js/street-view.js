const stage = document.querySelector('.rooftop');
const switchView = stage.querySelector('[data-switch-scene]');
const zh = document.documentElement.lang.startsWith('zh');
const saveData = navigator.connection?.saveData || matchMedia('(prefers-reduced-data: reduce)').matches;
const requested = new URL(location.href).searchParams.get('scene');
const compact = requested === 'light';

switchView.hidden = false;
switchView.textContent = compact
  ? (zh ? '使用高畫質 3D' : 'Use high-detail 3D')
  : (zh ? '使用輕量 3D' : 'Use lightweight 3D');
switchView.addEventListener('click', () => {
  const next = new URL(location.href);
  next.searchParams.set('scene', compact ? 'full' : 'light');
  history.replaceState(history.state,'',next);
  location.reload();
});

async function mount(canvas){
  try{
    const {mountStreet}=await import('./street-runtime.js?v=discipline-40-stream1');
    await mountStreet(canvas,stage,compact,saveData);
  }catch(error){console.warn('Live street unavailable',error);}
}
if(window.streetThread){
  const {connectStreetThread}=await import('./street-thread.js?v=discipline-21');
  connectStreetThread(window.streetThread,stage,mount);
}else mount(stage.querySelector('canvas'));
