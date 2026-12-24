// Case study helpers: the image viewer and the section links.
(() => {
  const imgs = [...document.querySelectorAll('.cs-cover img, .cs-flow img')];
  if (imgs.length) {
    document.body.insertAdjacentHTML('beforeend', '<dialog class="lb" aria-label="Image viewer"><span class="lb-count"></span><button class="lb-close">Close</button><img alt=""><p class="lb-cap"></p><button class="lb-prev">Previous</button><button class="lb-next">Next</button></dialog>');
    const lb = document.querySelector('.lb'), q = s => lb.querySelector(s); let i = 0;
    const cap = el => { const f = el.closest('figure')?.querySelector('figcaption'), n = el.closest('.cs-flow')?.nextElementSibling; return f ? f.textContent : n?.classList.contains('cs-cap') ? n.textContent : el.alt; };
    const show = k => { i = (k + imgs.length) % imgs.length; q('img').src = imgs[i].src; q('img').alt = imgs[i].alt; q('.lb-cap').textContent = cap(imgs[i]); q('.lb-count').textContent = `${i + 1} of ${imgs.length}`; };
    imgs.forEach((el, k) => {
      el.tabIndex = 0; el.setAttribute('role', 'button'); el.setAttribute('aria-label', 'Enlarge image. ' + el.alt);
      const open = () => { show(k); lb.showModal(); }; el.onclick = open;
      el.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(); } };
    });
    q('.lb-close').onclick = () => lb.close(); q('.lb-prev').onclick = () => show(i - 1); q('.lb-next').onclick = () => show(i + 1);
    lb.onclick = e => { if (e.target === lb) lb.close(); };
    lb.onkeydown = e => { if (e.key === 'ArrowLeft') show(i - 1); if (e.key === 'ArrowRight') show(i + 1); };
    let x0; lb.addEventListener('touchstart', e => { x0 = e.touches[0].clientX; }, { passive: true });
    lb.addEventListener('touchend', e => { const d = e.changedTouches[0].clientX - x0; if (Math.abs(d) > 50) show(i + (d < 0 ? 1 : -1)); });
  }
  const toc = document.querySelector('.cs-toc ol'); if (!toc) return;
  const links = [...toc.querySelectorAll('a')], secs = links.map(a => document.querySelector(a.hash)); let cur = -1;
  const update = () => {
    let k = 0; secs.forEach((s, i) => { if (s.getBoundingClientRect().top < 190) k = i; });
    if (innerHeight + scrollY >= document.documentElement.scrollHeight - 4) k = secs.length - 1;
    if (k === cur) return; cur = k;
    links.forEach((a, i) => { a.classList.toggle('on', i === k); i === k ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'); });
    if (toc.scrollWidth > toc.clientWidth) toc.scrollTo({ left: links[k].offsetLeft - toc.offsetLeft - 20 });
  };
  addEventListener('scroll', update, { passive: true }); addEventListener('resize', update); update();
})();
