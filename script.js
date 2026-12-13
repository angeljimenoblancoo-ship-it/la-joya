/* ==========================================================================
   La Joya — Interactive Visual Menu, Dish Detail Modal, Embers & Motion
   ========================================================================== */

let WHATSAPP_NUMBER = '51973765212';

const CATEGORY_META = {
  cilindro: {
    kicker: 'EL CLÁSICO DE LA CASA',
    title: 'Al cilindro',
    copy: 'Cocción lenta a pura brasa con papas salteadas, nabo encurtido y crema de ají.'
  },
  criollos: {
    kicker: 'RECETAS PARA COMPARTIR',
    title: 'Platos criollos',
    copy: 'Tradición chinchana hecha con tiempo: carapulcra, sopa seca, arroz con pato y ronda criolla.'
  },
  guarniciones: {
    kicker: 'PARA COMPARTIR EN LA MESA',
    title: 'Guarniciones',
    copy: 'Acompañamientos recién preparados para complementar tu plato al cilindro o criollo.'
  },
  bebidas: {
    kicker: 'REFRESCOS DE LA CASA',
    title: 'Bebidas',
    copy: 'Chicha morada, maracuyá natural, gaseosas bien heladas, café e infusiones.'
  },
  licores: {
    kicker: 'BODEGA & BRINDIS',
    title: 'Licores',
    copy: 'Vinos seleccionados de la región y cervezas artesanales para celebrar en la mesa.'
  },
  todos: {
    kicker: 'CARTA COMPLETA · 31 OPCIONES',
    title: 'Toda nuestra carta',
    copy: 'Explora todas las categorías de La Joya en un solo lugar.'
  }
};

