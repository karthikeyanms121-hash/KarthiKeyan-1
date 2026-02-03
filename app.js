
const recipes = [
  { title: "Pasta", difficulty: "easy", time: 20 },
  { title: "Biryani", difficulty: "hard", time: 60 },
  { title: "Salad", difficulty: "easy", time: 10 },
  { title: "Burger", difficulty: "medium", time: 25 },
  { title: "Pizza", difficulty: "medium", time: 40 },
  { title: "Soup", difficulty: "easy", time: 15 },
  { title: "Steak", difficulty: "hard", time: 50 },
  { title: "Sandwich", difficulty: "easy", time: 5 }
];

let currentFilter = "all";
let currentSort = "none";

const container = document.getElementById("recipe-container");
const filterButtons = document.querySelectorAll("[data-filter]");
const sortButtons = document.querySelectorAll("[data-sort]");

const filterByDifficulty = (recipes, level) =>
  recipes.filter(r => r.difficulty === level);

const filterByTime = (recipes, max) =>
  recipes.filter(r => r.time < max);

const applyFilter = (recipes, filter) => {
  switch (filter) {
    case "easy":
    case "medium":
    case "hard":
      return filterByDifficulty(recipes, filter);
    case "quick":
      return filterByTime(recipes, 30);
    default:
      return recipes;
  }
};

const sortByName = recipes =>
  [...recipes].sort((a, b) => a.title.localeCompare(b.title));

const sortByTime = recipes =>
  [...recipes].sort((a, b) => a.time - b.time);

const applySort = (recipes, sort) => {
  switch (sort) {
    case "name":
      return sortByName(recipes);
    case "time":
      return sortByTime(recipes);
    default:
      return recipes;
  }
};

const renderRecipes = recipes => {
  container.innerHTML = "";
  recipes.forEach(r => {
    const div = document.createElement("div");
    div.className = "recipe";
    div.textContent = `${r.title} – ${r.difficulty} – ${r.time} min`;
    container.appendChild(div);
  });
};

const updateActive = () => {
  filterButtons.forEach(b => {
    b.classList.toggle("active", b.dataset.filter === currentFilter);
  });
  sortButtons.forEach(b => {
    b.classList.toggle("active", b.dataset.sort === currentSort);
  });
};

const updateDisplay = () => {
  let result = applyFilter(recipes, currentFilter);
  result = applySort(result, currentSort);
  updateActive();
  renderRecipes(result);
};

filterButtons.forEach(btn => {
  btn.addEventListener("click", e => {
    currentFilter = e.target.dataset.filter;
    updateDisplay();
  });
});

sortButtons.forEach(btn => {
  btn.addEventListener("click", e => {
    currentSort = e.target.dataset.sort;
    updateDisplay();
  });
});

updateDisplay();
