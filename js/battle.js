// A short, playable Wordbound battle. Mounts on every [data-battle].
(() => {
  // word: [damage tier, meaning]
  const WORDS = {
    smelly: [1, 'giving off a strong or bad smell'], stinky: [1, 'having a very bad smell'], gross: [1, 'very unpleasant'],
    nasty: [1, 'very bad or unpleasant'], yucky: [1, 'messy or disgusting'], icky: [1, 'sticky or unpleasant'], dirty: [1, 'not clean'],
    sour: [1, 'sharp, like milk that has gone bad'], sweaty: [1, 'covered in sweat'], funky: [1, 'having a strong, odd smell'], cheesy: [1, 'smelling or tasting like cheese'],
    garlic: [1, 'a bulb with a strong smell used in cooking'], onion: [1, 'a vegetable that can make you cry'], garbage: [1, 'things people throw away'],
    skunk: [1, 'an animal that sprays a terrible smell'], fart: [1, 'gas from your body'], trash: [1, 'things people throw away'], vinegar: [1, 'a sour liquid used in cooking'],
    pungent: [2, 'so strong it stings your nose'], rotten: [2, 'gone bad and falling apart'], musty: [2, 'smelling damp and old'], moldy: [2, 'covered in fuzzy growth'],
    rancid: [2, 'smelling like old, spoiled fat'], reeking: [2, 'giving off a strong, awful smell'], foul: [2, 'disgusting to smell or taste'], stench: [2, 'a very strong bad smell'],
    sewage: [2, 'dirty water from drains'], spoiled: [2, 'too old to be safe to eat'], durian: [2, 'a spiky fruit famous for its smell'], swampy: [2, 'like a wet, muddy place'], compost: [2, 'rotting plants used to feed soil'],
    poignant: [3, 'sharp and strong. People mostly use it for feelings now'], putrid: [3, 'rotting and giving off a terrible smell'], noxious: [3, 'harmful or poisonous'],
    malodorous: [3, 'having a bad smell'], fetid: [3, 'smelling extremely bad'], acrid: [3, 'sharp and bitter, like smoke'], odorous: [3, 'having a smell'],
    nauseating: [3, 'so bad it makes you feel sick'], repulsive: [3, 'so disgusting you want to back away'], revolting: [3, 'extremely disgusting'], decomposing: [3, 'slowly rotting away']
  };
  // [shown, right, why]. A plain string is already correct.
  const LINES = [
    [['Your', "You're", 'short for you are'], ['probly', 'probably', 'say all three parts, prob ab ly'], ['to', 'too', 'too means more than enough'], 'slow', 'to', 'run', 'farther', ['then', 'than', 'than compares two things'], 'me!'],
    [['Im', "I'm", 'short for I am'], 'going', ['too', 'to', 'to points at what comes next'], 'bash', ["you're", 'your', 'your means it belongs to you'], 'skull', 'in', ['wit', 'with', 'with ends in th'], 'my', 'head!'],
    [['Their', 'There', 'their means it belongs to them'], 'is', 'no', 'escaping', 'me,', 'so', 'stop', ["you're", 'your', 'your means it belongs to you'], ['runing', 'running', 'double the n before ing'], ['alredy!', 'already!', 'all plus ready, with one l']]
  ];
  const HINTS = ['Look at that honker. Something real stinky would hurt.', 'Try a word that starts with P. It stings your nose. Seven letters.', 'P, U, N, then G, E, N, T. I cannot make this easier.'];
  const SHIELD = { 100: 'Blocked', 75: 'Chipped', 50: 'Cracked', 25: 'Breaking', 0: 'Broken' };
  const POPS = { 1: 'Hit!', 2: 'Critical!', 3: 'Super critical!' };
  const esc = s => s.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const norm = s => s.toLowerCase().replace(/[\u2018\u2019`]/g, "'").replace(/[^a-z']/g, '');

  // longest common subsequence, used to underline only the letters that were missed
  function table(a, b) {
    const t = Array.from({ length: a.length + 1 }, () => new Uint8Array(b.length + 1));
    for (let i = a.length - 1; i >= 0; i--) for (let j = b.length - 1; j >= 0; j--) t[i][j] = a[i] === b[j] ? t[i + 1][j + 1] + 1 : Math.max(t[i + 1][j], t[i][j + 1]);
    return t;
  }
  function underline(right, typed) {
    const a = right.toLowerCase(), b = typed.toLowerCase(), t = table(a, b); let i = 0, j = 0, out = '';
    while (i < a.length) {
      if (j < b.length && a[i] === b[j]) { out += esc(right[i]); i++; j++; }
      else if (j < b.length && t[i][j + 1] >= t[i + 1][j]) j++;
      else { out += '<mark>' + esc(right[i]) + '</mark>'; i++; }
    }
    return out;
  }
  function dist(a, b) {
    let p = Array.from({ length: b.length + 1 }, (_, i) => i);
    for (let i = 1; i <= a.length; i++) { const q = [i]; for (let j = 1; j <= b.length; j++) q[j] = Math.min(q[j - 1] + 1, p[j] + 1, p[j - 1] + (a[i - 1] !== b[j - 1])); p = q; }
    return p[b.length];
  }

  document.querySelectorAll('[data-battle]').forEach(root => {
    const cat = `<img src="images/play/cheese.webp" width="176" height="118" alt="Cheese the cat">`;
    root.innerHTML = `<div class="b-stage">
      <div class="b-boar"><img src="images/play/boar.webp" width="445" height="540" alt="Boarius, a masked boar in a red cape"></div>
      <div class="b-turn"></div><div class="b-hp b-foe"><span>Boarius</span><i></i></div><div class="b-hp b-robin"><span>Robin</span><i></i></div>
      <div class="b-talk"></div><div class="b-slot"></div></div><div class="b-book"></div><div class="sr" aria-live="polite"></div>`;
    const $ = s => root.querySelector(s), book = $('.b-book'), boar = $('.b-boar'), live = $('.sr');
    let foe, robin, used, round, hint, fixed, total, noTimer = false, clock, played = false;

    const focus = s => { const el = $(s); if (played && el) el.focus({ preventScroll: true }); };
    const talk = t => { $('.b-talk').textContent = t; $('.b-talk').hidden = !t; };
    const pop = t => { $('.b-slot').innerHTML = t ? `<div class="b-pop">${t}</div>` : ''; };
    const act = c => { boar.classList.remove('hit', 'bash'); void boar.offsetWidth; boar.classList.add(c); };
    function hud(who) {
      $('.b-foe i').style.setProperty('--v', foe + '%'); $('.b-robin i').style.setProperty('--v', robin + '%');
      $('.b-turn').innerHTML = `${who}<small>${who && used.length ? 'Used ' + used.join(', ') : ''}</small>`;
    }
    function start() {
      foe = 100; robin = 100; used = []; round = 0; hint = 0; fixed = 0; total = 0; boar.classList.remove('down');
      talk("OINK! This little piggy's gonna kick your butt!"); pop(''); hud('Your turn');
      cast('Boarius has a huge nose', 'Type a word for something that smells awful. Harder words hit harder.');
    }
    function cast(title, text, extra = '') {
      book.innerHTML = `<div class="b-row">${cat}<div><h3>${title}</h3>${extra}<p>${text}</p>
        <form class="b-form"><label class="sr" for="spell-${root.id}">Your spell</label><input id="spell-${root.id}" maxlength="40" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="your word">
        <button class="b-btn">Cast</button><button class="b-btn alt" type="button">Ask Cheese</button></form></div></div>`;
      $('form').onsubmit = e => { e.preventDefault(); played = true; spell($('form input').value); };
      $('.b-btn.alt').onclick = () => { played = true; const h = HINTS[Math.min(hint++, 2)]; live.textContent = h; cast('Cheese says', h); focus('form input'); };
    }
    function spell(raw) {
      const toks = raw.toLowerCase().split(/[^a-z]+/).filter(Boolean);
      const again = (a, b, c) => { live.textContent = a + '. ' + b; cast(a, b, c); focus('form input'); };
      if (!toks.length) return again('The spellbook is waiting', 'Type any word for something that smells awful.');
      const hits = toks.filter(t => WORDS[t]), fresh = hits.filter(t => !used.includes(t)).sort((a, b) => WORDS[b][0] - WORDS[a][0]);
      if (!fresh.length && hits.length) return again(`You already used ${hits[0]}`, 'You can only cast a word once per battle. Reach for a synonym.');
      if (!fresh.length) {
        let best = null;
        for (const t of toks) for (const w in WORDS) { const d = dist(t, w); if (t.length > 3 && d <= (w.length > 6 ? 3 : 2) && (!best || d < best.d)) best = { w, t, d }; }
        if (best) return again('Fizzle! So close', `It means ${WORDS[best.w][1]}. Nothing lost. Try it again.`, `<div class="b-word">${underline(best.w, best.t)}</div>`);
        return again(`${esc(toks[0])} is not stinky enough`, 'Boarius has a sensitive nose. Think rotten food, old socks, wet dog.');
      }
      const w = fresh[0], tier = WORDS[w][0]; used.push(w); foe = Math.max(0, foe - tier * 20);
      hud('Your turn'); act('hit'); pop(POPS[tier]); talk('OINK!!!');
      live.textContent = `${w} hits for ${tier} times damage. Boarius has ${foe} HP left.`;
      book.innerHTML = `<div class="b-row">${cat}<div><h3>${w} hits for ${tier}x damage</h3><p>It means ${WORDS[w][1]}.</p><button class="b-btn">${foe ? 'Brace for his turn' : 'Finish him'}</button></div></div>`;
      $('.b-btn').onclick = () => { pop(''); foe ? defend() : win(); }; focus('.b-btn');
    }
    function defend() {
      const line = LINES[round++ % LINES.length].map(x => Array.isArray(x) ? x : [x, x]); let t0 = 0; const LIMIT = 20000;
      hud("Boarius's turn"); talk(line.map(x => x[0]).join(' '));
      live.textContent = 'Boarius attacks with a broken sentence. Fix four mistakes to build your shield.';
      book.innerHTML = `<h3>Fix it! He made 4 mistakes</h3><div class="b-time"><i></i></div>
        <div class="b-fix">${line.map((x, i) => { const [, w, p] = x[0].match(/^(.*?)([!,.]*)$/); return `<span><input data-i="${i}" value="${esc(w)}" style="width:${Math.max(w.length, norm(x[1]).length) * .5 + .9}em" aria-label="Word ${i + 1}" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false">${p}</span>`; }).join('')}</div>
        <div class="b-form"><button class="b-btn">Raise shield</button><label class="b-opt"><input type="checkbox" ${noTimer ? 'checked' : ''}> No timer</label></div>`;
      const ins = [...book.querySelectorAll('.b-fix input')], bar = $('.b-time i');
      const right = (x, el) => norm(el.value) === norm(x[1]);
      const tick = () => { if (!root.isConnected) return; if (noTimer) { bar.style.width = '100%'; return; } const left = 1 - (performance.now() - t0) / LIMIT; bar.style.width = Math.max(0, left * 100) + '%'; left <= 0 ? block() : clock = requestAnimationFrame(tick); };
      const go = () => { if (!t0) { t0 = performance.now(); if (!noTimer) tick(); } };
      ins.forEach((el, i) => {
        el.onfocus = () => el.select();
        el.oninput = () => { played = true; go(); el.classList.toggle('ok', line[i].length > 2 && right(line[i], el)); };
        el.onkeydown = e => { if (e.key === 'Enter') { e.preventDefault(); block(); } };
      });
      $('.b-opt input').onchange = e => { noTimer = e.target.checked; cancelAnimationFrame(clock); bar.style.width = '100%'; if (!noTimer && t0) { t0 = performance.now(); tick(); } };
      $('.b-btn').onclick = block;
      function block() {
        cancelAnimationFrame(clock); played = true;
        const bad = line.map((x, i) => ({ x, v: ins[i].value.trim(), ok: right(x, ins[i]) })), traps = bad.filter(b => b.x.length > 2), miss = bad.filter(b => !b.ok).length;
        const shield = Math.max(0, 100 - miss * 25); robin = Math.max(0, robin - (100 - shield) * .3); fixed += traps.filter(b => b.ok).length; total += traps.length;
        hud("Boarius's turn"); act('bash'); pop(SHIELD[shield] + '!'); talk('');
        live.textContent = `Shield at ${shield} percent. Robin has ${Math.round(robin)} HP.`;
        const w = s => s.replace(/[!,.]+$/, '');
        book.innerHTML = `<h3>${miss ? 'Oops. Here is what you missed' : 'Perfect shield'}</h3><ul class="b-ans">${miss
          ? bad.filter(b => !b.ok).map(b => `<li class="n"><s>${esc(b.v || 'blank')}</s> <b>${underline(w(b.x[1]), b.v)}</b> <span>${b.x[2] ? '(' + b.x[2] + ')' : ''}</span></li>`).join('')
          : traps.map(b => `<li class="y"><b class="right">${esc(w(b.x[1]))}</b><span>${b.x[2]}</span></li>`).join('')}</ul><div><button class="b-btn">${robin ? 'Your turn' : 'Try again'}</button></div>`;
        $('.b-btn').onclick = () => { pop(''); if (!robin) return start(); talk('Snort. Is that all you got?'); hud('Your turn'); cast('Hit him again', 'Pick a new word. The rarer it is, the harder it hits.'); focus('form input'); };
        focus('.b-btn');
      }
    }
    function win() {
      boar.classList.add('down'); talk("OINK! You... you seasoned me! I guess I'm bacon..."); pop('Victory!'); hud('');
      live.textContent = 'Victory. You beat Boarius.';
      book.innerHTML = `<div class="b-row">${cat}<div><h3>Not terrible. Don't let it go to your head</h3><p>${total ? `You fixed ${fixed} of ${total} mistakes. ` : ''}New in your spellbook</p>
        <ul class="b-ans">${used.map(w => `<li class="y"><b class="right">${w}</b><span>${WORDS[w][1]}</span></li>`).join('')}</ul><button class="b-btn">Play again</button></div></div>`;
      $('.b-btn').onclick = () => { start(); focus('form input'); }; focus('.b-btn');
    }
    start();
  });
})();
