const navigation = document.querySelector('.navigation');

const pageLoader = document.querySelector('#page-loader');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
let loaderAlreadyShown = false;
try {
  loaderAlreadyShown = sessionStorage.getItem('la-joya-loader-seen') === 'yes';
} catch {
  loaderAlreadyShown = false;
}

if (loaderAlreadyShown) {
  pageLoader.hidden = true;
} else {
  document.body.classList.add('is-loading');
  document.querySelectorAll('header, main, footer').forEach((region) => { region.inert = true; });
  const pageLoaded = new Promise((resolve) => {
    if (document.readyState === 'complete') resolve();
    else window.addEventListener('load', resolve, { once: true });
  });
  const minimumDisplay = new Promise((resolve) => window.setTimeout(resolve, reducedMotion ? 280 : 2600));
  const maximumDisplay = new Promise((resolve) => window.setTimeout(resolve, reducedMotion ? 720 : 4200));

  Promise.race([Promise.all([pageLoaded, minimumDisplay]), maximumDisplay]).then(() => {
    try { sessionStorage.setItem('la-joya-loader-seen', 'yes'); } catch { /* Session storage may be unavailable for local files. */ }
    pageLoader.classList.add('is-leaving');
    document.body.classList.remove('is-loading');
    document.querySelectorAll('header, main, footer').forEach((region) => { region.inert = false; });
    window.setTimeout(() => { pageLoader.hidden = true; }, 240);
  });
}

document.querySelector('#year').textContent = new Date().getFullYear();

const revealTargets = [
  '.topbar .brand', '.navigation > *', '.hero-copy', '.hero-visual', '.hero-note',
  '.section-kicker', '.intro h2', '.intro-text p', '.feature-image', '.feature-copy > *',
  '.home-map-heading > *', '.home-map-frame', '.offerings-heading > *', '.menu-intro',
  '.menu-tab', '.menu-panel-heading', '.menu-dish[data-dish]', '.menu-subsection', '.menu-footnote',
  '.moments-heading > *', '.gallery-item', '.catering-inner > *', '.catering-stamp',
  '.faq-layout > *', '.faq-item', '.visit-grid > *', '.detail-row', '.contact-action',
  '.map-card', '.map-note', '.footer > *', '.footer-social a'
];

document.querySelectorAll(revealTargets.join(',')).forEach((element, index) => {
  element.classList.add('reveal');
  if (element.matches('.intro-text p, .detail-row, .feature-copy > *, .catering-inner > *, .menu-dish[data-dish], .contact-action, .faq-item, .footer-social a')) {
    element.style.setProperty('--reveal-delay', `${Math.min(index % 4, 3) * 35}ms`);
  }
});
document.body.classList.add('motion-ready');

const revealObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add('is-visible');
    observer.unobserve(entry.target);
  });
}, { threshold: 0.14, rootMargin: '0px 0px -36px 0px' });

document.querySelectorAll('.reveal').forEach((element) => revealObserver.observe(element));

const lightbox = document.querySelector('.lightbox');
const lightboxImage = lightbox.querySelector('img');
document.querySelectorAll('.gallery-item').forEach((item) => {
  item.addEventListener('click', () => {
    lightboxImage.src = item.dataset.image;
    lightboxImage.alt = item.dataset.alt;
    lightbox.showModal();
  });
});
lightbox.querySelector('.lightbox-close').addEventListener('click', () => lightbox.close());
lightbox.addEventListener('click', (event) => {
  if (event.target === lightbox) lightbox.close();
});

