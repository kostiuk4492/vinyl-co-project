const products = [
  // Пластинки (старые)
  { artist: 'Miles Davis', title: 'Kind of Blue', genre: 'Jazz', year: 1959, price: 3200, color: '#3a4a5c', category: 'vinyl', badge: 'hit', image: "https://avatars.mds.yandex.net/i?id=80b9038803fed36f6cee2b9d66739eb9_l-10868190-images-thumbs&n=13" },
  { artist: 'Pink Floyd', title: 'The Dark Side of the Moon', genre: 'Rock', year: 1973, price: 4500, color: '#2a2a3a', category: 'vinyl', badge: 'hit', image: 'https://sun9-79.vkuserphoto.ru/s/v1/ig1/fkOr1iuCZebW7z9r2wixEj2UD_qp11IfIoWL5OEfK2IxSTmBTmUA_Xp1gyxKl-CESnKDHCqu.jpg?quality=96&as=32x32,48x48,72x72,108x108,160x160,240x240,360x360,480x480,540x540,640x640,700x700&from=bu&cs=640x0' },
  { artist: 'Nina Simone', title: 'I Put a Spell on You', genre: 'Soul', year: 1965, price: 2800, color: '#5c3a3a', category: 'vinyl', image: 'https://n.cdn.cdek.shopping/images/shopping/RcSqJW5479YA7NfB.jpg?v=1' },
  { artist: 'The Beatles', title: 'Abbey Road', genre: 'Rock', year: 1969, price: 3900, color: '#4a4a3a', category: 'vinyl', badge: 'hit', image: 'https://resize.tripster.ru/upgeSOYuTEB2IgeAivrf836J8Fc=/fit-in/1080x1440/filters:no_upscale()/https://cdn.tripster.ru/photos/5f59f72c-0e2a-4c51-a91a-cb0a7baf9475.jpg' },
  { artist: 'John Coltrane', title: 'A Love Supreme', genre: 'Jazz', year: 1965, price: 3500, color: '#3a5c4a', category: 'vinyl', image: 'https://avatars.mds.yandex.net/i?id=92463576b146ff0139465ab25913d782_l-5334643-images-thumbs&n=13' },
  { artist: 'Fleetwood Mac', title: 'Rumours', genre: 'Rock', year: 1977, price: 3100, color: '#5c4a2a', category: 'vinyl', badge: 'hit', image: 'https://avatars.mds.yandex.net/i?id=b1de3618b46d6a7b03173ff253a50e26_l-5485649-images-thumbs&n=13' },
  { artist: 'Marvin Gaye', title: "What's Going On", genre: 'Soul', year: 1971, price: 3300, color: '#4a3a5c', category: 'vinyl', image: 'https://avatars.mds.yandex.net/get-mpic/11393104/2a0000019664d104eb867ba8e9e8ff7e3ff6/orig' },
  { artist: 'David Bowie', title: 'The Rise and Fall of Ziggy Stardust', genre: 'Rock', year: 1972, price: 4200, color: '#5c2a3a', category: 'vinyl', image: 'https://doctorhead.ru/upload/iblock/64b/91ViC7uXWlL._SL1500_.jpg' },

  // Новинки
  { artist: 'The Weeknd', title: 'After Hours', genre: 'Pop', year: 2020, price: 3900, color: '#1a1a2a', category: 'vinyl', badge: 'new', image: 'https://doctorhead.ru/upload/iblock/9ea/90.jpg',
    shortDesc: 'Ночной поп с синтезаторами и кинематографичным звуком.',
    tracks: ['Alone Again', 'Too Late', 'Hardest to Love', 'Scared to Live', 'Snowchild', 'Escape from LA', 'Heartless', 'Faith', 'Blinding Lights', 'In Your Eyes', 'Save Your Tears', 'After Hours'] },
  { artist: 'Lana Del Rey', title: 'Norman Fucking Rockwell!', genre: 'Pop', year: 2019, price: 4100, color: '#2a1a1a', category: 'vinyl', badge: 'new', image: 'https://avatars.mds.yandex.net/i?id=cfea4587b221f77af4fd26bd76602782_l-4471989-images-thumbs&n=13',
    shortDesc: 'Медленный, атмосферный поп с гитарами и мягким вокалом.',
    tracks: ['Norman fucking Rockwell', 'Mariners Apartment Complex', 'Venice Bitch', 'Fuck it I love you', 'Doin\' Time', 'Love song', 'Cinnamon Girl', 'How to disappear', 'California', 'The greatest', 'Bartender', 'Happiness is a butterfly', 'hope is a dangerous thing'] },
  { artist: 'Daft Punk', title: 'Random Access Memories', genre: 'Electronic', year: 2013, price: 5200, color: '#2a2a1a', category: 'vinyl', badge: 'new', image: 'https://doctorhead.ru/upload/iblock/ac3/2a8rrhshf3g7lgmr0tq25uxqchjx98zp/DH_vinyl_2023_1_23333.jpg',
    shortDesc: 'Электроника с живыми инструментами и диско-грувом.',
    tracks: ['Give Life Back to Music', 'The Game of Love', 'Giorgio by Moroder', 'Within', 'Instant Crush', 'Lose Yourself to Dance', 'Touch', 'Get Lucky', 'Beyond', 'Motherboard', 'Fragments of Time', 'Doin\' It Right', 'Contact'] },

  // Хиты
  { artist: 'Billie Eilish', title: 'Happier Than Ever', genre: 'Pop', year: 2021, price: 3700, color: '#1a2a1a', category: 'vinyl', badge: 'hit', image: 'https://basket-21.wbbasket.ru/vol3512/part351273/351273360/images/big/1.webp',
    shortDesc: 'Тихий вокал, бас и резкий контраст — от шёпота к року.',
    tracks: ['Getting Older', 'I Didn\'t Change My Number', 'Billie Bossa Nova', 'my future', 'Oxytocin', 'GOLDWING', 'Lost Cause', 'Halley\'s Comet', 'Not My Responsibility', 'OverHeated', 'Everybody Dies', 'Your Power', 'NDA', 'Therefore I Am', 'Happier Than Ever', 'Male Fantasy'] },
  { artist: 'Radiohead', title: 'OK Computer', genre: 'Alternative', year: 1997, price: 4800, color: '#1a1a2a', category: 'vinyl', badge: 'hit', image: 'https://avatars.mds.yandex.net/i?id=51e682c03b1fe60a3954157e3a695e8a_l-10244736-images-thumbs&n=13',
    shortDesc: 'Классика альтернативы: тревога, гитары и электроника.',
    tracks: ['Airbag', 'Paranoid Android', 'Subterranean Homesick Alien', 'Exit Music (For a Film)', 'Let Down', 'Karma Police', 'Fitter Happier', 'Electioneering', 'Climbing Up the Walls', 'No Surprises', 'Lucky', 'The Tourist'] },
  { artist: 'Michael Jackson', title: 'Thriller', genre: 'Pop', year: 1982, price: 4200, color: '#2a1a1a', category: 'vinyl', badge: 'hit', image: 'https://avatars.mds.yandex.net/get-mpic/5251502/img_id1914651604941509682.jpeg/orig',
    shortDesc: 'Поп-альбом, который изменил индустрию.',
    tracks: ['Wanna Be Startin\' Somethin\'', 'Baby Be Mine', 'The Girl Is Mine', 'Thriller', 'Beat It', 'Billie Jean', 'Human Nature', 'P.Y.T. (Pretty Young Thing)', 'The Lady in My Life'] },

  // Проигрыватели
  { artist: 'Rega', title: 'Planar 3 ND5', genre: 'Проигрыватели', year: 2023, price: 194235, color: '#2a2a2a', category: 'tech', image: 'https://avatars.mds.yandex.net/i?id=a57e932fc3e599dc7c4541e4852dfa1e_l-9263520-images-thumbs&n=13', description: 'Жёсткое основание и тонарм RB330 с низким трением. Стеклянный диск Optiwhite снижает резонансы. Фонокорректора нет — нужен внешний.', specs: 'Привод: пассиковый; Скорости: 33/45; Тонарм: RB330; Картридж: Rega Nd5 (MM); Фонокорректор: нет' },
  { artist: 'JBL', title: 'Spinner BT', genre: 'Проигрыватели', year: 2023, price: 39550, color: '#1a1a1a', category: 'tech', image: 'https://doctorhead.ru/upload/dev2fun.imagecompress/webp/resize_cache/iblock/f1f/023q304xs4slfri089c00ov4sjlwwkji/688_688_1/Spinner_BT_black_gold_2.webp', description: 'Bluetooth 5.2 с aptX HD — можно слушать через беспроводные колонки или наушники. Встроенный фонокорректор есть.', specs: 'Привод: пассиковый; Скорости: 33/45; Bluetooth: 5.2 aptX HD; Картридж: Audio-Technica AT3600L; Фонокорректор: есть' },
  { artist: 'Premiera', title: 'T-One', genre: 'Проигрыватели', year: 2023, price: 49800, color: '#2a2a2a', category: 'tech', image: 'https://img.audiomania.ru/pics/goods/original/p/premiera_t-one_11034121886-1.jpg', description: 'Карбоновый тонарм «ТОН-8» снижает резонансы. Картридж Ortofon 2M Red уже установлен. Фонокорректора нет.', specs: 'Привод: пассиковый; Скорости: 33/45; Тонарм: карбон; Картридж: Ortofon 2M Red; Фонокорректор: нет' },
  { artist: 'TEAC', title: 'TN-3B-SE', genre: 'Проигрыватели', year: 2023, price: 55990, color: '#1a1a1a', category: 'tech', image: 'https://avatars.mds.yandex.net/i?id=22aa5c193d55b6fcc0eac2c713605805_l-8762941-images-thumbs&n=13', description: 'Тонарм SAEC на ножевых подшипниках, встроенный MM-фонокорректор, головка Audio-Technica AT-VM95E. Можно подключать к усилителю без входа Phono.', specs: 'Привод: пассиковый; Скорости: 33/45; Тонарм: S-образный SAEC; Картридж: AT-VM95E (MM); Фонокорректор: есть (отключаемый)' },

  // Колонки
  { artist: 'Airpulse', title: 'A100', genre: 'Колонки', year: 2023, price: 62592, color: '#2a2a2a', category: 'tech', image: 'https://www.regard.ru/api/site/cacheimg/goods/1081154/358', description: 'Активная полочная акустика 2.0, 100 Вт. Ленточный твиттер, Hi-Res, Bluetooth 5.0 aptX. Можно подключать напрямую к проигрывателю с фонокорректором.', specs: 'Тип: активные; Мощность: 100 Вт; Диапазон: 52 Гц – 40 кГц; Bluetooth: 5.0 aptX; Входы: USB, AUX, оптический' },
  { artist: 'Ruark Audio', title: 'R410', genre: 'Колонки', year: 2023, price: 205990, color: '#3a2f2a', category: 'tech', image: 'https://spl.ru/upload/resize_cache/iblock/a9d/pohdw6o7iucmon26vf01hrkv8q72iix9/600_600_140cd750bba9870f18aada2478b24840a/ruark_audio_r410_satin_charcoal_02.jpg', description: 'Система «всё-в-одном»: 120 Вт, Wi-Fi, Bluetooth, AirPlay, Chromecast, Spotify Connect, HDMI ARC. Есть вход Phono для проигрывателя.', specs: 'Тип: активная система; Мощность: 120 Вт; Стриминг: Wi-Fi, BT 5.1, AirPlay; Входы: Phono, HDMI ARC, оптический' },
  { artist: 'Marshall', title: 'Woburn III', genre: 'Колонки', year: 2023, price: 40240, color: '#1a1a1a', category: 'tech', image: 'https://avatars.mds.yandex.net/get-mpic/20368720/2a0000019e46492215bd3d577217a41ac349/orig', description: 'Крупный насыщенный звук для комнаты. 150 Вт, трёхполосная система, Bluetooth 5.2, HDMI для телевизора.', specs: 'Тип: активная; Мощность: 150 Вт; Bluetooth: 5.2; Входы: AUX, RCA, HDMI' },
  { artist: 'Marshall', title: 'Acton III', genre: 'Колонки', year: 2023, price: 25420, color: '#1a1a1a', category: 'tech', image: 'https://avatars.mds.yandex.net/i?id=e650d39648c3f663453bfeee8bf05d43_l-6478260-images-thumbs&n=13', description: 'Компактная колонка с отдельным сабвуфером. 60 Вт, Bluetooth 5.2, линейный вход mini jack — можно подключить проигрыватель.', specs: 'Тип: активная 2.1; Мощность: 60 Вт; Bluetooth: 5.2; Входы: AUX mini jack' },

  // Наушники
  { artist: 'Marshall', title: 'Major V', genre: 'Наушники', year: 2024, price: 7910, color: '#1a1a1a', category: 'tech', image: 'https://avatars.mds.yandex.net/i?id=1d7c6bdeb2cbbec779244a58101fcab7_l-4935694-images-thumbs&n=13', description: 'Очень долгая автономность — до 100+ часов. Быстрая зарядка: 15 минут → 15 часов. Складные, есть проводной режим 3.5 мм.', specs: 'Тип: полноразмерные; Динамики: 40 мм; Bluetooth: 5.3 LE; Автономность: 100+ ч; Разъём: 3.5 мм' },
  { artist: 'Sony', title: 'WH-1000XM6', genre: 'Наушники', year: 2025, price: 31999, color: '#1a1a1a', category: 'tech', image: 'https://doctorhead.ru/upload/iblock/f35/hdtjn1ynkm6lb96k24963h9eyxhv4t1l/sony_WH_1000XM6_pink_0.jpg', description: 'Топовое активное шумоподавление на процессоре QN3 и 12 микрофонах. Пространственный звук 360°, быстрая зарядка.', specs: 'Тип: полноразмерные; Шумоподавление: активное; Автономность: 30 ч; Зарядка: 3 мин → 3 ч' },
  { artist: 'Bose', title: 'QuietComfort 45', genre: 'Наушники', year: 2023, price: 20631, color: '#1a1a1a', category: 'tech', image: 'https://avatars.mds.yandex.net/i?id=18a355d0c9f81ed3b6ec5fc1c158348e_l-5916329-images-thumbs&n=13', description: 'Проверенное шумоподавление Bose, комфортная посадка, режим прозрачности Aware. Приложение с эквалайзером.', specs: 'Тип: полноразмерные; Шумоподавление: активное; Режимы: Quiet / Aware; Приложение: Bose Music' },

  // Аксессуары
  { artist: 'Analog Renaissance', title: 'Салфетка из микрофибры', genre: 'Уход', year: 2024, price: 350, color: '#2a2a2a', category: 'accessories', image: 'https://img.audiomania.ru/pics/goods/original/a/analog_renaissance_ar-51205220-3.jpg', description: 'Для сухой или влажной очистки пластинок. Не оставляет ворсинок, можно стирать.', specs: 'Материал: микрофибра; Размер: 200×200 мм' },
  { artist: 'Radiotehnika', title: 'Антистатические конверты (25 шт)', genre: 'Хранение', year: 2024, price: 890, color: '#2a2a2a', category: 'accessories', image: 'https://www.allfordj.ru/upload/iblock/7f6/yxglakig4igw9i2af3lb99v7i3fqtkum/radiotehnika_lpa012_1.jpg', description: 'Защищают обложки от пыли, царапин и статики. Подходят для 12" LP, включая двойные издания.', specs: 'Материал: LDPE; Количество: 25 шт; Тип: внешние' },
  { artist: 'Pro-Ject', title: 'Антистатическая щётка Brush it', genre: 'Уход', year: 2024, price: 1700, color: '#2a2a2a', category: 'accessories', image: 'https://impult.ru/preview/r/1200x-/upload/iblock/787/biz42zak982qqgvzhr2megip13p6cx06.jpg', description: 'Снимает статику и пыль перед каждым прослушиванием. Мягкий токопроводящий ворс устраняет щелчки от разрядов.', specs: 'Материал: углеволокно; Назначение: антистатик' },
];

