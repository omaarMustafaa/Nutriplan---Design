import { getDetailsCalories } from "../api/mealdb.js";

const headerTitle = document.getElementById("headerTitle");
export function changeHeader(title, description) {
  headerTitle.innerHTML = `
    <h1 class="text-2xl font-bold text-gray-900">
      ${title}
    </h1>
    <p class="text-sm text-gray-500 mt-1">
      ${description}
    </p>
  `;
}

// =========== Loading Spinner Design ============
export function loadingRecipes() {
  const cartona = `
    <div class="flex items-center justify-center py-12">
    <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-600"></div>
</div>
    `;
  return cartona;
}

// =========== Empty State Design ============
export function emptyStateDesign() {
  const cartona = `
    <div class="flex flex-col items-center justify-center py-12 text-center">
    <div class="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-4">
        <i class="fa-solid fa-search text-gray-400 text-2xl"></i>
    </div>
    <p class="text-gray-500 text-lg">No recipes found</p>
    <p class="text-gray-400 text-sm mt-2">Try searching for something else</p>
</div>
    `;
  return cartona;
}

export function updateRecipesCount(recipes) {
  document.getElementById("recipes-count").innerHTML =
    `Showing ${recipes.length} recipes`;
}

export function displayAreas(arr) {
  const cartona = `
    <button
      class="px-4 py-2 bg-emerald-600 text-white rounded-full font-medium text-sm whitespace-nowrap hover:bg-emerald-700 transition-all"
      data-area="All Recipes"
    >
      All Recipes
    </button>

    ${arr
      .slice(0, 10)
      .map(
        (areaBtns) => `
        <button
              class="px-4 py-2 bg-gray-100 text-gray-700 rounded-full font-medium text-sm whitespace-nowrap hover:bg-gray-200 transition-all" data-area="${areaBtns.name}"
            >
              ${areaBtns.name}
            </button>
        `,
      )
      .join("")}
    `;
  arieasBtns.innerHTML = cartona;
}

export function displayCategory(arr, inner) {
  let cartona = ``;
  for (let i = 0; i < Math.min(12, arr.length); i++) {
    let icon = "fa-utensils";
    let bg = "from-gray-50 to-gray-100";
    let border = "border-gray-200";
    let borderHover = "hover:border-emerald-400";
    let iconBg = "from-gray-400 to-gray-500";

    switch (arr[i].name) {
      case "Beef":
        icon = "fa-drumstick-bite";
        bg = "from-red-50 to-pink-50";
        border = "border-red-200";
        borderHover = "hover:border-red-400";
        iconBg = "from-red-400 to-pink-500";
        break;

      case "Chicken":
        icon = "fa-drumstick-bite";
        bg = "from-yellow-50 to-amber-50";
        border = "border-yellow-200";
        borderHover = "hover:border-yellow-400";
        iconBg = "from-yellow-400 to-orange-500";
        break;

      case "Dessert":
        icon = "fa-cake-candles";
        bg = "from-pink-50 to-rose-50";
        border = "border-pink-200";
        borderHover = "hover:border-pink-400";
        iconBg = "from-pink-400 to-rose-500";
        break;

      case "Lamb":
        icon = "fa-drumstick-bite";
        bg = "from-orange-50 to-amber-50";
        border = "border-orange-200";
        borderHover = "hover:border-orange-400";
        iconBg = "from-orange-400 to-amber-500";
        break;

      case "Miscellaneous":
        icon = "fa-bowl-food";
        bg = "from-slate-50 to-gray-100";
        border = "border-slate-200";
        borderHover = "hover:border-salte-400";
        iconBg = "from-slate-400 to-gray-500";
        break;

      case "Pasta":
        icon = "fa-bowl-rice";
        bg = "from-yellow-50 to-lime-50";
        border = "border-yellow-200";
        borderHover = "hover:border-yellow-400";
        iconBg = "from-yellow-400 to-yellow-500";
        break;

      case "Pork":
        icon = "fa-bacon";
        bg = "from-rose-50 to-red-50";
        border = "border-rose-200";
        borderHover = "hover:border-rose-400";
        iconBg = "from-rose-400 to-red-500";
        break;

      case "Seafood":
        icon = "fa-fish";
        bg = "from-cyan-50 to-blue-50";
        border = "border-blue-200";
        borderHover = "hover:border-blue-400";
        iconBg = "from-cyan-400 to-blue-500 ";
        break;

      case "Side":
        icon = "fa-bread-slice";
        bg = "from-green-50 to-emerald-50";
        border = "border-green-200";
        borderHover = "hover:border-green-400";
        iconBg = "from-green-400 to-emerald-500";
        break;

      case "Starter":
        icon = "fa-utensils";
        bg = "from-teal-40 to-cyan-50 ";
        border = "border-cyan-200";
        borderHover = "hover:border-cyan-400";
        iconBg = "from-teal-400 to-cyan-500";
        break;

      case "Vegan":
        icon = "fa-leaf";
        bg = "from-green-50 to-emerald-50";
        border = "border-green-200";
        borderHover = "hover:border-green-400";
        iconBg = "from-green-400 to-emerald-500";
        break;

      case "Vegetarian":
        icon = "fa-seedling";
        bg = "from-lime-50 to-green-50";
        border = "border-lime-200";
        borderHover = "hover:border-lime-400";
        iconBg = "from-lime-400 to-green-500";
        break;
    }

    cartona += `
        <div
              class="category-card bg-gradient-to-br ${bg} rounded-xl p-3 border ${border} ${borderHover} hover:shadow-md cursor-pointer transition-all group"
              data-category="${arr[i].name}"
            >
              <div class="flex items-center gap-2.5">
                <div
                  class="text-white w-9 h-9 bg-gradient-to-br ${iconBg} rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform shadow-sm"
                >
                  <i class="fa-solid ${icon}"></i>
                </div>
                <div>
                <h3 class="text-sm font-bold text-gray-900">${arr[i].name}</h3>
                </div>
                </div>
                </div>
                `;
  }
  inner.innerHTML = cartona;
}