const menuTabs = [...document.querySelectorAll('[data-menu-tab]')];
const menuPanels = [...document.querySelectorAll('[data-menu-panel]')];
const activateMenuTab = (tab, moveFocus = false) => {
  document.querySelector('.menu-tabs')?.style.setProperty('--active-tab-index', menuTabs.indexOf(tab));
  document.querySelector('#menu-scene-copy').textContent = tab.dataset.copy;
  const sceneCopy = document.querySelector('#menu-scene-copy');
  sceneCopy.classList.remove('is-revealing');
  requestAnimationFrame(() => sceneCopy.classList.add('is-revealing'));
  document.querySelector('.menu-intro').dataset.scene = tab.dataset.menuTab;
  document.querySelector('.menu-catalog').dataset.activeCategory = tab.dataset.menuTab;
  const stage = document.querySelector('#plate-stage');
  stage.dataset.scene = tab.dataset.menuTab;
  menuTabs.forEach((item) => {
    const active = item === tab;
    item.classList.toggle('is-active', active);
    item.setAttribute('aria-selected', String(active));
    item.tabIndex = active ? 0 : -1;
  });
  menuPanels.forEach((panel) => {
    const active = panel.dataset.menuPanel === tab.dataset.menuTab;
    panel.hidden = !active;
    panel.classList.toggle('is-active', active);
  });
  if (moveFocus) tab.focus();
};
menuTabs.forEach((tab, index) => {
  tab.addEventListener('click', () => activateMenuTab(tab));
  tab.addEventListener('keydown', (event) => {
    if (!['ArrowRight', 'ArrowLeft', 'Home', 'End'].includes(event.key)) return;
    event.preventDefault();
    const nextIndex = event.key === 'Home' ? 0 : event.key === 'End' ? menuTabs.length - 1 : (index + (event.key === 'ArrowRight' ? 1 : menuTabs.length - 1)) % menuTabs.length;
    activateMenuTab(menuTabs[nextIndex], true);
  });
});
if (menuTabs[0]) activateMenuTab(menuTabs[0]);