const grid = document.getElementById('productGrid');
const cartCount = document.getElementById('cartCount');
const toast = document.getElementById('toast');
let cartItems = [];

function formatPrice(n) {
  return n.toLocaleString('ru-RU') + ' ₽';
}

function isPlaceholder(image) {
  return !image || String(image).startsWith('placeholder');
}

/* ===== ВИТРИНА-КАРУСЕЛЬ ===== */
const carouselStage = document.getElementById('carouselStage');
const carouselPrev = document.getElementById('carouselPrev');
const carouselNext = document.getElementById('carouselNext');
const showcaseProducts = products.filter(p => p.category === 'vinyl' && (p.badge === 'new' || p.badge === 'hit'));

let carouselIndex = 0;
let carouselTimer = null;
let carouselHover = false;

function buildCarousel() {
  if (!carouselStage) return;
  carouselStage.innerHTML = showcaseProducts.map((p) => {
    const cover = p.image && !isPlaceholder(p.image)
      ? `style="background-image: url('${p.image}')"`
      : '';
    return `
      <div class="carousel__item" data-index="${products.indexOf(p)}" ${cover}></div>
    `;
  }).join('');

  // Плашка с названием
  let caption = document.getElementById('carouselCaption');
  if (!caption) {
    caption = document.createElement('div');
    caption.id = 'carouselCaption';
    caption.className = 'carousel__caption';
    carouselStage.parentNode.appendChild(caption);
  }

  updateCarousel();
  startCarouselAutoplay();
}

