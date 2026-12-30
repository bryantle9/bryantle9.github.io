// A short, playable Wordbound battle. Mounts on every [data-battle].
(() => {
  // The stinky words Boarius hates most: [damage tier, meaning]. js/words.json covers everything else.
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
    [['Im', "I'm", 'short for I am'], 'going', ['too', 'to', 'to points at what comes next'], 'sneeze', 'on', ["you're", 'your', 'your means it belongs to you'], 'sandwich', ['wit', 'with', 'with ends in th'], 'my', 'big', 'snout!'],
    [['Their', 'There', 'their means it belongs to them'], 'is', 'mud', 'on', ["you're", 'your', 'your means it belongs to you'], 'shoes,', 'so', 'stop', ['runing', 'running', 'double the n before ing'], ['alredy!', 'already!', 'all plus ready, with one l']],
    ['I', 'ate', ["you're", 'your', 'your means it belongs to you'], 'homework', 'and', 'it', ['taisted', 'tasted', 'tasted is just taste with a d'], ['realy', 'really', 'really is real plus ly, so it has two ls'], ['grate!', 'great!', 'great means very good. You grate cheese']],
    ['My', ['sox', 'socks', 'socks is sock plus s'], ['smel', 'smell', 'smell ends in two ls'], ['wurse', 'worse', 'worse has or in it, like word'], 'than', 'a', ['hole', 'whole', 'whole means all of it. A hole is in the ground'], 'trash', 'can!'],
    ['Nobody', ['nose', 'knows', 'knows starts with a silent k'], 'how', ['too', 'to', 'to goes before an action'], ['tickel', 'tickle', 'tickle ends in le'], 'a', 'boar,', 'so', ['dont', "don't", 'short for do not'], 'try!'],
    ['I', ['herd', 'heard', 'heard has ear in it'], 'you', 'snore,', 'and', ['its', "it's", 'short for it is'], ['lowder', 'louder', 'louder is loud plus er'], 'than', 'a', ['trane!', 'train!', 'train has ai in the middle, like rain']],
    [['Wach', 'Watch', 'has a t you can barely hear'], 'out,', ['becuse', 'because', 'because is be plus cause'], 'my', ['nekst', 'next', 'next ends in xt'], 'burp', 'will', ['brake', 'break', 'break means to beat or snap. A brake stops a car'], 'a', 'record!'],
    ['My', ['breth', 'breath', 'breath has ea in it, like bread'], 'could', ['nock', 'knock', 'knock starts with a silent k'], 'a', 'bee', ['rite', 'right', 'right has a silent gh'], 'off', 'its', ['flour!', 'flower!', 'flower is the plant. You bake with flour']],
    [['Ill', "I'll", 'short for I will'], 'hide', 'your', ['pensils', 'pencils', 'pencils has a c that sounds like s'], ['wear', 'where', 'where asks about a place, like here'], 'you', 'will', ['nevr', 'never', 'never is ever with an n'], 'look!']
  ];
  const HINTS = [["Oh brother, I mean look at that thing's honker.", "I'm sure you can come up with something real stinky to make it hurt."], ['Any word works, but he hates bad smells.', 'Try the one that starts with P and stings your nose.'], ['Do I have to do everything?', 'P, U, N, G, E, N, T. Pungent.']];
  const BASE = 12, RUDE = 20; // damage per tier (stinky words double it), and what a bad word costs Robin
  const SHIELD = { 100: ['Blocked!!', '', 0], 75: ['Chipped', '', 1], 50: ['Cracked', 'mid', 2], 25: ['Breaking!!', 'low', 3], 0: ['Broken', 'low', 4] };
  // the dictionary: word -> [tier, stinky, meaning], most common first. It loads when someone presses play.
  let dict = null, loading;
  const load = () => loading ??= fetch('js/words.json').then(r => r.json()).then(d => { dict = d; }).catch(() => { dict = {}; });
  const look = w => WORDS[w] ? [WORDS[w][0], 1, WORDS[w][1]] : dict && Object.hasOwn(dict, w) ? dict[w] : null;
  const power = w => { const [t, stinky] = look(w); return t * BASE * (stinky ? 2 : 1); };
  function hash(s) {
    let a = 0xdeadbeef, b = 0x41c6ce57;
    for (const c of s) { a = Math.imul(a ^ c.charCodeAt(0), 2654435761); b = Math.imul(b ^ c.charCodeAt(0), 1597334677); }
    const x = Math.imul(a ^ (a >>> 16), 2246822507) ^ Math.imul(b ^ (b >>> 13), 3266489909), y = Math.imul(b ^ (b >>> 16), 2246822507) ^ Math.imul(x ^ (x >>> 13), 3266489909);
    return ((y & 0x1fffff) * 4294967296 + (x >>> 0)).toString(36);
  }
  // catches swapped symbols, stretched letters, spaced out letters and common endings, but never a word in the dictionary
  function rude(raw) {
    const t = raw.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/!(?![a-z])/g, ' ').replace(/[013457@$!]/g, c => ({ 0: 'o', 1: 'i', 3: 'e', 4: 'a', 5: 's', 7: 't', '@': 'a', $: 's', '!': 'i' }[c]));
    const toks = t.split(/[^a-z]+/).filter(Boolean), solo = toks.filter(w => w.length === 1).join('');
    return [...toks, solo].some(w => {
      if (w.length < 3 || look(w) || SAFE.has(w)) return false;
      const forms = new Set([w, w.replace(/(.)\1+/g, '$1'), w.replace(/(.)\1{2,}/g, '$1$1')]);
      for (const f of [...forms]) for (const e of ['s', 'es', 'ed', 'er', 'ers', 'in', 'ing', 'y']) if (f.endsWith(e) && f.length - e.length > 2) forms.add(f.slice(0, -e.length));
      for (const f of forms) { if (BLOCKED.has(hash(f))) return true; for (let i = 0; i < f.length; i++) for (let n = 4; n <= 7 && i + n <= f.length; n++) if (BLOCKED_ROOTS.has(hash(f.slice(i, i + n)))) return true; }
      return false;
    });
  }
  // real words that are too small to throw at a boar
  const SMALL = new Set("the to and of a in i is for that you it on with this was be as at he by from my or we an your so they me if up what has when do no were who had their her which been would she how them other its our than first him into could these us because go where should may did got those s something am part since during mr without against family until let anything everything read seen came american children everyone d per oh t others south m anyone else york b r north c deal whether among myself yourself although child media gonna west e kids london himself dr de re america co june w st tv x april english british l july".split(' '));
  // harmless words and names that look like blocked ones
  const SAFE = new Set('rapper rappers fagin kooning panties twinks mofos tortured torture tortures torturer torturers torturing spicing spicer niger eros bonner pollack shiite shiites cummings hells buggers woop woops whoppers whoopin koons shavers pricking cocked cocking asser chaves jaap bulle spiker spikers puddin diddley pricy sniggering snigger tossers boonies riggers hajji eero jigging helly swallower niggardly cockfighting'.split(' '));
  // where each letter sits on the spellbook, in Figma pixels
  const KEYS = { Q: [676, 669], W: [741, 685], E: [799, 704], R: [856, 719], T: [912, 732], Y: [967, 752], A: [676, 757], S: [734, 770], D: [791, 784], F: [843, 794], G: [899, 813], Z: [705, 835], X: [764, 851], C: [818, 866], U: [1263, 736], I: [1307, 719], O: [1351, 705], P: [1403, 684], H: [1284, 802], J: [1345, 787], K: [1389, 768], L: [1436, 757], V: [1293, 866], B: [1349, 849], N: [1408, 830], M: [1470, 807] };
  // the delete key, shaped like the one on a phone keyboard
  const DEL = '<svg class="del" viewBox="0 0 30 22" aria-hidden="true"><path d="M10 2h16a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H10L2 11z" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round"/><path d="M14 7l8 8M22 7l-8 8" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>';
  const esc = s => s.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const norm = s => s.toLowerCase().replace(/[\u2018\u2019`]/g, "'").replace(/[^a-z']/g, '');

  // longest common subsequence, used to underline only the letters that were missed
  function table(a, b) {
    const t = Array.from({ length: a.length + 1 }, () => new Uint8Array(b.length + 1));
    for (let i = a.length - 1; i >= 0; i--) for (let j = b.length - 1; j >= 0; j--) t[i][j] = a[i] === b[j] ? t[i + 1][j + 1] + 1 : Math.max(t[i + 1][j], t[i][j + 1]);
    return t;
  }
  function mark(right, typed, tag) {
    const a = right.toLowerCase(), b = typed.toLowerCase(), t = table(a, b); let i = 0, j = 0, out = '';
    while (i < a.length) {
      if (j < b.length && a[i] === b[j]) { out += esc(right[i]); i++; j++; }
      else if (j < b.length && t[i][j + 1] >= t[i + 1][j]) j++;
      else { out += `<${tag}>${esc(right[i])}</${tag}>`; i++; }
    }
    return out;
  }
  function dist(a, b) {
    let p = Array.from({ length: b.length + 1 }, (_, i) => i);
    for (let i = 1; i <= a.length; i++) { const q = [i]; for (let j = 1; j <= b.length; j++) q[j] = Math.min(q[j - 1] + 1, p[j] + 1, p[j - 1] + (a[i - 1] !== b[j - 1])); p = q; }
    return p[b.length];
  }

  document.querySelectorAll('[data-battle]').forEach((root, id) => {
    root.classList.add('bt');
    root.innerHTML = `<div class="st">
      <div class="boar"><img src="images/play/boar.webp" width="445" height="540" alt="Boarius, a masked boar in a red cape"></div>
      <div class="turn lbl"></div><div class="prev"><span class="lbl">Previous spells</span><p></p></div>
      <div class="hp foe"><span class="lbl">Boarius</span><div class="bar">HP<i></i></div></div><div class="hp robin"><span class="lbl">Robin</span><div class="bar">HP<i></i></div></div>
      <div class="say bub"></div><div class="cat"></div><div class="ui" style="display:contents"></div><div class="sr-only" aria-live="polite"></div></div>`;
    const $ = s => root.querySelector(s), st = $('.st'), ui = $('.ui'), boar = $('.boar'), live = $('.sr-only');
    const touch = matchMedia('(pointer: coarse)').matches;
    let met = false, stunk = false, foe, robin, used, turn, round, hint, fixed, total, crits, potion, t0, noTimer = false, raf, active, submit, hop, deck;

    const say = (t, big) => { $('.say').hidden = !t; $('.say').textContent = t || ''; $('.say').classList.toggle('big', !!big); };
    const cat = (a, b) => { $('.cat').innerHTML = b ? `<img src="images/play/cheese.webp" width="176" height="118" alt="Cheese the cat"><div class="bub"><span class="nm2 lbl">Cheese</span>${a ? `<b>${a}</b> ` : ''}${b}</div>` : ''; $('.cat').hidden = !b; };
    const act = c => { boar.classList.remove('hit', 'bash'); void boar.offsetWidth; boar.classList.add(c); };
    const mode = c => { st.className = 'st ' + (c || ''); cancelAnimationFrame(raf); };
    // on a phone, bring the keys into view when it's time to type
    const reach = () => { if (!touch) return; const o = st.getBoundingClientRect().bottom - innerHeight + 6; if (o > 0) scrollBy({ top: o, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); };
    const focus = s => { const el = $(s); if (el) el.focus({ preventScroll: true }); };
    function hud(who) {
      $('.turn').textContent = `${who} Turn ${turn}`; $('.prev p').textContent = used.map(w => w[0].toUpperCase() + w.slice(1)).join(', ');
      $('.foe i').style.setProperty('--v', foe + '%'); $('.robin i').style.setProperty('--v', robin + '%');
    }
    const next = (t, fn, extra = '') => { ui.innerHTML = `${extra}<div class="menu next"><div><button class="b">${t}</button></div></div>`; $('.next .b').onclick = fn; focus('.next .b'); };

    // the end card is taller on phones, so bring the top back into view
    const top = () => { const y = root.getBoundingClientRect().top; if (y < 60 || y > innerHeight * .6) root.closest('.demo').scrollIntoView({ block: 'start' }); };
    function start() {
      load(); deck = [LINES[0], ...LINES.slice(1).map(l => [Math.random(), l]).sort((a, b) => a[0] - b[0]).map(l => l[1])]; foe = 100; robin = 100; used = []; turn = 1; round = 0; hint = 0; fixed = 0; total = 0; crits = 0; potion = true; t0 = performance.now();
      boar.classList.remove('down'); const go = () => menu("OINK! OINK! This little piggy's gonna kick your butt!"); if (met) return go();
      // two players missed Cheese, so he gets the first word before the fight starts
      met = true; mode('intro'); hud('Player'); say(''); const hi = ["The name's Cheese.", 'I know what hurts this guy, so read my hints before you cast.']; cat(...hi); live.textContent = hi.join(' '); next('Got it', go);
    }
    function menu(line) {
      mode(); hud('Player'); say(line); cat('', turn === 1 ? "Press Cast and spell any word to attack. Press Cheese if you get stuck." : stunk ? 'Yes! He hates that smell. Got a rarer one?' : 'Nice word, but he hates bad smells. Try a stinky one.'); // a tester thought rare words were his weakness
      ui.innerHTML = `<div class="menu"><div><img src="images/play/icon-cast.webp" alt=""><button class="b" data-a="cast">Cast</button></div><div><img src="images/play/cheese.webp" alt=""><button class="b" data-a="cheese">Cheese</button></div><div><img src="images/play/icon-item.webp" alt=""><button class="b" data-a="item">Item</button></div></div>`;
      ui.querySelector('.menu').onclick = e => {
        const a = e.target.dataset.a; if (a === 'cast') return spell('', 'Spell any word you want. Rare words hit harder, and stinky ones do double.');
        if (a === 'cheese') { const h = HINTS[Math.min(hint++, 2)]; cat(...h); live.textContent = h.join(' '); }
        if (a === 'item') { let t; if (!potion) t = 'You drank the only potion.'; else if (robin > 99) t = 'You are at full health. Save the potion.'; else { potion = false; robin = Math.min(100, robin + 30); hud('Player'); t = 'Potion down. That is 30 HP back.'; } cat('', t); live.textContent = t; }
      };
      focus('[data-a=cast]');
    }

    // ---- typing, from the keyboard or from the spellbook
    function book(done, label, apos) {
      submit = done;
      const key = l => `<button tabindex="-1" data-k="${l.toLowerCase()}">${l}</button>`, half = t => `<span>${[...t].map(key).join('')}</span>`;
      return `<div class="pad"><button class="b wide" data-k="go">${label}</button>${apos ? `<button class="b" data-k="prev" aria-label="Previous word">&larr;</button><button class="b" data-k="nxt" aria-label="Next word">&rarr;</button>` : ''}<button class="b" data-k="del" aria-label="Delete">${DEL}</button>${apos ? `<button class="b" data-k="'" aria-label="Apostrophe">'</button>` : `<button class="b" data-k="back">Back</button>`}<button class="b sp" data-k="space">Space</button></div>
        <div class="book" aria-hidden="true">${Object.entries(KEYS).map(([l, [x, y]]) => `<button tabindex="-1" data-k="${l.toLowerCase()}" ${x > 1095 ? 'class="r"' : ''} style="left:${(x - 470) / 11.3}%;top:${(y - 560) / 3.4}%">${l}</button>`).join('')}</div>
        <div class="kb"><div>${half('QWERT')}${half('YUIOP')}</div><div>${half('ASDFG')}${half('HJKL')}</div><div>${half('ZXCVB')}<span>${[...'NM'].map(key).join('')}${apos ? `<button class="wd" data-k="'" aria-label="Apostrophe">'</button>` : ''}<button class="wd" data-k="del" aria-label="Delete">${DEL}</button></span></div><div class="last">${apos ? '<button class="wd" data-k="timer">No timer</button><button class="wd ar" data-k="prev" aria-label="Previous word">&larr;</button>' : '<button class="wd" data-k="back">Back</button>'}<button class="wd sp" data-k="space">Space</button>${apos ? '<button class="wd ar" data-k="nxt" aria-label="Next word">&rarr;</button>' : ''}<button class="wd cast" data-k="go">${label}</button></div></div>`;
    }
    const press = k => {
      if (!active) return; const el = active, a = el.selectionStart, b = el.selectionEnd, v = el.value;
      if (k === 'del') { const s = a === b ? Math.max(0, a - 1) : a; el.value = v.slice(0, s) + v.slice(b); el.setSelectionRange(s, s); }
      else { el.value = v.slice(0, a) + k + v.slice(b); el.setSelectionRange(a + 1, a + 1); }
      el.dispatchEvent(new Event('input')); if (document.activeElement !== el) el.focus({ preventScroll: true });
    };
    // hold delete to keep deleting
    let held = 0, wait, rep; const letGo = () => { clearTimeout(wait); clearInterval(rep); };
    st.addEventListener('pointerdown', e => {
      const b = e.target.closest('[data-k]'); if (!b) return; e.preventDefault(); letGo(); held = 0;
      if (b.dataset.k === 'del') wait = setTimeout(() => { rep = setInterval(() => { if (!b.isConnected || !active?.value) return letGo(); held = 1; press('del'); }, 90); }, 400);
    });
    ['pointerup', 'pointercancel', 'blur'].forEach(n => window.addEventListener(n, letGo));
    st.addEventListener('contextmenu', e => { if (e.target.closest('[data-k]')) e.preventDefault(); });
    st.addEventListener('mousedown', e => { if (e.target.closest('[data-k]')) e.preventDefault(); });
    st.addEventListener('click', e => {
      const k = e.target.closest('[data-k]')?.dataset.k; if (!k) return; if (k === 'del' && held) { held = 0; return; }
      if (k === 'go') submit(); else if (k === 'prev' || k === 'nxt') hop(k === 'nxt' ? 1 : -1); else if (k === 'space') { if ($('.w')) hop(1); else press(' '); } else if (k === 'back') menu('OINK! Running away?'); else if (k === 'timer') $('.nt')?.click(); else press(k);
    });
    st.addEventListener('keydown', e => { const b = $(`.book [data-k="${e.key.toLowerCase().replace(/[^a-z]/g, '') || '-'}"]`); if (b && e.key.length === 1) { b.classList.add('dn'); setTimeout(() => b.classList.remove('dn'), 130); } });
    const field = `type="text" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" ${touch ? 'inputmode="none"' : ''}`;
    // the clock starts on the first letter, so reading time is free
    function clock(sec, out) {
      let s0 = 0; const n = $('.tm span'), bar = $('.tm i'), nt = $('.nt');
      const show = l => { bar.style.setProperty('--v', l * 100 + '%'); n.textContent = noTimer ? '' : Math.ceil(l * sec); };
      const tick = () => { if (!bar.isConnected || noTimer) return; const l = Math.max(0, 1 - (performance.now() - s0) / 1000 / sec); show(l); l ? raf = requestAnimationFrame(tick) : out(); };
      const label = () => { const t = noTimer ? 'Timer on' : 'No timer'; nt.textContent = t; const m = $('.kb [data-k=timer]'); if (m) m.textContent = t; };
      nt.onclick = () => { noTimer = !noTimer; cancelAnimationFrame(raf); label(); show(1); if (s0 && !noTimer) { s0 = performance.now(); tick(); } active?.focus({ preventScroll: true }); };
      label(); show(1); return () => { if (!s0) { s0 = performance.now(); tick(); } };
    }

    function spell(old, msg, keep = '') {
      mode('typing'); say(''); cat(old, msg); live.textContent = `${old} ${msg.replace(/<[^>]+>/g, '')}`;
      const go = () => check($('.box input').value);
      ui.innerHTML = `<div class="box spell"><div class="tm"><span></span><i></i></div><div class="txt"><label class="sr-only" for="sp${id}">Your spell</label><input id="sp${id}" ${field} maxlength="26" placeholder="Your word" value="${esc(keep)}"></div><button class="b nt"></button></div>${book(go, 'Cast')}`;
      active = $('.box input'); const run = clock(25, () => spell('Too slow! The spell fizzled.', 'Nothing lost. Try again.'));
      active.oninput = run; active.onkeydown = e => { if (e.key === 'Enter') { e.preventDefault(); go(); } }; focus('.box input'); active.setSelectionRange(99, 99); reach(); if (/^(Fizzle|You already|That word)/.test(old)) $('.box').classList.add('miss');
    }
    async function check(raw) {
      if (!dict) { cat('Hold on.', 'I am still flipping through the dictionary.'); await load(); }
      const toks = raw.toLowerCase().split(/[^a-z]+/).filter(Boolean);
      if (!raw.trim()) return spell('The spellbook is waiting.', 'Type any word you can spell.');
      if (rude(raw)) return punish();
      const hits = toks.filter(look), fresh = hits.filter(t => !used.includes(t)).sort((a, b) => power(b) - power(a));
      if (!fresh.length && hits.length) return spell(`You already used ${hits[0]}.`, 'One cast per word. Reach for a synonym.');
      if (!fresh.length) {
        if (toks.length && toks.every(t => SMALL.has(t))) return spell('That word is too small to cast.', 'Try a thing, an action, or a describing word.');
        const t = toks.sort((a, b) => b.length - a.length)[0] || '', max = t.length > 8 ? 3 : t.length > 4 ? 2 : t.length > 2 ? 1 : 0; let best = null;
        for (const list of [WORDS, dict]) for (const w in list) { if (Math.abs(w.length - t.length) > max) continue; const d = dist(t, w); if (d <= max && (!best || d < best.d)) best = { w, d }; }
        if (best) return spell('Fizzle! So close.', `It's spelled ${mark(best.w, t, 'u')}. It means ${look(best.w)[2]}.`);
        return spell('Fizzle!', "That one isn't in my dictionary. Try another word.");
      }
      const w = fresh[0], [tier, stinky, means] = look(w), dmg = power(w), W = w[0].toUpperCase() + w.slice(1); used.push(w); foe = Math.max(0, foe - dmg); stunk = !!stinky; if (stinky) crits++;
      mode(); hud('Player'); act('hit'); say('OINK!!!', true); cat(`${W} does ${tier}x damage${stinky ? ', doubled for the stink' : ''}!`, `It means ${means}.`);
      live.textContent = `${W} hits for ${dmg}. It means ${means}. Boarius has ${foe} HP left.`;
      next(foe ? 'Next' : 'Finish him', foe ? enemy : win, `<div class="crit"><span class="lbl">${stinky ? 'CRITICAL!' : 'HIT!'}</span><svg viewBox="0 0 120 110" aria-hidden="true"><path d="M60 8l10 14 18-9 1 19 21 3-10 17 13 16-19 6 1 19-19-4-9 15-13-13-17 9-4-18-20-1 9-17L8 50l18-9-3-20 20 4z" fill="none" stroke="#ffe94a" stroke-width="7" stroke-linejoin="round"/></svg></div>`);
    }

    // bad words hurt the player instead
    function punish() {
      robin = Math.max(0, robin - RUDE); const text = `That word cost you ${RUDE} HP. Even Boarius wouldn't say that.`;
      if (robin) spell('Hey! Watch it.', text); else { mode(); say('OINK! You did that to yourself.'); cat('Hey! Watch it.', 'Robin is out of HP. Start over and keep it clean.'); next('Try again', start); live.textContent = 'Robin is out of HP.'; }
      hud('Player'); void st.offsetWidth; st.classList.add('ouch');
    }

    let line; const tip = x => { const t = x[2].replace(new RegExp('^' + strip(x[1]) + ' '), ''); return t[0].toUpperCase() + t.slice(1) + '.'; };
    function enemy() {
      line = deck[round++ % deck.length].map(x => Array.isArray(x) ? x : [x, x]);
      mode(); hud('Enemy'); say(''); cat('He can\'t spell.', 'Find the 4 mistakes before you press Fix it.'); const t = line.map(x => x[0]).join(' '); live.textContent = `Incoming spell. ${t} Find four mistakes.`;
      next('Fix it!', fix, `<div class="box in"><div class="tm"><span>20</span><i></i></div><div class="txt">${esc(t)}</div><div class="tag2 lbl">INCOMING SPELL</div></div>`);
    }
    const strip = s => s.replace(/[!,.]+$/, ''), tail = s => s.slice(strip(s).length), ok = (x, v) => norm(v) === norm(x[1]), cased = (x, v) => x[1][0] === x[1][0].toUpperCase() ? v.charAt(0).toUpperCase() + v.slice(1) : v;
    function fix() {
      mode('typing'); hud('Enemy'); const how = touch ? 'Tap Space or the arrows to change words, then press Block.' : 'Use the arrow keys or space to move between words. Press Enter to block.'; cat('Fix 4 mistakes.', how); live.textContent = how;
      const go = () => block([...ui.querySelectorAll('.w input')].map(i => i.value.trim()));
      ui.innerHTML = `<div class="box fix"><div class="tm"><span></span><i></i></div><div class="txt">${line.map((x, i) => `<span class="w"><b></b><input ${field} data-i="${i}" maxlength="14" value="${esc(strip(x[0]))}" aria-label="Word ${i + 1}"></span>${tail(x[0])}`).join(' ')}</div><div class="tag2 lbl">FIX IT!</div><button class="b nt"></button></div>${book(go, 'Block', true)}`;
      const run = clock(20, go), ins = [...ui.querySelectorAll('.w input')];
      ins.forEach((el, i) => {
        const x = line[i], b = el.previousSibling, draw = () => { const v = el.value; b.innerHTML = x.length > 2 && ok(x, v) ? mark(cased(x, v), strip(x[0]), 'em') : esc(v) || '&nbsp;&nbsp;'; };
        el.onfocus = () => { active = el; el.select(); }; el.oninput = () => { run(); draw(); }; draw();
        el.onkeydown = e => { const m = { Enter: go, ' ': () => hop(1), ArrowRight: () => hop(1), ArrowLeft: () => hop(-1), ArrowDown: () => row(1), ArrowUp: () => row(-1) }[e.key]; if (m) { e.preventDefault(); m(); } };
      });
      // no clicking needed: hop to the next word, or to the closest word on the line above or below
      const at = () => ins.indexOf(active), to = i => ins[Math.max(0, Math.min(ins.length - 1, i))].focus({ preventScroll: true });
      hop = d => to(at() + d);
      const row = d => { const a = active.getBoundingClientRect(), near = ins.map((el, i) => ({ i, b: el.getBoundingClientRect() })).filter(o => d > 0 ? o.b.top > a.top + 5 : o.b.top < a.top - 5).sort((p, q) => Math.abs(p.b.top - a.top) - Math.abs(q.b.top - a.top) || Math.abs(p.b.left - a.left) - Math.abs(q.b.left - a.left))[0]; if (near) to(near.i); };
      active = ins[0]; ins[0].focus({ preventScroll: true }); reach();
    }
    function block(vals) {
      const r = line.map((x, i) => ({ x, v: vals[i], ok: ok(x, vals[i]) })), traps = r.filter(q => q.x.length > 2), miss = r.filter(q => !q.ok), pct = Math.max(0, 100 - miss.length * 25);
      robin = Math.max(0, robin - (100 - pct) * .3); fixed += traps.filter(q => q.ok).length; total += traps.length;
      const [name, cls, cracks] = SHIELD[pct], cr = ['', 'M44 14l8 10-6 8 7 9', 'M24 26l9 5-3 8 8 6', 'M70 20l-7 9 6 6-5 9', 'M56 8l4 9'].slice(1, cracks + 1).map(d => `<path d="${d}" fill="none" stroke="#fff" stroke-width="2.5"/>`).join('');
      mode('end'); hud('Enemy'); act('bash'); say('');
      const good = r.map(q => (q.x.length > 2 ? mark(strip(q.x[1]), strip(q.x[0]), 'em') : esc(strip(q.x[0]))) + tail(q.x[1])).join(' '), mine = r.map(q => (q.ok ? (q.x.length > 2 ? mark(cased(q.x, q.v), strip(q.x[0]), 'em') : esc(q.v)) : `<s>${esc(q.v || '___')}</s>`) + tail(q.x[1])).join(' ');
      const why = (miss[0] || traps[0]).x; cat(miss.length ? `You missed ${miss.length}.` : 'Huh. You got them all.', why[2] ? `<u>${esc(strip(why[1]))}</u><br>${tip(why)}` : 'That word was fine before you touched it.');
      live.textContent = `${name.replace(/!/g, '')}. Shield at ${pct} percent. Robin has ${Math.round(robin)} HP.`;
      const box = (c, t, l) => `<div class="box ${c}"><div class="txt">${t}</div><div class="tag2 lbl">${l}</div></div>`;
      next(robin ? 'Your turn' : 'Try again', () => { if (!robin) return start(); turn++; menu('Snort. Is that all you got?'); }, `<div class="shout lbl">${miss.length ? 'OOPS!!' : 'BLOCKED!!'}</div><div class="oops2">${box('good', good, 'CORRECT ANSWER')}${miss.length ? box('bad', mine, 'YOUR ANSWER') : ''}</div>
        <div class="sh ${cls}"><svg viewBox="0 0 100 52" aria-hidden="true"><path d="M4 50a46 46 0 0192 0z" fill="#7fb7a8" stroke="#76c6ff" stroke-width="3"/>${cr}</svg><b>${name}</b>${pct}%</div>`);
    }
    function win() {
      const s = Math.round((performance.now() - t0) / 1000), acc = total ? Math.round(fixed / total * 100) : 100;
      mode('end2'); hud('Player'); boar.classList.add('down'); say(''); cat(); live.textContent = 'Victory! You beat Boarius.';
      const rw = (i, a, b, c = '') => `<div class="rw ${c}"><img src="images/play/${i}.webp" alt=""><span><b>${a}</b>${b}</span></div>`;
      ui.innerHTML = `<div class="vic"><h4>VICTORY!</h4><div class="vc"><div><h5>Words learned</h5>${used.slice(-3).map(w => `<div class="wd"><b>${w[0].toUpperCase() + w.slice(1)}</b><span>${look(w)[2]}</span></div>`).join('')}<hr><h5>Battle stats</h5><dl><dt>Mistakes fixed</dt><dd>${fixed} / ${total}</dd><dt>Accuracy</dt><dd>${acc}%</dd><dt>Critical</dt><dd>${crits}</dd><dt>Time</dt><dd>${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}</dd></dl><hr><div class="xp"><span>Robin Lv 21 to 22</span><b>+120 XP, level up!</b></div><div class="xpb"><i></i></div></div>
        <div><h5>Rewards</h5>${rw('icon-truffle', 'Smelly truffle', 'Item drop')}${rw('icon-page', 'Page 3 of ??? recovered', 'The dictionary grows')}${rw('icon-ency', 'Boarius added', 'Spellacon encyclopedia')}${rw('cheese', 'Cheese', '&ldquo;Not terrible. Don&rsquo;t let it go to your head.&rdquo;', 'ch')}</div></div><button class="again">Play again</button></div>`;
      $('.again').onclick = () => { start(); top(); }; focus('.again'); top();
    }
    root.addEventListener('demo:start', start);
  });
})();