const stagePlate = document.querySelector('#stage-plate');
const stageFood = document.querySelector('#stage-food');
const stageDrinkPhoto = document.querySelector('#stage-drink-photo');
const stageNote = document.querySelector('#stage-note');
const stageOrder = document.querySelector('#stage-order');
const photoForName = (dishName) => {
  const name = dishName.toLowerCase();
  if (/chicha morada/.test(name)) return 'chicha-morada.jpg';
  if (/maracuyá|maracuya/.test(name)) return 'jugo-maracuya-referencia.png';
  if (/san mateo/.test(name)) return 'agua-san-mateo.png';
  if (/inca kola/.test(name)) return 'gaseosa.jpg';
  if (/coca-?cola/.test(name)) return 'gaseosa.jpg';
  if (/vino/.test(name)) return 'vino-servir.jpg';
  if (/cerveza|trigo/.test(name)) return 'cerveza.jpg';
  if (/infus/.test(name)) return 'infusion-te.jpg';
  if (/café|cafe/.test(name)) return 'cafe.jpg';
  if (/gaseosa/.test(name)) return 'gaseosa.jpg';
  if (/porción de arroz|arroz blanco/.test(name)) return 'arroz-guarnicion.jpg';
  if (/yucas/.test(name)) return 'yuca-ocopa.jpg';
  if (/papas/.test(name)) return 'papas.jpg';
  if (/tequeños/.test(name)) return 'tequenos.jpg';
  if (/carapulcra con sopa seca/.test(name)) return 'manchapecho-chincha.jpg';
  if (/arroz chaufa/.test(name)) return 'arroz-chaufa.jpg';
  if (/arroz con pato/.test(name)) return 'arroz-pato.jpg';
  if (/pollo a la plancha/.test(name)) return 'pollo-plancha.jpg';
  if (/mixto pollo al cilindro/.test(name)) return 'plato-carne.jpg';
  if (/pollo al cilindro/.test(name)) return 'pollo-parrilla.jpg';
  if (/chancho a la caja china/.test(name)) return 'costillas.jpg';
  if (/mixto criollo|ronda criolla/.test(name)) return 'comida-chinchana.jpg';
  if (/mixto al cilindro|mixto de chancho/.test(name)) return 'plato-carne.jpg';
  if (/chancho/.test(name)) return 'cerdo-papas.jpg';
  if (/sopa seca/.test(name)) return 'pasta-guiso.jpg';
  if (/carapulcra|frejoles|seco/.test(name)) return 'guiso.jpg';
  if (/pollo/.test(name)) return 'pollo-parrilla.jpg';
  if (/chancho|caja china/.test(name)) return 'cerdo-papas.jpg';
  if (/arroz/.test(name)) return 'arroz-chaufa.jpg';
  return 'plato-carne.jpg';
};
const photoForDish = (dish) => photoForName(dish.dataset.dish);
const drinkDrawing = (name) => {
  const normalized = name.toLowerCase();
  if (/chicha morada/.test(normalized)) return '<svg viewBox="0 0 120 90"><path d="M35 19h42l-4 57H39z" fill="#743c72" stroke="#f4dfc1" stroke-width="3"/><path d="M39 33h36M45 25v43M65 25v43" stroke="#fff" stroke-opacity=".45" stroke-width="2"/><path d="M77 28h12v42H74" fill="none" stroke="#e8d8c1" stroke-width="3"/><path d="M35 38c-12 3-14 21-3 24 5 1 8-5 8-11M34 56l-7 12" fill="#45312b" stroke="#f3d39d" stroke-width="3"/><circle cx="91" cy="63" r="13" fill="#8d3158" stroke="#efc583" stroke-width="2"/><path d="M90 50v26m-12-13h26" stroke="#e9ba70" stroke-width="1"/></svg>';
  if (/maracuyá|maracuya/.test(normalized)) return '<svg viewBox="0 0 120 90"><path d="M39 20h39l-5 55H44z" fill="#df9b38" stroke="#f4e5ca" stroke-width="3"/><path d="M43 34h32M49 25v44M66 25v44" stroke="#fff" stroke-opacity=".48" stroke-width="2"/><path d="M61 17l15-11" stroke="#d6edb0" stroke-width="4" stroke-linecap="round"/><circle cx="91" cy="59" r="17" fill="#8b4826" stroke="#e9bf7b" stroke-width="2"/><circle cx="91" cy="59" r="12" fill="#f3bb4d"/><g fill="#67402d"><circle cx="86" cy="55" r="1.5"/><circle cx="95" cy="55" r="1.5"/><circle cx="90" cy="62" r="1.5"/><circle cx="97" cy="64" r="1.5"/></g></svg>';
  if (/porción de arroz|arroz blanco/.test(normalized)) return '<svg viewBox="0 0 120 90"><ellipse cx="59" cy="58" rx="37" ry="20" fill="#d5c6a8" stroke="#f0e6d3" stroke-width="3"/><path d="M30 51c4-18 49-26 60-1-8 17-48 19-60 1z" fill="#f2e7d0"/><path d="M40 47l5-7m7 8 4-8m7 9 4-9m8 9 5-7" stroke="#fffdf3" stroke-width="3" stroke-linecap="round"/><path d="M28 61c18 12 53 11 65-1" fill="none" stroke="#9b7148" stroke-width="2"/></svg>';
  if (/papas/.test(normalized)) return '<svg viewBox="0 0 120 90"><ellipse cx="59" cy="66" rx="40" ry="12" fill="#c2b095"/><g fill="#d79b45" stroke="#f3c777" stroke-width="2"><path d="M33 58l6-27 10 2-5 26z"/><path d="M47 61l2-34 10 1-1 32z"/><path d="M62 60l-4-29 10-2 6 29z"/><path d="M76 60l-4-24 10-3 6 26z"/><path d="M38 30h8m7-3h9m7 2h9m5 3h7" stroke="#f7d892" stroke-linecap="round"/></g></svg>';
  if (/yucas/.test(normalized)) return '<svg viewBox="0 0 120 90"><ellipse cx="56" cy="65" rx="43" ry="12" fill="#c5b397"/><g fill="#e4d09d" stroke="#ad8750" stroke-width="2"><rect x="29" y="39" width="12" height="31" rx="4" transform="rotate(-20 35 54)"/><rect x="45" y="30" width="12" height="39" rx="4" transform="rotate(7 51 49)"/><rect x="60" y="37" width="12" height="33" rx="4" transform="rotate(-8 66 53)"/><rect x="76" y="34" width="12" height="35" rx="4" transform="rotate(15 82 51)"/></g><circle cx="89" cy="34" r="12" fill="#bd6840" stroke="#efcf9f" stroke-width="2"/><path d="M83 34c4-6 9 6 13 0" fill="none" stroke="#f3d6a4" stroke-width="2"/></svg>';
  if (/tequeños/.test(normalized)) return '<svg viewBox="0 0 120 90"><ellipse cx="58" cy="65" rx="43" ry="12" fill="#c7b99e"/><g fill="#d59a45" stroke="#f1c67b" stroke-width="2"><rect x="27" y="37" width="52" height="10" rx="5" transform="rotate(-17 53 42)"/><rect x="34" y="51" width="53" height="10" rx="5" transform="rotate(11 60 56)"/><rect x="40" y="29" width="44" height="9" rx="5" transform="rotate(5 62 34)"/></g><circle cx="90" cy="39" r="12" fill="#b56439" stroke="#f0d1a0" stroke-width="2"/><path d="M84 39h12m-6-6v12" stroke="#eac88a" stroke-width="2"/></svg>';
  if (/vino/.test(normalized)) return '<svg viewBox="0 0 120 90"><path d="M39 12h39v21c0 17-7 26-18 26S42 50 42 33V12z" fill="#723145" stroke="#f0e1cb" stroke-width="3"/><path d="M59 59v18m-14 0h28" stroke="#e8d8c1" stroke-width="3" stroke-linecap="round"/><path d="M44 31h29" stroke="#f1c77d" stroke-opacity=".8" stroke-width="2"/><circle cx="90" cy="62" r="14" fill="#6c313d" stroke="#dfb06b" stroke-width="2"/></svg>';
  if (/cerveza|trigo/.test(normalized)) return '<svg viewBox="0 0 120 90"><path d="M34 32h47v45H38z" fill="#c17b2f" stroke="#f0dfc4" stroke-width="3"/><path d="M81 42h8c13 0 13 25 0 25h-8" fill="none" stroke="#f0dfc4" stroke-width="4"/><path d="M34 35c5-15 13-9 18-15 7 13 16 3 24 15" fill="#f1e9d9" stroke="#f0dfc4" stroke-width="2"/><path d="M43 42v26m11-26v26m11-26v26" stroke="#ffe8a8" stroke-opacity=".48" stroke-width="2"/></svg>';
  if (/agua|san mateo/.test(normalized)) return '<svg viewBox="0 0 120 90"><path d="M49 13h20v10l8 8 5 43H39l5-43 8-8z" fill="#91b7c2" fill-opacity=".48" stroke="#e6eee8" stroke-width="3"/><path d="M45 39h36v18H43zm8-28h12v7H53z" fill="#6493a4" stroke="#e6eee8" stroke-width="2"/><path d="M48 45h30M48 50h30" stroke="#d6edf0" stroke-width="2"/></svg>';
  if (/gaseosa/.test(normalized)) return '<svg viewBox="0 0 120 90"><path d="M44 12h30v8l-4 8 9 8v38H39V36l9-8-4-8z" fill="#8c4e34" stroke="#f0dfc4" stroke-width="3"/><path d="M45 44h30v17H45z" fill="#d5a35b"/><path d="M50 14h18m-20 31h25" stroke="#f5e5c9" stroke-width="3"/><circle cx="92" cy="62" r="14" fill="#d5ac56" stroke="#f1dfba" stroke-width="2"/></svg>';
  if (/café|cafe|infus/.test(normalized)) return '<svg viewBox="0 0 120 90"><path d="M34 34h47v37H39z" fill="#8d593c" stroke="#ead9bf" stroke-width="3"/><path d="M81 42h8c13 0 13 20 0 20h-8" fill="none" stroke="#ead9bf" stroke-width="4"/><path d="M44 28c-5-7 5-8 0-15m14 15c-5-7 5-8 0-15m14 15c-5-7 5-8 0-15" fill="none" stroke="#f0d7b4" stroke-width="2" stroke-linecap="round"/></svg>';
  return '<svg viewBox="0 0 120 90"><path d="M40 21h40l-5 54H45z" fill="#c28140" stroke="#eee0c8" stroke-width="3"/><path d="M43 35h34M49 25v44M68 25v44" stroke="#fff" stroke-opacity=".42" stroke-width="2"/><path d="M59 16l15-10" stroke="#b4cf91" stroke-width="4" stroke-linecap="round"/></svg>';
};
const updateStage = (dish, variant = '') => {
  if (!dish || !stagePlate) return;
  const title = dish.dataset.dish;
  const price = dish.dataset.price;
  const priceLabel = dish.dataset.priceLabel || `S/ ${price}`;
  const suffix = variant ? ` · ${variant}` : '';
  stagePlate.dataset.art = dish.dataset.art || 'mixto';
  stagePlate.dataset.size = dish.dataset.size || '';
  const photo = photoForDish(dish);
  const stageDrinks = document.querySelector('.stage-drinks');
  if (stageDrinks && dish.dataset.art === 'drink') {
    const drinkName = title.toLowerCase();
    stageDrinks.dataset.drink = /chicha/.test(drinkName) ? 'chicha' : /maracuyá|maracuya/.test(drinkName) ? 'maracuya' : /vino/.test(drinkName) ? 'vino' : /cerveza|trigo/.test(drinkName) ? 'cerveza' : /agua/.test(drinkName) ? 'agua' : /gaseosa/.test(drinkName) ? 'gaseosa' : /café|cafe|infus/.test(drinkName) ? 'infusion' : 'casa';
  }
  if (stageDrinkPhoto && dish.dataset.art === 'drink') {
    const stageDrinkSrc = `assets/${photoForName(title)}`;
    if (stageDrinkPhoto.getAttribute('src') !== stageDrinkSrc) stageDrinkPhoto.src = stageDrinkSrc;
    stageDrinkPhoto.alt = `Fotografía referencial de ${title}`;
  }
  if (photo) {
    stageFood.src = `assets/${photo}`;
    stageFood.alt = `Fotografía referencial de ${title}; no corresponde necesariamente al emplatado de La Joya`;
  }
  stageOrder.childNodes[0].textContent = document.querySelector('#plate-stage').dataset.scene === 'bebidas' ? 'Pedir ahora ' : 'Pedir este plato ';
  const extras = [...dish.querySelectorAll('.extra-option.is-selected')].map((item) => item.dataset.extra);
  const extraMessage = extras.length ? `, extras: ${extras.join(', ')} (consultar precio)` : '';
  stageNote.textContent = `${title}${suffix}${extras.length ? ` + ${extras.join(', ')}` : ''} · ${priceLabel}`.toUpperCase();
  stageOrder.href = `https://wa.me/51973765212?text=${encodeURIComponent(`Hola La Joya, quiero pedir ${title}${suffix}${extraMessage} (${priceLabel})`)}`;
  stagePlate.classList.remove('is-changing');
  requestAnimationFrame(() => stagePlate.classList.add('is-changing'));
};

