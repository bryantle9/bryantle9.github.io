// The Ticket, playable. Five languages, one order. Mounts on every [data-order]. Nothing gets sent anywhere.
(() => {
  const LANGS = [['en', 'English'], ['es', 'Español'], ['ja', '日本語'], ['vi', 'Tiếng Việt'], ['zh', '繁體中文']];
  const HTMLLANG = { en: 'en', es: 'es', ja: 'ja', vi: 'vi', zh: 'zh-Hant' };
  const UI = {
    en: { pick: 'Select your language', go: 'Continue', table: 'Table 31', lang: 'Language', app: 'Appetizers', won: 'Wontons', rev: 'Review order', empty: 'Add a dish to start', your: 'Your order', back: 'Edit order', sub: 'Subtotal', tax: 'Tax', tot: 'Total', send: 'Submit to server', note: 'Your server will confirm this order at your table before it goes to the kitchen.', done: 'Order submitted', soon: 'Your server will confirm it at your table shortly.', more: 'Add more items', add: 'Add', less: 'Remove' },
    es: { pick: 'Elige tu idioma', go: 'Continuar', table: 'Mesa 31', lang: 'Idioma', app: 'Entradas', won: 'Wontons', rev: 'Revisar pedido', empty: 'Agrega un plato para empezar', your: 'Tu pedido', back: 'Editar pedido', sub: 'Subtotal', tax: 'Impuesto', tot: 'Total', send: 'Enviar al mesero', note: 'Tu mesero confirmará el pedido en tu mesa antes de enviarlo a la cocina.', done: 'Pedido enviado', soon: 'Tu mesero lo confirmará en tu mesa en un momento.', more: 'Agregar más', add: 'Agregar', less: 'Quitar' },
    ja: { pick: '言語を選んでください', go: '次へ', table: 'テーブル 31', lang: '言語', app: '前菜', won: 'ワンタン', rev: '注文を確認', empty: '料理を選んでください', your: 'ご注文内容', back: '注文を変更', sub: '小計', tax: '税', tot: '合計', send: 'スタッフに送信', note: 'キッチンに送る前に、スタッフがテーブルで注文を確認します。', done: '注文を送信しました', soon: 'まもなくスタッフがテーブルで確認します。', more: '料理を追加', add: '追加', less: '減らす' },
    vi: { pick: 'Chọn ngôn ngữ', go: 'Tiếp tục', table: 'Bàn 31', lang: 'Ngôn ngữ', app: 'Khai vị', won: 'Hoành thánh', rev: 'Xem lại món', empty: 'Chọn một món để bắt đầu', your: 'Món đã chọn', back: 'Sửa món', sub: 'Tạm tính', tax: 'Thuế', tot: 'Tổng cộng', send: 'Gửi cho phục vụ', note: 'Phục vụ sẽ xác nhận món tại bàn trước khi gửi vào bếp.', done: 'Đã gửi món', soon: 'Phục vụ sẽ đến bàn xác nhận ngay.', more: 'Gọi thêm món', add: 'Thêm', less: 'Bớt' },
    zh: { pick: '選擇語言', go: '繼續', table: '31 號桌', lang: '語言', app: '開胃菜', won: '餛飩', rev: '確認餐點', empty: '請先選擇餐點', your: '您的餐點', back: '修改餐點', sub: '小計', tax: '稅', tot: '總計', send: '送給服務生', note: '服務生會先到桌邊確認餐點，再送進廚房。', done: '餐點已送出', soon: '服務生很快會到桌邊確認。', more: '加點餐點', add: '增加', less: '減少' }
  };
  // k: the one line that tells look alike dishes apart
  const MENU = [
    { id: 'cucumber', tab: 'app', p: 8.5, en: ['Cucumber Salad', 'Crisp cucumbers with fresno chili and sesame oil.'], es: ['Ensalada de pepino', 'Pepino crujiente con chile fresno y aceite de sésamo.'], ja: ['きゅうりのサラダ', 'シャキシャキのきゅうり、唐辛子、ごま油。'], vi: ['Salad dưa leo', 'Dưa leo giòn với ớt fresno và dầu mè.'], zh: ['涼拌小黃瓜', '爽脆小黃瓜，配辣椒與香油。'] },
    { id: 'seaweed', tab: 'app', p: 8.5, en: ['Seaweed & Beancurd', 'Bean sprouts, glass noodles, and seaweed in vinegar dressing.'], es: ['Algas y tofu', 'Brotes de soya, fideos de cristal y algas con vinagre.'], ja: ['海藻と豆腐の和え物', 'もやし、春雨、海藻を酢のドレッシングで。'], vi: ['Rong biển và đậu hũ', 'Giá, miến và rong biển trộn giấm.'], zh: ['海帶豆乾絲', '豆芽、冬粉與海帶，佐醋汁。'] },
    { id: 'ribs', tab: 'app', p: 15.5, en: ['Sweet & Sour Baby Back Ribs', 'Tender ribs in house sweet and sour glaze.'], es: ['Costillitas agridulces', 'Costillas tiernas con glaseado agridulce de la casa.'], ja: ['甘酢スペアリブ', '自家製の甘酢だれをからめたやわらかいリブ。'], vi: ['Sườn non chua ngọt', 'Sườn mềm phủ sốt chua ngọt.'], zh: ['糖醋小排', '軟嫩小排，佐糖醋醬。'] },
    { id: 'spicy-pork', tab: 'won', p: 15.5, en: ['Shrimp & Kurobuta Pork Spicy Wontons', 'In signature spicy chili oil.', 'No broth.'], es: ['Wontons picantes de camarón y cerdo', 'En aceite de chile picante.', 'Sin caldo.'], ja: ['海老と黒豚の辛味ワンタン', '特製の辛いラー油で。', 'スープなし。'], vi: ['Hoành thánh cay tôm và heo', 'Trộn dầu ớt cay.', 'Không có nước dùng.'], zh: ['紅油鮮蝦豬肉餛飩', '拌特製紅油。', '無湯。'] },
    { id: 'spicy-chicken', tab: 'won', p: 15, en: ['Chicken Spicy Wontons', 'In signature spicy chili oil.', 'No broth.'], es: ['Wontons picantes de pollo', 'En aceite de chile picante.', 'Sin caldo.'], ja: ['鶏肉の辛味ワンタン', '特製の辛いラー油で。', 'スープなし。'], vi: ['Hoành thánh cay nhân gà', 'Trộn dầu ớt cay.', 'Không có nước dùng.'], zh: ['紅油雞肉餛飩', '拌特製紅油。', '無湯。'] },
    { id: 'soup', tab: 'won', p: 15.5, en: ['Shrimp & Kurobuta Pork Wonton Soup', 'With green onion and sesame oil.', 'Clear broth.'], es: ['Sopa de wontons de camarón y cerdo', 'Con cebollín y aceite de sésamo.', 'Caldo claro.'], ja: ['海老と黒豚のワンタンスープ', '青ねぎとごま油。', '澄んだスープ。'], vi: ['Súp hoành thánh tôm và heo', 'Với hành lá và dầu mè.', 'Nước dùng trong.'], zh: ['鮮蝦豬肉餛飩湯', '配青蔥與香油。', '清湯。'] }
  ];
  const $$ = n => '$' + n.toFixed(2);

  document.querySelectorAll('[data-order]').forEach(root => {
    let lang = 'en', tab = 'won', view = 'lang', cart = {};
    root.innerHTML = '<div class="p-scr"></div>';
    const scr = root.firstChild;
    const count = () => Object.values(cart).reduce((a, b) => a + b, 0);
    const sum = () => MENU.reduce((a, m) => a + m.p * (cart[m.id] || 0), 0);
    function draw(keep) {
      const t = UI[lang], top = keep ? scr.querySelector('.p-main')?.scrollTop || 0 : 0, n = count(); scr.lang = HTMLLANG[lang];
      const head = b => `<div class="p-top"><span>${t.table}</span>${b}</div>`;
      if (view === 'lang') scr.innerHTML = `<div class="p-main" tabindex="-1" style="padding-top:64px"><h3>${t.pick}</h3><div class="p-lang">${LANGS.map(([k, n]) => `<button data-l="${k}" lang="${HTMLLANG[k]}" aria-pressed="${k === lang}">${n}</button>`).join('')}</div></div><div class="p-bot"><button class="p-go" data-v="menu">${t.go}</button></div>`;
      if (view === 'menu') scr.innerHTML = head(`<button data-v="lang">${t.lang}</button>`) + `<div class="p-main" tabindex="-1"><div class="p-tabs">${['app', 'won'].map(k => `<button data-t="${k}" aria-pressed="${k === tab}">${t[k]}</button>`).join('')}</div>${MENU.filter(m => m.tab === tab).map(m => {
        const [a, d, k] = m[lang], q = cart[m.id] || 0;
        return `<div class="p-item"><img src="images/dish/${m.id}.webp" width="200" height="200" alt=""><div><b>${a}</b><p>${k ? `<em>${k}</em> ` : ''}${d}</p></div><div class="p-line"><span>${$$(m.p)}</span><span class="stp"><button data-q="${m.id}" data-d="-1" aria-label="${t.less} ${a}" ${q ? '' : 'disabled'}>&minus;</button><output>${q}</output><button data-q="${m.id}" data-d="1" aria-label="${t.add} ${a}">+</button></span></div></div>`;
      }).join('')}</div><div class="p-bot"><button class="p-go" data-v="review" ${n ? '' : 'disabled style="opacity:.55"'}>${n ? `${t.rev} (${n})` : t.empty}</button></div>`;
      if (view === 'review') { const s = sum(), x = s * .103; scr.innerHTML = head(`<button data-v="menu">${t.back}</button>`) + `<div class="p-main" tabindex="-1"><h3>${t.your}</h3><table class="p-sum">${MENU.filter(m => cart[m.id]).map(m => `<tr><td>${cart[m.id]} &times; ${m[lang][0]}</td><td>${$$(m.p * cart[m.id])}</td></tr>`).join('')}<tr><td>${t.sub}</td><td>${$$(s)}</td></tr><tr><td>${t.tax}</td><td>${$$(x)}</td></tr><tr class="tot"><td>${t.tot}</td><td>${$$(s + x)}</td></tr></table><p class="p-note">${t.note}</p></div><div class="p-bot"><button class="p-go red" data-v="done">${t.send}</button></div>`; }
      if (view === 'done') scr.innerHTML = head('') + `<div class="p-main p-done" tabindex="-1"><svg width="104" height="104" viewBox="0 0 104 104" aria-hidden="true"><circle cx="52" cy="52" r="52" fill="#c9100e"/><path d="M30 54l15 15 30-33" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/></svg><h3>${t.done}</h3><p>${t.soon}</p></div><div class="p-bot"><button class="p-go" data-v="menu">${t.more}</button></div>`;
      const m = scr.querySelector('.p-main'); m.scrollTop = top; return m;
    }
    root.addEventListener('click', e => {
      const b = e.target.closest('button'); if (!b) return; const d = b.dataset;
      if (d.q) { cart[d.q] = Math.max(0, Math.min(9, (cart[d.q] || 0) + +d.d)); if (!cart[d.q]) delete cart[d.q]; draw(true); const same = scr.querySelector(`[data-q="${d.q}"][data-d="${d.d}"]`); (same.disabled ? scr.querySelector(`[data-q="${d.q}"][data-d="1"]`) : same).focus({ preventScroll: true }); }
      else if (d.l) { lang = d.l; draw(); scr.querySelector(`[data-l="${lang}"]`).focus({ preventScroll: true }); }
      else if (d.t) { tab = d.t; draw(); scr.querySelector(`[data-t="${tab}"]`).focus({ preventScroll: true }); }
      else if (d.v) { if (view === 'done') cart = {}; view = d.v; draw().focus({ preventScroll: true }); }
    });
    draw();
  });

  // Sea Salt Cream: the number counts orders, but two cups come with each one
  const cup = '<svg viewBox="0 0 38 54" aria-hidden="true"><path d="M5 14h28l-4 38H9z" fill="#c98a4b"/><path d="M4 12h30l-1 11c-7 5-9-2-15 1s-9 2-13-1z" fill="#fff" stroke="#1d1517" stroke-width="2"/><path d="M5 14h28l-4 38H9z" fill="none" stroke="#1d1517" stroke-width="2"/></svg>';
  document.querySelectorAll('[data-cream]').forEach(card => {
    const idea = card.dataset.cream === 'idea'; let n = 1;
    const draw = () => {
      card.querySelector('output').textContent = idea ? `${n} ${n === 1 ? 'order' : 'orders'}, ${n * 2} cups` : n;
      card.querySelector('.cups').innerHTML = cup.repeat(n * 2); card.querySelector('[data-d="-1"]').disabled = n < 2;
      card.querySelector('.ssc-note').textContent = idea ? `The guest sees ${n * 2} cups on screen, and ${n * 2} arrive.` : `The guest expects ${n} ${n === 1 ? 'cup' : 'cups'}. ${n * 2} arrive.`;
    };
    card.onclick = e => { const b = e.target.closest('button'); if (b) { n = Math.max(1, Math.min(4, n + +b.dataset.d)); draw(); } };
    draw();
  });
})();