let MENU_ITEMS = [
  /* ---------- AL CILINDRO ---------- */
  {
    id: 'chancho-cilindro',
    category: 'cilindro',
    name: 'Chancho al cilindro',
    featured: true,
    badge: 'Favorito',
    description: 'Al fuego lento, servido con papas salteadas y sus acompañamientos.',
    image: 'assets/plato-chancho-cilindro.jpg',
    optionLabel: 'Elige el tamaño',
    defaultOption: 1,
    options: [
      {
        label: 'Personal',
        shortLabel: 'Personal',
        price: 38,
        includes: ['¼ de chancho al cilindro', 'Papas salteadas', 'Nabo encurtido', 'Crema de ají']
      },
      {
        label: 'Familiar · 1 kg',
        shortLabel: 'Familiar',
        price: 150,
        includes: ['1 kg de chancho al cilindro', 'Papas salteadas', 'Nabo encurtido', '1 L de chicha morada']
      }
    ],
    extras: ['Yuca', 'Ensalada', 'Camote']
  },
  {
    id: 'pollo-cilindro',
    category: 'cilindro',
    name: 'Pollo al cilindro',
    featured: true,
    badge: 'Para compartir',
    description: 'Jugoso pollo ahumado al cilindro. Elige porción personal o entero para la mesa.',
    image: 'assets/plato-pollo-cilindro.jpg',
    optionLabel: 'Elige el tamaño',
    defaultOption: 1,
    options: [
      {
        label: 'Personal · ¼',
        shortLabel: 'Personal',
        price: 24,
        includes: ['¼ de pollo al cilindro', 'Papas salteadas', 'Nabo encurtido', 'Crema de ají']
      },
      {
        label: 'Familiar · entero',
        shortLabel: 'Familiar',
        price: 96,
        includes: ['Pollo entero al cilindro', 'Papas salteadas', 'Nabo encurtido', '1 L de chicha morada']
      }
    ],
    extras: ['Yuca', 'Ensalada', 'Camote']
  },
  {
    id: 'mixto-cilindro',
    category: 'cilindro',
    name: 'Mixto al cilindro',
    price: 43,
    description: 'Lo mejor de ambos cortes a la brasa en una sola tabla para disfrutar.',
    includes: ['¼ de pollo', '⅛ de chancho', 'Papas salteadas', 'Nabo encurtido', 'Crema de ají'],
    image: 'assets/plato-mixto-cilindro.jpg'
  },
  {
    id: 'mixto-pollo-caja-china',
    category: 'cilindro',
    name: 'Mixto pollo al cilindro con caja china',
    price: 45,
    description: 'Pollo ahumado al cilindro combinado con chancho crocante a la caja china.',
    includes: ['¼ de pollo', '⅛ de chancho caja china', 'Papas salteadas', 'Nabo o zarza criolla', 'Crema de ají'],
    image: 'assets/plato-mixto-cilindro.jpg'
  },
  {
    id: 'mixto-chancho',
    category: 'cilindro',
    name: 'Mixto de chancho',
    price: 48,
    description: 'Doble experiencia porcina: ahumado al cilindro y crocante a la caja china.',
    includes: ['160 g chancho al cilindro', '160 g chancho caja china', 'Papas salteadas', 'Nabo encurtido', 'Crema de ají'],
    image: 'assets/plato-chancho-cilindro.jpg'
  },
  {
    id: 'chancho-caja-china',
    category: 'cilindro',
    name: 'Chancho a la caja china',
    tag: 'Personal',
    badge: 'Crocante',
    price: 38,
    description: 'Corte tierno con piel dorada y ultra crocante al estilo tradicional.',
    includes: ['¼ de chancho caja china', 'Papas salteadas', 'Choclo tierno', 'Zarza criolla'],
    image: 'assets/plato-caja-china.jpg'
  },
  {
    id: 'pollo-plancha',
    category: 'cilindro',
    name: 'Pollo a la plancha',
    price: 32,
    description: 'Pechuga jugosa a la plancha, una alternativa ligera y sabrosa.',
    includes: ['Papas fritas o sancochadas', 'Ensalada fresca'],
    image: 'assets/pollo-plancha.jpg'
  },
  {
    id: 'arroz-chaufa-chancho',
    category: 'cilindro',
    name: 'Arroz chaufa con chancho al cilindro',
    badge: 'Wok & Brasa',
    price: 22,
    description: 'Arroz salteado al wok coronado con trozos jugosos de chancho al cilindro.',
    includes: ['Arroz chaufa al wok', 'Trozos de chancho al cilindro', 'Crema de ají'],
    image: 'assets/plato-chaufa-cilindro.jpg'
  },

  /* ---------- PLATOS CRIOLLOS ---------- */
  {
    id: 'ronda-criolla',
    category: 'criollos',
    name: 'Ronda criolla',
    featured: true,
    badge: 'Especial',
    price: 48,
    description: 'El festín chinchano más completo de la casa, ideal para probar de todo.',
    includes: ['Carapulcra con sopa seca', 'Arroz verde', 'Papa a la huancaína', 'Chancho a la caja china'],
    image: 'assets/plato-ronda-criolla.jpg'
  },
  {
    id: 'mixto-criollo',
    category: 'criollos',
    name: 'Mixto criollo',
    featured: true,
    badge: 'Clásico',
    price: 45,
    description: 'Combinación tradicional chinchana servida generosamente.',
    includes: ['Arroz verde', 'Sopa seca', 'Carapulcra', 'Chancho a la caja china'],
    image: 'assets/comida-chinchana.jpg'
  },
  {
    id: 'carapulcra-sopa-seca',
    category: 'criollos',
    name: 'Carapulcra con sopa seca',
    badge: 'Chincha',
    description: 'El emblemático manchapecho chinchano. Escoge cómo disfrutarlo.',
    image: 'assets/plato-carapulcra-sopa.jpg',
    optionLabel: 'Elige tu opción',
    defaultOption: 2,
    options: [
      { label: 'Porción sola', shortLabel: 'Sola', price: 22, includes: ['Carapulcra chinchana', 'Sopa seca con albahaca'] },
      { label: 'Con presa de pollo', shortLabel: '+ Pollo', price: 28, includes: ['Carapulcra chinchana', 'Sopa seca', 'Presa de pollo'] },
      { label: 'Con presa de chancho', shortLabel: '+ Chancho', price: 32, includes: ['Carapulcra chinchana', 'Sopa seca', 'Chancho crocante'] }
    ]
  },
  {
    id: 'arroz-con-pato',
    category: 'criollos',
    name: 'Arroz con pato',
    price: 45,
    description: 'Arroz verde aromático al culantro con pato tierno, al estilo de la casa.',
    includes: ['Arroz verde norteño', 'Presa de pato', 'Zarza criolla'],
    image: 'assets/plato-arroz-pato.jpg'
  },
  {
    id: 'frejoles-con-seco',
    category: 'criollos',
    name: 'Frejoles con seco',
    price: 32,
    description: 'Cremoso guiso de frejoles canario acompañado de seco casero y arroz blanco.',
    includes: ['Frejoles canario', 'Seco casero', 'Arroz blanco'],
    image: 'assets/plato-frejoles-seco.jpg'
  },
  {
    id: 'carapulcra',
    category: 'criollos',
    name: 'Carapulcra',
    description: 'Receta tradicional chinchana a fuego lento. Elige porción sola o con presa.',
    image: 'assets/guiso.jpg',
    optionLabel: 'Elige tu opción',
    defaultOption: 0,
    options: [
      { label: 'Porción sola', shortLabel: 'Sola', price: 17, includes: ['Porción de carapulcra chinchana'] },
      { label: 'Con pollo', shortLabel: '+ Pollo', price: 22, includes: ['Carapulcra chinchana', 'Presa de pollo'] },
      { label: 'Con chancho', shortLabel: '+ Chancho', price: 27, includes: ['Carapulcra chinchana', 'Presa de chancho'] }
    ]
  },
  {
    id: 'sopa-seca',
    category: 'criollos',
    name: 'Sopa seca',
    description: 'Aromática sopa seca de la casa con achiote y albahaca. Elige sola o con presa.',
    image: 'assets/pasta-guiso.jpg',
    optionLabel: 'Elige tu opción',
    defaultOption: 0,
    options: [
      { label: 'Porción sola', shortLabel: 'Sola', price: 12, includes: ['Porción de sopa seca'] },
      { label: 'Con pollo', shortLabel: '+ Pollo', price: 20, includes: ['Sopa seca', 'Presa de pollo'] },
      { label: 'Con chancho', shortLabel: '+ Chancho', price: 27, includes: ['Sopa seca', 'Presa de chancho'] }
    ]
  },

  /* ---------- GUARNICIONES ---------- */
  {
    id: 'porcion-arroz',
    category: 'guarniciones',
    name: 'Porción de arroz',
    price: 5,
    description: 'Arroz blanco graneado recién hecho.',
    image: 'assets/arroz-guarnicion.jpg'
  },
  {
    id: 'porcion-papas',
    category: 'guarniciones',
    name: 'Porción de papas salteadas',
    price: 12,
    description: 'Papas doradas y sazonadas al estilo de la casa.',
    image: 'assets/papas.jpg'
  },
  {
    id: 'porcion-yucas-ocopa',
    category: 'guarniciones',
    name: 'Porción de yucas fritas con ocopa',
    price: 12,
    description: 'Yucas crocantes servidas con cremosa salsa de ocopa.',
    image: 'assets/yuca-ocopa.jpg'
  },
  {
    id: 'porcion-tequenos',
    category: 'guarniciones',
    name: 'Porción de tequeños con queso',
    price: 20,
    description: 'Crujientes tequeños rellenos de queso para picar al centro de la mesa.',
    image: 'assets/tequenos.jpg'
  },

  /* ---------- BEBIDAS ---------- */
  {
    id: 'chicha-morada',
    category: 'bebidas',
    name: 'Chicha morada',
    badge: 'De la casa',
    description: 'Refresco tradicional de maíz morado, canela, clavo y limón.',
    image: 'assets/chicha-morada.jpg',
    optionLabel: 'Presentación',
    defaultOption: 0,
    options: [
      { label: 'Precio de carta', shortLabel: 'Carta', price: 15 },
      { label: 'Vaso', shortLabel: 'Vaso', price: null, consult: true },
      { label: 'Jarra 1 L', shortLabel: 'Jarra 1 L', price: null, consult: true }
    ]
  },
  {
    id: 'maracuya',
    category: 'bebidas',
    name: 'Maracuyá',
    badge: 'Natural',
    description: 'Refresco natural de maracuyá bien frío.',
    image: 'assets/jugo-maracuya-referencia.png',
    optionLabel: 'Presentación',
    defaultOption: 0,
    options: [
      { label: 'Precio de carta', shortLabel: 'Carta', price: 15 },
      { label: 'Vaso', shortLabel: 'Vaso', price: null, consult: true },
      { label: 'Jarra 1 L', shortLabel: 'Jarra 1 L', price: null, consult: true }
    ]
  },
  {
    id: 'agua-san-mateo',
    category: 'bebidas',
    name: 'Agua San Mateo',
    tag: '½ L',
    price: 3,
    description: 'Agua mineral de manantial.',
    image: 'assets/agua-san-mateo.png'
  },
  {
    id: 'gaseosas',
    category: 'bebidas',
    name: 'Gaseosas',
    description: 'Elige tu marca favorita y el tamaño ideal para tu mesa.',
    image: 'assets/bebida-inca-kola.jpg',
    brands: ['Inca Kola', 'Coca-Cola'],
    brandImages: ['assets/bebida-inca-kola.jpg', 'assets/bebida-coca-cola.jpg'],
    defaultBrand: 0,
    optionLabel: 'Tamaño',
    defaultOption: 0,
    options: [
      { label: '500 ml', shortLabel: '500 ml', price: 4 },
      { label: '1.5 L', shortLabel: '1.5 L', price: 10 },
      { label: '2.25 L', shortLabel: '2.25 L', price: 13 },
      { label: '3 L', shortLabel: '3 L', price: 15 }
    ]
  },
  {
    id: 'infusiones',
    category: 'bebidas',
    name: 'Infusiones',
    price: 3,
    description: 'Variedad de tés e infusiones calientes.',
    image: 'assets/bebida-infusiones.jpg'
  },
  {
    id: 'cafe',
    category: 'bebidas',
    name: 'Café',
    price: 5,
    description: 'Café pasado recién servido.',
    image: 'assets/cafe.jpg'
  },

  /* ---------- LICORES ---------- */
  {
    id: 'vino-tacama',
    category: 'licores',
    name: 'Vino Tacama',
    price: 40,
    description: 'Botella de vino peruano Tacama.',
    image: 'assets/licor-vino-tacama.jpg'
  },
  {
    id: 'vino-tabernero',
    category: 'licores',
    name: 'Vino Tabernero',
    badge: 'Chincha',
    description: 'Clásico vino de la tierra chinchana. Escoge tu variedad preferida.',
    image: 'assets/licor-vino-tabernero.jpg',
    optionLabel: 'Variedad',
    defaultOption: 0,
    options: [
      { label: 'Gran Tinto', shortLabel: 'Gran Tinto', price: 25 },
      { label: 'Gran Rosé', shortLabel: 'Gran Rosé', price: 25 },
      { label: 'Borgoña', shortLabel: 'Borgoña', price: 25 }
    ]
  },
  {
    id: 'vino-montesierpe',
    category: 'licores',
    name: 'Vino Montesierpe Malbec',
    price: 25,
    description: 'Botella de vino tinto Malbec.',
    image: 'assets/licor-montesierpe-malbec.jpg'
  },
  {
    id: 'vino-vina-vieja',
    category: 'licores',
    name: 'Vino Viña Vieja Chenin Blanco',
    price: 25,
    description: 'Botella de vino blanco Chenin.',
    image: 'assets/licor-vina-vieja-blanco.jpg'
  },
  {
    id: 'vino-vittoria',
    category: 'licores',
    name: 'Vino Vittoria',
    description: 'Reserva seleccionada. Elige tu cepa.',
    image: 'assets/licor-vino-vittoria.jpg',
    optionLabel: 'Variedad',
    defaultOption: 0,
    options: [
      { label: 'Cabernet Sauvignon', shortLabel: 'Cabernet Sauvignon', price: 40 },
      { label: 'Malbec', shortLabel: 'Malbec', price: 40 },
      { label: 'Blend Semi Seco', shortLabel: 'Blend Semi Seco', price: 40 }
    ]
  },
  {
    id: 'cerveza-negra-trigo',
    category: 'licores',
    name: 'Cerveza Negra y Trigo',
    tag: '310 ml',
    price: 8,
    description: 'Cerveza bien helada en presentación de 310 ml.',
    image: 'assets/licor-cerveza-negra-trigo.jpg'
  }
];

