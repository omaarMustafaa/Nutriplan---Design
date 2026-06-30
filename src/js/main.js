/**
 * NutriPlan - Main Entry Point
 *
 * This is the main entry point for the application.
 * Import your modules and initialize the app here.
 */
location.hash = "home";
window.addEventListener("hashchange", () => {});

import {
  getAreas,
  getCategories,
  getAllRecipes,
  getMealsByCategory,
  searchMeals,
  getMealDetailsByID,
  getDetailsCalories,
  getProductsCategories,
  getProductsByCatrgory,
  searchProudectByName,
  searchProudectBarcode,
} from "./api/mealdb.js";
import {
  loadingRecipes,
  emptyStateDesign,
  displayAreas,
  displayCategory,
  displayAllRecipes,
  updateRecipesCount,
  displayMealDetailsByID,
  displayCategories,
  displayProudectsByCategory,
  displayLoggedMeals,
  displayWeeklyOverview,
  updateNutritionProgress,
  changeHeader,
  displayMainSection,
  hiddenMainSection,
  emptyLogged,
} from "./ui/components.js";

import { formattedDate } from "./state/appState.js";

const loadingOverlay = document.getElementById("app-loading-overlay");
window.addEventListener("load", () => {
  loadingOverlay.classList.remove("loading");

  setTimeout(() => {
    loadingOverlay.classList.add("loading");
  });
});

const loading = loadingRecipes();
const emptyState = emptyStateDesign();
const arieasBtns = document.getElementById("arieasBtns");
const categoriesGrid = document.getElementById("categories-grid");
const recipesGrid = document.getElementById("recipes-grid");
const gridViewBtn = document.getElementById("grid-view-btn");
const listViewBtn = document.getElementById("list-view-btn");
const searchInput = document.getElementById("search-input");
const mealDetailsSection = document.getElementById("meal-details");
const productsSection = document.getElementById("products-section");
const foodlogSection = document.getElementById("foodlog-section");
const navLinks = document.querySelectorAll(".nav-link");
const menuBtn = document.getElementById("header-menu-btn");
const closeBtn = document.getElementById("sidebar-close-btn");
const sidebar = document.getElementById("sidebar");
const overlay = document.getElementById("sidebar-overlay");
const productCategoriesBtns = document.getElementById("product-categories");
const productsCount = document.getElementById("products-count");
const productsGrid = document.getElementById("products-grid");
const searchProudect = document.getElementById("product-search-input");
const searchProudectBtn = document.getElementById("search-product-btn");
const barcodeInput = document.getElementById("barcode-input");
const lookupBarcodeBtn = document.getElementById("lookup-barcode-btn");
const loggedItemsList = document.getElementById("logged-items-list");
const crearAllFoodLog = document.getElementById("clear-foodlog");
const logMealShortcut = document.getElementById("log-meal-shortcut");

const scanProductShortcut = document.getElementById("scan-product-shortcut");
const customEntryShortcut = document.getElementById("custom-entry-shortcut");
const foodName = document.getElementById("food-name");
const foodCalories = document.getElementById("food-calories");
const foodProtein = document.getElementById("food-protein");
const foodCarbs = document.getElementById("food-carbs");
const foodFat = document.getElementById("food-fat");
const clearAllFoodLog = document.getElementById("clear-foodlog");
const modal = document.getElementById("custom-food-modal");

let allRecipesArr = [];
let productCategories = [];
let arrProuductCategory = [];

async function initAreas() {
  const areas = await getAreas();
  let areasArr = [];
  areasArr = areas.results;
  displayAreas(areasArr);
}
initAreas();

async function initCategories() {
  let categoryArr = [];
  const category = await getCategories();
  categoryArr.push(...category.results);
  displayCategory(categoryArr, categoriesGrid);
}
initCategories();

async function initAllRecipes() {
  const category = await getAllRecipes();
  allRecipesArr = category.results;
  displayAllRecipes(allRecipesArr, recipesGrid);
}
initAllRecipes();