function updateCarousel() {
  if (!carouselStage) return;
  const items = carouselStage.querySelectorAll('.carousel__item');
  const n = items.length;
  if (!n) return;

  items.forEach((el, i) => {
    let pos = i - carouselIndex;
    if (pos > n / 2) pos -= n;
    if (pos < -n / 2) pos += n;

    el.classList.remove('is-active','is-prev','is-next','is-hidden-left','is-hidden-right');
    if (pos === 0) el.classList.add('is-active');
    else if (pos === -1) el.classList.add('is-prev');
    else if (pos === 1) el.classList.add('is-next');
    else if (pos < -1) el.classList.add('is-hidden-left');
    else el.classList.add('is-hidden-right');
  });

  // Плашка
  const caption = document.getElementById('carouselCaption');
  if (caption && showcaseProducts[carouselIndex]) {
    const p = showcaseProducts[carouselIndex];
    caption.innerHTML = `<strong>${p.artist}</strong> — ${p.title} <span>· ${formatPrice(p.price)}</span>`;
  }
}

function carouselMove(dir) {
  const n = showcaseProducts.length;
  if (!n) return;
  carouselIndex = (carouselIndex + dir + n) % n;
  updateCarousel();
}

function startCarouselAutoplay() {
  stopCarouselAutoplay();
  carouselTimer = setInterval(() => {
    if (!carouselHover) carouselMove(1);
  }, 3500);
}
function stopCarouselAutoplay() {
  if (carouselTimer) clearInterval(carouselTimer);
  carouselTimer = null;
}