/* ==========================================================================
   Application State
   ========================================================================== */
const state = {
  activeCategory: 'cilindro',
  searchQuery: '',
  selections: {},
  modalDishId: null
};

const getSelection = (item) => {
  if (!state.selections[item.id]) {
    state.selections[item.id] = {
      optionIndex: item.defaultOption ?? 0,
      brandIndex: item.defaultBrand ?? 0,
      extras: new Set()
    };
  }
  return state.selections[item.id];
};

const resolveItemConfig = (item) => {
  const sel = getSelection(item);
  const opt = item.options ? item.options[sel.optionIndex] : null;
  const brand = item.brands ? item.brands[sel.brandIndex] : null;
  const extras = [...sel.extras];

  const price = opt ? opt.price : item.price;
  const consult = Boolean(opt?.consult);
  const priceText = consult ? 'Consultar' : `S/ ${price}`;

  const displayTitle = brand ? `${item.name} · ${brand}` : item.name;
  const metaParts = [];
  if (opt) metaParts.push(opt.label);
  if (extras.length) metaParts.push(`Extras: ${extras.join(', ')} (consultar precio)`);

  const includes = opt?.includes || item.includes || [];

  const whatsappText = (() => {
    const parts = [`Hola La Joya, quiero pedir ${displayTitle}`];
    if (opt) parts.push(`(${opt.label})`);
    if (extras.length) parts.push(`con extras: ${extras.join(', ')} (consultar precio)`);
    parts.push(consult ? 'y consultar el precio' : `— ${priceText}`);
    return parts.join(' ');
  })();

  const key = `${item.id}|${brand || ''}|${opt ? opt.label : ''}|${extras.slice().sort().join(',')}`;
  const image = (item.brandImages && item.brandImages[sel.brandIndex]) || item.image;

  return {
    key,
    displayTitle,
    meta: metaParts.join(' · '),
    includes,
    image,
    price,
    consult,
    priceText,
    extras,
    whatsappUrl: `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(whatsappText)}`
  };
};

/* ==========================================================================
   DOM References
   ========================================================================== */
const menuGrid = document.getElementById('menu-grid');
const menuEmpty = document.getElementById('menu-empty');
const emptyQuery = document.getElementById('empty-query');
const searchInput = document.getElementById('menu-search');
const searchClear = document.getElementById('search-clear');
const resetSearchBtn = document.getElementById('reset-search-btn');
const categoryPillsWrap = document.getElementById('category-pills');
const catPillIndicator = document.getElementById('cat-pill-indicator');
const catPills = [...document.querySelectorAll('.cat-pill')];
const bannerKicker = document.getElementById('banner-kicker');
const bannerTitle = document.getElementById('banner-title');
const bannerCopy = document.getElementById('banner-copy');

// Dish Detail Modal
const dishModal = document.getElementById('dish-modal');
const dmClose = document.getElementById('dm-close');
const dmImg = document.getElementById('dm-img');
const dmCatPill = document.getElementById('dm-cat-pill');
const dmEyebrow = document.getElementById('dm-eyebrow');
const dmTitle = document.getElementById('dm-title');
const dmPrice = document.getElementById('dm-price');
const dmDesc = document.getElementById('dm-desc');
const dmIncludes = document.getElementById('dm-includes');
const dmIncludesList = document.getElementById('dm-includes-list');
const dmControls = document.getElementById('dm-controls');
const dmWaBtn = document.getElementById('dm-wa-btn');
const dmPrev = document.getElementById('dm-prev');
const dmNext = document.getElementById('dm-next');

// Lightbox
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const lightboxCaption = document.getElementById('lightbox-caption');
const lightboxClose = document.getElementById('lightbox-close');

/* ==========================================================================
   1. Ultra-Light Sprite Ember Canvas (Hero — 60fps friendly, pauses offscreen)
   ========================================================================== */
