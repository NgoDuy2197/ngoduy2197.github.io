(() => {
  'use strict';

  const { SITE, CATEGORIES, PRODUCTS } = window;

  /* ---------- i18n ---------- */
  const I18N = {
    vi: {
      issue: 'Số', all: 'Tất cả', searchPh: 'Tìm game...',
      preview: 'Xem ảnh', download: 'Tải về', web: 'Trang web', video: 'Video',
      soon: 'Sắp có', getOn: 'Có trên', soonOn: 'Sắp có trên', freeDl: 'Miễn phí', isNew: 'MỚI', noImage: 'Chưa có ảnh', version: 'Bản',
      empty: 'Không tìm thấy gì cho', items: 'mục',
      galleryEmpty: 'Chưa có ảnh. Thêm ảnh vào', loading: 'Đang tải ảnh...',
      donateBtn: 'Mời cà phê', donateTitle: 'Ủng hộ một ly cà phê ☕',
      donateText: 'Nếu bạn thấy game hữu ích, quét mã để ủng hộ nhé!',
      qrMissing: 'Đặt ảnh QR vào', copy: 'Chép', copied: 'Đã chép',
      thanks: 'Cảm ơn bạn rất nhiều! ♥',
      openGift: 'Bấm mở quà may mắn!',
      luck: [
        "Chúc bạn hôm nay ra đường gặp toàn đèn xanh! 🚦",
        "Chúc bạn tiền vào như nước, tiền ra nhỏ giọt! 💰",
        "Chúc bạn mua vé số trúng ít nhất… một lần trong đời! 🎟️",
        "Chúc bạn quay gacha lần nào cũng ra hàng hiếm! ✨",
        "Chúc bạn may mắn ngập tràn, xui xẻo tránh xa! 🍀",
        "Chúc bạn lương tăng đều, thưởng tăng vọt! 📈",
        "Chúc bạn gặp được quý nhân phù trợ! 🌟",
        "Chúc mọi kế hoạch của bạn đều suôn sẻ như ý! 🎯",
        "Chúc bạn sức khỏe dồi dào, ăn ngon ngủ kỹ! 💪",
        "Chúc bạn hôm nay nhặt được tiền trong túi áo cũ! 👕",
        "Chúc bạn thi đâu đỗ đấy, làm đâu thắng đó! 🏆",
        "Chúc bạn vạn sự như ý, tỷ sự như mơ! 🌈",
        "Chúc bạn ra khơi gặp sóng êm, đi đường gặp bạn hiền! ⛵",
        "Chúc deadline của bạn tự lùi lại một tuần! ⏳",
        "Chúc bạn gặp vận may bất ngờ trong tuần này! 🎁",
        "Chúc bạn tài lộc đầy nhà, niềm vui đầy ắp! 🏠",
        "Chúc bạn crush nhắn tin trước! 💌",
        "Chúc bạn mỗi ngày đều có một điều nhỏ khiến bạn mỉm cười! 😊",
        "Chúc bạn chơi game toàn thắng, đời thực cũng thắng nốt! 🎮",
        "Chúc bạn và gia đình bình an, hạnh phúc, phát tài! 🧧"
      ],
      wishes: [
        'Chúc bạn một ngày chơi game vui vẻ, không lag, không giật!',
        'Chúc bạn qua màn nào cũng được 3 sao!',
        'Mong mọi nhiệm vụ của bạn đều hoàn thành ngay lần đầu.',
        'Chúc bạn khỏe mạnh, học tốt, làm tốt và chơi càng tốt!',
        'Mong bạn luôn tìm thấy niềm vui trong từng trò chơi nhỏ.',
        'Chúc bạn đào được thật nhiều vàng — cả trong game lẫn ngoài đời!',
        'Chúc bạn may mắn, bình an và luôn mỉm cười.',
        'Cảm ơn bạn đã ghé qua, chúc bạn có những phút giây thật thư giãn!',
        'Chúc mọi điều tốt đẹp nhất sẽ đến với bạn và gia đình.'
      ],
      dlFor: 'Tải về', dlWait: 'Link tải sẽ hiện sau {n} giây...', dlGo: 'Mở link tải',
      dlNone: 'Link tải đang được cập nhật, quay lại sau nhé!',
    },
    en: {
      issue: 'Issue', all: 'All', searchPh: 'Search games...',
      preview: 'Preview', download: 'Download', web: 'Website', video: 'Video',
      soon: 'Coming soon', getOn: 'Get it on', soonOn: 'Soon on', freeDl: 'Free', isNew: 'NEW', noImage: 'No image yet', version: 'Ver.',
      empty: 'Nothing found for', items: 'items',
      galleryEmpty: 'No images yet. Add images to', loading: 'Loading images...',
      donateBtn: 'Buy me a coffee', donateTitle: 'Buy me a coffee ☕',
      donateText: 'If the games help you, scan the code to support!',
      qrMissing: 'Put your QR image at', copy: 'Copy', copied: 'Copied',
      thanks: 'Thank you so much! ♥',
      openGift: 'Tap to open your lucky gift!',
      luck: [
        "May every traffic light turn green for you today! 🚦",
        "May money flow in like a river and out like a trickle! 💰",
        "May you win the lottery… at least once in your life! 🎟️",
        "May every gacha pull you make be a rare drop! ✨",
        "Wishing you overflowing luck and zero bad days! 🍀",
        "May your salary rise steadily and your bonus skyrocket! 📈",
        "May you meet a guardian angel on your path! 🌟",
        "May all your plans go smoothly! 🎯",
        "Wishing you great health, good food and deep sleep! 💪",
        "May you find forgotten cash in an old jacket today! 👕",
        "May you ace every test and win every match! 🏆",
        "May all your wishes come true — and then some! 🌈",
        "Calm seas and kind friends on every journey! ⛵",
        "May your deadline magically move back a week! ⏳",
        "May a surprise stroke of luck find you this week! 🎁",
        "May your home be full of fortune and joy! 🏠",
        "May your crush text you first! 💌",
        "May something small make you smile every single day! 😊",
        "Win in every game — and in real life too! 🎮",
        "Peace, happiness and prosperity to you and your family! 🧧"
      ],
      wishes: [
        'Have a fun gaming day — no lag, no stutter!',
        'May you clear every level with 3 stars!',
        'May every mission be completed on your first try.',
        'Wishing you good health, and to study, work and play even better!',
        'May you always find joy in every little game.',
        'Hope you dig up lots of gold — in game and in life!',
        'Wishing you luck, peace and plenty of smiles.',
        'Thanks for stopping by, enjoy some truly relaxing moments!',
        'Wishing all the best to you and your family.'
      ],
      dlFor: 'Download', dlWait: 'Download link appears in {n}s...', dlGo: 'Open download link',
      dlNone: 'Download link is being updated, check back soon!',
    }
  };

  const saved = localStorage.getItem('lang');
  let lang = saved === 'vi' || saved === 'en'
    ? saved
    : ((navigator.language || '').toLowerCase().startsWith('vi') ? 'vi' : 'en');
  const state = { q: '', cat: 'all' };

  const t = (k) => I18N[lang][k] ?? k;
  const tx = (v) => (v && typeof v === 'object') ? (v[lang] ?? v.vi ?? '') : (v ?? '');
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => (
    { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]
  ));
  const norm = (s) => String(s).toLowerCase().normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd');
  const $ = (s) => document.querySelector(s);

  /* ---------- image probing (no directory listing on static hosting) ---------- */
  const EXTS = ['jpg', 'png', 'webp', 'jpeg'];
  const MAX_SHOTS = 30;
  const cache = new Map();

  const loadImg = (src) => new Promise((res) => {
    const i = new Image();
    i.onload = () => res(true);
    i.onerror = () => res(false);
    i.src = src;
  });

  function probe(base) {
    if (!cache.has(base)) {
      cache.set(base, (async () => {
        for (const e of EXTS) {
          const src = `${base}.${e}`;
          if (await loadImg(src)) return src;
        }
        return null;
      })());
    }
    return cache.get(base);
  }

  const folderOf = (p) => `games/${p.folder || p.id}`;

  async function getCover(p) {
    if (p.cover) return p.cover;
    return (await probe(`${folderOf(p)}/cover`)) || (await probe(`${folderOf(p)}/shots/1`));
  }

  async function getShots(p) {
    if (Array.isArray(p.images) && p.images.length) {
      return p.images.map((s) => (s.includes('/') ? s : `${folderOf(p)}/shots/${s}`));
    }
    const out = [];
    for (let i = 1; i <= MAX_SHOTS; i++) {
      const src = await probe(`${folderOf(p)}/shots/${i}`);
      if (!src) break;
      out.push(src);
    }
    return out;
  }

  /* ---------- icons ---------- */
  const ICON_DL = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="11" fill="#34a853"/><path d="M12 6v8.5m-4-3.8 4 4 4-4M7 18h10" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  const store = (icon, small, big) => `${icon}<span class="store__txt"><small>${small}</small><b>${big}</b></span>`;
  const ICON_PLAY = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#34a853" d="M3.6 1.8 13.4 12l-9.8 10.2c-.4-.2-.6-.7-.6-1.2V3c0-.5.2-1 .6-1.2Z"/><path fill="#fbbc04" d="m16.8 8.6-3.4 3.4 3.4 3.4 3.9-2.2c.9-.5.9-1.8 0-2.3l-3.9-2.3Z"/><path fill="#4285f4" d="M13.4 12 3.6 1.8c.3-.1.7-.1 1 .1l12.2 6.7-3.4 3.4Z"/><path fill="#ea4335" d="m13.4 12 3.4 3.4L4.6 22.1c-.3.2-.7.2-1 .1L13.4 12Z"/></svg>';

  const COLORS = ['yellow', 'pink', 'blue', 'green', 'white'];

  /* ---------- rendering ---------- */
  function matches(p) {
    if (state.cat !== 'all' && p.category !== state.cat) return false;
    if (!state.q) return true;
    const hay = norm([
      p.title?.vi, p.title?.en, p.desc?.vi, p.desc?.en, p.badge,
      ...(p.tags || []), ...CATEGORIES.filter((c) => c.id === p.category).flatMap((c) => [c.name.vi, c.name.en])
    ].join(' '));
    return norm(state.q).split(/\s+/).filter(Boolean).every((w) => hay.includes(w));
  }

  function card(p, i) {
    const l = p.links || {};
    const color = p.color || COLORS[i % COLORS.length];
    const btns = [];  // bên trái: xem ảnh, web, video
    const main = [];  // bên phải: Google Play / Tải về

    btns.push(`<button type="button" class="btn btn--ghost" data-gallery="${esc(p.id)}">📷 ${t('preview')}</button>`);
    if (l.web) btns.push(`<a class="btn" href="${esc(l.web)}" target="_blank" rel="noopener">🌐 ${t('web')}</a>`);
    if (l.video) btns.push(`<a class="btn" href="${esc(l.video)}" target="_blank" rel="noopener">▶ ${t('video')}</a>`);

    if (l.play) {
      main.push(`<a class="store" href="${esc(l.play)}" target="_blank" rel="noopener">${store(ICON_PLAY, t('getOn'), 'Google Play')}</a>`);
    } else if (p.category === 'mobile') {
      main.push(`<span class="store is-soon" title="Google Play">${store(ICON_PLAY, t('soonOn'), 'Google Play')}</span>`);
    }
    // PSP (hoặc có khai báo links.download) → nút tải mở popup donate, 3s sau mới hiện link
    if (p.badge === 'PSP' || 'download' in l) {
      main.push(`<button type="button" class="store" data-download="${esc(p.id)}">${store(ICON_DL, t('freeDl'), t('download'))}</button>`);
    }
    if (main.length) btns.push(`<span class="note__main">${main.join('')}</span>`);

    const title = esc(tx(p.title));
    const status = tx(p.status);
    return `
      <article class="note note--${color}" id="p-${esc(p.id)}">
        <button type="button" class="thumb" data-gallery="${esc(p.id)}" aria-label="${t('preview')}: ${title}">
          <img data-cover="${esc(p.id)}" alt="" hidden>
          <span class="thumb__empty">${t('noImage')}</span>
          ${p.badge ? `<span class="badge">${esc(p.badge)}</span>` : ''}
        </button>
        ${p.isNew ? `<span class="stamp">${t('isNew')}</span>` : ''}
        <h3 class="note__title">${title}</h3>
        ${status || p.version ? `<p class="note__meta">${esc(status)}${p.version ? ` · ${t('version')} ${esc(p.version)}` : ''}</p>` : ''}
        <p class="note__desc">${esc(tx(p.desc))}</p>
        ${p.tags?.length ? `<ul class="tags">${p.tags.map((g) => `<li>#${esc(g)}</li>`).join('')}</ul>` : ''}
        <div class="note__actions">${btns.join('')}</div>
      </article>`;
  }

  function renderChips() {
    const items = [{ id: 'all', icon: '🗂️', name: { vi: t('all'), en: t('all') } }, ...CATEGORIES];
    $('#chips').innerHTML = items.map((c) => {
      const n = c.id === 'all' ? PRODUCTS.length : PRODUCTS.filter((p) => p.category === c.id).length;
      return `<button type="button" class="chip${state.cat === c.id ? ' is-active' : ''}" data-cat="${c.id}" aria-pressed="${state.cat === c.id}">
        ${c.icon} ${esc(tx(c.name))} <small>${n}</small></button>`;
    }).join('');
  }

  function renderBoard() {
    let idx = 0;
    const html = CATEGORIES.map((c) => {
      const list = PRODUCTS.filter((p) => p.category === c.id && matches(p));
      if (!list.length) return '';
      return `
        <section class="section" id="cat-${c.id}">
          <h2 class="section__title"><span>${c.icon} ${esc(tx(c.name))}</span><small>${list.length} ${t('items')}</small></h2>
          <div class="grid">${list.map((p) => card(p, idx++)).join('')}</div>
        </section>`;
    }).join('');

    $('#board').innerHTML = html || `<p class="empty">🕵️ ${t('empty')} “${esc(state.q)}”</p>`;

    document.querySelectorAll('img[data-cover]').forEach(async (img) => {
      const p = PRODUCTS.find((x) => x.id === img.dataset.cover);
      const src = p && await getCover(p);
      if (src && img.isConnected) {
        img.src = src;
        img.alt = tx(p.title);
        img.hidden = false;
        img.nextElementSibling.hidden = true;
      }
    });
  }

  /* ---------- donate ---------- */
  const methods = SITE.donate?.methods || [];
  let methodIdx = 0;

  function renderDonate() {
    const m = methods[methodIdx];
    const tabs = $('#donateMethods');
    tabs.hidden = methods.length < 2;
    tabs.innerHTML = methods.map((x, k) => `
      <button type="button" role="tab" class="method${k === methodIdx ? ' is-active' : ''}"
        aria-selected="${k === methodIdx}" data-method="${k}" style="--m:${esc(x.color || '#ff2d95')}">${esc(x.name)}</button>`
    ).join('');

    const img = $('#qrImg');
    const empty = $('#qrEmpty');
    const src = m?.qr || `donate/${m?.id || 'ten-phuong-thuc'}/qr.png`;
    empty.innerHTML = `${t('qrMissing')}<br><code>${esc(src)}</code>`;
    empty.hidden = true;
    img.hidden = false;
    img.onerror = () => { img.hidden = true; empty.hidden = false; };
    if (img.getAttribute('src') !== src) img.src = src;
    img.alt = `QR ${m?.name || ''}`;

    $('#donateInfo').innerHTML = (m?.info || []).filter((r) => r.value).map((r) => `
      <div><dt>${esc(tx(r.label))}</dt>
      <dd><span>${esc(r.value)}</span><button type="button" class="copy" data-copy="${esc(r.value)}">${t('copy')}</button></dd></div>`
    ).join('');
  }

  function applyLang() {
    document.documentElement.lang = lang;
    document.title = tx(SITE.name);
    $('#siteName').textContent = tx(SITE.name);
    $('#tagline').textContent = tx(SITE.tagline);
    $('#issue').textContent = `${t('issue')} ${SITE.issue || '01'}`;
    $('#today').textContent = new Intl.DateTimeFormat(lang === 'vi' ? 'vi-VN' : 'en-GB', {
      weekday: 'long', day: 'numeric', month: 'long', year: 'numeric'
    }).format(new Date());
    document.querySelectorAll('[data-i18n]').forEach((el) => { el.textContent = t(el.dataset.i18n); });
    document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => { el.placeholder = t(el.dataset.i18nPlaceholder); });
    document.querySelectorAll('[data-lang]').forEach((b) => {
      b.classList.toggle('is-active', b.dataset.lang === lang);
      b.setAttribute('aria-pressed', b.dataset.lang === lang);
    });
    $('#wish').textContent = `“${t('wishes')[wishIdx % t('wishes').length]}”`;
    renderChips();
    renderBoard();
    renderDonate();
  }

  // Lời chúc ngẫu nhiên mỗi lần tải trang; đổi ngôn ngữ vẫn giữ cùng câu
  const wishIdx = Math.floor(Math.random() * I18N.vi.wishes.length);

  /* ---------- gallery ---------- */
  const dlg = $('#gallery');
  const gal = { shots: [], i: 0 };

  function showShot(i) {
    if (!gal.shots.length) return;
    gal.i = (i + gal.shots.length) % gal.shots.length;
    $('#gImg').src = gal.shots[gal.i];
    $('#gCount').textContent = `${gal.i + 1} / ${gal.shots.length}`;
    document.querySelectorAll('#gThumbs button').forEach((b, k) => b.classList.toggle('is-active', k === gal.i));
  }

  async function openGallery(id) {
    const p = PRODUCTS.find((x) => x.id === id);
    if (!p) return;
    gal.shots = [];
    $('#gTitle').textContent = tx(p.title);
    $('#gImg').hidden = true;
    $('#gThumbs').innerHTML = '';
    $('#gCount').textContent = '';
    $('#gMsg').textContent = t('loading');
    $('#gMsg').hidden = false;
    dlg.classList.remove('has-many');
    if (!dlg.open) dlg.showModal();

    const shots = await getShots(p);
    if (!dlg.open) return;
    gal.shots = shots;
    if (!shots.length) {
      $('#gMsg').innerHTML = `${t('galleryEmpty')} <code>${esc(folderOf(p))}/shots/1.jpg, 2.jpg...</code>`;
      return;
    }
    $('#gMsg').hidden = true;
    $('#gImg').hidden = false;
    dlg.classList.toggle('has-many', shots.length > 1);
    $('#gThumbs').innerHTML = shots.map((s, k) =>
      `<button type="button" data-shot="${k}"><img src="${esc(s)}" alt="" loading="lazy"></button>`).join('');
    showShot(0);
  }

  /* ---------- mở popup donate + câu chúc may mắn ngẫu nhiên ---------- */
  let luckIdx = -1;
  let giftTimer;
  function openGift() {
    const g = $('#gift');
    if (g.classList.contains('is-open')) return;
    g.classList.add('is-open');
    giftTimer = setTimeout(() => {
      g.hidden = true;
      const el = $('#luck');
      el.hidden = false;
      el.classList.add('is-pop');
    }, 550);
  }
  function openDonate() {
    const list = t('luck');
    let k;
    do { k = Math.floor(Math.random() * list.length); } while (list.length > 1 && k === luckIdx);
    luckIdx = k;
    // mỗi lần mở popup: hộp quà đóng lại, câu chúc ẩn chờ bấm
    clearTimeout(giftTimer);
    const el = $('#luck');
    el.textContent = list[k];
    el.hidden = true;
    el.classList.remove('is-pop');
    $('#gift').hidden = false;
    $('#gift').classList.remove('is-open');
    const d = $('#donateDlg');
    if (!d.open) { d.showModal(); d.focus(); }
  }

  /* ---------- download via donate popup ---------- */
  const DL_DELAY = 3; // giây
  let dlTimer = null;

  const RUNNER_SVG = `<svg class="dl__runner" viewBox="0 0 32 40" aria-hidden="true">
      <circle cx="18" cy="6" r="4.2"/>
      <path class="r-body" d="M17 10.5 14.5 24"/>
      <g class="r-arm r-arm--a"><path d="M16.5 13 11 18l-3-1"/></g>
      <g class="r-arm r-arm--b"><path d="M16.5 13l5 4.5 3.5-2"/></g>
      <g class="r-leg r-leg--a"><path d="M14.5 24 19 30.5 17 38"/></g>
      <g class="r-leg r-leg--b"><path d="M14.5 24 10 31l-5.5 1"/></g>
    </svg>`;

  const CAR_SVG = `<svg class="dl__car" viewBox="0 0 72 38" aria-hidden="true">
      <path class="c-body" d="M4 27v-7c0-2 1.5-3.5 3.5-3.8l9-1.2 8-8c1.2-1.2 2.8-1.8 4.5-1.8H45c1.8 0 3.4.8 4.6 2.1l6.4 7.5 8 1.4c2.4.4 4 2.4 4 4.8V27c0 1.1-.9 2-2 2H6c-1.1 0-2-.9-2-2Z"/>
      <path class="c-win" d="M20 15.5 27 9c.7-.6 1.5-1 2.4-1H36v7.5Zm19 0V8h6c.9 0 1.7.4 2.3 1l5.5 6.5Z"/>
      <path class="c-stripe" d="M6 22h60"/>
      <circle class="c-light" cx="65" cy="19.5" r="1.6"/>
      <circle class="c-wheel" cx="18" cy="29" r="6"/><circle class="c-hub" cx="18" cy="29" r="2.2"/>
      <circle class="c-wheel" cx="54" cy="29" r="6"/><circle class="c-hub" cx="54" cy="29" r="2.2"/>
    </svg>`;

  function stopDownload() {
    clearInterval(dlTimer);
    dlTimer = null;
  }

  function openDownload(id) {
    const p = PRODUCTS.find((x) => x.id === id);
    if (!p) return;
    stopDownload();
    const box = $('#dlBox');
    const url = p.links?.download || '';
    let n = DL_DELAY;
    const title = `<p class="dl__title">${t('dlFor')}: ${esc(tx(p.title))}</p>`;

    // Vẽ khung đếm ngược MỘT lần (animation chạy liền mạch), mỗi giây chỉ đổi con số
    box.innerHTML = `${title}
      <p class="dl__wait">${t('dlWait').replace('{n}', `<b class="dl__n">${n}</b>`)}</p>
      <div class="dl__track" style="--d:${DL_DELAY}s">${RUNNER_SVG}${CAR_SVG}</div>`;
    box.hidden = false;

    const finish = () => {
      box.innerHTML = url
        ? `${title}<a class="btn btn--primary dl__go" href="${esc(url)}" target="_blank" rel="noopener">⬇ ${t('dlGo')}</a>`
        : `${title}<p class="dl__wait">${t('dlNone')}</p>`;
    };
    dlTimer = setInterval(() => {
      n -= 1;
      if (n <= 0) {
        stopDownload();
        finish();
      } else {
        box.querySelector('.dl__n').textContent = n;
      }
    }, 1000);
    renderDonate();
    openDonate();
  }

  $('#donateDlg').addEventListener('close', () => {
    stopDownload();
    $('#dlBox').hidden = true;
  });

  /* ---------- events ---------- */
  document.addEventListener('click', async (e) => {
    const el = e.target.closest('[data-lang],[data-cat],[data-gallery],[data-step],[data-shot],[data-close],[data-copy],[data-donate],[data-method],[data-download],[data-gift]');
    if (!el) return;
    if ('gift' in el.dataset) {
      openGift();
    } else if (el.dataset.download) {
      openDownload(el.dataset.download);
    } else if ('donate' in el.dataset) {
      renderDonate();
      openDonate();
    } else if (el.dataset.method) {
      methodIdx = Number(el.dataset.method);
      renderDonate();
    } else if (el.dataset.lang) {
      lang = el.dataset.lang;
      localStorage.setItem('lang', lang);
      applyLang();
    } else if (el.dataset.cat) {
      state.cat = el.dataset.cat;
      renderChips();
      renderBoard();
    } else if (el.dataset.gallery) {
      openGallery(el.dataset.gallery);
    } else if (el.dataset.step) {
      showShot(gal.i + Number(el.dataset.step));
    } else if (el.dataset.shot) {
      showShot(Number(el.dataset.shot));
    } else if ('close' in el.dataset) {
      el.closest('dialog')?.close();
    } else if (el.dataset.copy) {
      try {
        await navigator.clipboard.writeText(el.dataset.copy);
        toast(`${t('copied')}: ${el.dataset.copy}`);
      } catch { /* clipboard blocked (e.g. file://) */ }
    }
  });

  document.querySelectorAll('dialog').forEach((d) => {
    d.addEventListener('click', (e) => { if (e.target === d) d.close(); });
  });
  dlg.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') showShot(gal.i - 1);
    if (e.key === 'ArrowRight') showShot(gal.i + 1);
  });

  let qTimer;
  $('#q').addEventListener('input', (e) => {
    clearTimeout(qTimer);
    qTimer = setTimeout(() => { state.q = e.target.value.trim(); renderBoard(); }, 120);
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === '/' && !/INPUT|TEXTAREA/.test(document.activeElement.tagName) && !$('dialog[open]')) {
      e.preventDefault();
      $('#q').focus();
    }
  });

  let toastTimer;
  function toast(msg) {
    const el = $('#toast');
    el.textContent = msg;
    el.classList.add('is-show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('is-show'), 1800);
  }

  applyLang();
})();