if (carouselPrev) carouselPrev.addEventListener('click', () => carouselMove(-1));
if (carouselNext) carouselNext.addEventListener('click', () => carouselMove(1));

if (carouselStage) {
  let startX = 0;
  let isDown = false;

  carouselStage.addEventListener('pointerdown', (e) => {
    isDown = true;
    startX = e.clientX;
  });
  window.addEventListener('pointerup', (e) => {
    if (!isDown) return;
    isDown = false;
    const dx = e.clientX - startX;
    if (Math.abs(dx) > 40) carouselMove(dx > 0 ? -1 : 1);
  });

  carouselStage.addEventListener('click', (e) => {
    const item = e.target.closest('.carousel__item');
    if (!item) return;
    if (item.classList.contains('is-active')) {
      openModal(Number(item.dataset.index));
    } else if (item.classList.contains('is-prev')) {
      carouselMove(-1);
    } else if (item.classList.contains('is-next')) {
      carouselMove(1);
    }
  });

  carouselStage.addEventListener('mouseenter', () => { carouselHover = true; });
  carouselStage.addEventListener('mouseleave', () => { carouselHover = false; });
  carouselStage.addEventListener('pointerdown', () => { carouselHover = true; });
  window.addEventListener('pointerup', () => { carouselHover = false; });
}

