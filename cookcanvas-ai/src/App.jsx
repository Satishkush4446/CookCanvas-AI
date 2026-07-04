import { useState } from 'react';
import './App.css';

// ─── Meal Database ───────────────────────────────────────────────────────────
const MEAL_DB = {
  veg: {
    breakfast: [
      { name: 'Poha', time: 15, costPer: 30, ingredients: ['poha', 'onion', 'peanuts', 'oil', 'mustard seeds', 'curry leaves'], steps: ['Rinse poha and drain.', 'Temper mustard seeds in oil.', 'Add onion, cook till soft.', 'Add poha, peanuts, salt, lemon.'] },
      { name: 'Upma', time: 20, costPer: 25, ingredients: ['semolina', 'onion', 'tomato', 'oil', 'mustard seeds', 'water'], steps: ['Dry roast semolina till golden.', 'Temper mustard seeds in oil.', 'Add onion and tomato.', 'Add water and semolina, stir well.'] },
      { name: 'Paratha with Curd', time: 30, costPer: 40, ingredients: ['wheat flour', 'potato', 'curd', 'oil', 'spices'], steps: ['Knead wheat flour dough.', 'Make potato filling with spices.', 'Stuff and roll parathas.', 'Cook on tawa with oil.'] },
      { name: 'Idli Sambar', time: 30, costPer: 35, ingredients: ['idli batter', 'toor dal', 'tomato', 'onion', 'tamarind'], steps: ['Steam idlis in moulds.', 'Cook toor dal with tomato.', 'Add tamarind, onion, sambar powder.', 'Serve hot.'] },
    ],
    lunch: [
      { name: 'Dal Rice', time: 30, costPer: 50, ingredients: ['toor dal', 'rice', 'onion', 'tomato', 'ghee', 'spices'], steps: ['Cook rice separately.', 'Boil dal with tomato and turmeric.', 'Prepare tadka with ghee and spices.', 'Mix tadka into dal and serve.'] },
      { name: 'Rajma Chawal', time: 45, costPer: 65, ingredients: ['rajma', 'rice', 'onion', 'tomato', 'spices', 'cream'], steps: ['Soak rajma overnight.', 'Pressure cook rajma.', 'Prepare masala with onion-tomato.', 'Simmer rajma in masala.'] },
      { name: 'Vegetable Pulao', time: 30, costPer: 55, ingredients: ['rice', 'mixed vegetables', 'onion', 'oil', 'whole spices', 'mint'], steps: ['Sauté whole spices in oil.', 'Add onion and vegetables.', 'Add washed rice and water 1:2.', 'Cover and cook till done.'] },
      { name: 'Aloo Sabzi with Roti', time: 25, costPer: 40, ingredients: ['potato', 'wheat flour', 'onion', 'tomato', 'oil', 'spices'], steps: ['Boil and dice potatoes.', 'Cook onion-tomato masala.', 'Add potato and simmer.', 'Roll and cook rotis.'] },
    ],
    dinner: [
      { name: 'Paneer Butter Masala with Roti', time: 30, costPer: 90, ingredients: ['paneer', 'butter', 'tomato', 'cream', 'spices', 'wheat flour'], steps: ['Blend tomatoes and cashews.', 'Cook in butter with spices.', 'Add paneer cubes and cream.', 'Serve with fresh rotis.'] },
      { name: 'Mixed Veg Khichdi', time: 25, costPer: 45, ingredients: ['rice', 'moong dal', 'mixed vegetables', 'ghee', 'turmeric', 'cumin'], steps: ['Wash rice and dal together.', 'Sauté vegetables in ghee.', 'Add rice, dal and double water.', 'Pressure cook 3 whistles.'] },
      { name: 'Chole with Bhatura', time: 45, costPer: 70, ingredients: ['chickpeas', 'onion', 'tomato', 'maida', 'spices', 'oil'], steps: ['Boil soaked chickpeas.', 'Make spicy onion-tomato masala.', 'Simmer chole in masala.', 'Deep fry bhatura dough balls.'] },
      { name: 'Palak Dal with Rice', time: 30, costPer: 50, ingredients: ['spinach', 'moong dal', 'rice', 'garlic', 'oil', 'spices'], steps: ['Cook moong dal till soft.', 'Wilt spinach and blend.', 'Mix into dal with fried garlic.', 'Serve over steamed rice.'] },
    ],
  },
  'non-veg': {
    breakfast: [
      { name: 'Egg Bhurji with Toast', time: 15, costPer: 40, ingredients: ['eggs', 'onion', 'tomato', 'bread', 'oil', 'spices'], steps: ['Beat eggs with salt.', 'Sauté onion and tomato.', 'Scramble eggs into the pan.', 'Serve with toasted bread.'] },
      { name: 'Chicken Sandwich', time: 20, costPer: 60, ingredients: ['shredded chicken', 'bread', 'mayonnaise', 'lettuce', 'onion'], steps: ['Mix chicken with mayo and seasoning.', 'Layer on bread with veggies.', 'Grill or serve fresh.', 'Cut diagonally and serve.'] },
      { name: 'Omelette with Paratha', time: 20, costPer: 45, ingredients: ['eggs', 'onion', 'green chilli', 'wheat flour', 'oil'], steps: ['Knead wheat dough.', 'Roll and cook parathas.', 'Beat eggs with onion and chilli.', 'Cook omelette on tawa.'] },
      { name: 'Keema Toast', time: 25, costPer: 55, ingredients: ['minced meat', 'bread', 'onion', 'tomato', 'spices', 'oil'], steps: ['Cook minced meat with masala.', 'Toast bread slices.', 'Spread keema mixture on toast.', 'Garnish with coriander.'] },
    ],
    lunch: [
      { name: 'Chicken Biryani', time: 45, costPer: 120, ingredients: ['chicken', 'basmati rice', 'onion', 'curd', 'whole spices', 'saffron'], steps: ['Marinate chicken in curd and spices.', 'Par-boil rice.', 'Layer chicken and rice in a pot.', 'Dum cook on low flame 20 min.'] },
      { name: 'Egg Curry with Rice', time: 30, costPer: 60, ingredients: ['eggs', 'rice', 'onion', 'tomato', 'coconut milk', 'spices'], steps: ['Boil and halve eggs.', 'Cook onion-tomato masala.', 'Add coconut milk and eggs.', 'Simmer 10 min, serve with rice.'] },
      { name: 'Mutton Kheema Rice', time: 45, costPer: 130, ingredients: ['mutton mince', 'rice', 'onion', 'tomato', 'peas', 'spices'], steps: ['Cook kheema with masala.', 'Add peas and simmer.', 'Cook rice separately.', 'Serve kheema over rice.'] },
      { name: 'Fish Curry with Rice', time: 30, costPer: 100, ingredients: ['fish', 'rice', 'onion', 'tomato', 'coconut milk', 'turmeric'], steps: ['Marinate fish with turmeric.', 'Shallow fry fish.', 'Make coconut-tomato curry.', 'Add fish and serve with rice.'] },
    ],
    dinner: [
      { name: 'Butter Chicken with Naan', time: 45, costPer: 130, ingredients: ['chicken', 'butter', 'tomato', 'cream', 'spices', 'maida'], steps: ['Marinate and grill chicken.', 'Blend tomato-cashew gravy.', 'Simmer chicken in gravy.', 'Serve with tandoor-style naan.'] },
      { name: 'Egg Fried Rice', time: 20, costPer: 55, ingredients: ['rice', 'eggs', 'spring onion', 'soy sauce', 'oil', 'vegetables'], steps: ['Cook rice and cool it.', 'Scramble eggs in wok.', 'Toss rice with soy sauce.', 'Add veggies and spring onion.'] },
      { name: 'Chicken Stir Fry with Roti', time: 30, costPer: 90, ingredients: ['chicken', 'bell pepper', 'onion', 'wheat flour', 'soy sauce', 'garlic'], steps: ['Marinate chicken in soy and spices.', 'Stir fry chicken in high heat.', 'Add peppers and onion.', 'Serve with soft rotis.'] },
      { name: 'Grilled Fish with Salad', time: 30, costPer: 110, ingredients: ['fish fillets', 'lemon', 'garlic', 'olive oil', 'lettuce', 'tomato'], steps: ['Marinate fish with garlic and lemon.', 'Grill on high heat 3 min each side.', 'Make fresh salad with dressing.', 'Plate and serve immediately.'] },
    ],
  },
  vegan: {
    breakfast: [
      { name: 'Banana Oat Smoothie', time: 10, costPer: 30, ingredients: ['banana', 'oats', 'almond milk', 'chia seeds', 'honey'], steps: ['Soak oats for 5 min.', 'Blend with banana and almond milk.', 'Add chia seeds.', 'Serve chilled.'] },
      { name: 'Peanut Butter Toast', time: 10, costPer: 25, ingredients: ['bread', 'peanut butter', 'banana', 'chia seeds'], steps: ['Toast bread slices.', 'Spread peanut butter.', 'Top with banana slices.', 'Sprinkle chia seeds.'] },
      { name: 'Vegetable Upma', time: 20, costPer: 25, ingredients: ['semolina', 'mixed vegetables', 'oil', 'mustard seeds', 'curry leaves'], steps: ['Roast semolina dry.', 'Temper mustard seeds in oil.', 'Add vegetables and cook.', 'Add semolina and stir in water.'] },
      { name: 'Avocado Toast', time: 10, costPer: 50, ingredients: ['bread', 'avocado', 'lemon', 'salt', 'chilli flakes'], steps: ['Toast bread.', 'Mash avocado with lemon and salt.', 'Spread on toast.', 'Top with chilli flakes.'] },
    ],
    lunch: [
      { name: 'Lentil Soup with Bread', time: 30, costPer: 40, ingredients: ['red lentils', 'onion', 'tomato', 'garlic', 'cumin', 'bread'], steps: ['Cook lentils with onion and tomato.', 'Add spices and simmer.', 'Blend partially for texture.', 'Serve with crusty bread.'] },
      { name: 'Tofu Stir Fry with Rice', time: 25, costPer: 70, ingredients: ['tofu', 'rice', 'bell pepper', 'soy sauce', 'garlic', 'sesame oil'], steps: ['Press and cube tofu.', 'Fry tofu till golden.', 'Add veggies and soy sauce.', 'Serve over cooked rice.'] },
      { name: 'Chickpea Salad', time: 15, costPer: 45, ingredients: ['chickpeas', 'cucumber', 'tomato', 'onion', 'lemon', 'coriander'], steps: ['Drain canned or boiled chickpeas.', 'Dice all vegetables.', 'Mix with lemon juice and salt.', 'Garnish with fresh coriander.'] },
      { name: 'Vegan Dal Fry with Rice', time: 30, costPer: 40, ingredients: ['toor dal', 'rice', 'onion', 'tomato', 'oil', 'spices'], steps: ['Cook toor dal with tomato.', 'Prepare tadka with oil and spices.', 'Mix and simmer 5 min.', 'Serve with steamed rice.'] },
    ],
    dinner: [
      { name: 'Mushroom Masala with Roti', time: 25, costPer: 65, ingredients: ['mushrooms', 'onion', 'tomato', 'oil', 'wheat flour', 'spices'], steps: ['Cook onion-tomato masala.', 'Add sliced mushrooms.', 'Simmer 10 min with spices.', 'Serve with fresh rotis.'] },
      { name: 'Vegan Biryani', time: 40, costPer: 70, ingredients: ['basmati rice', 'mixed vegetables', 'whole spices', 'oil', 'saffron', 'onion'], steps: ['Fry onions till golden.', 'Add vegetables and spices.', 'Layer with par-boiled rice.', 'Dum cook 20 min.'] },
      { name: 'Vegetable Curry with Quinoa', time: 30, costPer: 80, ingredients: ['quinoa', 'mixed vegetables', 'coconut milk', 'onion', 'garlic', 'spices'], steps: ['Cook quinoa 1:2 water ratio.', 'Make spiced coconut curry.', 'Add vegetables and simmer.', 'Serve over quinoa.'] },
      { name: 'Bean Tacos', time: 20, costPer: 60, ingredients: ['black beans', 'tortillas', 'avocado', 'lettuce', 'salsa', 'lime'], steps: ['Heat and season black beans.', 'Warm tortillas.', 'Layer beans, avocado, lettuce.', 'Top with salsa and lime.'] },
    ],
  },
  jain: {
    breakfast: [
      { name: 'Sabudana Khichdi', time: 20, costPer: 30, ingredients: ['sabudana', 'peanuts', 'oil', 'cumin', 'salt', 'lemon'], steps: ['Soak sabudana 4 hours.', 'Roast peanuts and crush.', 'Temper cumin in oil.', 'Add sabudana, peanuts, cook 5 min.'] },
      { name: 'Fruits with Milk', time: 5, costPer: 40, ingredients: ['banana', 'apple', 'milk', 'sugar', 'cardamom'], steps: ['Slice all fruits.', 'Warm milk with cardamom.', 'Pour over fruits.', 'Serve fresh.'] },
      { name: 'Ragi Porridge', time: 15, costPer: 25, ingredients: ['ragi flour', 'milk', 'sugar', 'cardamom', 'dry fruits'], steps: ['Mix ragi flour in water.', 'Cook stirring constantly.', 'Add milk, sugar, cardamom.', 'Top with dry fruits.'] },
      { name: 'Poha (Jain)', time: 15, costPer: 25, ingredients: ['poha', 'peanuts', 'oil', 'cumin', 'lemon', 'coriander'], steps: ['Rinse and drain poha.', 'Temper cumin in oil.', 'Add poha and peanuts.', 'Add salt, lemon, coriander.'] },
    ],
    lunch: [
      { name: 'Jain Dal Dhokli', time: 35, costPer: 50, ingredients: ['toor dal', 'wheat flour', 'turmeric', 'ghee', 'jaggery', 'spices'], steps: ['Cook toor dal with turmeric.', 'Knead spiced wheat dough.', 'Roll thin and cut into strips.', 'Cook strips in dal, add jaggery.'] },
      { name: 'Kadhi Khichdi', time: 30, costPer: 45, ingredients: ['rice', 'moong dal', 'curd', 'gram flour', 'ghee', 'spices'], steps: ['Cook khichdi of rice and dal.', 'Beat curd with gram flour.', 'Temper spices in ghee.', 'Add curd mixture and simmer.'] },
      { name: 'Sev Tameta', time: 20, costPer: 35, ingredients: ['tomato', 'sev', 'ghee', 'cumin', 'sugar', 'coriander'], steps: ['Cook tomato with ghee and cumin.', 'Add sugar and salt.', 'Simmer till thick.', 'Top with crunchy sev.'] },
      { name: 'Jain Pulao', time: 30, costPer: 50, ingredients: ['rice', 'capsicum', 'corn', 'ghee', 'whole spices', 'coriander'], steps: ['Sauté whole spices in ghee.', 'Add capsicum and corn.', 'Add washed rice and water.', 'Cook covered till done.'] },
    ],
    dinner: [
      { name: 'Jain Paneer Curry', time: 30, costPer: 85, ingredients: ['paneer', 'tomato', 'cashew', 'butter', 'cream', 'spices'], steps: ['Blend tomato and cashew.', 'Cook in butter with spices.', 'Add paneer cubes.', 'Finish with cream.'] },
      { name: 'Roti with Mixed Veg Sabzi', time: 25, costPer: 40, ingredients: ['wheat flour', 'capsicum', 'peas', 'corn', 'oil', 'spices'], steps: ['Cook capsicum, peas, corn.', 'Add spices and simmer.', 'Knead dough and roll rotis.', 'Cook rotis on tawa.'] },
      { name: 'Khatta Moong', time: 25, costPer: 40, ingredients: ['green moong', 'curd', 'ghee', 'cumin', 'sugar', 'spices'], steps: ['Boil soaked moong dal.', 'Beat curd with flour.', 'Mix into dal.', 'Temper with ghee and cumin.'] },
      { name: 'Patra', time: 35, costPer: 45, ingredients: ['colocasia leaves', 'gram flour', 'tamarind', 'jaggery', 'sesame'], steps: ['Make spiced gram flour paste.', 'Spread on colocasia leaves.', 'Roll tight and steam 15 min.', 'Slice and shallow fry.'] },
    ],
  },
};