const activateDish = (dish) => {
  document.querySelectorAll('.menu-dish[data-dish]').forEach((item) => {
    const active = item === dish;
    item.classList.toggle('is-selected', active);
    item.setAttribute('aria-pressed', String(active));
  });
  const selectedVariant = dish.querySelector('.dish-variant.is-selected, .portion-option.is-selected, .beverage-variant.is-selected, .drink-presentation.is-selected');
  const portion = selectedVariant?.dataset.label || selectedVariant?.dataset.variant || selectedVariant?.dataset.presentation || '';
  updateStage(dish, portion);
};

const drinksPanel = document.querySelector('#menu-panel-bebidas');
document.querySelectorAll('#menu-panel-cilindro .menu-dish:not([data-dish])').forEach((dish) => {
  const heading = dish.querySelector('.dish-main h4').cloneNode(true);
  heading.querySelectorAll('.dish-tag').forEach((tag) => tag.remove());
  const title = heading.textContent.trim();
  const price = dish.querySelector('.dish-price').textContent.replace(/[^\d]/g, '');
  dish.dataset.dish = title;
  dish.dataset.price = price;
  dish.dataset.priceLabel = `S/ ${price}`;
  dish.dataset.art = /pollo/i.test(title) ? 'pollo' : /chancho/i.test(title) ? 'chancho' : 'mixto';
  dish.tabIndex = 0;
  dish.setAttribute('role', 'button');
  dish.setAttribute('aria-pressed', 'false');
  const thumb = document.createElement('span');
  thumb.className = `dish-thumb thumb-${dish.dataset.art}`;
  thumb.setAttribute('aria-hidden', 'true');
  thumb.textContent = '✳';
  dish.querySelector('.dish-number').after(thumb);
  const link = document.createElement('a');
  link.className = 'dish-order';
  link.target = '_blank';
  link.rel = 'noreferrer';
  link.setAttribute('aria-label', `Pedir ${title} por WhatsApp`);
  link.textContent = '↗';
  dish.append(link);
  link.href = `https://wa.me/51973765212?text=${encodeURIComponent(`Hola La Joya, quiero pedir ${title} (S/ ${price})`)}`;
  link.addEventListener('click', (event) => event.stopPropagation());
});
const beverageLists = [...drinksPanel.querySelectorAll('.menu-subsection .menu-dish-list')];
const beverageIllustration = (name) => `<span class="menu-card-art"><img src="assets/${photoForName(name)}" alt="" loading="lazy" /></span>`;
const createVariantProduct = (list, originalRows, title, art, options, initialIndex = 0) => {
  if (!originalRows.length) return;
  const product = document.createElement('article');
  product.className = 'menu-dish menu-dish-product';
  product.dataset.dish = title;
  product.dataset.art = 'drink';
  product.dataset.price = String(options[initialIndex].price);
  product.dataset.priceLabel = `S/ ${options[initialIndex].price}`;
  product.tabIndex = 0;
  product.setAttribute('role', 'button');
  product.setAttribute('aria-pressed', 'false');
  product.innerHTML = `<span class="dish-number">✧</span>${beverageIllustration(title)}<div class="dish-main"><h4>${title}</h4><div class="beverage-variants" role="group" aria-label="Opciones para ${title}"></div></div><strong class="dish-price">S/ ${options[initialIndex].price}</strong><a class="quick-order" target="_blank" rel="noreferrer" href="#" aria-label="Pedir ${title} por WhatsApp">Pedir ↗</a>`;
  const controls = product.querySelector('.beverage-variants');
  options.forEach((option, index) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = `beverage-variant${index === initialIndex ? ' is-selected' : ''}`;
    button.dataset.price = String(option.price);
    button.dataset.label = option.label;
    button.setAttribute('aria-pressed', String(index === initialIndex));
    button.innerHTML = `${option.label} <b>S/ ${option.price}</b>`;
    controls.append(button);
  });
  if (title === 'Gaseosa') {
    const brands = document.createElement('div');
    brands.className = 'soda-brand-selector';
    brands.setAttribute('role', 'group');
    brands.setAttribute('aria-label', 'Elige la marca de gaseosa');
    brands.innerHTML = '<span class="soda-brand-caption">Marca</span><button type="button" class="soda-brand-option is-selected" data-brand="Inca Kola" aria-pressed="true">Inca Kola</button><button type="button" class="soda-brand-option" data-brand="Coca-Cola" aria-pressed="false">Coca-Cola</button>';
    brands.querySelectorAll('.soda-brand-option').forEach((button) => button.addEventListener('click', () => {
      brands.querySelectorAll('.soda-brand-option').forEach((item) => {
        item.classList.toggle('is-selected', item === button);
        item.setAttribute('aria-pressed', String(item === button));
      });
      product.dataset.sodaBrand = button.dataset.brand;
      product.dataset.dish = `Gaseosa ${button.dataset.brand}`;
      product.querySelector('.dish-main h4').textContent = `Gaseosas · ${button.dataset.brand}`;
      const size = product.querySelector('.beverage-variant.is-selected');
      const price = size?.dataset.price || product.dataset.price;
      const sizeLabel = size?.dataset.label || '';
      product.querySelector('.quick-order').href = `https://wa.me/51973765212?text=${encodeURIComponent(`Hola La Joya, quiero pedir ${product.dataset.dish}${sizeLabel ? ` ${sizeLabel}` : ''} (S/ ${price})`)}`;
      activateDish(product);
    }));
    product.querySelector('.dish-main').insertBefore(brands, controls);
  }
  originalRows[0].before(product);
  originalRows.forEach((row) => row.remove());
};