buildCarousel();

/* ===== НОВИНКИ И ХИТЫ ===== */
function renderCollection(container, filterFn) {
  if (!container) return;
  const list = products.filter(filterFn);

  container.innerHTML = list.map((p) => {
    const sleeveStyle = p.image && !isPlaceholder(p.image)
      ? `style="background-image: url('${p.image}')"`
      : '';
    const vinylLabel = isPlaceholder(p.image) ? p.artist.slice(0, 2).toUpperCase() : '';

    return `
      <div class="scene" data-index="${products.indexOf(p)}">
        <div class="scene__art">
          <div class="scene__sleeve" ${sleeveStyle}></div>
          <div class="scene__vinyl">
            <div class="scene__vinyl-label">${vinylLabel}</div>
          </div>
        </div>
        <div class="scene__info">
          <div class="scene__artist">${p.artist}</div>
          <div class="scene__title">${p.title}</div>
          <div class="scene__meta">${p.genre} · ${p.year}</div>
          <div class="scene__price">${formatPrice(p.price)}</div>
          <button class="scene__btn" data-index="${products.indexOf(p)}">В корзину</button>
        </div>
      </div>
    `;
  }).join('');

  const scenes = container.querySelectorAll('.scene');
  scenes.forEach((scene, i) => {
    setTimeout(() => scene.classList.add('is-visible'), 80 * i);
  });
}

const newShowcase = document.getElementById('newShowcase');
const hitShowcase = document.getElementById('hitShowcase');
if (newShowcase) renderCollection(newShowcase, p => p.badge === 'new');
if (hitShowcase) renderCollection(hitShowcase, p => p.badge === 'hit');