export function displayAllRecipes(arr, inner) {
  const cartona = arr
    .map(
      (arr) => `
      <div
              class="recipe-card bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all cursor-pointer group"
              data-meal-id="${arr.id}"
            >
              <div class="relative h-48 overflow-hidden">
                <img
                  class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  src="${arr.thumbnail}"
                  alt="${arr.name}"
                  loading="lazy"
                />

                <div class="absolute bottom-3 left-3 flex gap-2">
                  <span
                    class="px-2 py-1 bg-white/90 backdrop-blur-sm text-xs font-semibold rounded-full text-gray-700"
                  >
                    ${arr.category}
                  </span>
                  <span
                    class="px-2 py-1 bg-emerald-500 text-xs font-semibold rounded-full text-white"
                  >
                    ${arr.area}
                  </span>
                </div>
              </div>
              <div class="p-4">
                <h3
                  class="text-base font-bold text-gray-900 mb-1 group-hover:text-emerald-600 transition-colors line-clamp-1"
                >
                  ${arr.name}
                </h3>
                <p class="text-xs text-gray-600 mb-3 line-clamp-2">
                  ${arr.instructions}
                </p>
                <div class="flex items-center justify-between text-xs">
                  <span class="font-semibold text-gray-900">
                    <i class="fa-solid fa-utensils text-emerald-600 mr-1"></i>
                    ${arr.category}
                  </span>
                  <span class="font-semibold text-gray-500">
                    <i class="fa-solid fa-globe text-blue-500 mr-1"></i>
                    ${arr.area}
                  </span>
                </div>
              </div>
            </div>
      `,
    )
    .join("");
  inner.innerHTML = cartona;
  updateRecipesCount(arr);
}