const initEmbers = () => {
  const canvas = document.getElementById('ember-canvas');
  if (!canvas || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const ctx = canvas.getContext('2d', { alpha: true });
  let width = 0;
  let height = 0;
  let embers = [];
  let inView = true;
  let rafId = null;
  let lastFrame = 0;

  // Pre-render two tiny 24x24 glow sprites once (avoids per-frame gradient allocation)
  const makeSprite = (inner, mid) => {
    const off = document.createElement('canvas');
    off.width = off.height = 24;
    const octx = off.getContext('2d');
    const g = octx.createRadialGradient(12, 12, 0, 12, 12, 12);
    g.addColorStop(0, inner);
    g.addColorStop(0.45, mid);
    g.addColorStop(1, 'rgba(0,0,0,0)');
    octx.fillStyle = g;
    octx.fillRect(0, 0, 24, 24);
    return off;
  };
  const sprites = [
    makeSprite('rgba(255, 224, 148, 0.95)', 'rgba(226, 167, 76, 0.42)'),
    makeSprite('rgba(255, 176, 118, 0.92)', 'rgba(212, 77, 40, 0.42)')
  ];

  const spawnEmber = (randomY = false) => ({
    x: Math.random() * width,
    y: randomY ? Math.random() * height : height + Math.random() * 24,
    size: 8 + Math.random() * 14,
    vy: 0.4 + Math.random() * 0.7,
    vx: (Math.random() - 0.5) * 0.3,
    phase: Math.random() * Math.PI * 2,
    alpha: 0.35 + Math.random() * 0.5,
    sprite: sprites[Math.random() > 0.35 ? 0 : 1]
  });

  const resize = () => {
    const rect = canvas.parentElement.getBoundingClientRect();
    width = canvas.width = Math.max(Math.round(rect.width), 320);
    height = canvas.height = Math.max(Math.round(rect.height), 420);
    const count = Math.min(Math.max(Math.floor(width / 75), 10), 18);
    embers = Array.from({ length: count }, () => spawnEmber(true));
  };

  const draw = (time) => {
    rafId = null;
    if (!inView || document.hidden) return;
    rafId = window.requestAnimationFrame(draw);

    // Cap to ~30fps for silky embers at minimal CPU/GPU usage
    if (time - lastFrame < 32) return;
    lastFrame = time;

    ctx.clearRect(0, 0, width, height);
    for (let i = 0; i < embers.length; i += 1) {
      const e = embers[i];
      e.y -= e.vy;
      e.x += e.vx + Math.sin(time * 0.001 + e.phase) * 0.22;

      if (e.y < -20) {
        embers[i] = spawnEmber(false);
        continue;
      }

      const fade = Math.min(1, e.y / 140) * Math.min(1, (height - e.y) / 80);
      ctx.globalAlpha = Math.max(0, e.alpha * fade);
      ctx.drawImage(e.sprite, e.x - e.size / 2, e.y - e.size / 2, e.size, e.size);
    }
    ctx.globalAlpha = 1;
  };

  const start = () => {
    if (!rafId && inView && !document.hidden) rafId = window.requestAnimationFrame(draw);
  };

  resize();
  window.addEventListener('resize', resize, { passive: true });
  document.addEventListener('visibilitychange', start);

  const heroObs = new IntersectionObserver((entries) => {
    inView = entries[0].isIntersecting;
    if (inView) start();
  });
  heroObs.observe(canvas.parentElement);
};

/* ==========================================================================
   2. Hero Interactive Featured Dish Carousel
   ========================================================================== */
const HERO_FEATURED_IDS = [
  { id: 'chancho-cilindro', badge: 'FAVORITO DE LA CASA', meta: 'Personal S/ 38 · Familiar S/ 150' },
  { id: 'ronda-criolla', badge: 'FESTÍN CHINCHANO', meta: '5 sabores criollos · S/ 48' },
  { id: 'chancho-caja-china', badge: 'PIEL ULTRA CROCANTE', meta: 'Con choclo y zarza · S/ 38' },
  { id: 'pollo-cilindro', badge: 'AHUMADO AL CILINDRO', meta: 'Personal S/ 24 · Entero S/ 96' }
];

const initHeroSpotlight = () => {
  const card = document.getElementById('hero-spotlight-card');
  const openBtn = document.getElementById('hs-open-btn');
  const img = document.getElementById('hs-img');
  const badge = document.getElementById('hs-badge');
  const title = document.getElementById('hs-title');
  const meta = document.getElementById('hs-meta');
  const dotsWrap = document.getElementById('hs-dots');
  const progressBar = document.getElementById('hs-progress-bar');

  let currentIndex = 0;
  let timer = null;

  dotsWrap.innerHTML = HERO_FEATURED_IDS.map(
    (entry, idx) =>
      `<button type="button" class="hs-dot${idx === 0 ? ' is-active' : ''}" data-hs-idx="${idx}" aria-label="Mostrar plato destacado ${idx + 1}"></button>`
  ).join('');

  const showSlide = (idx) => {
    currentIndex = (idx + HERO_FEATURED_IDS.length) % HERO_FEATURED_IDS.length;
    const entry = HERO_FEATURED_IDS[currentIndex];
    const dish = MENU_ITEMS.find((m) => m.id === entry.id);
    if (!dish) return;

    img.style.opacity = '0.35';
    window.setTimeout(() => {
      img.src = dish.image;
      img.alt = dish.name;
      img.style.opacity = '1';
    }, 110);

    badge.textContent = entry.badge;
    title.textContent = dish.name;
    meta.textContent = entry.meta;

    dotsWrap.querySelectorAll('.hs-dot').forEach((d, i) => {
      d.classList.toggle('is-active', i === currentIndex);
    });

    // Restart progress bar animation cleanly
    progressBar.style.animation = 'none';
    void progressBar.offsetWidth;
    progressBar.style.animation = '';
  };

  const startAuto = () => {
    window.clearInterval(timer);
    timer = window.setInterval(() => showSlide(currentIndex + 1), 4500);
  };

  dotsWrap.addEventListener('click', (event) => {
    const dot = event.target.closest('.hs-dot');
    if (!dot) return;
    showSlide(Number(dot.dataset.hsIdx));
    startAuto();
  });

  openBtn.addEventListener('click', () => {
    openDishModal(HERO_FEATURED_IDS[currentIndex].id);
  });

  card.addEventListener('mouseenter', () => window.clearInterval(timer));
  card.addEventListener('mouseleave', startAuto);

  startAuto();
};

/* ==========================================================================
   3. Sliding Category Indicator & Menu Rendering
   ========================================================================== */
const moveCategoryIndicator = () => {
  const active = categoryPillsWrap.querySelector('.cat-pill.is-active');
  if (!active || !catPillIndicator) return;
  catPillIndicator.style.width = `${active.offsetWidth}px`;
  catPillIndicator.style.transform = `translateX(${active.offsetLeft}px)`;
};

const normalize = (str) =>
  str
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');

const renderOptionControlsHTML = (item) => {
  const sel = getSelection(item);
  const brandControls = item.brands
    ? `
      <div class="control-group">
        <span class="control-label">Marca</span>
        <div class="chip-row" role="group" aria-label="Elige marca de ${item.name}">
          ${item.brands
            .map(
              (b, idx) =>
                `<button type="button" class="option-chip${sel.brandIndex === idx ? ' is-selected' : ''}" data-action="brand" data-index="${idx}" aria-pressed="${sel.brandIndex === idx}">${b}</button>`
            )
            .join('')}
        </div>
      </div>`
    : '';

  const optionControls = item.options
    ? `
      <div class="control-group">
        <span class="control-label">${item.optionLabel || 'Opciones'}</span>
        <div class="chip-row" role="group" aria-label="${item.optionLabel || 'Opciones'} para ${item.name}">
          ${item.options
            .map((opt, idx) => {
              const priceChip = opt.consult ? 'Consultar' : `S/ ${opt.price}`;
              return `<button type="button" class="option-chip${sel.optionIndex === idx ? ' is-selected' : ''}" data-action="option" data-index="${idx}" aria-pressed="${sel.optionIndex === idx}">${opt.shortLabel} <b>${priceChip}</b></button>`;
            })
            .join('')}
        </div>
      </div>`
    : '';

  const extraControls = item.extras
    ? `
      <div class="control-group">
        <span class="control-label">Para acompañar (consultar precio)</span>
        <div class="chip-row" role="group" aria-label="Extras opcionales para ${item.name}">
          ${item.extras
            .map((ext) => {
              const active = sel.extras.has(ext);
              return `<button type="button" class="option-chip is-extra${active ? ' is-selected' : ''}" data-action="extra" data-extra="${ext}" aria-pressed="${active}">+ ${ext}</button>`;
            })
            .join('')}
        </div>
      </div>`
    : '';

  return `${brandControls}${optionControls}${extraControls}`;
};

const buildDishCard = (item, index = 0) => {
  const cfg = resolveItemConfig(item);
  const card = document.createElement('article');
  card.className = `dish-card${item.featured ? ' is-featured' : ''}`;
  card.dataset.dishId = item.id;
  card.setAttribute('data-spotlight', '');
  card.style.setProperty('--card-i', String(Math.min(index, 8)));

  const controlsHTML = renderOptionControlsHTML(item);
  const includesHTML = cfg.includes.length
    ? `<div class="dish-includes-pills">${cfg.includes.map((inc) => `<span class="include-pill">${inc}</span>`).join('')}</div>`
    : '';

  const isDrink = item.category === 'bebidas' || item.category === 'licores';
  const isSoldOut = item.available === false;
  const inspectBadge = isDrink ? 'Ver bebida ↗' : 'Ver plato ↗';
  const inspectCta = isDrink ? 'Ver detalle' : 'Ver detalle del plato';
  if (isSoldOut) card.classList.add('is-sold-out');
  const badgeHtml = isSoldOut
    ? `<span class="dish-badge is-sold-out">Agotado hoy</span>`
    : item.badge
      ? `<span class="dish-badge">${item.badge}</span>`
      : '';

  card.innerHTML = `
    <button type="button" class="dish-photo-btn" data-action="inspect" aria-label="Ver detalle y foto grande de ${cfg.displayTitle}">
      <img src="${cfg.image}" alt="${cfg.displayTitle}" loading="lazy" decoding="async" />
      <span class="dish-photo-gradient" aria-hidden="true"></span>
      <span class="dish-photo-top-bar">
        ${badgeHtml}
        <span class="dish-inspect-pill">${inspectBadge}</span>
      </span>
      <strong class="dish-price-float${cfg.consult ? ' is-consult' : ''}">${cfg.priceText}</strong>
    </button>

    <div class="dish-body">
      <button type="button" class="dish-name-btn" data-action="inspect">
        <h4 class="dish-name">${cfg.displayTitle}${item.tag ? `<span class="dish-tag">${item.tag}</span>` : ''}</h4>
      </button>
      <p class="dish-desc">${item.description}</p>
      ${includesHTML}
    </div>

    ${controlsHTML ? `<div class="dish-controls">${controlsHTML}</div>` : ''}

    <div class="dish-card-footer">
      <button type="button" class="btn-inspect-dish" data-action="inspect">
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/><path d="M11 8v6"/><path d="M8 11h6"/></svg>
        <span>${inspectCta}</span>
      </button>
      <a class="btn-direct-wa" href="${cfg.whatsappUrl}" target="_blank" rel="noreferrer" aria-label="Consultar o pedir ${cfg.displayTitle} por WhatsApp">
        <span>WhatsApp</span>
        <span aria-hidden="true">↗</span>
      </a>
    </div>
  `;

  return card;
};

const refreshSingleCard = (dishId) => {
  const existing = menuGrid.querySelector(`.dish-card[data-dish-id="${dishId}"]`);
  const item = MENU_ITEMS.find((entry) => entry.id === dishId);
  if (!existing || !item) return;
  const fresh = buildDishCard(item, 0);
  fresh.style.animation = 'none';
  existing.replaceWith(fresh);
};

const renderMenu = () => {
  const query = normalize(state.searchQuery.trim());
  const isSearching = query.length > 0;

  const filtered = MENU_ITEMS.filter((item) => {
    const matchesCat = isSearching || state.activeCategory === 'todos' || item.category === state.activeCategory;
    if (!matchesCat) return false;
    if (!isSearching) return true;

    const haystack = normalize(
      [
        item.name,
        item.description,
        item.tag || '',
        ...(item.includes || []),
        ...(item.brands || []),
        ...(item.options ? item.options.map((o) => `${o.label} ${(o.includes || []).join(' ')}`) : [])
      ].join(' ')
    );
    return haystack.includes(query);
  });

  if (isSearching) {
    bannerKicker.textContent = 'RESULTADOS DE BÚSQUEDA';
    bannerTitle.textContent = `${filtered.length} ${filtered.length === 1 ? 'resultado' : 'resultados'}`;
    bannerCopy.textContent = `Mostrando coincidencias en toda la carta para "${state.searchQuery.trim()}".`;
  } else {
    const meta = CATEGORY_META[state.activeCategory] || CATEGORY_META.cilindro;
    bannerKicker.textContent = meta.kicker;
    bannerTitle.textContent = meta.title;
    bannerCopy.textContent = meta.copy;
  }

  menuGrid.innerHTML = '';

  if (filtered.length === 0) {
    menuEmpty.hidden = false;
    emptyQuery.textContent = state.searchQuery.trim();
    return;
  }

  menuEmpty.hidden = true;

  const showDividers = isSearching || state.activeCategory === 'todos';
  let lastCategory = null;
  const fragment = document.createDocumentFragment();

  filtered.forEach((item, idx) => {
    if (showDividers && item.category !== lastCategory) {
      lastCategory = item.category;
      const divider = document.createElement('div');
      divider.className = 'menu-group-divider';
      divider.innerHTML = `<h4>${CATEGORY_META[item.category].title}</h4>`;
      fragment.appendChild(divider);
    }
    fragment.appendChild(buildDishCard(item, idx));
  });

  menuGrid.appendChild(fragment);
};

/* Event delegation for menu cards */
menuGrid.addEventListener('click', (event) => {
  const btn = event.target.closest('[data-action]');
  if (!btn) return;
  const card = btn.closest('.dish-card');
  if (!card) return;
  const item = MENU_ITEMS.find((entry) => entry.id === card.dataset.dishId);
  if (!item) return;

  const action = btn.dataset.action;
  const sel = getSelection(item);

  if (action === 'option') {
    sel.optionIndex = Number(btn.dataset.index);
    refreshSingleCard(item.id);
  } else if (action === 'brand') {
    sel.brandIndex = Number(btn.dataset.index);
    refreshSingleCard(item.id);
  } else if (action === 'extra') {
    const ext = btn.dataset.extra;
    if (sel.extras.has(ext)) sel.extras.delete(ext);
    else sel.extras.add(ext);
    refreshSingleCard(item.id);
  } else if (action === 'inspect') {
    openDishModal(item.id);
  }
});

/* Category Tabs */
catPills.forEach((pill) => {
  pill.addEventListener('click', () => {
    state.activeCategory = pill.dataset.category;
    if (state.searchQuery) {
      state.searchQuery = '';
      searchInput.value = '';
      searchClear.hidden = true;
    }
    catPills.forEach((p) => {
      const active = p === pill;
      p.classList.toggle('is-active', active);
      p.setAttribute('aria-selected', String(active));
    });
    moveCategoryIndicator();
    renderMenu();
  });
});

window.addEventListener('resize', moveCategoryIndicator, { passive: true });

/* Search */
searchInput.addEventListener('input', (event) => {
  state.searchQuery = event.target.value;
  searchClear.hidden = state.searchQuery.length === 0;
  renderMenu();
});

const clearSearch = () => {
  state.searchQuery = '';
  searchInput.value = '';
  searchClear.hidden = true;
  renderMenu();
};

searchClear.addEventListener('click', () => {
  clearSearch();
  searchInput.focus();
});

resetSearchBtn.addEventListener('click', () => {
  state.activeCategory = 'todos';
  catPills.forEach((p) => {
    const active = p.dataset.category === 'todos';
    p.classList.toggle('is-active', active);
    p.setAttribute('aria-selected', String(active));
  });
  moveCategoryIndicator();
  clearSearch();
});

/* ==========================================================================
   5. Interactive Dish Detail Modal
   ========================================================================== */
const renderDishModal = () => {
  const item = MENU_ITEMS.find((entry) => entry.id === state.modalDishId);
  if (!item) return;

  const cfg = resolveItemConfig(item);
  const catMeta = CATEGORY_META[item.category];

  dmImg.src = cfg.image;
  dmImg.alt = cfg.displayTitle;
  dmCatPill.textContent = catMeta ? catMeta.title : 'LA CARTA';
  dmEyebrow.textContent = item.badge ? `${item.badge.toUpperCase()} · LA JOYA` : 'LA CARTA DE LA JOYA';
  dmTitle.textContent = cfg.displayTitle;
  dmPrice.textContent = cfg.consult ? 'Consultar' : cfg.priceText;
  dmDesc.textContent = item.description;

  if (cfg.includes.length) {
    dmIncludes.hidden = false;
    dmIncludesList.innerHTML = cfg.includes.map((inc) => `<li>${inc}</li>`).join('');
  } else {
    dmIncludes.hidden = true;
  }

  dmControls.innerHTML = renderOptionControlsHTML(item);
  dmWaBtn.href = cfg.whatsappUrl;
  dmWaBtn.querySelector('span').textContent = cfg.consult
    ? 'Consultar precio por WhatsApp'
    : `Pedir por WhatsApp · ${cfg.priceText}`;
};

const openDishModal = (dishId) => {
  state.modalDishId = dishId;
  renderDishModal();
  if (!dishModal.open) dishModal.showModal();
};

const navigateModal = (delta) => {
  const idx = MENU_ITEMS.findIndex((m) => m.id === state.modalDishId);
  if (idx === -1) return;
  const next = MENU_ITEMS[(idx + delta + MENU_ITEMS.length) % MENU_ITEMS.length];
  state.modalDishId = next.id;
  renderDishModal();
};

dmControls.addEventListener('click', (event) => {
  const btn = event.target.closest('[data-action]');
  if (!btn) return;
  const item = MENU_ITEMS.find((entry) => entry.id === state.modalDishId);
  if (!item) return;
  const sel = getSelection(item);

  if (btn.dataset.action === 'option') sel.optionIndex = Number(btn.dataset.index);
  else if (btn.dataset.action === 'brand') sel.brandIndex = Number(btn.dataset.index);
  else if (btn.dataset.action === 'extra') {
    const ext = btn.dataset.extra;
    if (sel.extras.has(ext)) sel.extras.delete(ext);
    else sel.extras.add(ext);
  }
  renderDishModal();
  refreshSingleCard(item.id);
});

dmPrev.addEventListener('click', () => navigateModal(-1));
dmNext.addEventListener('click', () => navigateModal(1));
dmClose.addEventListener('click', () => dishModal.close());
dishModal.addEventListener('click', (event) => {
  if (event.target === dishModal) dishModal.close();
});

/* ==========================================================================
   6. Mobile Navigation & Lightbox
   ========================================================================== */
const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const mobileNav = document.getElementById('mobile-nav');

const toggleMobileMenu = (forceOpen) => {
  const open = typeof forceOpen === 'boolean' ? forceOpen : mobileNav.hidden;
  mobileNav.hidden = !open;
  mobileMenuBtn.setAttribute('aria-expanded', String(open));
  document.body.classList.toggle('menu-open', open);
};

mobileMenuBtn.addEventListener('click', () => toggleMobileMenu());
mobileNav.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => toggleMobileMenu(false));
});