const SUBSTITUTIONS = {
  'paneer':        { sub: 'Tofu or boiled chickpeas', why: 'Similar protein content, same texture in curries.' },
  'cream':         { sub: 'Coconut milk or cashew paste', why: 'Adds richness without dairy.' },
  'butter':        { sub: 'Ghee or cold-pressed oil', why: 'Similar fat profile, works in most Indian cooking.' },
  'chicken':       { sub: 'Soya chunks or mushrooms', why: 'High protein, absorbs masala well.' },
  'basmati rice':  { sub: 'Regular long-grain rice or quinoa', why: 'Lower cost, similar cooking method.' },
  'almonds':       { sub: 'Peanuts or sunflower seeds', why: 'Cheaper, similar healthy fats.' },
  'avocado':       { sub: 'Banana or mango', why: 'Provides creaminess and nutrition.' },
  'bread':         { sub: 'Roti or chapati', why: 'Healthier, fresher, budget-friendly.' },
  'maida':         { sub: 'Wheat flour with a pinch of baking soda', why: 'Healthier alternative with similar results.' },
  'saffron':       { sub: 'Turmeric pinch + yellow food color', why: 'Provides color at a fraction of the cost.' },
  'coconut milk':  { sub: 'Blend of desiccated coconut + water', why: 'Same flavor, much cheaper.' },
  'eggs':          { sub: 'Flax egg (1 tbsp flax + 3 tbsp water) or silken tofu', why: 'Vegan binder with similar texture.' },
  'fish':          { sub: 'Tofu or raw banana', why: 'Absorbs spices similarly, holds shape well.' },
};

