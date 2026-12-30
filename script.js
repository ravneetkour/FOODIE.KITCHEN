// Recipe data: name | category | veg | prep | cook | level | rating | calories,protein,carbs,fat | description | ingredients for 4 (qty unit name) | steps
const RAW = `
Butter Chicken|Indian|0|20|35|Medium|4.9|490,32,14,34|Tender chicken in a creamy tomato gravy.|600 g chicken;150 g yogurt;400 g tomatoes;40 g butter;60 ml cream;2 tsp garam masala;1 tsp salt|Marinate chicken in yogurt, salt and masala.;Sear until browned.;Cook tomatoes in butter and blend.;Simmer chicken in the sauce until cooked through.;Stir in cream.
Shahi Paneer|Indian|1|15|25|Medium|4.7|420,17,16,33|Paneer in a rich cashew gravy.|400 g paneer;2 pieces onions;3 pieces tomatoes;40 g cashews;60 ml cream;1 tsp garam masala;1 tsp salt|Boil onions, tomatoes and cashews.;Blend smooth.;Simmer with spices.;Add paneer and cream.
Vegetable Biryani|Indian|1|25|40|Hard|4.8|430,10,70,12|Fragrant rice layered with vegetables.|300 g basmati rice;400 g mixed vegetables;150 g yogurt;2 pieces onions;2 tbsp biryani masala;1.5 tsp salt|Soak rice and boil until three-quarters done.;Fry onions until golden.;Cook vegetables with yogurt and masala.;Layer rice over vegetables.;Cover and cook on low heat.
Masala Dosa|Indian|1|20|25|Medium|4.7|350,8,58,10|Crisp dosa with spiced potato filling.|600 ml dosa batter;4 pieces boiled potatoes;1 piece onion;1 tsp mustard seeds;0.5 tsp turmeric;2 tbsp oil;1 tsp salt|Temper mustard seeds, then fry onion.;Add potatoes, turmeric and salt.;Spread batter thinly on a hot pan.;Cook until crisp, fill and fold.
White Sauce Pasta|Italian|1|10|20|Easy|4.6|450,13,56,19|Creamy, cheesy pasta.|300 g pasta;40 g butter;30 g flour;500 ml milk;60 g cheese;1 tsp oregano;1 tsp salt|Boil pasta.;Cook flour in butter.;Whisk in milk until thick.;Add cheese, oregano and pasta.
Veg Manchurian|Chinese|1|20|20|Medium|4.5|320,7,38,16|Vegetable balls in a tangy sauce.|400 g grated cabbage and carrot;60 g cornflour;30 g flour;3 tbsp soy sauce;2 tbsp chilli sauce;4 pieces garlic cloves;300 ml oil for frying|Mix vegetables with flours and shape balls.;Fry carefully until golden.;Saute garlic and add sauces with water.;Thicken and toss in the balls.
Pizza|Italian,Fast Food|1|90|15|Medium|4.8|520,19,68,19|Home-made cheese and vegetable pizza.|400 g flour;7 g dry yeast;250 ml warm water;120 g pizza sauce;200 g mozzarella;150 g vegetables;1 tsp salt|Knead flour, yeast, salt and water.;Let rise for 1 hour.;Roll out and add toppings.;Bake at 230 C for about 15 minutes.
Burger|Fast Food|1|20|15|Easy|4.5|430,11,55,18|Crispy veg patty in a soft bun.|4 pieces burger buns;3 pieces boiled potatoes;100 g peas;50 g breadcrumbs;4 pieces cheese slices;4 tbsp mayonnaise;1 tsp salt|Mash potatoes, peas and salt.;Shape and crumb four patties.;Pan-fry until crisp.;Assemble in toasted buns.
Chocolate Cake|Desserts|1|15|35|Medium|4.9|380,6,52,17|Soft and rich eggless cake.|180 g flour;40 g cocoa;180 g sugar;240 ml milk;80 ml oil;1.5 tsp baking powder;1 tbsp vinegar|Heat oven to 180 C.;Whisk dry ingredients.;Add milk, oil and vinegar.;Bake about 35 minutes until a skewer comes out clean.
Gulab Jamun|Desserts,Indian|1|20|30|Hard|4.9|310,5,48,11|Soft dumplings in cardamom syrup.|200 g khoya;40 g flour;300 g sugar;300 ml water;4 pieces cardamom;300 ml oil for frying;1 tbsp milk|Boil sugar, water and cardamom into syrup.;Knead khoya, flour and milk.;Roll smooth balls.;Fry on low heat until brown.;Soak in warm syrup for 1 hour.
Dal Makhani|Indian|1|480|60|Medium|4.8|340,14,40,14|Slow-cooked creamy black lentils.|200 g black urad dal;50 g rajma;300 g tomato puree;40 g butter;60 ml cream;2 tsp ginger-garlic paste;1.5 tsp salt|Soak dal and rajma overnight.;Pressure cook until very soft.;Cook tomato and ginger-garlic in butter.;Add dal and simmer.;Finish with cream.
Paneer Tikka|Indian,Healthy|1|40|20|Easy|4.7|280,18,9,19|Smoky grilled paneer and peppers.|400 g paneer;150 g yogurt;2 pieces capsicums;1 piece onion;2 tsp tikka masala;1 tbsp oil;1 tsp salt|Mix yogurt, masala, oil and salt.;Marinate paneer and vegetables.;Skewer them.;Grill, turning, until lightly charred.
Egg Fried Rice|Chinese|0|10|15|Easy|4.4|400,13,58,13|Quick rice with egg and vegetables.|600 g cooked rice;4 pieces eggs;200 g vegetables;2 tbsp soy sauce;2 tbsp oil;0.5 tsp pepper|Scramble eggs until set and remove.;Stir-fry vegetables.;Add cold rice and soy sauce.;Return eggs and toss until hot.
Vegetable Oats|Healthy|1|5|15|Easy|4.3|220,8,36,5|A warm, filling breakfast.|160 g oats;200 g vegetables;800 ml water;1 tsp cumin;1 tbsp oil;1 tsp salt|Fry cumin and vegetables.;Add water and salt.;Stir in oats and cook until thick.
Sprout Salad|Healthy|1|15|5|Easy|4.4|180,11,28,3|Crunchy, protein-rich salad.|300 g moong sprouts;1 piece cucumber;2 pieces tomatoes;2 tbsp lemon juice;1 tsp chaat masala|Steam sprouts for 5 minutes and cool.;Chop vegetables.;Toss with lemon and masala.
Mint Buttermilk|Healthy|1|10|0|Easy|4.5|70,4,7,3|A cooling low-calorie drink.|400 g yogurt;600 ml cold water;20 g mint;1 tsp roasted cumin;0.5 tsp salt|Blend yogurt, mint and salt.;Add water and whisk.;Sprinkle cumin and serve chilled.`;