export async function displayMealDetailsByID(meal, inner, detailsMealCalories) {
  changeHeader(
    "Recipe Details",
    "View full recipe information and nutrition facts",
  );
  const bodyApi = {
    recipeName: meal.name,
    ingredients: meal.ingredients.map(
      (item) => `${item.measure} ${item.ingredient}`,
    ),
  };

  detailsMealCalories = await getDetailsCalories(bodyApi);

  let ingredientsCartona = "";
  let instructionsCartona = "";
  const Protein = (detailsMealCalories.perServing?.protein / 50) * 100;
  const Carbs = (detailsMealCalories.perServing?.carbs / 300) * 100;
  const Fat = (detailsMealCalories.perServing?.fat / 64) * 100;
  const Fiber = (detailsMealCalories.perServing?.fiber / 28) * 100;
  const Sugar = (detailsMealCalories.perServing?.sugar / 50) * 100;

  for (let i = 0; i < meal.ingredients.length; i++) {
    ingredientsCartona += `
      <div
                    class="flex items-center gap-3 p-3 bg-gray-50 rounded-xl hover:bg-emerald-50 transition-colors"
                  >
                    <input
                      type="checkbox"
                      class="ingredient-checkbox w-5 h-5 text-emerald-600 rounded border-gray-300"
                    />
                    <span class="text-gray-700">
                      <span class="font-medium text-gray-900">${meal.ingredients[i].measure}</span> ${meal.ingredients[i].ingredient}
                    </span>
                  </div>
      `;
  }

  for (let i = 0; i < meal.instructions.length; i++) {
    instructionsCartona += `
      <div
                    class="flex gap-4 p-4 rounded-xl hover:bg-gray-50 transition-colors"
                  >
                    <div
                      class="w-10 h-10 rounded-full bg-emerald-600 text-white flex items-center justify-center font-bold shrink-0"
                    >
                      ${i + 1}
                    </div>
                    <p class="text-gray-700 leading-relaxed pt-2">
                      ${meal.instructions[i]}
                    </p>
                  </div>
      `;
  }

  const tagsArr = meal.tags
    .map(
      (tag) => `
      <span class="px-3 py-1 bg-purple-500 text-white text-sm font-semibold rounded-full">
        ${tag}
      </span>
    `,
    )
    .join("");
  const videoId = meal.youtube.split("v=")[1];
  const embedUrl = `https://www.youtube.com/embed/${videoId}`;

  inner.innerHTML = `
  <div class="max-w-7xl mx-auto">
          <!-- Back Button -->
          <button
            id="back-to-meals-btn"
            class="flex items-center gap-2 text-gray-600 hover:text-emerald-600 font-medium mb-6 transition-colors"
          >
            <i class="fa-solid fa-arrow-left"></i>
            <span>Back to Recipes</span>
          </button>

          <!-- Hero Section -->
          <div class="bg-white rounded-2xl shadow-lg overflow-hidden mb-8">
            <div class="relative h-80 md:h-96">
              <img
                src="${meal.thumbnail}"
                alt="${meal.name}"
                class="w-full h-full object-cover"
              />
              <div
                class="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"
              ></div>
              <div class="absolute bottom-0 left-0 right-0 p-8">
                <div class="flex items-center gap-3 mb-3">
                  <span
                    class="px-3 py-1 bg-emerald-500 text-white text-sm font-semibold rounded-full"
                    >${meal.category}</span
                  >
                  <span
                    class="px-3 py-1 bg-blue-500 text-white text-sm font-semibold rounded-full ${meal.area !== null ? "" : "hidden"}"
                    >${meal.area}</span
                  >
                  <span
                    class="px-3 py-1 bg-purple-500 text-white text-sm font-semibold rounded-full ${meal.tags.length === 0 ? "hidden" : ""}"
                    >${tagsArr}</span
                  >
                </div>
                <h1 class="text-3xl md:text-4xl font-bold text-white mb-2">
                  ${meal.name}
                </h1>
                <div class="flex items-center gap-6 text-white/90">
                  <span class="flex items-center gap-2">
                    <i class="fa-solid fa-clock"></i>
                    <span>30 min</span>
                  </span>
                  <span class="flex items-center gap-2">
                    <i class="fa-solid fa-utensils"></i>
                    <span id="hero-servings">4 servings</span>
                  </span>
                  <span class="flex items-center gap-2">
                    <i class="fa-solid fa-fire"></i>
                    <span id="hero-calories">${detailsMealCalories.perServing?.calories} cal/serving</span>
                  </span>
                </div>
              </div>
            </div>
          </div>

          <!-- Action Buttons -->
          <div class="flex flex-wrap gap-3 mb-8">
            <button
              id="log-meal-btn"
              class="flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-xl font-semibold hover:bg-blue-700 transition-all"
              data-meal-id="${meal.id}"
            >
              <i class="fa-solid fa-clipboard-list"></i>
              <span>Log This Meal</span>
            </button>
          </div>

          <!-- Main Content Grid -->
          <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <!-- Left Column - Ingredients & Instructions -->
            <div class="lg:col-span-2 space-y-8">
              <!-- Ingredients -->
              <div class="bg-white rounded-2xl shadow-lg p-6">
                <h2
                  class="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2"
                >
                  <i class="fa-solid fa-list-check text-emerald-600"></i>
                  Ingredients
                  <span class="text-sm font-normal text-gray-500 ml-auto"
                    >${meal.ingredients.length} items</span
                  >
                </h2>
                <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
                  ${ingredientsCartona}
                </div>
              </div>

              <!-- Instructions -->
              <div class="bg-white rounded-2xl shadow-lg p-6">
                <h2
                  class="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2"
                >
                  <i class="fa-solid fa-shoe-prints text-emerald-600"></i>
                  Instructions
                </h2>
                <div class="space-y-4"> 
                ${instructionsCartona}

                </div>
              </div>

              <!-- Video Section -->
              <div class="bg-white rounded-2xl shadow-lg p-6">
                <h2
                  class="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2"
                >
                  <i class="fa-solid fa-video text-red-500"></i>
                  Video Tutorial
                </h2>
                <div
                  class="relative aspect-video rounded-xl overflow-hidden bg-gray-100"
                >
                  <iframe
                    src="${embedUrl}"
                    class="absolute inset-0 w-full h-full"
                    frameborder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowfullscreen
                  >
                  </iframe>
                </div>
              </div>
            </div>

            <!-- Right Column - Nutrition -->
            <div class="space-y-6">
              <!-- Nutrition Facts -->
              <div class="bg-white rounded-2xl shadow-lg p-6 sticky top-24">
                <h2
                  class="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2"
                >
                  <i class="fa-solid fa-chart-pie text-emerald-600"></i>
                  Nutrition Facts
                </h2>
                <div id="nutrition-facts-container">
                  <p class="text-sm text-gray-500 mb-4">Per serving</p>

                  <div
                    class="text-center py-4 mb-4 bg-linear-to-br from-emerald-50 to-teal-50 rounded-xl"
                  >
                    <p class="text-sm text-gray-600">Calories per serving</p>
                    <p class="text-4xl font-bold text-emerald-600">${detailsMealCalories.perServing?.calories}</p>
                    <p class="text-xs text-gray-500 mt-1">Total: ${detailsMealCalories.totals?.calories} cal</p>
                  </div>

                  <div class="space-y-4">
                    <div class="flex items-center justify-between">
                      <div class="flex items-center gap-2">
                        <div class="w-3 h-3 rounded-full bg-emerald-500"></div>
                        <span class="text-gray-700">Protein</span>
                      </div>
                      <span class="font-bold text-gray-900">${detailsMealCalories.perServing?.protein}g</span>
                    </div>
                    <div class="w-full bg-gray-100 rounded-full h-2">
                      <div
                        class="bg-emerald-500 h-2 rounded-full"
                        style="width: ${Protein <= 100 ? Protein : 100}%"
                      ></div>
                    </div>

                    <div class="flex items-center justify-between">
                      <div class="flex items-center gap-2">
                        <div class="w-3 h-3 rounded-full bg-blue-500"></div>
                        <span class="text-gray-700">Carbs</span>
                      </div>
                      <span class="font-bold text-gray-900">${detailsMealCalories.perServing?.carbs}g</span>
                    </div>
                    <div class="w-full bg-gray-100 rounded-full h-2">
                      <div
                        class="bg-blue-500 h-2 rounded-full"
                        style="width: ${Carbs <= 100 ? Carbs : 100}%"
                      ></div>
                    </div>

                    <div class="flex items-center justify-between">
                      <div class="flex items-center gap-2">
                        <div class="w-3 h-3 rounded-full bg-purple-500"></div>
                        <span class="text-gray-700">Fat</span>
                      </div>
                      <span class="font-bold text-gray-900">${detailsMealCalories.perServing?.fat}g</span>
                    </div>
                    <div class="w-full bg-gray-100 rounded-full h-2">
                      <div
                        class="bg-purple-500 h-2 rounded-full"
                        style="width: ${Fat <= 100 ? Fat : 100}%"
                      ></div>
                    </div>

                    <div class="flex items-center justify-between">
                      <div class="flex items-center gap-2">
                        <div class="w-3 h-3 rounded-full bg-orange-500"></div>
                        <span class="text-gray-700">Fiber</span>
                      </div>
                      <span class="font-bold text-gray-900">${detailsMealCalories.perServing?.fiber}g</span>
                    </div>
                    <div class="w-full bg-gray-100 rounded-full h-2">
                      <div
                        class="bg-orange-500 h-2 rounded-full"
                        style="width: ${Fiber <= 100 ? Fiber : 100}%"
                      ></div>
                    </div>

                    <div class="flex items-center justify-between">
                      <div class="flex items-center gap-2">
                        <div class="w-3 h-3 rounded-full bg-pink-500"></div>
                        <span class="text-gray-700">Sugar</span>
                      </div>
                      <span class="font-bold text-gray-900">${detailsMealCalories.perServing?.sugar}g</span>
                    </div>
                    <div class="w-full bg-gray-100 rounded-full h-2">
                      <div
                        class="bg-pink-500 h-2 rounded-full"
                        style="width: ${Sugar <= 100 ? Sugar : 100}%"
                      ></div>
                    </div>
                  </div>

                  <div class="mt-6 pt-6 border-t border-gray-100">
                    <h3 class="text-sm font-semibold text-gray-900 mb-3">
                      Other
                    </h3>
                    <div class="grid grid-cols-2 gap-3 text-sm">
                      <div class="flex justify-between">
                        <span class="text-gray-600">Cholesterol</span>
                        <span class="font-medium">${detailsMealCalories.perServing?.cholesterol}mg</span>
                      </div>
                      <div class="flex justify-between">
                        <span class="text-gray-600">Sodium</span>
                        <span class="font-medium">${detailsMealCalories.perServing?.sodium}mg</span>
                      </div>
                      
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
  `;

  document
    .getElementById("back-to-meals-btn")
    .addEventListener("click", function (e) {
      inner.style.display = "none";
      displayMainSection();
      changeHeader(
        "Meals & Recipes",
        "Discover delicious and nutritious recipes tailored for you",
      );
      location.hash = "home";
    });
  return detailsMealCalories;
}