arieasBtns.addEventListener("click", async (e) => {
  const btn = e.target.closest("button");
  if (!btn) return;
  const allBtns = arieasBtns.querySelectorAll("button");
  const area = btn.dataset.area;

  allBtns.forEach((button) => {
    button.classList.remove(
      "bg-emerald-600",
      "text-white",
      "hover:bg-emerald-700",
    );
    button.classList.add("bg-gray-100", "text-gray-700", "hover:bg-gray-200");
  });
  btn.classList.remove("bg-gray-100", "text-gray-700", "hover:bg-gray-200");
  btn.classList.add("bg-emerald-600", "text-white", "hover:bg-emerald-700");

  recipesGrid.innerHTML = loading;
  if (area === "All Recipes") {
    await initAllRecipes();
  } else {
    try {
      const data = await getMealsByArea(area);
      if (data.results.length > 0) {
        allRecipesArr = data.results;
        displayAllRecipes(allRecipesArr, recipesGrid);
      } else {
        recipesGrid.innerHTML = emptyState;
        updateRecipesCount([]);
      }
    } catch (error) {
      recipesGrid.innerHTML = emptyState;
      updateRecipesCount([]);
      console.log(error);
    }
  }
});

categoriesGrid.addEventListener("click", async (e) => {
  const card = e.target.closest(".category-card");
  if (!card) return;
  const category = card.dataset.category;
  recipesGrid.innerHTML = loading;
  try {
    const data = await getMealsByCategory(category);
    if (data.results.length > 0) {
      allRecipesArr = data.results;
      displayAllRecipes(allRecipesArr, recipesGrid);
    } else {
      recipesGrid.innerHTML = emptyState;
    }
  } catch (error) {
    recipesGrid.innerHTML = emptyState;
    console.log(error);
  }
});

recipesGrid.classList.add("grid-cols-4");
recipesGrid.classList.remove("grid-cols-2");
gridViewBtn.classList.add("bg-white", "rounded-md", "shadow-sm");
listViewBtn.classList.remove("bg-white", "rounded-md", "shadow-sm");

gridViewBtn.addEventListener("click", (e) => {
  recipesGrid.classList.add("grid-cols-4");
  recipesGrid.classList.remove("grid-cols-2");
  gridViewBtn.classList.add("bg-white", "rounded-md", "shadow-sm");
  listViewBtn.classList.remove("bg-white", "rounded-md", "shadow-sm");
});

listViewBtn.addEventListener("click", (e) => {
  recipesGrid.classList.add("grid-cols-2");
  recipesGrid.classList.remove("grid-cols-4");
  listViewBtn.classList.add("bg-white", "rounded-md", "shadow-sm");
  gridViewBtn.classList.remove("bg-white", "rounded-md", "shadow-sm");
});

searchInput.addEventListener("input", async (e) => {
  const search = e.target.value.trim();
  if (search === "") {
    initAllRecipes();
    return;
  }
  recipesGrid.innerHTML = loading;
  try {
    const data = await searchMeals(search);
    if (data.results.length > 0) {
      allRecipesArr = data.results;
      displayAllRecipes(allRecipesArr, recipesGrid);
    } else {
      recipesGrid.innerHTML = emptyState;
      updateRecipesCount([]);
    }
  } catch (err) {
    recipesGrid.innerHTML = emptyState;
    updateRecipesCount([]);
    console.log(err);
  }
});

mealDetailsSection.style.display = "none";
productsSection.style.display = "none";
foodlogSection.style.display = "none";
let detailsMealCalories = null;

recipesGrid.addEventListener("click", async (e) => {
  const card = e.target.closest(".recipe-card");
  if (!card) return;
  const id = card.dataset.mealId;

  const data = await getMealDetailsByID(id);
  hiddenMainSection();
  mealDetailsSection.style.display = "block";
  mealDetailsSection.innerHTML = loading;
  detailsMealCalories = await displayMealDetailsByID(
    data.result,
    mealDetailsSection,
    detailsMealCalories,
  );
  location.hash = "mealdetails";
});