const openLightbox = (src, alt, caption = '') => {
  lightboxImg.src = src;
  lightboxImg.alt = alt;
  lightboxCaption.textContent = caption;
  lightboxCaption.hidden = !caption;
  lightbox.showModal();
};

document.querySelectorAll('[data-lightbox-src]').forEach((trigger) => {
  trigger.addEventListener('click', () => {
    openLightbox(
      trigger.dataset.lightboxSrc,
      trigger.dataset.lightboxAlt || '',
      trigger.dataset.lightboxCaption || ''
    );
  });
});

lightboxClose.addEventListener('click', () => lightbox.close());
lightbox.addEventListener('click', (event) => {
  if (event.target === lightbox) lightbox.close();
});

window.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') {
    if (!mobileNav.hidden) toggleMobileMenu(false);
  } else if (dishModal.open) {
    if (event.key === 'ArrowRight') navigateModal(1);
    else if (event.key === 'ArrowLeft') navigateModal(-1);
  }
});

/* ==========================================================================
   8. Scroll Progress, Sticky Topbar, Active Section & Reveal
   ========================================================================== */
const progressBar = document.querySelector('.scroll-progress span');
const topbar = document.getElementById('topbar');
let ticking = false;

const updateScroll = () => {
  const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
  const ratio = maxScroll > 0 ? Math.min(Math.max(window.scrollY / maxScroll, 0), 1) : 0;
  progressBar.style.transform = `scaleX(${ratio})`;
  topbar.classList.toggle('is-scrolled', window.scrollY > 16);
  ticking = false;
};