if (beverageLists[1]) {
  const sodaRows = [...beverageLists[1].querySelectorAll('.menu-dish')].filter((row) => /^Gaseosa/i.test(row.querySelector('.dish-main h4').textContent.trim()));
  createVariantProduct(beverageLists[1], sodaRows, 'Gaseosa', 'gaseosa', [
    { label: '500 ml', price: 4 }, { label: '1.5 L', price: 10 }, { label: '2.25 L', price: 13 }, { label: '3 L', price: 15 },
  ]);
}
if (beverageLists[2]) {
  const wineRows = [...beverageLists[2].querySelectorAll('.menu-dish')];
  const taberneroRows = wineRows.filter((row) => /Tabernero/i.test(row.querySelector('.dish-main h4').textContent));
  createVariantProduct(beverageLists[2], taberneroRows, 'Vino Tabernero', 'wine', [
    { label: 'Gran Tinto', price: 25 }, { label: 'Gran Rosé', price: 25 }, { label: 'Borgoña', price: 25 },
  ]);
  const vittoriaRows = [...beverageLists[2].querySelectorAll('.menu-dish')].filter((row) => /Vittoria/i.test(row.querySelector('.dish-main h4').textContent));
  createVariantProduct(beverageLists[2], vittoriaRows, 'Vino Vittoria', 'wine', [
    { label: 'Cabernet Sauvignon', price: 40 }, { label: 'Malbec', price: 40 }, { label: 'Blend Semi Seco', price: 40 },
  ]);
}

