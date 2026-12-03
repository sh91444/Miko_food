const catalog = [
  { id: 'chicken-shawarma', image: 'combo-twister', category: 'Донер и шаурма', name: 'Шаурма с курицей', description: 'Курица, свежие овощи и фирменный соус в тонком лаваше.', price: 1690 },
  { id: 'beef-doner', image: 'combo-2', category: 'Донер и шаурма', name: 'Донер классический', description: 'Сочная мясная начинка, овощи и соус на выбор.', price: 1790 },
  { id: 'cheese-shawarma', image: 'combo-twister', category: 'Донер и шаурма', name: 'Шаурма сырная', description: 'Курица, расплавленный сыр, овощи и чесночный соус.', price: 1890 },
  { id: 'doner-combo', image: 'combo-2', category: 'Комбо', name: 'Донер-комбо', description: 'Донер, картофель фри и напиток.', price: 2490 },
  { id: 'smash', image: 'smash', category: 'Бургеры', name: 'Смаш с сыром', description: 'Говяжья котлета, сыр и маринованные огурцы.', price: 1890 },
  { id: 'chicken-burger', image: 'chicken-burger', category: 'Бургеры', name: 'Чикен-бургер', description: 'Хрустящая курица, салат и сливочный соус.', price: 1590 },
  { id: 'fries', image: 'fries', category: 'Закуски', name: 'Картофель фри', description: 'Золотистый картофель с солью.', price: 690 },
  { id: 'strips', image: 'strips', category: 'Закуски', name: 'Куриные стрипсы', description: 'Куриное филе в хрустящей панировке.', price: 1290 },
  { id: 'lemon-mojito', image: 'lemon-mojito', category: 'Напитки', name: 'Лимонад «Мохито»', description: 'Лайм, мята и лёд.', price: 890 },
  { id: 'cola-can', image: 'cola-can', category: 'Напитки', name: 'Кола', description: 'Охлаждённая, 330 мл.', price: 590 },
];

const kazakhDishes = {
  'chicken-shawarma': ['Тауық шаурмасы', 'Тауық еті, балғын көкөністер және фирмалық тұздық жұқа лавашқа оралған.'],
  'beef-doner': ['Классикалық дөнер', 'Шырынды ет, көкөністер және таңдауыңыз бойынша тұздық.'],
  'cheese-shawarma': ['Ірімшікті шаурма', 'Тауық еті, еріген ірімшік, көкөністер және сарымсақ тұздығы.'],
  'doner-combo': ['Дөнер-комбо', 'Дөнер, фри картобы және сусын.'],
  smash: ['Ірімшікті смаш-бургер', 'Сиыр етінен жасалған котлет, ірімшік және маринадталған қияр.'],
  'chicken-burger': ['Тауық бургері', 'Қытырлақ тауық еті, салат жапырағы және кілегейлі тұздық.'],
  fries: ['Фри картобы', 'Тұз қосылған алтын түсті қытырлақ картоп.'],
  strips: ['Тауық стрипстері', 'Қытырлақ қабықшада қуырылған тауық сүбесі.'],
  'lemon-mojito': ['«Мохито» лимонады', 'Лайм, жалбыз және мұз.'],
  'cola-can': ['Кола', 'Салқындатылған, 330 мл.'],
};