const GROCERY_CATEGORIES = {
  'Grains & Staples': ['rice', 'basmati rice', 'wheat flour', 'maida', 'semolina', 'poha', 'sabudana', 'oats', 'quinoa', 'ragi flour', 'moong dal', 'toor dal', 'red lentils', 'rajma', 'chickpeas', 'black beans', 'green moong', 'bread', 'tortillas', 'naan', 'idli batter'],
  'Proteins': ['paneer', 'tofu', 'chicken', 'eggs', 'fish', 'fish fillets', 'mutton mince', 'minced meat', 'shredded chicken', 'soya chunks'],
  'Vegetables': ['onion', 'tomato', 'potato', 'spinach', 'mushrooms', 'bell pepper', 'capsicum', 'mixed vegetables', 'peas', 'corn', 'lettuce', 'cucumber', 'spring onion', 'colocasia leaves', 'green chilli', 'garlic'],
  'Fruits & Dairy': ['banana', 'apple', 'avocado', 'lemon', 'lime', 'milk', 'curd', 'cream', 'butter', 'ghee', 'almond milk', 'cashew'],
  'Spices & Condiments': ['oil', 'olive oil', 'sesame oil', 'mustard seeds', 'cumin', 'curry leaves', 'turmeric', 'spices', 'whole spices', 'salt', 'soy sauce', 'mayonnaise', 'peanut butter', 'tamarind', 'jaggery', 'sugar', 'honey', 'cardamom', 'saffron', 'chilli flakes', 'coriander', 'mint', 'salsa'],
  'Dry Goods & Others': ['peanuts', 'chia seeds', 'dry fruits', 'sesame', 'sev', 'gram flour', 'coconut milk', 'desiccated coconut', 'almond', 'sunflower seeds'],
};