function openSidebar() {
  sidebar.classList.add("open");
  overlay.classList.add("open");
}

function closeSidebar() {
  sidebar.classList.remove("open");
  overlay.classList.remove("open");
}

menuBtn.addEventListener("click", openSidebar);
closeBtn.addEventListener("click", closeSidebar);
overlay.addEventListener("click", closeSidebar);

function activeNav(index) {
  navLinks.forEach((link) => {
    link.classList.remove("bg-emerald-50", "text-emerald-700");
    link.classList.add("text-gray-600", "hover:bg-gray-50");
  });

  navLinks[index].classList.remove("text-gray-600", "hover:bg-gray-50");
  navLinks[index].classList.add("bg-emerald-50", "text-emerald-700");
}

function showPage(index) {
  activeNav(index);
  displayMainSection();
  mealDetailsSection.style.display = "none";
  productsSection.style.display = "none";
  foodlogSection.style.display = "none";

  switch (index) {
    case 0:
      changeHeader(
        "Meals & Recipes",
        "Discover delicious and nutritious recipes tailored for you",
      );

      break;

    case 1:
      hiddenMainSection();
      productsSection.style.display = "block";

      changeHeader(
        "Product Scanner",
        "Search packaged foods by name or barcode",
      );

      break;

    case 2:
      hiddenMainSection();
      foodlogSection.style.display = "block";

      changeHeader("Food Log", "Track your daily nutrition and food intake");

      break;
  }

  closeSidebar();
}

showPage(0);
navLinks.forEach((link, index) => {
  link.addEventListener("click", () => {
    showPage(index);
  });
});

productsGrid.innerHTML = emptyState;

async function initproductCategories() {
  const categories = await getProductsCategories();
  productCategories.push(...categories.results);
  displayCategories(productCategories, productCategoriesBtns);
}
initproductCategories();

productCategoriesBtns.addEventListener("click", async (e) => {
  const btn = e.target.closest(".product-category-btn");
  if (!btn) return;
  const category = btn.dataset.category;
  productsGrid.innerHTML = loading;
  try {
    const display = await getProductsByCatrgory(category);
    arrProuductCategory = display.results;
    displayProudectsByCategory(arrProuductCategory, productsGrid);
    productsCount.innerHTML = `Search for products to see ${category}`;
  } catch {
    productsGrid.innerHTML = emptyState;
    productsCount.innerHTML = `No products found in ${category}`;
  }
});

async function proudectSearch() {
  const search = searchProudect.value.trim();
  if (search === "") {
    productsGrid.innerHTML = emptyState;
    productsCount.innerHTML = `No products found `;

    return;
  }
  productsGrid.innerHTML = loading;
  try {
    const data = await searchProudectByName(search);
    if (data.results.length > 0) {
      arrProuductCategory = data.results;
      displayProudectsByCategory(arrProuductCategory, productsGrid);
      productsCount.innerHTML = `Found ${data.results.length} products`;
    } else {
      productsGrid.innerHTML = emptyState;
      productsCount.innerHTML = `No products found`;
    }
  } catch (err) {
    productsGrid.innerHTML = emptyState;
    productsCount.innerHTML = `No products found in `;
    console.log(err);
  }
}

searchProudectBtn.addEventListener("click", proudectSearch);
searchProudect.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    proudectSearch();
  }
});

async function proudectBarcode() {
  const search = barcodeInput.value.trim();
  if (search === "") {
    productsGrid.innerHTML = emptyState;
    productsCount.innerHTML = `No products found `;

    return;
  }
  productsGrid.innerHTML = loading;
  try {
    const data = await searchProudectBarcode(search);
    if (data.result) {
      arrProuductCategory = [data.result];
      displayProudectsByCategory(arrProuductCategory, productsGrid);
      productsCount.innerHTML = `Found 1 products`;
    } else {
      productsGrid.innerHTML = emptyState;
      productsCount.innerHTML = `No products found`;
    }
  } catch (err) {
    productsGrid.innerHTML = emptyState;
    productsCount.innerHTML = `No products found in `;
    console.log(err);
  }
}