window.addEventListener(
  'scroll',
  () => {
    if (!ticking) {
      window.requestAnimationFrame(updateScroll);
      ticking = true;
    }
  },
  { passive: true }
);
updateScroll();

const navLinks = [...document.querySelectorAll('.nav-desktop a[href^="#"]')];
const observedSections = navLinks
  .map((link) => document.querySelector(link.getAttribute('href')))
  .filter(Boolean);

const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      navLinks.forEach((link) => {
        link.classList.toggle('is-active', link.getAttribute('href') === `#${entry.target.id}`);
      });
    });
  },
  { rootMargin: '-28% 0px -60% 0px' }
);
observedSections.forEach((sec) => sectionObserver.observe(sec));

document.body.classList.add('motion-ready');
const revealObserver = new IntersectionObserver(
  (entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
    });
  },
  { threshold: 0.1, rootMargin: '0px 0px -24px 0px' }
);
document.querySelectorAll('.reveal').forEach((el) => revealObserver.observe(el));

/* ==========================================================================
   9. Live Supabase CMS Sync (Lightweight REST fetch, instant fallback)
   ========================================================================== */
const escapeHtml = (value) =>
  String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

const updateCategoryCounts = () => {
  const counts = { cilindro: 0, criollos: 0, guarniciones: 0, bebidas: 0, licores: 0, todos: MENU_ITEMS.length };
  MENU_ITEMS.forEach((item) => {
    if (counts[item.category] !== undefined) counts[item.category] += 1;
  });
  catPills.forEach((pill) => {
    const countEl = pill.querySelector('.cat-count');
    if (countEl && counts[pill.dataset.category] !== undefined) {
      countEl.textContent = String(counts[pill.dataset.category]);
    }
  });
  const metricCount = document.getElementById('metric-dish-count');
  if (metricCount) metricCount.textContent = String(MENU_ITEMS.length);
  CATEGORY_META.todos.kicker = `CARTA COMPLETA · ${MENU_ITEMS.length} OPCIONES`;
};