// ─── Core Logic ───────────────────────────────────────────────────────────────
function pickMeals(diet, cookTime, budget, people) {
  const dietKey = diet === 'non-veg' ? 'non-veg' : diet;
  const db = MEAL_DB[dietKey] || MEAL_DB['veg'];
  const maxTime = parseInt(cookTime);

  const pick = (meals) => {
    const filtered = meals.filter(m => m.time <= maxTime);
    const pool = filtered.length ? filtered : meals;
    return pool[Math.floor(Math.random() * pool.length)];
  };

  const breakfast = pick(db.breakfast);
  const lunch     = pick(db.lunch);
  const dinner    = pick(db.dinner);

  // cost estimate per person per meal × people × factor for extras
  const totalEstimate = (breakfast.costPer + lunch.costPer + dinner.costPer) * people;

  return { breakfast, lunch, dinner, totalEstimate };
}

function buildGroceryList(meals) {
  const all = [...meals.breakfast.ingredients, ...meals.lunch.ingredients, ...meals.dinner.ingredients];
  const unique = [...new Set(all.map(i => i.toLowerCase()))];

  const categorized = {};
  const uncategorized = [];

  unique.forEach(item => {
    let placed = false;
    for (const [cat, keywords] of Object.entries(GROCERY_CATEGORIES)) {
      if (keywords.some(k => item.includes(k) || k.includes(item))) {
        if (!categorized[cat]) categorized[cat] = [];
        categorized[cat].push(item);
        placed = true;
        break;
      }
    }
    if (!placed) uncategorized.push(item);
  });

  if (uncategorized.length) categorized['Other'] = uncategorized;
  return categorized;
}