const recipes = RAW.trim().split('\n').map((line, i) => {
  const [name, cats, veg, prep, cook, level, rating, nut, desc, ing, steps] = line.split('|');
  const c = cats.split(',');
  c.push(veg === '1' ? 'Vegetarian' : 'Non-Vegetarian');
  return { i, name, c, veg: veg === '1', prep: +prep, cook: +cook, level, rating, nut: nut.split(','), desc, ing: ing.split(';'), steps: steps.split(';'), img: `images/recipes/${i}.jpg` };
});
const CATS = ['Indian', 'Chinese', 'Italian', 'Fast Food', 'Vegetarian', 'Non-Vegetarian', 'Healthy', 'Desserts'];
const $ = id => document.getElementById(id);

// Favourites are saved in localStorage
let favs = [];
try { favs = JSON.parse(localStorage.getItem('favs')) || []; } catch (e) {}

const card = r => `<article class="box card"><img src="${r.img}" alt="${r.name}">
<button class="heart ${favs.includes(r.name) ? 'on' : ''}" data-fav="${r.i}" aria-label="Favourite ${r.name}"><i class="fa-solid fa-heart"></i></button>
<div><h3>${r.name}</h3><p>${r.desc}</p><p>⏱ ${r.cook} min cooking · ${r.level} · ★ ${r.rating}</p><button class="btn" data-view="${r.i}">View Recipe</button></div></article>`;

// Search, filter and sort
function render() {
  let out = recipes.filter(r => r.name.toLowerCase().includes($('q').value.trim().toLowerCase())
    && (!$('cat').value || r.c.includes($('cat').value)) && r.cook <= +$('time').value
    && (!$('diet').value || r.veg === ($('diet').value === 'veg')));
  if ($('sort').value) out.sort((a, b) => a.name.localeCompare(b.name) * ($('sort').value === 'az' ? 1 : -1));
  $('list').innerHTML = out.map(card).join('');
  $('none').hidden = out.length > 0;
  const saved = recipes.filter(r => favs.includes(r.name));
  $('favs').innerHTML = saved.map(card).join('') || '<p>Tap a heart to save a recipe here.</p>';
  $('count').textContent = saved.length;
}
$('cat').innerHTML = '<option value="">All categories</option>' + CATS.map(c => `<option>${c}</option>`).join('');
$('cats').innerHTML = CATS.map((c, i) => `<button class="tile" data-cat="${c}"><img src="images/recipes/${[0, 5, 4, 7, 1, 12, 14, 8][i]}.jpg" alt="">${c}</button>`).join('');
$('health').innerHTML = [['Healthy breakfast', 13], ['Protein-rich meal', 14], ['Low-calorie recipe', 14], ['Healthy drink', 15], ['Weight-conscious idea', 13]]
  .map(([t, i]) => `<button class="tile" data-view="${i}"><img src="${recipes[i].img}" alt="">${t}<br>${recipes[i].name}</button>`).join('');
['q', 'cat', 'time', 'diet', 'sort'].forEach(id => $(id).oninput = render);

// Recipe details and cooking mode
let current, servings = 4, step = 0, left = 300, timer = null;
const fmt = n => Math.round(n * 100) / 100;
const ingredients = () => current.ing.map(t => {
  const [q, ...rest] = t.split(' ');
  return `<label><input type="checkbox"> <span>${fmt(q * servings / 4)} ${rest.join(' ').replace(/^pieces? /, '')}</span></label>`;
}).join('');
const clock = () => { if ($('clock')) $('clock').textContent = `${Math.floor(left / 60)}:${String(left % 60).padStart(2, '0')}`; };
const stop = () => { clearInterval(timer); timer = null; };

