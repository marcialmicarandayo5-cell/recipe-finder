const STORAGE_KEY = "recipe-finder-v1";

const form = document.getElementById("add-form");
const input = document.getElementById("ingredient");
const chipsEl = document.getElementById("chips");
const statusEl = document.getElementById("status");
const resultsEl = document.getElementById("results");
const staplesBox = document.getElementById("staples");
const completeBox = document.getElementById("complete");

let state = load();

function load() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (saved && Array.isArray(saved.items)) return saved;
  } catch {}
  return { items: [], staples: true, complete: false };
}

function save() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

// "Eggs " -> "egg", "Tomatoes" -> "tomato", "Berries" -> "berry"
function normalize(text) {
  let w = text.toLowerCase().trim().replace(/\s+/g, " ");
  if (w.endsWith("ies")) return w.slice(0, -3) + "y";
  if (w.endsWith("oes")) return w.slice(0, -2);
  if (w.endsWith("s") && !w.endsWith("ss") && !w.endsWith("us")) return w.slice(0, -1);
  return w;
}

// Match if equal, or one is a whole word inside the other ("chicken breast" ~ "chicken")
function matches(userItem, recipeItem) {
  if (userItem === recipeItem) return true;
  return userItem.split(" ").includes(recipeItem) || recipeItem.split(" ").includes(userItem);
}

function haveIngredient(name) {
  const n = normalize(name);
  if (state.staples && STAPLES.map(normalize).includes(n)) return true;
  return state.items.some((item) => matches(normalize(item), n));
}

function evaluate(recipe) {
  // Staples don't count toward the score when you have them covered
  const counted = recipe.ingredients.filter(
    ([name]) => !(state.staples && STAPLES.map(normalize).includes(normalize(name)))
  );
  const missing = counted.filter(([name]) => !haveIngredient(name)).map(([name]) => name);
  const have = counted.length - missing.length;
  return { recipe, missing, have, total: counted.length };
}

function addItem(raw) {
  const value = raw.trim().toLowerCase();
  if (!value) return;
  if (state.items.some((i) => normalize(i) === normalize(value))) return;
  state.items.push(value);
  save();
  render();
}

function removeItem(item) {
  state.items = state.items.filter((i) => i !== item);
  save();
  render();
}

function renderChips() {
  chipsEl.replaceChildren(
    ...state.items.map((item) => {
      const li = document.createElement("li");
      li.append(item);
      const btn = document.createElement("button");
      btn.type = "button";
      btn.textContent = "×";
      btn.setAttribute("aria-label", `Remove ${item}`);
      btn.addEventListener("click", () => removeItem(item));
      li.appendChild(btn);
      return li;
    })
  );
}

function buildRecipe({ recipe, missing, have, total }) {
  const card = document.createElement("details");
  card.className = "recipe";

  const summary = document.createElement("summary");
  const title = document.createElement("div");
  title.className = "recipe-title";
  const name = document.createElement("span");
  name.textContent = recipe.name;
  const time = document.createElement("span");
  time.className = "recipe-time";
  time.textContent = `${recipe.time} min`;
  title.append(name, time);

  const match = document.createElement("p");
  if (missing.length === 0) {
    match.className = "match ready";
    match.textContent = "You have everything";
  } else {
    match.className = "match partial";
    match.textContent = `You have ${have} of ${total}. Missing: ${missing.join(", ")}`;
  }
  summary.append(title, match);

  const body = document.createElement("div");
  body.className = "recipe-body";

  const h1 = document.createElement("h3");
  h1.textContent = "Ingredients";
  const ul = document.createElement("ul");
  recipe.ingredients.forEach(([ing, amount]) => {
    const li = document.createElement("li");
    const has = haveIngredient(ing);
    li.className = has ? "have" : "need";
    li.textContent = `${amount} ${ing}${has ? "" : " (missing)"}`;
    ul.appendChild(li);
  });

  const h2 = document.createElement("h3");
  h2.textContent = "Steps";
  const ol = document.createElement("ol");
  recipe.steps.forEach((step) => {
    const li = document.createElement("li");
    li.textContent = step;
    ol.appendChild(li);
  });

  body.append(h1, ul, h2, ol);
  card.append(summary, body);
  return card;
}

function renderResults() {
  if (state.items.length === 0) {
    statusEl.textContent = "Add a few ingredients to see matching recipes.";
    resultsEl.replaceChildren();
    return;
  }

  let found = RECIPES.map(evaluate).filter((r) => r.have > 0 || r.total === 0);
  if (state.complete) found = found.filter((r) => r.missing.length === 0);

  // Fewest missing first, then highest share of ingredients you have
  found.sort((a, b) => a.missing.length - b.missing.length || b.have / b.total - a.have / a.total);

  statusEl.textContent = found.length
    ? `${found.length} recipe${found.length === 1 ? "" : "s"} found`
    : "No recipes match yet. Try adding more ingredients or turn off the filter.";
  resultsEl.replaceChildren(...found.map(buildRecipe));
}

function render() {
  renderChips();
  renderResults();
}

function fillSuggestions() {
  const names = new Set();
  RECIPES.forEach((r) => r.ingredients.forEach(([n]) => names.add(n)));
  const list = document.getElementById("known");
  list.replaceChildren(
    ...[...names].sort().map((n) => {
      const opt = document.createElement("option");
      opt.value = n;
      return opt;
    })
  );
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  // Allow "egg, rice, garlic" in one go
  input.value.split(",").forEach(addItem);
  input.value = "";
});

staplesBox.checked = state.staples;
completeBox.checked = state.complete;
staplesBox.addEventListener("change", () => { state.staples = staplesBox.checked; save(); render(); });
completeBox.addEventListener("change", () => { state.complete = completeBox.checked; save(); render(); });
document.getElementById("clear").addEventListener("click", () => { state.items = []; save(); render(); });

fillSuggestions();
render();