const searchFiltersSection = document.getElementById("search-filters-section");
const mealCategoriesSection = document.getElementById(
  "meal-categories-section",
);
const allRecipesSection = document.getElementById("all-recipes-section");

export function displayMainSection() {
  allRecipesSection.style.display = "block";
  mealCategoriesSection.style.display = "block";
  searchFiltersSection.style.display = "block";
}
export function hiddenMainSection() {
  allRecipesSection.style.display = "none";
  mealCategoriesSection.style.display = "none";
  searchFiltersSection.style.display = "none";
}

export function displayCategories(arr, inner) {
  let cartona = ``;
  const categoryIcons = {
    snacks: "cookie-bite",
    beverages: "glass-water",
    dairies: "cow",
    cheeses: "cheese",
    yogurts: "jar",
    chocolates: "candy-cane",
    biscuits: "cookie",
    "ice-creams": "ice-cream",
    "breakfast-cereals": "bowl-food",
    breads: "bread-slice",
    waters: "glass-water",
    sodas: "wine-bottle",
    coffees: "mug-hot",
    teas: "mug-hot",
    fruits: "apple-whole",
    vegetables: "carrot",
    meats: "drumstick-bite",
    fishes: "fish",
    "plant-based-foods": "leaf",
    "chips-and-fries": "french-fries",
    sauces: "bottle-droplet",
    spreads: "jar",
    pastas: "bowl-rice",
    desserts: "cake-candles",
  };
  const categoryColors = {
    snacks: "#7e22ce",
    beverages: "#0284c7",
    dairies: "#4338ca",
    cheeses: "#d97706",
    yogurts: "#db2777",
    chocolates: "#78350f",
    biscuits: "#ea580c",
    "ice-creams": "#0891b2",
    "breakfast-cereals": "#f59e0b",
    breads: "#ca8a04",
    waters: "#2563eb",
    sodas: "#dc2626",
    coffees: "#44403c",
    teas: "#15803d",
    fruits: "#e11d48",
    vegetables: "#16a34a",
    meats: "#991b1b",
    fishes: "#0369a1",
    "plant-based-foods": "#047857",
    "chips-and-fries": "#d97706",
    sauces: "#c2410c",
    spreads: "#a16207",
    pastas: "#f59e0b",
    desserts: "#ec4899",
  };
  for (let i = 0; i < arr.length; i++) {
    cartona += `
      <button
                class="product-category-btn px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap text-white"
                style="background:${categoryColors[arr[i].id]}"
                data-category = ${arr[i].id}
              >
                <i class="fa-solid fa-${categoryIcons[arr[i].id]} mr-1.5"></i>${arr[i].name}
              </button>
    `;
  }

  inner.innerHTML = cartona;
}