const applySiteSettings = (s) => {
  if (!s) return;
  if (s.whatsapp_number) WHATSAPP_NUMBER = String(s.whatsapp_number).replace(/[^\d]/g, '') || WHATSAPP_NUMBER;

  const mapText = {
    restaurant_name: s.restaurant_name,
    tagline: s.tagline,
    address_line: s.address_line,
    city_line: s.city_line,
    hours_full: s.hours_full,
    hours_note: s.hours_note,
    phone_display: s.phone_display,
    instagram_handle: s.instagram_handle,
    tiktok_handle: s.tiktok_handle,
    hero_status: `${s.city_line ? s.city_line.replace(/,\s*Perú$/i, '') : 'Sunampe, Chincha'} · ${s.hours_short || ''}`,
    hero_title_top: s.hero_title_top,
    hero_title_em: s.hero_title_em,
    hero_lede: s.hero_lede,
    craft_eyebrow: s.craft_eyebrow,
    craft_title_top: s.craft_title_top,
    craft_title_em: s.craft_title_em,
    craft_lead: s.craft_lead,
    craft_body: s.craft_body,
    catering_title_top: s.catering_title_top,
    catering_title_em: s.catering_title_em,
    catering_desc: s.catering_desc,
    menu_disclaimer: s.menu_disclaimer
  };

  Object.entries(mapText).forEach(([key, val]) => {
    if (val === undefined || val === null) return;
    document.querySelectorAll(`[data-cms="${key}"]`).forEach((el) => {
      el.textContent = val;
    });
  });

  if (s.hero_image) {
    const heroImg = document.getElementById('cms-hero-image');
    if (heroImg) heroImg.src = s.hero_image;
  }
  if (s.craft_image) {
    const craftImg = document.getElementById('cms-craft-image');
    if (craftImg) craftImg.src = s.craft_image;
  }

  // Update dynamic WhatsApp, Phone, Social & Maps links
  document.querySelectorAll('[data-cms-wa]').forEach((a) => {
    const msg = a.getAttribute('data-cms-wa');
    a.href = msg
      ? `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`
      : `https://wa.me/${WHATSAPP_NUMBER}`;
  });

  const phoneLink = document.getElementById('cms-phone-link');
  if (phoneLink && WHATSAPP_NUMBER) phoneLink.href = `tel:+${WHATSAPP_NUMBER}`;

  if (s.instagram_url) {
    document.querySelectorAll('[data-cms-instagram]').forEach((a) => { a.href = s.instagram_url; });
  }
  if (s.tiktok_url) {
    document.querySelectorAll('[data-cms-tiktok]').forEach((a) => { a.href = s.tiktok_url; });
  }
  if (s.maps_url) {
    document.querySelectorAll('[data-cms-maps]').forEach((a) => { a.href = s.maps_url; });
  }
  if (s.maps_embed_url) {
    const iframe = document.getElementById('cms-map-iframe');
    if (iframe && iframe.src !== s.maps_embed_url) iframe.src = s.maps_embed_url;
  }

  // Marquee items
  if (Array.isArray(s.marquee_items) && s.marquee_items.length) {
    const track = document.getElementById('cms-marquee-track');
    if (track) {
      const groupHtml = s.marquee_items.map((txt) => `<span>${escapeHtml(txt)}</span><i>✦</i>`).join('');
      track.innerHTML = `<div class="marquee-group">${groupHtml}</div><div class="marquee-group" aria-hidden="true">${groupHtml}</div>`;
    }
  }

  // FAQs
  if (Array.isArray(s.faqs) && s.faqs.length) {
    const faqList = document.getElementById('cms-faq-list');
    if (faqList) {
      faqList.innerHTML = s.faqs
        .map(
          (f, idx) => `
          <details class="faq-item"${idx === 0 ? ' open' : ''}>
            <summary>
              <span>${escapeHtml(f.q)}</span>
              <span class="faq-icon" aria-hidden="true">+</span>
            </summary>
            <div class="faq-body">
              <p>${escapeHtml(f.a)}</p>
            </div>
          </details>`
        )
        .join('');
    }
  }

  // Gallery
  if (Array.isArray(s.gallery) && s.gallery.length) {
    const galleryWrap = document.getElementById('cms-gallery');
    if (galleryWrap) {
      galleryWrap.innerHTML = s.gallery
        .map((g) => {
          const layoutClass = g.layout === 'wide' ? ' gallery-card-wide' : g.layout === 'tall' ? ' gallery-card-tall' : '';
          return `
            <button class="gallery-card${layoutClass}" type="button" data-lightbox-src="${escapeHtml(g.src)}" data-lightbox-alt="${escapeHtml(g.title)}" data-lightbox-caption="${escapeHtml(g.caption || g.title)}">
              <img src="${escapeHtml(g.src)}" alt="${escapeHtml(g.title)}" loading="lazy" decoding="async" />
              <span class="gallery-overlay">
                <span class="gallery-tag">${escapeHtml(g.tag || 'LA JOYA')}</span>
                <strong>${escapeHtml(g.title)}</strong>
              </span>
            </button>`;
        })
        .join('');
      galleryWrap.querySelectorAll('[data-lightbox-src]').forEach((trigger) => {
        trigger.addEventListener('click', () => {
          openLightbox(
            trigger.dataset.lightboxSrc,
            trigger.dataset.lightboxAlt || '',
            trigger.dataset.lightboxCaption || ''
          );
        });
      });
    }
  }
};