function getSubstitutions(meals) {
  const all = [...meals.breakfast.ingredients, ...meals.lunch.ingredients, ...meals.dinner.ingredients];
  const subs = [];
  all.forEach(ing => {
    const key = ing.toLowerCase();
    if (SUBSTITUTIONS[key]) {
      subs.push({ ingredient: ing, ...SUBSTITUTIONS[key] });
    }
  });
  return [...new Map(subs.map(s => [s.ingredient, s])).values()].slice(0, 4);
}

function getLeftoverIdea(meals) {
  const ideas = [
    `Leftover ${meals.lunch.name}? Mix with rice and a fried egg for a quick fried rice.`,
    `Extra roti from ${meals.dinner.name}? Wrap with leftover veggies for tomorrow's breakfast roll.`,
    `Remaining dal? Add water and veggies to make a hearty soup for tomorrow.`,
    `Spare ${meals.breakfast.name}? Pair with curd for an evening snack.`,
    `Cooked rice left over? Make a quick lemon rice with mustard seeds and curry leaves.`,
  ];
  return ideas[Math.floor(Math.random() * ideas.length)];
}

function getBudgetStatus(budget, people, estimate) {
  const perDay = budget;
  const diff = perDay - estimate;
  if (diff >= 200) return { status: 'comfortable', msg: `₹${Math.abs(diff)} under budget — great headroom for snacks or chai!`, color: 'green' };
  if (diff >= 0)   return { status: 'tight',       msg: `Just within budget. Stick to the plan and avoid extras.`,               color: 'yellow' };
  return               { status: 'over',         msg: `₹${Math.abs(diff)} over budget. Try swapping expensive items (see substitutions below).`, color: 'red' };
}