function formatNumber(value) {
  return Number.isInteger(value) ? value : Number(value).toFixed(2);
}

export function displayProudectsByCategory(arr, inner) {
  let cartona = ``;
  for (let i = 0; i < arr.length; i++) {
    cartona += `
    <div
                class="product-card bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all cursor-pointer group"
                data-barcode="${arr[i].barcode}"
              >
                <div
                  class="relative h-40 bg-gray-100 flex items-center justify-center overflow-hidden"
                >
                  <img
                    class="w-full h-full object-contain group-hover:scale-110 transition-transform duration-300"
                    src="${arr[i].image}"
                    alt="${arr[i].name}"
                    loading="lazy"
                  />

                  <!-- Nutri-Score Badge -->
                  <div
                    class="absolute top-2 left-2 bg-green-500 text-white text-xs font-bold px-2 py-1 rounded uppercase ${arr[i].nutritionGrade == "unknown" ? "hidden" : ""}"
                  >
                    Nutri-Score ${arr[i].nutritionGrade}
                  </div>

                  <!-- NOVA Badge -->
                  <div
                    class="absolute top-2 right-2 bg-lime-500 text-white text-xs font-bold w-6 h-6 rounded-full flex items-center justify-center ${!arr[i].novaGroup ? "hidden" : ""}"
                    title="NOVA ${arr[i].novaGroup}"
                  >
                    ${arr[i].novaGroup}
                  </div>
                </div>

                <div class="p-4">
                  <p
                    class="text-xs text-emerald-600 font-semibold mb-1 truncate"
                  >
                    ${arr[i].brand}
                  </p>
                  <h3
                    class="font-bold text-gray-900 mb-2 line-clamp-2 group-hover:text-emerald-600 transition-colors"
                  >
                    ${arr[i].name}
                  </h3>

                  <div
                    class="flex items-center gap-3 text-xs text-gray-500 mb-3"
                  >
                    
                    <span
                      ><i class="fa-solid fa-fire mr-1"></i>${formatNumber(arr[i].nutrients.calories)} kcal/100g</span
                    >
                  </div>

                  <!-- Mini Nutrition -->
                  <div class="grid grid-cols-4 gap-1 text-center">
                    <div class="bg-emerald-50 rounded p-1.5 ">
                      <p class="text-xs font-bold text-emerald-700">${formatNumber(arr[i].nutrients.protein)}g</p>
                      <p class="text-[10px] text-gray-500">Protein</p>
                    </div>
                    <div class="bg-blue-50 rounded p-1.5">
                      <p class="text-xs font-bold text-blue-700">${formatNumber(arr[i].nutrients.carbs)}g</p>
                      <p class="text-[10px] text-gray-500">Carbs</p>
                    </div>
                    <div class="bg-purple-50 rounded p-1.5">
                      <p class="text-xs font-bold text-purple-700">${formatNumber(arr[i].nutrients.fat)}g</p>
                      <p class="text-[10px] text-gray-500">Fat</p>
                    </div>
                    <div class="bg-orange-50 rounded p-1.5">
                      <p class="text-xs font-bold text-orange-700">${formatNumber(arr[i].nutrients.sugar)}g</p>
                      <p class="text-[10px] text-gray-500">Sugar</p>
                    </div>
                  </div>
                </div>
              </div>
    `;
  }

  inner.innerHTML = cartona;
}