const mapDbRowToMenuItem = (row) => ({
  id: row.id,
  category: row.category,
  name: row.name,
  description: row.description || '',
  price: row.price !== null && row.price !== undefined ? Number(row.price) : null,
  image: row.image || 'assets/plato-chancho-cilindro.jpg',
  badge: row.badge || null,
  tag: row.tag || null,
  featured: Boolean(row.featured),
  available: row.available !== false,
  includes: Array.isArray(row.includes) ? row.includes : [],
  optionLabel: row.option_label || null,
  defaultOption: Number(row.default_option) || 0,
  options: Array.isArray(row.options) && row.options.length ? row.options : undefined,
  brands: Array.isArray(row.brands) && row.brands.length ? row.brands : undefined,
  brandImages: Array.isArray(row.brand_images) && row.brand_images.length ? row.brand_images : undefined,
  defaultBrand: Number(row.default_brand) || 0,
  extras: Array.isArray(row.extras) && row.extras.length ? row.extras : undefined
});

const syncLiveContentFromSupabase = async () => {
  const cfg = window.LA_JOYA_SUPABASE;
  if (!cfg || !cfg.url || !cfg.publishableKey) return;

  const headers = {
    apikey: cfg.publishableKey,
    Authorization: `Bearer ${cfg.publishableKey}`,
    Accept: 'application/json'
  };

  try {
    const [settingsRes, menuRes] = await Promise.all([
      fetch(`${cfg.url}/rest/v1/site_settings?id=eq.main&select=*`, { headers, cache: 'no-store' }),
      fetch(`${cfg.url}/rest/v1/menu_items?visible=eq.true&order=sort_order.asc,id.asc&select=*`, { headers, cache: 'no-store' })
    ]);

    if (settingsRes.ok) {
      const settingsRows = await settingsRes.json();
      if (Array.isArray(settingsRows) && settingsRows[0]) {
        applySiteSettings(settingsRows[0]);
      }
    }

    if (menuRes.ok) {
      const menuRows = await menuRes.json();
      if (Array.isArray(menuRows) && menuRows.length > 0) {
        MENU_ITEMS = menuRows.map(mapDbRowToMenuItem);
        updateCategoryCounts();
        renderMenu();
        window.requestAnimationFrame(moveCategoryIndicator);
      }
    }
  } catch {
    // Graceful fallback: embedded defaults remain displayed if offline
  }
};

/* ==========================================================================
   0. Cinematic Split-Curtain Preloader (Fast, 60fps, tap-to-skip)
   ========================================================================== */
const initPreloader = (readyPromise) => {
  const preloader = document.getElementById('preloader');
  if (!preloader) return;

  const ringFill = document.getElementById('preloader-ring-fill');
  const barFill = document.getElementById('preloader-bar-fill');
  const pctEl = document.getElementById('preloader-percent');
  const statusEl = document.getElementById('preloader-status');
  const circumference = 2 * Math.PI * 54;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  document.body.classList.add('is-preloading');

  let dismissed = false;
  let progress = 0;
  const duration = reduced ? 220 : 1250;
  const startTime = performance.now();

  const renderProgress = (p) => {
    const clamped = Math.max(0, Math.min(1, p));
    const pct = Math.round(clamped * 100);
    if (ringFill) ringFill.style.strokeDashoffset = String(circumference * (1 - clamped));
    if (barFill) barFill.style.transform = `scaleX(${clamped})`;
    if (pctEl) pctEl.textContent = `${String(pct).padStart(2, '0')}%`;
    if (statusEl) {
      if (pct < 42) statusEl.textContent = 'Preparando las brasas…';
      else if (pct < 82) statusEl.textContent = 'Sirviendo la carta de hoy…';
      else statusEl.textContent = '¡Bienvenido a La Joya!';
    }
  };

  const finish = () => {
    if (dismissed) return;
    dismissed = true;
    renderProgress(1);
    preloader.classList.add('is-opening');

    window.setTimeout(() => {
      preloader.classList.add('is-curtain-open');
      document.body.classList.remove('is-preloading');
    }, reduced ? 40 : 170);

    window.setTimeout(() => {
      preloader.hidden = true;
    }, reduced ? 120 : 920);
  };

  const tick = (now) => {
    if (dismissed) return;
    const elapsed = now - startTime;
    const raw = Math.min(elapsed / duration, 1);
    // Smooth easeOutCubic curve
    progress = 1 - Math.pow(1 - raw, 3);
    renderProgress(progress);
    if (raw < 1) {
      window.requestAnimationFrame(tick);
    }
  };

  window.requestAnimationFrame(tick);

  // Allow instant tap/click skip if someone is in a hurry
  preloader.addEventListener('click', finish, { once: true });

  const minWait = new Promise((resolve) => window.setTimeout(resolve, duration));
  const maxWait = new Promise((resolve) => window.setTimeout(resolve, reduced ? 320 : 1750));

  Promise.race([Promise.all([minWait, readyPromise]), maxWait]).then(finish);
};

/* ==========================================================================
   Initialize Everything
   ========================================================================== */
document.getElementById('year').textContent = String(new Date().getFullYear());
updateCategoryCounts();
renderMenu();
initEmbers();
initHeroSpotlight();
window.requestAnimationFrame(moveCategoryIndicator);
window.addEventListener('load', moveCategoryIndicator);
const initialSyncPromise = syncLiveContentFromSupabase();
initPreloader(initialSyncPromise);
