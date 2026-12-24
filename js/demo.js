// Title screen to live demo. The banner stays until someone presses play.
document.querySelectorAll('.demo').forEach(d => {
  const start = () => {
    d.classList.add('on'); const p = d.closest('.project'); if (p && d.dataset.wide !== undefined) p.classList.add('playing');
    const live = d.querySelector('.live'); live.dispatchEvent(new Event('demo:start'));
    d.scrollIntoView({ block: d.getBoundingClientRect().height > innerHeight - 190 ? 'start' : 'center', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  };
  d.querySelector('.cover').addEventListener('click', start);
});