export function emptyLogged() {
  return `
    <div class="text-center py-8 text-gray-500">
                  <i
                    class="fa-solid fa-utensils text-4xl mb-3 text-gray-300"
                  ></i>
                  <p class="font-medium">No meals logged today</p>
                  <p class="text-sm">
                    Add meals from the Meals page or scan products
                  </p>
                </div>`;
}

export function displayLoggedMeals(loggedItemsList, crearAllFoodLog) {
  const today = new Date().toISOString().split("T")[0];
  const foodLog = JSON.parse(localStorage.getItem("foodLog")) || {};
  if (!foodLog[today] || foodLog[today].meals.length === 0) {
    loggedItemsList.innerHTML = emptyLogged();
    crearAllFoodLog.style.display = "none";
    return;
  }

  crearAllFoodLog.style.display = "block";

  let cartona = "";

  foodLog[today].meals.forEach((meal, index) => {
    const time = new Date(meal.loggedAt).toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    });

    cartona += `
        <div class="flex items-center justify-between bg-gray-50 rounded-xl p-4 hover:bg-gray-100 transition-all">

            <div class="flex items-center gap-4">

                <img
                    src="${meal.thumbnail}"
                    alt="${meal.name}"
                    class="w-14 h-14 rounded-xl object-cover"
                >

                <div>
                    <p class="font-semibold text-gray-900">
                        ${meal.name}
                    </p>

                    <p class="text-sm text-gray-500">
                        1 serving
                        <span class="mx-1">•</span>
                        <span class="text-emerald-600">Recipe</span>
                    </p>

                    <p class="text-xs text-gray-400 mt-1">
                        ${time}
                    </p>
                </div>

            </div>

            <div class="flex items-center gap-4">

                <div class="text-right">
                    <p class="text-lg font-bold text-emerald-600">
                        ${meal.nutrition.calories}
                    </p>
                    <p class="text-xs text-gray-500">
                        kcal
                    </p>
                </div>

                <div class="hidden md:flex gap-2 text-xs text-gray-500">

                    <span class="px-2 py-1 bg-blue-50 rounded">
                        ${meal.nutrition.protein}g P
                    </span>

                    <span class="px-2 py-1 bg-amber-50 rounded">
                        ${meal.nutrition.carbs}g C
                    </span>

                    <span class="px-2 py-1 bg-purple-50 rounded">
                        ${meal.nutrition.fat}g F
                    </span>

                </div>

                <button
                    class="remove-foodlog-item text-gray-400 hover:text-red-500 transition-all p-2"
                    data-index="${index}"
                >
                    <i class="fa-solid fa-trash-can"></i>
                </button>

            </div>

        </div>
        `;
  });

  loggedItemsList.innerHTML = cartona;
}