document.addEventListener('click', (e) => {
  const btn = e.target.closest('.scene__btn');
  if (btn) {
    e.stopPropagation();
    addToCart(Number(btn.dataset.index));
    return;
  }
  const scene = e.target.closest('.scene');
  if (scene) openModal(Number(scene.dataset.index));
});

/* ===== КАТАЛОГ ===== */
let currentFilter = 'all';
let searchQuery = '';
let currentSort = 'default';

function getFilteredList() {
  let list;
  if (currentFilter === 'all') list = [...products];
  else if (currentFilter === 'new' || currentFilter === 'hit') list = products.filter(p => p.badge === currentFilter);
  else list = products.filter(p => p.category === currentFilter);

  if (searchQuery.trim()) {
    const q = searchQuery.trim().toLowerCase();
    list = list.filter(p =>
      p.title.toLowerCase().includes(q) ||
      p.artist.toLowerCase().includes(q) ||
      (p.genre && p.genre.toLowerCase().includes(q))
    );
  }

  if (currentSort === 'price-asc') list.sort((a, b) => a.price - b.price);
  else if (currentSort === 'price-desc') list.sort((a, b) => b.price - a.price);
  else if (currentSort === 'year-desc') list.sort((a, b) => b.year - a.year);
  else if (currentSort === 'year-asc') list.sort((a, b) => a.year - b.year);
  else if (currentSort === 'title-asc') list.sort((a, b) => a.title.localeCompare(b.title, 'ru'));

  return list;
}

function renderGrid(list) {
  if (!grid) return;
  if (list.length === 0) {
    grid.innerHTML = '<p class="cart-empty">Ничего не найдено</p>';
    return;
  }

  grid.innerHTML = list.map((p) => {
    const badge = p.badge === 'new'
      ? '<span class="card__badge card__badge--new">NEW</span>'
      : p.badge === 'hit'
        ? '<span class="card__badge card__badge--hit">ХИТ</span>'
        : '';
    const cover = isPlaceholder(p.image)
      ? `<div class="card__placeholder">Фото скоро</div>`
      : `<img src="${p.image}" alt="${p.artist} — ${p.title}" loading="lazy">`;

    return `
      <article class="card" data-index="${products.indexOf(p)}">
        <div class="card__cover">
          ${badge}
          ${cover}
        </div>
        <div class="card__body">
          <span class="card__artist">${p.artist}</span>
          <h3 class="card__title">${p.title}</h3>
          <span class="card__meta">${p.genre} · ${p.year}</span>
          <div class="card__footer">
            <span class="card__price">${formatPrice(p.price)}</span>
            <button class="card__btn" data-index="${products.indexOf(p)}">В корзину</button>
          </div>
        </div>
      </article>
    `;
  }).join('');
}

function renderProducts() { renderGrid(getFilteredList()); }

document.getElementById('filters').addEventListener('click', (e) => {
  const btn = e.target.closest('.filter-btn');
  if (!btn) return;
  currentFilter = btn.dataset.filter;
  document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  renderProducts();
});

function showToast(message) {
  if (message) toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(window._toastTimer);
  window._toastTimer = setTimeout(() => toast.classList.remove('show'), 2000);
}

if (grid) {
  grid.addEventListener('click', (e) => {
    const btn = e.target.closest('.card__btn');
    if (btn) { e.stopPropagation(); addToCart(Number(btn.dataset.index)); return; }
    const card = e.target.closest('.card');
    if (card) openModal(Number(card.dataset.index));
  });
}

/* ===== Критерии каталога ===== */
const catalogDrawer = document.getElementById('catalogDrawer');
const catalogToggle = document.getElementById('catalogToggle');
if (catalogToggle && catalogDrawer) {
  catalogToggle.addEventListener('click', () => {
    catalogDrawer.classList.toggle('closed');
    catalogToggle.setAttribute('aria-expanded', String(!catalogDrawer.classList.contains('closed')));
  });
}

/* ===== Reveal ===== */
const revealEls = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) entry.target.classList.add('visible');
      else entry.target.classList.remove('visible');
    });
  }, { threshold: 0.2 });
  revealEls.forEach(el => revealObserver.observe(el));
} else {
  revealEls.forEach(el => el.classList.add('visible'));
}