const translations = {
  ru: {
    title: 'Miko Food · Меню', skip: 'Перейти к меню', home: 'Miko Food, главная',
    navigation: 'Разделы сайта', language: 'Язык сайта', menu: 'Меню', contacts: 'Контакты',
    location: 'Miko Food · Fast • Fresh • Tasty', burgers: 'Донер', andCombos: 'и шаурма',
    intro: 'Донер, шаурма, комбо и любимые закуски — выбирайте в меню Miko Food.',
    heroAlt: 'Донер, картофель фри и напиток', examplePrices: 'Пример меню и цен для презентации.',
    searchLabel: 'Поиск по меню', searchPlaceholder: 'Найти блюдо', categoryLabel: 'Категории',
    noResults: 'Ничего не нашли. Попробуйте другое название или категорию.',
    demo: 'Демонстрационный сайт · меню и цены примерные', directions: 'Как найти',
    addressLabel: 'Адрес', phoneLabel: 'Телефон', address: 'ул. Толе би, 19', map: 'Открыть в 2ГИС',
    cart: 'Корзина', close: 'Закрыть', total: 'Итого', checkout: 'Проверить заказ',
    openCart: 'Открыть корзину',
    increment: 'Добавить порцию', decrement: 'Убрать порцию', cartQuantity: 'В корзине',
    emptyCart: 'Корзина пуста. Добавьте блюдо из меню.',
    orderNote: 'Корзина собрана. В демоверсии заказ никуда не отправляется.',
    categories: {'Всё меню': 'Всё меню', 'Донер и шаурма': 'Донер и шаурма', 'Комбо': 'Комбо', 'Бургеры': 'Бургеры', 'Закуски': 'Закуски', 'Напитки': 'Напитки'},
  },
  kk: {
    title: 'Miko Food · Ас мәзірі', skip: 'Мәзірге өту', home: 'Miko Food, басты бет',
    navigation: 'Сайт бөлімдері', language: 'Сайт тілі', menu: 'Мәзір', contacts: 'Байланыс',
    location: 'Miko Food · Fast • Fresh • Tasty', burgers: 'Дөнер', andCombos: 'мен шаурма',
    intro: 'Miko Food мәзірінен дөнер, шаурма, комбо және тіскебасар таңдаңыз.',
    heroAlt: 'Дөнер, фри картобы және сусын',
    examplePrices: 'Мәзір мен бағалар таныстыру үшін мысал ретінде берілген.',
    searchLabel: 'Мәзірден іздеу', searchPlaceholder: 'Тағам іздеу', categoryLabel: 'Санаттар',
    noResults: 'Тағам табылмады. Басқа атауды немесе санатты таңдаңыз.',
    demo: 'Демо сайт · мәзір мен бағалар үлгі ретінде берілген', directions: 'Мекенжай',
    addressLabel: 'Мекенжай', phoneLabel: 'Телефон', address: 'Төле би көшесі, 19', map: '2GIS картасынан ашу',
    cart: 'Себет', close: 'Жабу', total: 'Барлығы', checkout: 'Тапсырысты тексеру',
    openCart: 'Себетті ашу',
    increment: 'Бір порция қосу', decrement: 'Бір порцияны алып тастау', cartQuantity: 'Себетте',
    emptyCart: 'Себет бос. Мәзірден тағам қосыңыз.',
    orderNote: 'Себет дайын. Демо нұсқада тапсырыс жіберілмейді.',
    categories: {'Всё меню': 'Барлық мәзір', 'Донер и шаурма': 'Дөнер мен шаурма', 'Комбо': 'Комбо', 'Бургеры': 'Бургерлер', 'Закуски': 'Тіскебасарлар', 'Напитки': 'Сусындар'},
  },
};
const byId = id => document.getElementById(id);
const priceFormat = new Intl.NumberFormat('ru-KZ');
const money = value => priceFormat.format(value) + ' ₸';
const cart = new Map();
const dialog = byId('cart');
const allCategories = 'Всё меню';
const categoryNames = [allCategories, ...new Set(catalog.map(item => item.category))];
let category = allCategories;
let language = 'ru';
try {
  const saved = localStorage.getItem('miko-food-language');
  if (saved === 'kk' || saved === 'ru') language = saved;
} catch {
  // The language switch also works when browser storage is unavailable.
}
const copy = () => translations[language];
const dishText = item => language === 'kk' ? kazakhDishes[item.id] : [item.name, item.description];

function renderLanguage() {
  const text = copy();
  document.documentElement.lang = language;
  document.title = text.title;
  document.querySelectorAll('[data-text]').forEach(element => {
    element.textContent = text[element.dataset.text];
  });
  document.querySelectorAll('[data-label]').forEach(element => {
    element.setAttribute('aria-label', text[element.dataset.label]);
  });
  document.querySelectorAll('[data-lang]').forEach(button => {
    button.setAttribute('aria-pressed', button.dataset.lang === language);
  });
  byId('search').placeholder = text.searchPlaceholder;
  byId('hero-image').alt = text.heroAlt;
  byId('announcement').textContent = '';
  renderCategories();
  renderProducts();
  renderCart();
}

function renderCategories() {
  byId('categories').innerHTML = categoryNames.map((name, index) =>
    `<button type="button" data-category="${index}" aria-pressed="${name === category}">${copy().categories[name] ?? name}</button>`
  ).join('');
}