drinksPanel.querySelectorAll('.menu-dish').forEach((dish, index) => {
  const name = dish.querySelector('.dish-main h4').textContent.trim();
  const price = dish.querySelector('.dish-price').textContent.replace(/[^\d]/g, '');
  dish.dataset.dish = name;
  dish.dataset.price = price;
  dish.dataset.priceLabel = `S/ ${price}`;
  dish.dataset.art = 'drink';
  dish.tabIndex = 0;
  dish.setAttribute('role', 'button');
  dish.setAttribute('aria-pressed', 'false');
  if (dish.classList.contains('menu-dish-product') && /^Gaseosa$/i.test(name)) {
    dish.dataset.dish = 'Gaseosa Inca Kola';
    dish.dataset.sodaBrand = 'Inca Kola';
    dish.querySelector('.dish-main h4').textContent = 'Gaseosas';
  }
  if (!dish.querySelector('.menu-card-art')) {
    const illustration = document.createElement('span');
    illustration.className = `menu-card-art menu-card-art-${index % 5}`;
    illustration.setAttribute('aria-hidden', 'true');
    illustration.innerHTML = `<img src="assets/${photoForName(name)}" alt="" loading="lazy" />`;
    dish.prepend(illustration);
  }
  const quickOrder = dish.querySelector('.quick-order') || document.createElement('a');
  quickOrder.className = 'quick-order';
  quickOrder.href = `https://wa.me/51973765212?text=${encodeURIComponent(`Hola La Joya, quiero pedir ${dish.dataset.dish} (S/ ${price})` )}`;
  quickOrder.target = '_blank';
  quickOrder.rel = 'noreferrer';
  quickOrder.textContent = 'Pedir ↗';
  quickOrder.addEventListener('click', (event) => event.stopPropagation());
  dish.append(quickOrder);

  if (/chicha morada|maracuyá/i.test(name)) {
    const presentations = document.createElement('div');
    presentations.className = 'drink-presentations';
    presentations.setAttribute('role', 'group');
    presentations.setAttribute('aria-label', `Presentación de ${name}`);
    presentations.innerHTML = '<button type="button" class="drink-presentation is-selected" data-presentation="Precio de carta" data-price-confirm="false">Carta <b>precio publicado</b></button><button type="button" class="drink-presentation" data-presentation="Vaso" data-price-confirm="true">Vaso <b>consultar</b></button><button type="button" class="drink-presentation" data-presentation="Jarra 1 L" data-price-confirm="true">Jarra 1 L <b>consultar</b></button>';
    dish.querySelector('.dish-main').append(presentations);
    presentations.querySelectorAll('.drink-presentation').forEach((presentation) => {
      presentation.addEventListener('click', (event) => {
        event.stopPropagation();
        presentations.querySelectorAll('.drink-presentation').forEach((item) => {
          item.classList.toggle('is-selected', item === presentation);
          item.setAttribute('aria-pressed', String(item === presentation));
        });
        const needsPrice = presentation.dataset.priceConfirm === 'true';
        const label = presentation.dataset.presentation;
        dish.dataset.priceLabel = needsPrice ? 'Precio a consultar' : `S/ ${price}`;
        dish.querySelector('.dish-price').textContent = needsPrice ? 'Consultar' : `S/ ${price}`;
        quickOrder.href = `https://wa.me/51973765212?text=${encodeURIComponent(`Hola La Joya, quisiera ${label} de ${name}${needsPrice ? ' y consultar el precio' : ` (S/ ${price})`}`)}`;
        activateDish(dish);
      });
    });
  }
});