// ─── UI Components ────────────────────────────────────────────────────────────
function MealCard({ label, meal, icon }) {
  return (
    <div className="meal-card">
      <div className="meal-card-header">
        <span className="meal-icon">{icon}</span>
        <div>
          <p className="meal-label">{label}</p>
          <h3 className="meal-name">{meal.name}</h3>
        </div>
        <span className="meal-time">⏱ {meal.time} min</span>
      </div>
      <div className="meal-body">
        <p className="section-mini-title">Ingredients</p>
        <div className="ingredient-tags">
          {meal.ingredients.map(ing => <span key={ing} className="tag">{ing}</span>)}
        </div>
        <p className="section-mini-title" style={{ marginTop: '12px' }}>Steps</p>
        <ol className="steps-list">
          {meal.steps.map((s, i) => <li key={i}>{s}</li>)}
        </ol>
      </div>
    </div>
  );
}

function GroceryList({ categorized, checked, onToggle }) {
  return (
    <div className="card">
      <h2 className="card-title">🛒 Grocery List</h2>
      {Object.entries(categorized).map(([cat, items]) => (
        <div key={cat} className="grocery-category">
          <p className="grocery-cat-title">{cat}</p>
          {items.map(item => (
            <label key={item} className="grocery-item">
              <input
                type="checkbox"
                checked={!!checked[item]}
                onChange={() => onToggle(item)}
                aria-label={`Mark ${item} as purchased`}
              />
              <span className={checked[item] ? 'item-checked' : ''}>{item}</span>
            </label>
          ))}
        </div>
      ))}
      <p className="grocery-note">
        {Object.values(checked).filter(Boolean).length} / {Object.values(categorized).flat().length} items collected
      </p>
    </div>
  );
}