lookupBarcodeBtn.addEventListener("click", proudectBarcode);
barcodeInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    proudectBarcode();
  }
});

document.getElementById("foodlog-date").innerHTML = formattedDate;

function refreshFoodLogUI() {
  displayLoggedMeals(loggedItemsList, clearAllFoodLog);
  displayWeeklyOverview();
  updateNutritionProgress();
};
refreshFoodLogUI();

let currentMeal = null;
document.addEventListener("click", (e) => {
  const btn = e.target.closest("#log-meal-btn");
  if (!btn) return;

  const mealId = btn.dataset.mealId;
  currentMeal = allRecipesArr.find((item) => item.id == mealId);
  if (!currentMeal) return;
  document.querySelector("#log-meal-modal img").src = currentMeal.thumbnail;
  document.querySelector("#log-meal-modal img").alt = currentMeal.name;
  document.querySelector("#log-meal-modal h3").textContent = "Log This Meal";
  document.querySelector("#log-meal-modal .text-gray-500.text-sm").textContent =
    currentMeal.name;
  document.getElementById("modal-calories").textContent =
    detailsMealCalories.perServing.calories;

  document.getElementById("modal-protein").textContent =
    detailsMealCalories.perServing.protein + "g";

  document.getElementById("modal-carbs").textContent =
    detailsMealCalories.perServing.carbs + "g";

  document.getElementById("modal-fat").textContent =
    detailsMealCalories.perServing.fat + "g";

  document.getElementById("meal-servings").value = 1;

  document.getElementById("log-meal-modal").style.display = "flex";
});

const logMealModal = document.getElementById("log-meal-modal");
function closeLogMealModal() {
  logMealModal.style.display = "none";
}

document
  .getElementById("cancel-log-meal")
  .addEventListener("click", closeLogMealModal);

logMealModal.addEventListener("click", (e) => {
  if (e.target === logMealModal) {
    closeLogMealModal();
  }
});

document.getElementById("confirm-log-meal").addEventListener("click", (e) => {
  const servings = +document.getElementById("meal-servings").value || 1;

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
    ...currentMeal,

    nutrition: {
      calories: detailsMealCalories.perServing.calories * servings,

      protein: detailsMealCalories.perServing.protein * servings,

      carbs: detailsMealCalories.perServing.carbs * servings,

      fat: detailsMealCalories.perServing.fat * servings,
    },

    servings,

    loggedAt: new Date().toISOString(),
  });

  foodLog[today].totalCalories +=
    detailsMealCalories.perServing.calories * servings;

  foodLog[today].totalProtein +=
    detailsMealCalories.perServing.protein * servings;

  foodLog[today].totalCarbs += detailsMealCalories.perServing.carbs * servings;

  foodLog[today].totalFat += detailsMealCalories.perServing.fat * servings;

  localStorage.setItem("foodLog", JSON.stringify(foodLog));

  refreshFoodLogUI();

  closeLogMealModal();
  Swal.fire({
    icon: "success",
    title: "Meal Logged!",
    html: `
    <div>${currentMeal.name} (${servings} serving${servings > 1 ? "s" : ""}) has been added to your daily log.</div>
    <div style="margin-top:8px; color:#16a34a; font-weight:600;">
       + ${detailsMealCalories.perServing.calories * servings} kcal
    </div>
  `,
    showConfirmButton: false,
    timer: 1500,
  });
  
});

const servingsInput = document.getElementById("meal-servings");
document.getElementById("increase-servings").addEventListener("click", () => {
  servingsInput.value = (+servingsInput.value + 0.5).toFixed(1);
});
document.getElementById("decrease-servings").addEventListener("click", () => {
  if (+servingsInput.value > 0.5) {
    servingsInput.value = (+servingsInput.value - 0.5).toFixed(1);
  }
});