document.querySelectorAll('.menu-dish[data-dish]').forEach((dish) => {
  const imagePath = photoForDish(dish);
  const thumb = dish.querySelector('.dish-thumb');
  if (imagePath && thumb) {
    const image = document.createElement('img');
    image.src = `assets/${imagePath}`;
    image.alt = '';
    image.loading = 'lazy';
    thumb.replaceChildren(image);
  }
  dish.querySelectorAll('.portion-option').forEach((item) => {
    const selected = item.dataset.size === dish.dataset.size;
    item.classList.toggle('is-selected', selected);
    item.setAttribute('aria-pressed', String(selected));
  });
  dish.addEventListener('click', (event) => {
    if (event.target.closest('.dish-variant, .portion-option, .extra-option, .drink-presentation, .beverage-variant, .soda-brand-option, .dish-order, .quick-order')) return;
    activateDish(dish);
  });
  dish.addEventListener('keydown', (event) => {
    if (!['Enter', ' '].includes(event.key) || event.target !== dish) return;
    event.preventDefault();
    activateDish(dish);
  });
  dish.querySelectorAll('.dish-variant').forEach((variant) => {
    variant.addEventListener('click', (event) => {
      event.stopPropagation();
      dish.querySelectorAll('.dish-variant').forEach((item) => item.classList.toggle('is-selected', item === variant));
      dish.dataset.price = variant.dataset.price;
      dish.querySelector('.dish-price').textContent = `S/ ${variant.dataset.price}`;
      const orderLink = dish.querySelector('.dish-order');
      orderLink.href = `https://wa.me/51973765212?text=${encodeURIComponent(`Hola La Joya, quiero pedir ${dish.dataset.dish} ${variant.dataset.variant} (S/ ${variant.dataset.price})`)}`;
      orderLink.setAttribute('aria-label', `Pedir ${dish.dataset.dish} ${variant.dataset.variant} por WhatsApp`);
      activateDish(dish);
    });
  });
  dish.querySelectorAll('.beverage-variant').forEach((variant) => {
    variant.addEventListener('click', (event) => {
      event.stopPropagation();
      dish.querySelectorAll('.beverage-variant').forEach((item) => {
        item.classList.toggle('is-selected', item === variant);
        item.setAttribute('aria-pressed', String(item === variant));
      });
      dish.dataset.price = variant.dataset.price;
      dish.dataset.priceLabel = `S/ ${variant.dataset.price}`;
      dish.querySelector('.dish-price').textContent = `S/ ${variant.dataset.price}`;
      const orderLink = dish.querySelector('.quick-order');
      orderLink.href = `https://wa.me/51973765212?text=${encodeURIComponent(`Hola La Joya, quiero pedir ${dish.dataset.dish} ${variant.dataset.label} (S/ ${variant.dataset.price})`)}`;
      activateDish(dish);
    });
  });
  dish.querySelectorAll('.portion-option').forEach((portion) => {
    portion.addEventListener('click', (event) => {
      event.stopPropagation();
      dish.querySelectorAll('.portion-option').forEach((item) => {
        item.classList.toggle('is-selected', item === portion);
        item.setAttribute('aria-pressed', String(item === portion));
      });
      dish.dataset.price = portion.dataset.price;
      dish.dataset.size = portion.dataset.size;
      dish.querySelector('.dish-price').textContent = `S/ ${portion.dataset.price}`;
      dish.querySelector('.portion-description').textContent = portion.dataset.portion;
      const extras = [...dish.querySelectorAll('.extra-option.is-selected')].map((item) => item.dataset.extra);
      const extraMessage = extras.length ? `, extras: ${extras.join(', ')} (consultar precio)` : '';
      dish.querySelector('.dish-order').href = `https://wa.me/51973765212?text=${encodeURIComponent(`Hola La Joya, quiero pedir ${dish.dataset.dish} ${portion.dataset.label}${extraMessage} (S/ ${portion.dataset.price})`)}`;
      activateDish(dish);
    });
  });
  dish.querySelectorAll('.extra-option').forEach((extra) => {
    extra.addEventListener('click', (event) => {
      event.stopPropagation();
      extra.classList.toggle('is-selected');
      const extras = [...dish.querySelectorAll('.extra-option.is-selected')].map((item) => item.dataset.extra);
      const portion = dish.querySelector('.portion-option.is-selected');
      const label = portion ? `${portion.dataset.label}${extras.length ? `, extras: ${extras.join(', ')} (consultar precio)` : ''}` : extras.join(', ');
      dish.querySelector('.dish-order').href = `https://wa.me/51973765212?text=${encodeURIComponent(`Hola La Joya, quiero pedir ${dish.dataset.dish} ${label} (S/ ${dish.dataset.price})`)}`;
      activateDish(dish);
    });
  });
});
const firstDish = document.querySelector('#menu-panel-cilindro .menu-dish[data-dish]');
if (firstDish) activateDish(firstDish);
menuTabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    const selected = document.querySelector(`#menu-panel-${tab.dataset.menuTab} .menu-dish[data-dish]`);
    if (selected) activateDish(selected);
  });
});


const progress = document.querySelector('.scroll-progress span');
const topbar = document.querySelector('.topbar');
let scrollScheduled = false;
const updateScrollUI = () => {
  const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
  progress.style.transform = `scaleX(${maxScroll > 0 ? window.scrollY / maxScroll : 0})`;
  topbar.classList.toggle('is-scrolled', window.scrollY > 18);
  scrollScheduled = false;
};
window.addEventListener('scroll', () => {
  if (!scrollScheduled) {
    window.requestAnimationFrame(updateScrollUI);
    scrollScheduled = true;
  }
}, { passive: true });
updateScrollUI();

const navLinks = [...document.querySelectorAll('.navigation a[href^="#"]')];
const pageSections = navLinks.map((link) => document.querySelector(link.getAttribute('href'))).filter(Boolean);
const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    navLinks.forEach((link) => link.classList.toggle('is-active', link.hash === `#${entry.target.id}`));
  });
}, { rootMargin: '-32% 0px -58% 0px' });
pageSections.forEach((section) => sectionObserver.observe(section));
