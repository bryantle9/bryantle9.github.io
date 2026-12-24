// The Ticket, playable, drawn from the five Figma screens. Nothing gets sent anywhere.
(() => {
  const LANGS = [['en', 'English'], ['es', 'Español'], ['ja', '日本語'], ['vi', 'Tiếng Việt'], ['zh', '繁體中文']];
  const HTMLLANG = { en: 'en', es: 'es', ja: 'ja', vi: 'vi', zh: 'zh-Hant' };
  const UI = {
    en: { pcs: '(8 PCS)', pick: 'Select your language', go: 'Continue', table: 'Table 31', lang: 'Language', app: 'Appetizers', won: 'Wontons', rev: 'Review Order', empty: 'Add a dish to start', your: 'Your order', back: 'Edit order', sub: 'Subtotal', tax: 'Taxes', tot: 'Total', send: 'Submit to server', note: 'Your server will confirm this order at your table before it goes to the kitchen.', done: 'Order submitted', soon: 'Your server will confirm your order at your table shortly.', more: 'Add more items', add: 'Add', less: 'Remove', xlb: 'Xiao Long Bao', dum: 'Dumplings & Buns', gre: 'Greens', gu: '4 guests', fav: 'Favorite', gf: 'Gluten free', vg: 'Vegan', ve: 'Vegetarian', n: 'items', q: 'Quantity', on: 'Order number', it: 'Items', want: 'Want to add more items?', home: 'Back to main menu', fine: 'Our kitchen uses shared equipment, surfaces, and cooking oils/water. We cannot guarantee any item is free of allergens, gluten, or animal products.', soonx: 'This demo covers Appetizers and Wontons.', tt: 'Table' },
    es: { pcs: '(8 PZAS)', pick: 'Elige tu idioma', go: 'Continuar', table: 'Mesa 31', lang: 'Idioma', app: 'Entradas', won: 'Wontons', rev: 'Revisar pedido', empty: 'Agrega un plato para empezar', your: 'Tu pedido', back: 'Editar pedido', sub: 'Subtotal', tax: 'Impuesto', tot: 'Total', send: 'Enviar al mesero', note: 'Tu mesero confirmará el pedido en tu mesa antes de enviarlo a la cocina.', done: 'Pedido enviado', soon: 'Tu mesero lo confirmará en tu mesa en un momento.', more: 'Agregar más', add: 'Agregar', less: 'Quitar', xlb: 'Xiao Long Bao', dum: 'Dumplings y bollos', gre: 'Verduras', gu: '4 personas', fav: 'Favorito', gf: 'Sin gluten', vg: 'Vegano', ve: 'Vegetariano', n: 'platos', q: 'Cantidad', on: 'Número de pedido', it: 'Platos', want: '¿Quieres agregar más?', home: 'Volver al menú', fine: 'Nuestra cocina comparte equipo, superficies y aceites. No podemos garantizar que un plato esté libre de alérgenos, gluten o productos animales.', soonx: 'Esta demo incluye Entradas y Wontons.', tt: 'Mesa' },
    ja: { pcs: '(8個)', pick: '言語を選んでください', go: '次へ', table: 'テーブル 31', lang: '言語', app: '前菜', won: 'ワンタン', rev: '注文を確認', empty: '料理を選んでください', your: 'ご注文内容', back: '注文を変更', sub: '小計', tax: '税', tot: '合計', send: 'スタッフに送信', note: 'キッチンに|送る前に、|スタッフが|テーブルで|注文を|確認します。', done: '注文を送信しました', soon: 'まもなく|スタッフが|テーブルで|確認します。', more: '料理を追加', add: '追加', less: '減らす', xlb: '小籠包', dum: '餃子・包子', gre: '青菜', gu: '4名', fav: '人気', gf: 'グルテンフリー', vg: 'ヴィーガン', ve: 'ベジタリアン', n: '品', q: '数量', on: '注文番号', it: '点数', want: 'ほかにもご注文はありますか？', home: 'メニューに戻る', fine: '調理器具、|調理台、|油を|共用|しているため、|アレルゲン、|グルテン、|動物性食品が|含まれない|ことは|保証|できません。', soonx: 'このデモは|前菜と|ワンタンのみです。', tt: 'テーブル' },
    vi: { pcs: '(8 viên)', pick: 'Chọn ngôn ngữ', go: 'Tiếp tục', table: 'Bàn 31', lang: 'Ngôn ngữ', app: 'Khai vị', won: 'Hoành thánh', rev: 'Xem lại món', empty: 'Chọn một món để bắt đầu', your: 'Món đã chọn', back: 'Sửa món', sub: 'Tạm tính', tax: 'Thuế', tot: 'Tổng cộng', send: 'Gửi cho phục vụ', note: 'Phục vụ sẽ xác nhận món tại bàn trước khi gửi vào bếp.', done: 'Đã gửi món', soon: 'Phục vụ sẽ đến bàn xác nhận ngay.', more: 'Gọi thêm món', add: 'Thêm', less: 'Bớt', xlb: 'Xiao Long Bao', dum: 'Há cảo & bánh bao', gre: 'Rau xanh', gu: '4 khách', fav: 'Ưa thích', gf: 'Không gluten', vg: 'Thuần chay', ve: 'Chay', n: 'món', q: 'Số lượng', on: 'Số đơn', it: 'Số món', want: 'Bạn muốn gọi thêm món?', home: 'Về thực đơn', fine: 'Bếp dùng chung dụng cụ, bề mặt và dầu ăn. Chúng tôi không thể đảm bảo món nào hoàn toàn không có chất gây dị ứng, gluten hay sản phẩm từ động vật.', soonx: 'Bản demo này có Khai vị và Hoành thánh.', tt: 'Bàn' },
    zh: { pcs: '(8顆)', pick: '選擇語言', go: '繼續', table: '31 號桌', lang: '語言', app: '開胃菜', won: '餛飩', rev: '確認餐點', empty: '請先選擇餐點', your: '您的餐點', back: '修改餐點', sub: '小計', tax: '稅', tot: '總計', send: '送給服務生', note: '服務生會先到桌邊|確認餐點，|再送進廚房。', done: '餐點已送出', soon: '服務生很快會到桌邊確認。', more: '加點餐點', add: '增加', less: '減少', xlb: '小籠包', dum: '餃類與包子', gre: '青菜', gu: '4 位', fav: '人氣推薦', gf: '無麩質', vg: '純素', ve: '素食', n: '道', q: '數量', on: '訂單編號', it: '數量', want: '要再加點嗎？', home: '回到主菜單', fine: '廚房共用設備、|檯面與食用油，|無法保證|任何餐點|不含過敏原、|麩質或|動物性成分。', soonx: '這個示範只有|開胃菜和餛飩。', tt: '桌號' }
  };
  // k: the one line that tells look alike dishes apart
  const MENU = [
    { id: 'cucumber', tags: 'gf v hot', fav: 1, tab: 'app', p: 8.5, en: ['Cucumber Salad', 'Crisp cucumbers with fresno chili and sesame oil.'], es: ['Ensalada de pepino', 'Pepino crujiente con chile fresno y aceite de sésamo.'], ja: ['きゅうりの|サラダ', 'シャキシャキの|きゅうり、|唐辛子、|ごま油。'], vi: ['Salad dưa leo', 'Dưa leo giòn với ớt fresno và dầu mè.'], zh: ['涼拌小黃瓜', '爽脆小黃瓜，|配辣椒與香油。'] },
    { id: 'seaweed', tags: 'gf v', tab: 'app', p: 8.5, en: ['Seaweed & Beancurd', 'Bean sprouts, glass noodles, and seaweed in vinegar dressing.'], es: ['Algas y tofu', 'Brotes de soya, fideos de cristal y algas con vinagre.'], ja: ['海藻と豆腐の|和え物', 'もやし、|春雨、|海藻を|酢の|ドレッシングで。'], vi: ['Rong biển và đậu hũ', 'Giá, miến và rong biển trộn giấm.'], zh: ['海帶豆乾絲', '豆芽、|冬粉與海帶，|佐醋汁。'] },
    { id: 'ribs', tags: '', tab: 'app', p: 15.5, en: ['Sweet & Sour Baby Back Ribs', 'Tender ribs in house sweet and sour glaze.'], es: ['Costillitas agridulces', 'Costillas tiernas con glaseado agridulce de la casa.'], ja: ['甘酢|スペアリブ', '自家製の|甘酢だれを|からめた|やわらかい|リブ。'], vi: ['Sườn non chua ngọt', 'Sườn mềm phủ sốt chua ngọt.'], zh: ['糖醋小排', '軟嫩小排，|佐糖醋醬。'] },
    { id: 'spicy-pork', tags: 'hot', fav: 1, pcs: 1, tab: 'won', p: 15.5, en: ['Shrimp & Kurobuta Pork Spicy Wontons', 'Pork and shrimp wontons in signature spicy chili oil.', 'No broth.'], es: ['Wontons picantes de camarón y cerdo', 'En aceite de chile picante.', 'Sin caldo.'], ja: ['海老と黒豚の|辛味ワンタン', '特製の|辛いラー油で。', '|スープなし。'], vi: ['Hoành thánh cay tôm và heo', 'Trộn dầu ớt cay.', 'Không có nước dùng.'], zh: ['紅油鮮蝦豬肉餛飩', '拌特製紅油。', '|無湯。'] },
    { id: 'spicy-chicken', tags: 'hot', pcs: 1, tab: 'won', p: 15, en: ['Chicken Spicy Wontons', 'Chicken wontons in signature spicy chili oil.', 'No broth.'], es: ['Wontons picantes de pollo', 'En aceite de chile picante.', 'Sin caldo.'], ja: ['鶏肉の|辛味ワンタン', '特製の|辛いラー油で。', '|スープなし。'], vi: ['Hoành thánh cay nhân gà', 'Trộn dầu ớt cay.', 'Không có nước dùng.'], zh: ['紅油雞肉餛飩', '拌特製紅油。', '|無湯。'] },
    { id: 'soup', tags: '', pcs: 1, tab: 'won', p: 15.5, en: ['Shrimp & Kurobuta Pork Wonton Soup', 'Pork and shrimp wontons in a clear broth with green onion and sesame oil.', ''], es: ['Sopa de wontons de camarón y cerdo', 'Con cebollín y aceite de sésamo.', 'Caldo claro.'], ja: ['海老と黒豚の|ワンタンスープ', '青ねぎと|ごま油。', '|澄んだ|スープ。'], vi: ['Súp hoành thánh tôm và heo', 'Với hành lá và dầu mè.', 'Nước dùng trong.'], zh: ['鮮蝦豬肉餛飩湯', '配青蔥與香油。', '|清湯。'] }
  ];
  const $$ = n => '$' + n.toFixed(2);

  const MK = '<div class="mk">The Ticket</div>';
  // the phone, traced from the mockup as shapes so it stays sharp at any size
  const FRAME = `<svg class="fm" viewBox="0 0 981 1920" aria-hidden="true"><defs><linearGradient id="bz" x1="0" x2="1"><stop offset="0" stop-color="#584e66"/><stop offset=".5" stop-color="#4a4157"/><stop offset="1" stop-color="#584e66"/></linearGradient><linearGradient id="bt" x1="0" x2="1"><stop offset="0" stop-color="#5d5d60"/><stop offset=".45" stop-color="#c9c9cb"/><stop offset="1" stop-color="#77777b"/></linearGradient></defs>
    <g fill="url(#bt)"><rect x="40" y="403" width="9" height="65" rx="3"/><rect x="40" y="536" width="9" height="135" rx="3"/><rect x="40" y="711" width="9" height="134" rx="3"/><rect x="931" y="630" width="9" height="215" rx="3"/></g>
    <path fill="url(#bz)" fill-rule="evenodd" d="M190 44H790A143 143 0 01933 187V1734A143 143 0 01790 1877H190A143 143 0 0147 1734V187A143 143 0 01190 44ZM190 57A130 130 0 0060 187V1734A130 130 0 00190 1864H790A130 130 0 00920 1734V187A130 130 0 00790 57Z"/>
    <rect x="50.5" y="47.5" width="879" height="1826" rx="139.5" fill="none" stroke="#e4dfe9" stroke-opacity=".32" stroke-width="1.3"/>
    <g fill="#cfcbd3" fill-opacity=".8"><rect x="726" y="44" width="11" height="13"/><rect x="223" y="1864" width="11" height="13"/><rect x="47" y="233" width="13" height="12"/><rect x="920" y="233" width="13" height="12"/><rect x="47" y="1656" width="13" height="12"/><rect x="920" y="1656" width="13" height="12"/></g>
    <rect x="357" y="105" width="265" height="74" rx="37"/><circle cx="576" cy="142" r="17" fill="#0b0c12"/><circle cx="576" cy="142" r="8" fill="#17264a"/><circle cx="573" cy="139" r="2.6" fill="#4d6cab"/>
    <text x="253" y="143" text-anchor="middle" font-family="'Inter UI', sans-serif" font-weight="500" font-size="33" stroke="#000" stroke-width=".7">9:41</text>
    <rect x="665" y="134" width="6.5" height="8" rx="2"/><rect x="674.5" y="129" width="6.5" height="13" rx="2"/><rect x="684" y="124" width="6.5" height="18" rx="2"/><rect x="693.5" y="119" width="6.5" height="23" rx="2"/>
    <g fill="none" stroke="#000" stroke-width="5"><path d="M712.5 126.5a20 20 0 0128 0"/><path d="M718.5 133a11.5 11.5 0 0116 0"/></g><path d="M726.500 143l-5.500-5.800a8 8 0 0111 0z"/>
    <rect x="754.200" y="120.200" width="44.600" height="21.600" rx="7" fill="none" stroke="#000" stroke-opacity=".38" stroke-width="2.200"/><rect x="757.500" y="123.500" width="38" height="15" rx="4"/><path d="M801.500 127.500v7c2.500-1 2.500-6 0-7z" fill-opacity=".42"/>
    <rect x="371" y="1834" width="278" height="10" rx="5"/></svg>`;
  const L = '<svg viewBox="0 0 12 22" aria-hidden="true"><path d="M11 1L1 11l10 10" fill="none" stroke="#000" stroke-width="2.4"/></svg>', R = L.replace('M11 1L1 11l10 10', 'M1 1l10 10L1 21');
  const TICK = '<svg viewBox="0 0 22 20" aria-hidden="true"><path d="M1 12l6 7L21 1" fill="none" stroke="#fff" stroke-width="1.8"/></svg>';
  const GLOBE = '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="#000" stroke-width="1.8"><circle cx="12" cy="12" r="10.5"/><ellipse cx="12" cy="12" rx="4.8" ry="10.5"/><path d="M1.5 12h21M3 6.8h18M3 17.2h18"/></svg>';
  const CHILI = '<svg class="chi" viewBox="0 0 44 48" role="img" aria-label="Spicy"><path d="M31 12c5-3 11 1 10 8-2 14-17 25-38 26-2 0-2-2 0-3 12-4 17-11 20-22 1-5 4-8 8-9z" fill="#fff" stroke="#e0352b" stroke-width="2.800" stroke-linejoin="round"/><path d="M41 20c-2 14-17 25-38 26 16-3 26-12 29-26 1-4 1-6 0-8 4-2 10 1 9 8z" fill="#e0352b"/><path d="M34 11c-1-4 0-7 3-9" fill="none" stroke="#e0352b" stroke-width="2.800" stroke-linecap="round"/></svg>';
  const LEAF = '<svg class="leaf" viewBox="0 0 24 24" aria-hidden="true"><path d="M22 1C9 3 2 8 3 17l-2 6 2-1 2-3c9 3 17-5 17-18z" fill="#a9a9a9"/></svg>';
  const BD = { gf: '<span class="bg" role="img" aria-label="Gluten free">GF</span>', v: '<span class="bg v" role="img" aria-label="Vegan">V</span>', hot: CHILI, fav: '<span class="bg fav" role="img" aria-label="Guest favorite">&#9733;</span>' };
  const wb = t => t.replaceAll('|', '<wbr>'), say = t => t.replaceAll('|', '');
  const TABS = ['app', 'xlb', 'dum', 'won', 'gre'], PM = d => `<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M1 10h18${d ? 'M10 1v18' : ''}" stroke="#000" stroke-width="${d ? 1.8 : 3}"/></svg>`;

  document.querySelectorAll('[data-order]').forEach(root => {
    root.classList.add('ph'); root.innerHTML = `<div class="fr"><div class="sc"></div>${FRAME}</div>`;
    let lang = 'en', tab = 'app', view = 'lang', cart = {}; const sc = root.querySelector('.sc');
    const count = () => Object.values(cart).reduce((a, b) => a + b, 0), sum = () => MENU.reduce((a, m) => a + m.p * (cart[m.id] || 0), 0), total = () => $$(sum() * 1.103);
    const full = m => { const [, d, k] = m[lang]; return k ? d + (lang === 'ja' || lang === 'zh' ? '' : ' ') + k : d; };
    const title = m => `${wb(m[lang][0])}${m.pcs ? ` <small>${UI[lang].pcs}</small>` : ''}`;
    const head = (t, c = 'h4') => `<div class="${c}" role="heading" aria-level="4">${t}</div>`;
    function draw(keep) {
      const t = UI[lang], y = keep ? sc.querySelector('.in')?.scrollTop || 0 : 0, x = keep ? sc.querySelector('.tabs')?.scrollLeft : null, n = count(); sc.lang = HTMLLANG[lang];
      if (view === 'lang') sc.innerHTML = `<div class="in lang" tabindex="-1">${MK}<div class="un">Unofficial concept</div>${head(GLOBE + `<span>${t.pick}</span>`)}${LANGS.map(([k, l]) => `<button data-l="${k}" lang="${HTMLLANG[k]}" aria-pressed="${k === lang}"><span>${l}</span>${k === lang ? TICK : ''}</button>`).join('')}<button class="go2" data-v="menu">${t.go}</button></div>`;
      if (view === 'menu') {
        const list = MENU.filter(m => m.tab === tab), first = tab === 'app';
        sc.innerHTML = (first ? `<div class="top">${MK}<div class="who"><b>John Doe</b><span>${t.table} &middot; ${t.gu}</span></div></div>` : `<div class="bk"><button data-t="app" aria-label="${t.app}">${L}</button>${MK}</div>`)
          + `<div class="tabs ${first ? '' : 'lo'}">${TABS.map(k => `<button data-t="${k}" aria-pressed="${k === tab}">${t[k]}</button>`).join('')}</div><div class="hd ${first ? 'hi' : 'lo'}"><div>${head(t[tab])}<div class="ct">${list.length ? `${list.length} ${t.n}` : '&nbsp;'}</div></div><button data-t="${first ? 'won' : 'app'}" aria-label="${t[first ? 'won' : 'app']}">${R}</button></div>${first ? `<div class="key"><span>${BD.fav}${t.fav}</span><span>${BD.gf}${t.gf}</span><span>${BD.v}${t.vg}</span><span>${LEAF}${t.ve}</span></div>` : ''}`
          + `<div class="in list" tabindex="-1">${list.map(m => `<div class="it"><div class="pic ${m.id === 'cucumber' ? 'rd' : ''}"><img src="images/dish/${m.id}.webp" width="562" height="438" alt="">${m.fav ? BD.fav : ''}</div><div class="tx"><div class="nm"><b>${title(m)}</b>${m.tags ? `<span class="bs2">${m.tags.split(' ').map(g => BD[g]).join('')}</span>` : ''}</div><div>${$$(m.p)}</div><div class="ds">${wb(full(m))}</div><div class="qt"><button data-q="${m.id}" data-d="-1" aria-label="${t.less} ${say(m[lang][0])}">${PM(0)}</button><output>${cart[m.id] || 0}</output><button data-q="${m.id}" data-d="1" aria-label="${t.add} ${say(m[lang][0])}">${PM(1)}</button></div></div></div>`).join('') || `<div class="msg">${wb(t.soonx)}</div>`}</div><div class="btm"><button class="dk ${n ? '' : 'dim'}" ${n ? 'data-v="review"' : 'aria-disabled="true"'}>${n ? t.rev : t.empty}</button></div>`;
        // start the row on a whole tab, with the one before yours in view like the mockup
        const tb = sc.querySelector('.tabs'), on = tb.querySelector('[aria-pressed=true]'), from = on.previousElementSibling || on, pad = parseFloat(getComputedStyle(tb).paddingLeft);
        const want = from === on ? 0 : from.offsetLeft - pad, short = want - (tb.scrollWidth - tb.clientWidth);
        // near the end of the row, widen the last tabs a little so the first one shown is never cut in half
        if (want > 0 && short > 0 && tb.scrollWidth > tb.clientWidth + 1) { const last = [...tb.children].slice([...tb.children].indexOf(on)); last.forEach(b => { b.style.width = b.offsetWidth + short / last.length + 'px'; }); }
        tb.scrollLeft = x ?? want;
        // keep the badges right next to the name, even when it wraps
        sc.querySelectorAll('.nm b').forEach(b => { const q = document.createRange(); q.selectNodeContents(b); const w = Math.max(...[...q.getClientRects()].map(c => c.right)) - b.getBoundingClientRect().left; b.style.width = Math.ceil(w) + 1 + 'px'; });
      }
      if (view === 'review') {
        const got = MENU.filter(m => cart[m.id]);
        sc.innerHTML = `<div class="bk rvh"><button data-v="menu" aria-label="${t.back}">${L}</button>${head(t.rev)}</div><div class="in" tabindex="-1">${got.map((m, i) => `<div class="rv ${i && got[i - 1].tab !== m.tab ? 'ln' : ''}"><img src="images/dish/${m.id}-sq.webp" width="346" height="346" alt=""><div class="rt"><b>${title(m)}</b><div class="ds">${wb(full(m))}</div><div>${t.q}: ${String(cart[m.id]).padStart(2, '0')}</div></div><div class="pr">${$$(m.p * cart[m.id])}</div></div>`).join('')}<div class="sm"><div><span>${t.sub} (${n} ${t.n})</span><span>${$$(sum())}</span></div><div><span>${t.tax}</span><span>${$$(sum() * .103)}</span></div><div class="t"><span>${t.tot}</span><span>${total()}</span></div></div><div class="nt2"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10.500" fill="none" stroke="#444" stroke-width="2"/><path d="M12 10.500v7M12 6.200v2.200" stroke="#444" stroke-width="2.200"/></svg><span>${wb(t.note)}</span></div><div class="bs"><button class="dk red" data-v="done">${t.send}</button><button class="dk" data-v="menu">${t.back}</button></div><div class="fine">${wb(t.fine)}</div></div>`;
        // short names get two lines of description and long names get one, so every row is the same height
        sc.querySelectorAll('.rt').forEach(r => { const b = r.firstElementChild, lh = parseFloat(getComputedStyle(b).lineHeight); r.classList.toggle('one', b.getBoundingClientRect().height > lh * 1.5); });
      }
      if (view === 'done') sc.innerHTML = `<div class="in ok" tabindex="-1">${MK}<svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="50" fill="#c8e6c9"/><path d="M25 53l18 17 37-40" fill="none" stroke="#4caf50" stroke-width="10"/></svg>${head(t.done)}<div class="sn">${wb(t.soon)}</div><div class="mo">${t.want}</div><div class="rc">${[[t.tt, 31], [t.on, '#0247'], [t.it, n], [t.tot, total()]].map(([a, b]) => `<div><span>${a}</span><span>${b}</span></div>`).join('')}</div><button class="dk" data-v="menu">${t.home}</button></div>`;
      const m = sc.querySelector('.in'); m.scrollTop = y; return m;
    }
    const f = s => sc.querySelector(s)?.focus({ preventScroll: true });
    root.addEventListener('click', e => {
      const b = e.target.closest('button'); if (!b) return; const d = b.dataset;
      if (d.q) { sc.classList.remove('fwd', 'rev'); cart[d.q] = Math.max(0, Math.min(9, (cart[d.q] || 0) + +d.d)); if (!cart[d.q]) delete cart[d.q]; draw(true); f(`[data-q="${d.q}"][data-d="${d.d}"]`); sc.querySelector(`[data-q="${d.q}"]`).nextElementSibling.classList.add('pop'); }
      else if (d.l) { sc.classList.remove('fwd', 'rev'); lang = d.l; draw(true); f(`[data-l="${lang}"]`); }
      else if (d.t) { tab = d.t; sc.classList.remove('fwd', 'rev'); draw(); f(`.tabs [data-t="${tab}"]`); }
      else if (d.v) { const o = ['lang', 'menu', 'review', 'done'], back = o.indexOf(d.v) < o.indexOf(view); if (view === 'done') { cart = {}; tab = 'app'; } view = d.v; draw().focus({ preventScroll: true }); sc.classList.remove('fwd', 'rev'); void sc.offsetWidth; sc.classList.add(back ? 'rev' : 'fwd'); }
    });
    root.addEventListener('demo:start', () => draw().focus({ preventScroll: true })); draw();
    document.fonts?.addEventListener('loadingdone', () => { const h = document.activeElement, d = root.contains(h) ? { ...h.dataset } : null; if (root.offsetWidth) { sc.classList.remove('fwd', 'rev'); const m = draw(true); if (d && !Object.keys(d).length) m.focus({ preventScroll: true }); if (d && Object.keys(d).length) f('button' + Object.entries(d).map(([k, v]) => `[data-${k}="${v}"]`).join('')); } });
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