function openRecipe(r) {
  current = r; servings = 4; step = 0; stop(); left = 300;
  $('modal').innerHTML = `<button class="btn" id="close">Close</button><img src="${r.img}" alt="${r.name}"><h2>${r.name}</h2>
  <p>Prep ${r.prep} min · Cook ${r.cook} min · Total ${r.prep + r.cook} min · ${r.level}</p>
  <div class="row">Servings <button class="btn" id="less" aria-label="Fewer servings">−</button><b id="serv">4</b><button class="btn" id="more" aria-label="More servings">+</button></div>
  <h3>Ingredients</h3><div id="ings">${ingredients()}</div>
  <h3>Method</h3><ol>${r.steps.map(s => `<li>${s}</li>`).join('')}</ol>
  <h3>Nutrition per serving (approximate)</h3><p>${r.nut[0]} kcal · Protein ${r.nut[1]} g · Carbs ${r.nut[2]} g · Fat ${r.nut[3]} g</p>
  <div class="row"><button class="btn green" id="start">Start Cooking</button></div>
  <div id="mode" class="box" hidden><p id="stepNo"></p><progress id="bar" max="${r.steps.length}"></progress><h3 id="stepText"></h3>
  <div class="row"><button class="btn" id="prev">Previous</button><button class="btn" id="next">Next</button></div>
  <div class="clock" id="clock"></div><label>Timer minutes <input type="number" id="mins" min="1" value="5"></label>
  <div class="row"><button class="btn green" id="go">Start</button><button class="btn" id="pause">Pause</button><button class="btn" id="reset">Reset</button></div></div>`;
  $('modal').showModal();
}
function showStep() {
  $('stepNo').textContent = `Step ${step + 1} of ${current.steps.length}`;
  $('stepText').textContent = current.steps[step];
  $('bar').value = step + 1;
  $('prev').disabled = step === 0; $('next').disabled = step === current.steps.length - 1;
}
const actions = {
  close: () => $('modal').close(),
  less: () => changeServings(-1), more: () => changeServings(1),
  start: () => { $('mode').hidden = false; showStep(); clock(); $('mode').scrollIntoView(); },
  prev: () => { step--; showStep(); }, next: () => { step++; showStep(); },
  go: () => { if (!timer && left > 0) timer = setInterval(() => { left--; clock(); if (left <= 0) { stop(); $('clock').textContent = 'Time is up!'; } }, 1000); },
  pause: stop,
  reset: () => { stop(); left = Math.max(1, +$('mins').value || 5) * 60; clock(); },
  searchBtn: () => { $('recipes').scrollIntoView(); $('q').focus({ preventScroll: true }); },
  burger: () => $('nav').classList.toggle('open')
};
function changeServings(d) { servings = Math.max(1, servings + d); $('serv').textContent = servings; $('ings').innerHTML = ingredients(); }

// One click listener handles all buttons
document.addEventListener('click', e => {
  const b = e.target.closest('button, nav a');
  if (!b) return;
  if (b.matches('nav a')) $('nav').classList.remove('open');
  else if (b.dataset.view) openRecipe(recipes[b.dataset.view]);
  else if (b.dataset.fav) {
    const n = recipes[b.dataset.fav].name;
    favs = favs.includes(n) ? favs.filter(x => x !== n) : [...favs, n];
    try { localStorage.setItem('favs', JSON.stringify(favs)); } catch (err) {}
    render();
  } else if (b.dataset.cat) { $('q').value = ''; $('time').value = '999'; $('diet').value = ''; $('cat').value = b.dataset.cat; render(); $('recipes').scrollIntoView(); }
  else if (actions[b.id]) actions[b.id]();
});
document.addEventListener('change', e => { if (e.target.id === 'mins') actions.reset(); });
$('modal').addEventListener('close', stop);
$('heroForm').onsubmit = e => { e.preventDefault(); $('q').value = $('heroSearch').value; $('cat').value = ''; $('time').value = '999'; $('diet').value = ''; render(); $('recipes').scrollIntoView(); };

// Form validation (demo only: nothing is sent to a server)
$('contactForm').onsubmit = e => {
  e.preventDefault();
  const d = Object.fromEntries(new FormData(e.target));
  const error = d.fullname.trim().length < 2 ? 'Enter your full name.' : !/^\S+@\S+\.\S+$/.test(d.email) ? 'Enter a valid email address.'
    : !d.subject.trim() ? 'Enter a subject.' : d.message.trim().length < 10 ? 'Write at least 10 characters.' : '';
  $('msg').textContent = error || 'Details look good. This demo does not send messages yet.';
  if (!error) e.target.reset();
};
$('news').onsubmit = e => { e.preventDefault(); $('newsMsg').textContent = 'Email checked. This demo does not save subscriptions yet.'; e.target.reset(); };
render();