export function displayWeeklyOverview() {
  const weeklyChart = document.getElementById("weekly-chart");
  const foodLog = JSON.parse(localStorage.getItem("foodLog")) || {};
  const today = new Date();
  let cartona = "";
  for (let i = 6; i >= 0; i--) {
    const date = new Date(today);
    date.setDate(today.getDate() - i);
    const key = date.toISOString().split("T")[0];
    const day = date.toLocaleDateString("en-US", {
      weekday: "short",
    });
    const dayNumber = date.getDate();
    const log = foodLog[key];
    const calories = log ? log.totalCalories : 0;
    const items = log ? log.meals.length : 0;
    const isToday = key === new Date().toISOString().split("T")[0];

    cartona += `
            <div class="
                rounded-2xl p-4 text-center
                ${isToday ? "bg-indigo-100" : ""}
            ">
                <p class="text-sm text-gray-500">${day}</p>
                <p class="text-sm font-bold">${dayNumber}</p>
                <p class="text-sm font-bold mt-5 ${calories ? "text-emerald-600" : "text-gray-300"}">
                    ${calories}
                </p>
                <p class="text-gray-400 text-sm">kcal</p>
                ${
                  items
                    ? `<p class="text-sm text-gray-500 mt-2">${items} items</p>`
                    : ""
                }
            </div>
        `;
  }

  weeklyChart.innerHTML = cartona;
}

export function updateNutritionProgress() {
  const today = new Date().toISOString().split("T")[0];
  const foodLog = JSON.parse(localStorage.getItem("foodLog")) || {};
  const log = foodLog[today] || {
    totalCalories: 0,
    totalProtein: 0,
    totalCarbs: 0,
    totalFat: 0,
  };
  const goals = {
    calories: 2000,
    protein: 50,
    carbs: 250,
    fat: 65,
  };
  updateBar("calories", log.totalCalories, goals.calories, "kcal");
  updateBar("protein", log.totalProtein, goals.protein, "g");
  updateBar("carbs", log.totalCarbs, goals.carbs, "g");
  updateBar("fat", log.totalFat, goals.fat, "g");
}

function updateBar(type, value, max, unit) {
  const bar = document.getElementById(`${type}-bar`);
  const text = document.getElementById(`${type}-text`);
  const percent = Math.min((value / max) * 100, 100);

  bar.style.width = percent + "%";

  text.textContent = `${value} / ${max} ${unit}`;

  if (percent >= 100) {
    bar.className = "bg-red-500 h-2.5 rounded-full";
  } else if (percent >= 80) {
    bar.className = "bg-amber-500 h-2.5 rounded-full";
  } else {
    const colors = {
      calories: "bg-emerald-500",
      protein: "bg-blue-500",
      carbs: "bg-amber-500",
      fat: "bg-purple-500",
    };

    bar.className = `${colors[type]} h-2.5 rounded-full`;
  }
}

