/* Generated from ES modules; rebuild with tools/build-offline.py. */
(()=>{
const perfumes = [
  {
    "id": "rose",
    "name": "Rose de soie",
    "family": "Цветочные",
    "notes": "Роза · пион · мускус",
    "mood": "Нежность",
    "occasion": "день",
    "top": "Бергамот",
    "heart": "Роза, пион",
    "base": "Белый мускус",
    "description": "Мягкая цветочная композиция: лепестки розы и пиона на спокойной мускусной основе."
  },
  {
    "id": "citrus",
    "name": "Matin clair",
    "family": "Цитрусовые",
    "notes": "Бергамот · нероли · кедр",
    "mood": "Свежесть",
    "occasion": "день",
    "top": "Бергамот, лимон",
    "heart": "Нероли",
    "base": "Кедр",
    "description": "Светлая цитрусовая зарисовка с зелёным оттенком нероли и сухим древесным завершением."
  },
  {
    "id": "iris",
    "name": "Iris poudré",
    "family": "Цветочные",
    "notes": "Ирис · фиалка · сандал",
    "mood": "Нежность",
    "occasion": "вечер",
    "top": "Фиалка",
    "heart": "Ирис",
    "base": "Сандал",
    "description": "Пудровая композиция, в которой прохладная фиалка соединяется с мягким ирисом."
  },
  {
    "id": "amber",
    "name": "Ambre velours",
    "family": "Амбровые",
    "notes": "Мандарин · ваниль · бензоин",
    "mood": "Тепло",
    "occasion": "вечер",
    "top": "Мандарин",
    "heart": "Ваниль",
    "base": "Бензоин",
    "description": "Тёплый демонстрационный аккорд ванили и смолистого бензоина с цитрусовым началом."
  },
  {
    "id": "wood",
    "name": "Bois tendre",
    "family": "Древесные",
    "notes": "Кардамон · кедр · сандал",
    "mood": "Тепло",
    "occasion": "день",
    "top": "Кардамон",
    "heart": "Кедр",
    "base": "Сандал",
    "description": "Спокойная древесная композиция с пряным началом и мягкой сандаловой базой."
  },
  {
    "id": "peony",
    "name": "Pivoine libre",
    "family": "Цветочные",
    "notes": "Груша · пион · мускус",
    "mood": "Свежесть",
    "occasion": "вечер",
    "top": "Груша",
    "heart": "Пион",
    "base": "Мускус",
    "description": "Воздушный цветочный образ с сочным грушевым началом и прозрачной мускусной базой."
  }
];
function read(key, fallback) {
  try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch { return fallback; }
}
function write(key, value) {
  try { localStorage.setItem(key, JSON.stringify(value)); return true; } catch { return false; }
}

const $ = selector => document.querySelector(selector);
const stored = read('eclat-favorites', []);
let favorites = new Set(Array.isArray(stored) ? stored.filter(id => perfumes.some(p => p.id === id)) : []);
let toastTimer;
function notify(message) {
  const toast = $('.toast');
  toast.textContent = message;
  toast.classList.add('is-visible');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('is-visible'), 2600);
}
function saveButton(p) {
  const saved = favorites.has(p.id);
  return `<button class="card__save" data-save="${p.id}" aria-pressed="${saved}" aria-label="${saved ? 'Удалить из избранного' : 'В избранное'}: ${p.name}">${saved ? '♥' : '♡'}</button>`;
}
function card(p) {
  return `<article class="card"><div class="card__visual"><a href="perfume.html?id=${p.id}" aria-label="Подробнее о ${p.name}"><img src="assets/${p.id}.svg" alt="Авторский флакон ${p.name}" width="400" height="460" loading="lazy"></a>${saveButton(p)}</div><div class="card__body"><span class="card__family">${p.family}</span><h3><a href="perfume.html?id=${p.id}">${p.name}</a></h3><p>${p.notes}</p></div></article>`;
}
function renderFavorites() {
  if (!$('#favorites')) return;
  const list = perfumes.filter(p => favorites.has(p.id));
  $('#favorite-count').textContent = `Сохранено композиций: ${list.length}`;
  $('#favorites').innerHTML = list.length ? list.map(card).join('') : '<div class="empty"><h2>Пока здесь чистый лист</h2><p>Нажми на сердечко у понравившейся композиции.</p><a class="button" href="catalog.html">Заглянуть в коллекцию ↗</a></div>';
}
document.addEventListener('click', event => {
  const button = event.target.closest('[data-save]');
  if (!button) return;
  const id = button.dataset.save;
  if (!perfumes.some(p => p.id === id)) return;
  favorites.has(id) ? favorites.delete(id) : favorites.add(id);
  const persisted = write('eclat-favorites', [...favorites]);
  document.querySelectorAll(`[data-save="${id}"]`).forEach(b => {
    b.setAttribute('aria-pressed', String(favorites.has(id)));
    const p = perfumes.find(p => p.id === id);
    b.setAttribute('aria-label', `${favorites.has(id) ? 'Удалить из избранного' : 'В избранное'}: ${p.name}`);
    b.textContent = favorites.has(id) ? '♥' : '♡';
  });
  renderFavorites();
  notify(!persisted ? 'Сохранено до закрытия страницы: хранилище недоступно' : favorites.has(id) ? 'Композиция в избранном' : 'Композиция удалена из избранного');
});
const themeButton = $('.theme');
function updateThemeLabel() { themeButton.setAttribute('aria-label', document.documentElement.dataset.theme === 'dark' ? 'Включить светлую тему' : 'Включить тёмную тему'); }
updateThemeLabel();
themeButton.addEventListener('click', () => {
  const theme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
  document.documentElement.dataset.theme = theme;
  try { localStorage.setItem('eclat-theme', theme); } catch { notify('Тема изменена только на этой странице'); }
  updateThemeLabel();
});
$('.header__menu').addEventListener('click', event => {
  const open = $('#nav').classList.toggle('is-open');
  event.currentTarget.setAttribute('aria-expanded', String(open));
});
if ($('#featured')) $('#featured').innerHTML = perfumes.slice(0, 3).map(card).join('');
if ($('#filters')) {
  const form = $('#filters');
  const query = new URLSearchParams(location.search);
  form.elements.q.value = (query.get('q') || '').slice(0, 100);
  if ([...form.elements.family.options].some(o => o.value === query.get('family'))) form.elements.family.value = query.get('family');
  function filter() {
    const q = form.elements.q.value.trim().toLocaleLowerCase('ru');
    const family = form.elements.family.value;
    let list = perfumes.filter(p => (!family || p.family === family) && `${p.name} ${p.notes} ${p.family}`.toLocaleLowerCase('ru').includes(q));
    if (form.elements.sort.value === 'name') list.sort((a,b) => a.name.localeCompare(b.name));
    $('#count').textContent = `Найдено композиций: ${list.length} из ${perfumes.length}`;
    $('#catalog').innerHTML = list.length ? list.map(card).join('') : '<div class="empty"><h2>Пока без совпадений</h2><p>Попробуй другую ноту или сбрось фильтры.</p></div>';
  }
  form.addEventListener('submit', e => e.preventDefault());
  form.addEventListener('input', filter);
  form.addEventListener('change', filter);
  form.addEventListener('reset', () => setTimeout(filter, 0));
  filter();
}
if ($('#detail')) {
  const p = perfumes.find(p => p.id === new URLSearchParams(location.search).get('id'));
  if (!p) $('#detail').innerHTML = '<div class="empty"><h1>Композиция не найдена</h1><p>Выбери аромат из коллекции.</p><a class="button" href="catalog.html">Открыть коллекцию</a></div>';
  else {
    document.title = `${p.name} — Éclat`;
    $('#detail').innerHTML = `<article class="detail"><div class="detail__art"><img src="assets/${p.id}.svg" alt="Авторский флакон ${p.name}" width="400" height="460"></div><div><p class="eyebrow">${p.family} / Коллекция Éclat</p><h1>${p.name}</h1><p class="lead">${p.description}</p><div class="detail__notes"><div><strong>НАЧАЛО</strong><span>${p.top}</span></div><div><strong>СЕРДЦЕ</strong><span>${p.heart}</span></div><div><strong>БАЗА</strong><span>${p.base}</span></div></div><p>Настроение: ${p.mood.toLowerCase()} · ${p.occasion === 'день' ? 'на каждый день' : 'для вечера'}</p><div style="position:relative;min-height:60px;padding:12px 0 0 62px">${saveButton(p)}<span>Сохранить в личную подборку</span></div><p class="muted"><small>Авторская демонстрационная композиция. Описание передаёт задуманный образ, а не состав реального товара.</small></p></div></article>`;
  }
}
if ($('#finder')) {
  const form = $('#finder');
  form.addEventListener('submit', event => {
    event.preventDefault();
    const mood = form.elements.mood.value;
    const occasion = form.elements.occasion.value;
    const ranked = perfumes.map(p => ({ p, score: (p.mood === mood ? 2 : 0) + (p.occasion === occasion ? 1 : 0) })).sort((a,b) => b.score - a.score);
    const best = ranked.filter(x => x.score === ranked[0].score);
    $('#recommendation').innerHTML = `<h2>Тебе может понравиться</h2><p>Совпадение по выбранному настроению${occasion === 'любой' ? '' : ' и приоритету времени дня'}. Это подсказка для знакомства с коллекцией.</p><div class="grid">${best.map(x => card(x.p)).join('')}</div>`;
  });
  form.addEventListener('reset', () => { $('#recommendation').replaceChildren(); });
}
renderFavorites();
})();