function renderStepper(id, name, quantity) {
  const text = copy();
  return `
    <div class="stepper" data-stepper="${id}">
      <button type="button" class="secondary" data-id="${id}" data-change="-1" aria-label="${text.decrement}: ${name}" ${quantity === 0 ? 'disabled' : ''}>−</button>
      <span data-quantity>${quantity}</span>
      <button type="button" class="secondary" data-id="${id}" data-change="1" aria-label="${text.increment}: ${name}">+</button>
    </div>`;
}

function renderProducts() {
  const query = byId('search').value.trim().toLowerCase();
  const matches = catalog.filter(item =>
    (category === allCategories || category === item.category) &&
    [item.name, item.description, ...kazakhDishes[item.id]].some(value => value.toLowerCase().includes(query))
  );
  byId('empty-menu').hidden = matches.length > 0;
  byId('products').innerHTML = matches.map(item => {
    const [name, description] = dishText(item);
    return `
    <article class="product">
      <img src="images/${item.image ?? item.id}.webp" alt="" width="480" height="360" loading="lazy">
      <div class="product-info">
        <h3>${name}</h3>
        <p class="description">${description}</p>
        <div class="buy">
          <strong>${money(item.price)}</strong>
          ${renderStepper(item.id, name, cart.get(item.id) ?? 0)}
        </div>
      </div>
    </article>`;
  }).join('');
}

function renderCart() {
  const text = copy();
  const entries = catalog.filter(item => cart.has(item.id));
  const total = money(entries.reduce((sum, item) => sum + item.price * cart.get(item.id), 0));
  const priceButton = byId('open-cart');
  priceButton.textContent = total;
  priceButton.setAttribute('aria-label', `${text.openCart}: ${total}`);
  byId('cart-summary').hidden = entries.length === 0;
  byId('order-note').hidden = true;
  byId('total').textContent = total;
  byId('cart-items').innerHTML = entries.map(item => {
    const [name] = dishText(item);
    const quantity = cart.get(item.id);
    return `
    <div class="cart-row">
      <div><strong>${name}</strong><small>${money(item.price * quantity)}</small></div>
      ${renderStepper(item.id, name, quantity)}
    </div>`;
  }).join('') || `<p class="notice">${text.emptyCart}</p>`;
}

function updateCart(id, change) {
  const quantity = (cart.get(id) || 0) + change;
  if (quantity < 0) return;
  if (quantity > 0) cart.set(id, quantity);
  else cart.delete(id);
  renderCart();
  const productStepper = byId('products').querySelector(`[data-stepper="${id}"]`);
  if (productStepper) {
    productStepper.querySelector('[data-quantity]').textContent = quantity;
    const minus = productStepper.querySelector('[data-change="-1"]');
    if (quantity === 0 && document.activeElement === minus) {
      productStepper.querySelector('[data-change="1"]').focus();
    }
    minus.disabled = quantity === 0;
  }
  const [name] = dishText(catalog.find(item => item.id === id));
  byId('announcement').textContent = `${name}. ${copy().cartQuantity}: ${quantity}. ${copy().total}: ${byId('total').textContent}.`;
}

document.querySelectorAll('[data-lang]').forEach(button => {
  button.addEventListener('click', () => {
    language = button.dataset.lang;
    try {
      localStorage.setItem('miko-food-language', language);
    } catch {
      // Changes remain active for the current page.
    }
    renderLanguage();
  });
});
byId('categories').addEventListener('click', event => {
  const button = event.target.closest('button');
  if (!button) return;
  byId('categories').querySelector('[aria-pressed="true"]').setAttribute('aria-pressed', 'false');
  button.setAttribute('aria-pressed', 'true');
  category = categoryNames[Number(button.dataset.category)];
  renderProducts();
});
byId('search').addEventListener('input', renderProducts);
byId('products').addEventListener('click', event => {
  const button = event.target.closest('[data-change]');
  if (button) updateCart(button.dataset.id, Number(button.dataset.change));
});
byId('cart-items').addEventListener('click', event => {
  const button = event.target.closest('[data-change]');
  if (!button) return;
  const { id, change } = button.dataset;
  updateCart(id, Number(change));
  const replacement = byId('cart-items').querySelector(`[data-id="${id}"][data-change="${change}"]`);
  (replacement || dialog.querySelector('form button')).focus();
});
byId('open-cart').addEventListener('click', () => dialog.showModal());
byId('checkout').addEventListener('click', () => {
  const note = byId('order-note');
  note.hidden = false;
  note.textContent = copy().orderNote;
});
renderLanguage();









