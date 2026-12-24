// Text animations: the name rises in, the numbers roll like an odometer, and By Witness gets crossed out.
// Each one runs once when you can see it. With reduced motion on, nothing here runs.
(() => {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return;
  const fonts = Promise.race([document.fonts.ready, new Promise(r => setTimeout(r, 900))]);
  const seen = (els, at, fn) => { const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { io.unobserve(e.target); fonts.then(() => fn(e.target)); } }), { threshold: at }); els.forEach(el => io.observe(el)); };
  // keep the real text where it is, and find out where each letter sits
  const wrap = el => { const s = document.createElement('span'); s.className = 'ta-src'; s.append(...el.childNodes); el.append(s); el.classList.add('ta'); return s; };
  const glyphs = (el, src) => {
    const box = el.getBoundingClientRect(), scale = box.width / el.offsetWidth || 1, node = src.firstChild, r = document.createRange();
    return [...node.data].map((c, i) => { r.setStart(node, i); r.setEnd(node, i + 1); const b = r.getBoundingClientRect(); return { c, x: (b.left - box.left) / scale, y: (b.top - box.top) / scale, w: b.width / scale, h: b.height / scale }; });
  };
  const piece = (el, g, cls, pad) => { const s = document.createElement('span'), i = document.createElement('i'); s.className = `ta-c ${cls}`; s.setAttribute('aria-hidden', 'true'); s.style.cssText = `left:${g.x - pad}px;top:${g.y}px;width:${g.w + pad * 2}px;height:${g.h}px;padding-inline:${pad}px`; i.style.lineHeight = g.h + 'px'; s.append(i); el.append(s); return i; };
  const done = (el, ms) => setTimeout(() => { el.classList.remove('run'); el.querySelectorAll('.ta-c').forEach(n => n.remove()); }, ms);

  const name = document.querySelectorAll('[data-rise]');
  name.forEach(el => { wrap(el); el.classList.add('run'); });
  seen(name, .1, el => {
    const gs = glyphs(el, el.firstChild).filter(g => g.c.trim());
    gs.forEach((g, n) => { const i = piece(el, g, 'rise', g.h * .08); i.textContent = g.c; i.style.animationDelay = n * 32 + 'ms'; });
    done(el, gs.length * 32 + 700);
  });

  seen(document.querySelectorAll('.proof b, [data-count]'), .6, el => {
    const src = wrap(el), gs = glyphs(el, src); let n = 0; el.classList.add('run');
    gs.forEach(g => {
      if (!/\d/.test(g.c)) { if (g.c.trim()) piece(el, g, '', 0).textContent = g.c; return; }
      const i = piece(el, g, 'roll', 1), turns = Math.min(n, 3) + 1, list = []; for (let k = 0; k <= turns * 10 + +g.c; k++) list.push(k % 10);
      const show = list.slice(-Math.min(list.length, 8 + turns * 5)); i.innerHTML = show.map(d => `<span style="display:block;margin-inline:-1em">${d}</span>`).join('');
      i.animate([{ transform: 'none' }, { transform: `translateY(${-(show.length - 1) * g.h}px)` }], { duration: 700, delay: n++ * 70, easing: 'cubic-bezier(.16,1,.3,1)', fill: 'both' });
    });
    done(el, 760 + n * 70);
  });

  const swap = document.querySelectorAll('.swap'); swap.forEach(el => el.classList.add('wait'));
  seen(swap, .6, el => { el.classList.add('go'); el.classList.remove('wait'); });
})();