/* ===== Модалка ===== */
const modal = document.getElementById('modal');
const modalOverlay = document.getElementById('modalOverlay');
const modalClose = document.getElementById('modalClose');
const modalCover = document.getElementById('modalCover');
const modalArtist = document.getElementById('modalArtist');
const modalTitle = document.getElementById('modalTitle');
const modalDesc = document.getElementById('modalDesc');
const modalTracks = document.getElementById('modalTracks');
const modalSpecs = document.getElementById('modalSpecs');
const modalPrice = document.getElementById('modalPrice');
const modalAdd = document.getElementById('modalAdd');
let modalProductIndex = null;

function openModal(index) {
  const p = products[index];
  if (!p) return;
  modalProductIndex = index;
  if (isPlaceholder(p.image)) {
    modalCover.style.backgroundImage = 'none';
    modalCover.style.background = 'linear-gradient(135deg, #2a241b 0%, #1a1610 100%)';
  } else {
    modalCover.style.background = '';
    modalCover.style.backgroundImage = `url('${p.image}')`;
  }
  modalArtist.textContent = p.artist;
  modalTitle.textContent = p.title;
  modalDesc.textContent = p.description || p.shortDesc || '';
  modalPrice.textContent = formatPrice(p.price);

  if (modalTracks) {
    if (Array.isArray(p.tracks) && p.tracks.length) {
      modalTracks.innerHTML = p.tracks.map((t, i) =>
        `<li><span class="num">${i + 1}.</span><span>${t}</span></li>`
      ).join('');
    } else modalTracks.innerHTML = '';
  }

  const specs = (p.specs || '').split(';').filter(s => s.trim());
  modalSpecs.innerHTML = specs.map(s => {
    const [key, ...rest] = s.split(':');
    return `<div><span>${key.trim()}</span><span>${rest.join(':').trim()}</span></div>`;
  }).join('');

  modal.classList.add('open');
}
function closeModal() { modal.classList.remove('open'); modalProductIndex = null; }
modalClose.addEventListener('click', closeModal);
modalOverlay.addEventListener('click', closeModal);
modalAdd.addEventListener('click', () => {
  if (modalProductIndex === null) return;
  addToCart(modalProductIndex);
  closeModal();
});

/* ===== Корзина ===== */
function saveCart() { try { localStorage.setItem('vinylCart', JSON.stringify(cartItems)); } catch (e) {} }
function loadCart() {
  try { const raw = localStorage.getItem('vinylCart'); if (raw) cartItems = JSON.parse(raw); }
  catch (e) { cartItems = []; }
}
function getCartCount() { return cartItems.reduce((s, i) => s + i.qty, 0); }
function getCartTotal() {
  return cartItems.reduce((s, i) => { const p = products[i.index]; return s + (p ? p.price * i.qty : 0); }, 0);
}
function updateCartBadge() { cartCount.textContent = getCartCount(); }
function addToCart(index) {
  const existing = cartItems.find(i => i.index === index);
  if (existing) existing.qty += 1;
  else cartItems.push({ index, qty: 1 });
  saveCart(); updateCartBadge(); renderCart(); showToast('Товар добавлен в корзину');
}
function changeQty(index, delta) {
  const item = cartItems.find(i => i.index === index);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) cartItems = cartItems.filter(i => i.index !== index);
  saveCart(); updateCartBadge(); renderCart();
}
function removeFromCart(index) {
  cartItems = cartItems.filter(i => i.index !== index);
  saveCart(); updateCartBadge(); renderCart();
}
function renderCart() {
  const container = document.getElementById('cartItems');
  const totalEl = document.getElementById('cartTotal');
  if (!container) return;
  if (cartItems.length === 0) {
    container.innerHTML = '<p class="cart-empty">Корзина пуста</p>';
    totalEl.textContent = '0 ₽';
    return;
  }
  container.innerHTML = cartItems.map(item => {
    const p = products[item.index];
    if (!p) return '';
    const cover = isPlaceholder(p.image)
      ? `<div class="cart-item__cover"></div>`
      : `<div class="cart-item__cover" style="background-image: url('${p.image}')"></div>`;
    return `
      <div class="cart-item">
        ${cover}
        <div class="cart-item__info">
          <div class="cart-item__title">${p.title}</div>
          <div class="cart-item__artist">${p.artist}</div>
          <div class="cart-item__price">${formatPrice(p.price)}</div>
          <div class="cart-item__controls">
            <button class="cart-item__qty-btn" data-action="minus" data-index="${item.index}">−</button>
            <span class="cart-item__qty">${item.qty}</span>
            <button class="cart-item__qty-btn" data-action="plus" data-index="${item.index}">+</button>
            <button class="cart-item__remove" data-action="remove" data-index="${item.index}">Удалить</button>
          </div>
        </div>
      </div>
    `;
  }).join('');
  totalEl.textContent = formatPrice(getCartTotal());
}