// ─── App ──────────────────────────────────────────────────────────────────────
export default function App() {
  const [form, setForm] = useState({
    budget: '',
    people: '2',
    ingredients: '',
    diet: 'veg',
    cookTime: '30',
  });
  const [result, setResult]   = useState(null);
  const [checked, setChecked] = useState({});
  const [loading, setLoading] = useState(false);
  const [errors, setErrors]   = useState({});

  function validate() {
    const e = {};
    if (!form.budget || isNaN(form.budget) || Number(form.budget) <= 0) e.budget = 'Enter a valid budget in INR.';
    if (!form.people || isNaN(form.people) || Number(form.people) < 1)  e.people = 'Enter valid number of people.';
    if (!form.ingredients.trim()) e.ingredients = 'List at least a few ingredients.';
    return e;
  }

  function handleSubmit(e) {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setErrors({});
    setLoading(true);
    setChecked({});

    setTimeout(() => {
      const meals        = pickMeals(form.diet, form.cookTime, Number(form.budget), Number(form.people));
      const grocery      = buildGroceryList(meals);
      const subs         = getSubstitutions(meals);
      const leftover     = getLeftoverIdea(meals);
      const budgetStatus = getBudgetStatus(Number(form.budget), Number(form.people), meals.totalEstimate);
      const todoList     = [
        `Check pantry for: ${form.ingredients}`,
        `Shop for missing items from the grocery list below`,
        `Prep breakfast: ${meals.breakfast.name}`,
        `Prep lunch: ${meals.lunch.name}`,
        `Prep dinner: ${meals.dinner.name}`,
        'Store leftovers in airtight containers',
      ];

      setResult({ meals, grocery, subs, leftover, budgetStatus, todoList, estimate: meals.totalEstimate });
      setLoading(false);
    }, 600);
  }

  function toggleCheck(item) {
    setChecked(prev => ({ ...prev, [item]: !prev[item] }));
  }

  function handleChange(field, value) {
    setForm(prev => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors(prev => ({ ...prev, [field]: undefined }));
  }

  function handleReset() {
    setResult(null);
    setChecked({});
    setErrors({});
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  return (
    <div className="app">
      {/* ── Header ── */}
      <header className="app-header">
        <div className="header-inner">
          <div className="logo">
            <span className="logo-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="22" height="22" aria-hidden="true">
                <path d="M12 2l2.09 6.26L20 10l-6.26 2.09L12 22l-2.09-6.26L4 14l6.26-2.09z" fill="currentColor" />
              </svg>
            </span>
            <div>
              <span className="logo-text">CookCanvas <span className="logo-ai">AI</span></span>
              <span className="logo-tag">Turn Ingredients into Intelligent Meal Plans.</span>
            </div>
          </div>
        </div>
      </header>

      <main className="main">
        {/* ── Form ── */}
        {!result && (
          <section className="form-section" aria-label="Meal plan input form">
            <div className="form-card">
              <h1 className="form-title">Plan Your Day's Meals</h1>
              <p className="form-subtitle">Fill in the details and get a complete meal plan instantly — no internet needed.</p>

              <form onSubmit={handleSubmit} noValidate>
                <div className="form-grid">
                  {/* Budget */}
                  <div className="field">
                    <label htmlFor="budget" className="field-label">Daily Budget (₹ INR)</label>
                    <input
                      id="budget"
                      type="number"
                      className={`field-input ${errors.budget ? 'input-error' : ''}`}
                      placeholder="e.g. 500"
                      value={form.budget}
                      onChange={ev => handleChange('budget', ev.target.value)}
                      min="1"
                      aria-describedby={errors.budget ? 'budget-err' : undefined}
                    />
                    {errors.budget && <p id="budget-err" className="field-error">{errors.budget}</p>}
                  </div>

                  {/* People */}
                  <div className="field">
                    <label htmlFor="people" className="field-label">Number of People</label>
                    <input
                      id="people"
                      type="number"
                      className={`field-input ${errors.people ? 'input-error' : ''}`}
                      placeholder="e.g. 2"
                      value={form.people}
                      onChange={ev => handleChange('people', ev.target.value)}
                      min="1"
                      aria-describedby={errors.people ? 'people-err' : undefined}
                    />
                    {errors.people && <p id="people-err" className="field-error">{errors.people}</p>}
                  </div>

                  {/* Diet */}
                  <div className="field">
                    <label htmlFor="diet" className="field-label">Diet Preference</label>
                    <select id="diet" className="field-input" value={form.diet} onChange={ev => handleChange('diet', ev.target.value)}>
                      <option value="veg">Vegetarian</option>
                      <option value="non-veg">Non-Vegetarian</option>
                      <option value="vegan">Vegan</option>
                      <option value="jain">Jain</option>
                    </select>
                  </div>

                  {/* Cook time */}
                  <div className="field">
                    <label htmlFor="cookTime" className="field-label">Max Cooking Time</label>
                    <select id="cookTime" className="field-input" value={form.cookTime} onChange={ev => handleChange('cookTime', ev.target.value)}>
                      <option value="15">15 minutes</option>
                      <option value="30">30 minutes</option>
                      <option value="45">45 minutes</option>
                    </select>
                  </div>
                </div>

                {/* Ingredients */}
                <div className="field" style={{ marginTop: '4px' }}>
                  <label htmlFor="ingredients" className="field-label">Available Ingredients</label>
                  <textarea
                    id="ingredients"
                    className={`field-input field-textarea ${errors.ingredients ? 'input-error' : ''}`}
                    placeholder="e.g. rice, onion, tomato, dal, paneer, eggs..."
                    value={form.ingredients}
                    onChange={ev => handleChange('ingredients', ev.target.value)}
                    rows={3}
                    aria-describedby={errors.ingredients ? 'ing-err' : undefined}
                  />
                  {errors.ingredients && <p id="ing-err" className="field-error">{errors.ingredients}</p>}
                </div>

                <button id="generate-btn" type="submit" className="btn-primary" disabled={loading}>
                  {loading ? (
                    <span className="btn-loading">
                      <span className="spinner" aria-hidden="true" /> Generating your plan…
                    </span>
                  ) : (
                    <>
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="18" height="18" aria-hidden="true">
                        <path d="M12 2l2.09 6.26L20 10l-6.26 2.09L12 22l-2.09-6.26L4 14l6.26-2.09z" fill="currentColor" />
                      </svg>
                      Generate Meal Plan
                    </>
                  )}
                </button>
              </form>
            </div>
          </section>
        )}

        {/* ── Results ── */}
        {result && (
          <section className="results" aria-label="Meal plan results">
            <div className="results-header">
              <div>
                <h2 className="results-title">Your Meal Plan is Ready!</h2>
                <p className="results-sub">Estimated cost: <strong>₹{result.estimate}</strong> for {form.people} person{form.people > 1 ? 's' : ''}</p>
              </div>
              <button id="reset-btn" className="btn-outline" onClick={handleReset}>← Start Over</button>
            </div>

            {/* Budget Status */}
            <div className={`budget-banner budget-${result.budgetStatus.color}`}>
              <span className="budget-icon">
                {result.budgetStatus.color === 'green' ? '✅' : result.budgetStatus.color === 'yellow' ? '⚠️' : '❌'}
              </span>
              <div>
                <p className="budget-title">Budget {result.budgetStatus.status === 'comfortable' ? 'Comfortable' : result.budgetStatus.status === 'tight' ? 'Tight' : 'Exceeded'}</p>
                <p className="budget-msg">{result.budgetStatus.msg}</p>
              </div>
            </div>

            {/* Meal Cards */}
            <div className="meals-grid">
              <MealCard label="Breakfast" meal={result.meals.breakfast} icon="🌅" />
              <MealCard label="Lunch"     meal={result.meals.lunch}     icon="☀️" />
              <MealCard label="Dinner"    meal={result.meals.dinner}    icon="🌙" />
            </div>

            {/* Cooking To-Do */}
            <div className="card">
              <h2 className="card-title">📋 Cooking To-Do List</h2>
              <ul className="todo-list">
                {result.todoList.map((item, i) => (
                  <li key={i} className="todo-item">
                    <span className="todo-num">{i + 1}</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Grocery List */}
            <GroceryList categorized={result.grocery} checked={checked} onToggle={toggleCheck} />

            {/* Substitutions */}
            {result.subs.length > 0 && (
              <div className="card">
                <h2 className="card-title">🔄 Smart Substitutions</h2>
                <p className="card-desc">Don't have an ingredient? Try these smart swaps:</p>
                <div className="subs-grid">
                  {result.subs.map(s => (
                    <div key={s.ingredient} className="sub-card">
                      <p className="sub-original">
                        <span className="sub-label">Original:</span> {s.ingredient}
                      </p>
                      <p className="sub-swap">
                        <span className="sub-label">Swap:</span> {s.sub}
                      </p>
                      <p className="sub-why">{s.why}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Leftover Idea */}
            <div className="card leftover-card">
              <h2 className="card-title">♻️ Leftover Idea</h2>
              <p className="leftover-text">{result.leftover}</p>
            </div>
          </section>
        )}
      </main>

      <footer className="app-footer">
        <p>CookCanvas AI · Built for Hackathon Demo · © {new Date().getFullYear()}</p>
      </footer>
    </div>
  );
}
