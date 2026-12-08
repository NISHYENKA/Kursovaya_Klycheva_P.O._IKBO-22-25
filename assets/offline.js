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
let selectedScents = [];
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
function comparison(list) {
  const panel = $('#scent-comparison');
  panel.hidden = list.length < 2;
  if (panel.hidden) {
    panel.replaceChildren();
    selectedScents = [];
    return;
  }
  selectedScents = selectedScents.filter(id => list.some(p => p.id === id));
  for (const p of list) {
    if (selectedScents.length === 2) break;
    if (!selectedScents.includes(p.id)) selectedScents.push(p.id);
  }
  panel.innerHTML = `<h2>Сравнить ароматы</h2><div class="scent-comparison__choices">${selectedScents.map((id,i) =>
    `<label>${i === 0 ? 'Первый аромат' : 'Второй аромат'}<select data-comparison-index="${i}">${list.map(p =>
      `<option value="${p.id}" ${p.id === id ? 'selected' : ''} ${selectedScents[1-i] === p.id ? 'disabled' : ''}>${p.name}</option>`).join('')}</select></label>`
  ).join('')}</div><div id="scent-comparison-result" aria-live="polite"></div>`;
  refreshComparison();
  panel.onchange = event => {
    const field = event.target.closest('select[data-comparison-index]');
    if (!field) return;
    selectedScents[Number(field.dataset.comparisonIndex)] = field.value;
    for (const select of panel.querySelectorAll('select')) {
      const other = selectedScents[1-Number(select.dataset.comparisonIndex)];
      for (const option of select.options) option.disabled = option.value === other;
    }
    refreshComparison();
  };
}

function refreshComparison() {
  const result = $('#scent-comparison-result');
  const pair = selectedScents.map(id => perfumes.find(p => p.id === id));
  const layers = [['top','Начало'], ['heart','Сердце'], ['base','База']];
  const notes = p => new Set(layers.flatMap(([key]) => p[key].split(',').map(note => note.trim().toLocaleLowerCase('ru'))));
  const shared = [...notes(pair[0])].filter(note => notes(pair[1]).has(note));
  result.innerHTML = `<table class="note-compare"><thead><tr><th scope="col">Уровень</th>${pair.map(p => `<th scope="col">${p.name}</th>`).join('')}</tr></thead>
  <tbody>${layers.map(([key,label]) => `<tr><th scope="row">${label}</th>${pair.map(p => `<td>${p[key].split(',').map(note => shared.includes(note.trim().toLocaleLowerCase('ru')) ? `<mark>${note.trim()}</mark>` : note.trim()).join(', ')}</td>`).join('')}</tr>`).join('')}</tbody></table>
  <p>${shared.length ? 'Общие ноты: '+shared.join(', ') : 'Общих нот в описаниях нет.'}</p>`;
}

function renderFavorites() {
  if (!$('#favorites')) return;
  const list = perfumes.filter(p => favorites.has(p.id));
  comparison(list);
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
    $('#detail').innerHTML = `<article class="detail"><div class="detail__art"><img src="assets/${p.id}.svg" alt="Авторский флакон ${p.name}" width="400" height="460"></div><div><p class="eyebrow">${p.family} / Коллекция Éclat</p><h1>${p.name}</h1><p class="lead">${p.description}</p><div class="detail__notes note-pyramid" aria-label="Пирамида нот"><details open><summary>Начало</summary><p>${p.top}</p></details><details><summary>Сердце</summary><p>${p.heart}</p></details><details><summary>База</summary><p>${p.base}</p></details></div><p>Настроение: ${p.mood.toLowerCase()} · ${p.occasion === 'день' ? 'на каждый день' : 'для вечера'}</p><div style="position:relative;min-height:60px;padding:12px 0 0 62px">${saveButton(p)}<span>Сохранить в личную подборку</span></div><p class="muted"><small>Авторская демонстрационная композиция. Описание передаёт задуманный образ, а не состав реального товара.</small></p></div></article>`;
  }
}
if ($('#finder')) {
  const form = $('#finder');
  const [moods, occasions] = form.querySelectorAll('fieldset');
  const next = $('#finder-next');
  const back = $('#finder-back');
  const submit = form.querySelector('[type=submit]');
  const progress = $('#finder-step');
  const output = $('#recommendation');
  function setStep(second, moveFocus = false) {
    moods.hidden = second;
    occasions.hidden = !second;
    next.hidden = second;
    back.hidden = submit.hidden = !second;
    progress.textContent = second ? 'Вопрос 2 из 2' : 'Вопрос 1 из 2';
    if (moveFocus) (second ? occasions : moods).querySelector('input').focus();
  }
  next.addEventListener('click', () => {
    if (!form.elements.mood.value) {
      moods.querySelector('input').reportValidity();
      return;
    }
    setStep(true, true);
  });
  back.addEventListener('click', () => setStep(false, true));
  setStep(false);
  form.addEventListener('submit', event => {
    event.preventDefault();
    const mood = form.elements.mood.value;
    const occasion = form.elements.occasion.value;
    if (!mood || !occasion) return;
    const ranked = perfumes.map(p => ({ p, score: (p.mood === mood ? 2 : 0) + (p.occasion === occasion ? 1 : 0) })).sort((a,b) => b.score - a.score);
    const best = ranked.filter(x => x.score === ranked[0].score);
    output.innerHTML = `<h2>Тебе может понравиться</h2><p>Совпадение по выбранному настроению${occasion === 'любой' ? '' : ' и приоритету времени дня'}. Это подсказка для знакомства с коллекцией.</p><div class="grid">${best.map(x => card(x.p)).join('')}</div>`;
  });
  form.addEventListener('reset', () => {
    output.replaceChildren();
    setStep(false);
  });
}
renderFavorites();
})();