const cartPanel = document.getElementById('cartPanel');
const cartOverlay = document.getElementById('cartOverlay');
const cartClose = document.getElementById('cartClose');
const cartBtn = document.getElementById('cartBtn');
const cartCheckout = document.getElementById('cartCheckout');
const cartItemsEl = document.getElementById('cartItems');

function openCart() { cartPanel.classList.add('open'); renderCart(); }
function closeCart() { cartPanel.classList.remove('open'); }

if (cartBtn) cartBtn.addEventListener('click', openCart);
if (cartClose) cartClose.addEventListener('click', closeCart);
if (cartOverlay) cartOverlay.addEventListener('click', closeCart);

if (cartItemsEl) {
  cartItemsEl.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-action]');
    if (!btn) return;
    const index = Number(btn.dataset.index);
    const action = btn.dataset.action;
    if (action === 'plus') changeQty(index, 1);
    if (action === 'minus') changeQty(index, -1);
    if (action === 'remove') removeFromCart(index);
  });
}

if (cartCheckout) {
  cartCheckout.addEventListener('click', () => {
    if (cartItems.length === 0) { showToast('Корзина пуста'); return; }
    cartItems = []; saveCart(); updateCartBadge(); renderCart(); closeCart();
    showToast('Заказ оформлен! Спасибо');
    setTimeout(() => { toast.textContent = 'Товар добавлен в корзину'; }, 2500);
  });
}

loadCart();
updateCartBadge();
renderCart();

const searchInput = document.getElementById('searchInput');
const sortSelect = document.getElementById('sortSelect');
if (searchInput) searchInput.addEventListener('input', (e) => { searchQuery = e.target.value; renderProducts(); });
if (sortSelect) sortSelect.addEventListener('change', (e) => { currentSort = e.target.value; renderProducts(); });

/* ===== Бургер ===== */
const burgerBtn = document.getElementById('burgerBtn');
const mobileMenu = document.getElementById('mobileMenu');
const mobileMenuOverlay = document.getElementById('mobileMenuOverlay');
const mobileMenuClose = document.getElementById('mobileMenuClose');

function openMenu() { mobileMenu.classList.add('open'); }
function closeMenu() { mobileMenu.classList.remove('open'); }

if (burgerBtn) burgerBtn.addEventListener('click', openMenu);
if (mobileMenuClose) mobileMenuClose.addEventListener('click', closeMenu);
if (mobileMenuOverlay) mobileMenuOverlay.addEventListener('click', closeMenu);
document.querySelectorAll('[data-close-menu]').forEach(link => {
  link.addEventListener('click', closeMenu);
});

/* ===== Форма ===== */
const contactForm = document.getElementById('contactForm');
function setFieldError(input, message) {
  const field = input.closest('.form-field');
  const errorEl = field.querySelector('.form-error');
  if (message) { field.classList.add('invalid'); if (errorEl) errorEl.textContent = message; }
  else { field.classList.remove('invalid'); if (errorEl) errorEl.textContent = ''; }
}
function validateContactForm() {
  let valid = true;
  const name = document.getElementById('contactName');
  const email = document.getElementById('contactEmail');
  const message = document.getElementById('contactMessage');
  if (!name.value.trim()) { setFieldError(name, 'Введите имя'); valid = false; } else setFieldError(name, '');
  const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!email.value.trim()) { setFieldError(email, 'Введите email'); valid = false; }
  else if (!emailRe.test(email.value.trim())) { setFieldError(email, 'Некорректный email'); valid = false; }
  else setFieldError(email, '');
  if (!message.value.trim()) { setFieldError(message, 'Напишите сообщение'); valid = false; } else setFieldError(message, '');
  return valid;
}
if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!validateContactForm()) return;
    showToast('Спасибо! Сообщение отправлено');
    contactForm.reset();
    document.querySelectorAll('.form-field').forEach(f => f.classList.remove('invalid'));
    document.querySelectorAll('.form-error').forEach(el => el.textContent = '');
    setTimeout(() => { toast.textContent = 'Товар добавлен в корзину'; }, 2500);
  });
  contactForm.addEventListener('input', (e) => {
    const input = e.target;
    if (input.matches('input, textarea')) setFieldError(input, '');
  });
}

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') { closeModal(); closeCart(); closeMenu(); }
});

renderProducts();