crearAllFoodLog.addEventListener("click", () => {
  Swal.fire({
    title: "Clear Today's Log?",
    text: "This will remove all logged food items for today.",
    icon: "warning",
    showCancelButton: true,
    confirmButtonColor: "#d33",
    cancelButtonColor: "#3085d6",
    confirmButtonText: "Yes, clear it!",
  }).then((result) => {
    if (result.isConfirmed) {
      const today = new Date().toISOString().split("T")[0];
      let foodLog = JSON.parse(localStorage.getItem("foodLog")) || {};

      if (foodLog[today]) {
        delete foodLog[today];
      }

      localStorage.setItem("foodLog", JSON.stringify(foodLog));

      refreshFoodLogUI();
      Swal.fire({
        title: "Deleted!",
        text: "Your food log has been cleared.",
        icon: "success",
        showConfirmButton: false,
        timer: 1100,
      });
    }
  });
});

document.addEventListener("click", (e) => {
  const btn = e.target.closest(".remove-foodlog-item");
  if (!btn) return;

  const index = btn.dataset.index;

  const today = new Date().toISOString().split("T")[0];
  let foodLog = JSON.parse(localStorage.getItem("foodLog")) || {};

  const removedMeal = foodLog[today].meals[index];

  foodLog[today].totalCalories -= removedMeal.nutrition.calories;
  foodLog[today].totalProtein -= removedMeal.nutrition.protein;
  foodLog[today].totalCarbs -= removedMeal.nutrition.carbs;
  foodLog[today].totalFat -= removedMeal.nutrition.fat;

  foodLog[today].meals.splice(index, 1);

  if (foodLog[today].meals.length === 0) {
    delete foodLog[today];
  }

  localStorage.setItem("foodLog", JSON.stringify(foodLog));

  refreshFoodLogUI();
  Swal.fire({
    position: "bottom-end",
    text: "Item removed from log",
    showConfirmButton: false,
    background: "#2563eb",
    color: "#fff",
    timer: 1000,
    width: "280px",
  });
});

logMealShortcut.addEventListener("click", () => {
  showPage(0);
  location.hash = "#meals";
});

document.addEventListener("click", (e) => {
  const btn = e.target.closest("#logMealShortcutToday");
  if (!btn) return;
  showPage(0);
  location.hash = "#meals";
});

scanProductShortcut.addEventListener("click", () => {
  showPage(1);
  location.hash = "#products";

  setTimeout(() => {
    barcodeInput.focus();
  }, 100);
});

document.addEventListener("click", (e) => {
  const btn = e.target.closest("#scanProductShortcutToday");
  if (!btn) return;
  showPage(1);
  location.hash = "#products";

  setTimeout(() => {
    barcodeInput.focus();
  }, 100);
});

customEntryShortcut.addEventListener("click", () => {
  openCustomFoodModal();
});

function closeCustomFoodModal() {
  modal.style.display = "none";
  foodName.value = "";
  foodCalories.value = "";
  foodProtein.value = "";
  foodCarbs.value = "";
  foodFat.value = "";
}

document
  .getElementById("cancel-custom-food")
  .addEventListener("click", closeCustomFoodModal);
document
  .getElementById("close-custom-food")
  .addEventListener("click", closeCustomFoodModal);

modal.addEventListener("click", (e) => {
  if (e.target === modal) {
    closeCustomFoodModal();
  }
});

document.getElementById("save-custom-food").addEventListener("click", () => {
  const name = foodName.value.trim();
  const calories = +foodCalories.value;
  const protein = +foodProtein.value;
  const carbs = +foodCarbs.value;
  const fat = +foodFat.value;
  if (!name) {
    alert("Please enter food name");
    return;
  }
  addCustomFood({
    name,
    calories,
    protein,
    carbs,
    fat,
  });
  closeCustomFoodModal();
});

function openCustomFoodModal() {
  modal.style.display = "flex";
}

function addCustomFood(food) {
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

  refreshFoodLogUI();

  Swal.fire({
    position: "bottom-end",
    text: "Custom food added",
    showConfirmButton: false,
    background: "#2563eb",
    color: "#fff",
    width: "280px",
    timer: 1000,
  });
}