export function openCustomFoodModal() {
  Swal.fire({
    title: `
      <div class="flex items-center justify-center gap-2">
        <i class="fa-solid fa-bowl-food text-emerald-600"></i>
        <span>Add Custom Food</span>
      </div>
    `,
    width: 520,
    confirmButtonText: `
      Add Food
    `,
    cancelButtonText: `
      Cancel
    `,
    showCancelButton: true,

    confirmButtonColor: "#3085d6",
    cancelButtonColor: "#d33",
    reverseButtons: true,
    focusConfirm: false,
    html: `
      <div class="space-y-4 text-left mt-4">
        <div>
          <label class="block text-sm font-semibold text-gray-700 mb-2">
            Food Name
          </label>
          <input
            id="food-name"
            type="text"
            placeholder="Example: Chicken Breast"
            class="swal2-input !w-full !m-0 !rounded-xl"
          >
        </div>
        <div>
          <label class="block text-sm font-semibold text-gray-700 mb-2">
            Calories (kcal)
          </label>
          <input
            id="food-calories"
            type="number"
            placeholder="250"
            class="swal2-input !w-full !m-0 !rounded-xl"
          >
        </div>
        <div>
          <label class="block text-sm font-semibold text-gray-700 mb-2">
            Protein (g)
          </label>
          <input
            id="food-protein"
            type="number"
            placeholder="30"
            class="swal2-input !w-full !m-0 !rounded-xl"
          >
        </div>
        <div>
          <label class="block text-sm font-semibold text-gray-700 mb-2">
            Carbs (g)
          </label>
          <input
            id="food-carbs"
            type="number"
            placeholder="15"
            class="swal2-input !w-full !m-0 !rounded-xl"
          >
        </div>
        <div>
          <label class="block text-sm font-semibold text-gray-700 mb-2">
            Fat (g)
          </label>
          <input
            id="food-fat"
            type="number"
            placeholder="8"
            class="swal2-input !w-full !m-0 !rounded-xl"
          >
        </div>
      </div>
    `,
    preConfirm: () => {
      const name = document.getElementById("food-name").value.trim();
      const calories = +document.getElementById("food-calories").value;
      const protein = +document.getElementById("food-protein").value;
      const carbs = +document.getElementById("food-carbs").value;
      const fat = +document.getElementById("food-fat").value;
      if (!name) {
        Swal.showValidationMessage("Please enter food name");
        return false;
      }
      return {
        name,
        calories,
        protein,
        carbs,
        fat,
      };
    },
  }).then((result) => {
    if (!result.isConfirmed) return;
    addCustomFood(result.value);
  });
}
function addCustomFood(food) {
  const loggedItemsList = document.getElementById("logged-items-list");
  const clearAllFoodLog = document.getElementById("clear-foodlog");
  const today = new Date().toISOString().split("T")[0];
  let foodLog = JSON.parse(localStorage.getItem("foodLog")) || {};
  if (!foodLog[today]) {
    foodLog[today] = {
      totalCalories: 0,
      totalProtein: 0,
      totalCarbs: 0,
      totalFat: 0,
      meals: [],
    };
  }
  foodLog[today].meals.push({
    id: Date.now(),
    name: food.name,
    thumbnail: "https://placehold.co/100x100?text=Food",
    nutrition: {
      calories: food.calories,
      protein: food.protein,
      carbs: food.carbs,
      fat: food.fat,
    },
    loggedAt: new Date().toISOString(),
    isCustom: true,
  });
  foodLog[today].totalCalories += food.calories;
  foodLog[today].totalProtein += food.protein;
  foodLog[today].totalCarbs += food.carbs;
  foodLog[today].totalFat += food.fat;

  localStorage.setItem("foodLog", JSON.stringify(foodLog));
  displayLoggedMeals(loggedItemsList, clearAllFoodLog);
  displayWeeklyOverview();

  Swal.fire({
    position: "bottom-end",
    background: "#2563eb",
    color: "#fff",
    text: "Custom food added",
    showConfirmButton: false,
    timer: 1200,
  });
}
