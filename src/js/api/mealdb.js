const baseUrl = `https://nutriplan-api.vercel.app/api/`;

async function fetcData(endPoint) {
  const response = await fetch(`${baseUrl}${endPoint}`);
  if (!response.ok) {
    throw new Error("Failed to fetch data");
  }
  return await response.json();
}

export async function getAreas() {
  // https://nutriplan-api.vercel.app/api/meals/areas
  const data = await fetcData("meals/areas");
  return data;
}

export async function getCategories() {
  // https://nutriplan-api.vercel.app/api/meals/categories
  const data = await fetcData("meals/categories");
  return data;
}

export async function getAllRecipes() {
  // https://nutriplan-api.vercel.app/api/meals/random?count=25
  const data = await fetcData("meals/random?count=25");
  return data;
}

export async function getMealsByCategory(category) {
  // https://nutriplan-api.vercel.app/api/meals/filter?category=Seafood&page=1&limit=25
  const data = await fetcData(
    `meals/filter?category=${category}&page=1&limit=25`,
  );
  return data;
}

export async function searchMeals(search) {
  // https://nutriplan-api.vercel.app/api/meals/search?f=${search}&page=1&limit=25
  if (search.length === 1) {
    return await fetcData(`meals/search?f=${search}&page=1&limit=25`);
  }

  return await fetcData(`meals/search?q=${search}&page=1&limit=25`);
}

export async function getMealDetailsByID(id) {
  // https://nutriplan-api.vercel.app/api/meals/52772
  const data = fetcData(`meals/${id}`);
  return data;
}

export async function getDetailsCalories(body) {
  // https://nutriplan-api.vercel.app/api/nutrition/analyze
  let response = await fetch(
    "https://nutriplan-api.vercel.app/api/nutrition/analyze",
    {
      method: "POST",
      body: JSON.stringify(body),
      headers: {
        "Content-Type": "application/json",
        "x-api-key": "ppeBbjaAKCsRtXVuAspUQSzgwn5fkwNCTN9e8wUO",
      },
    },
  );

  let data = await response.json();
  return data.data;
}

export async function getProductsCategories() {
  // https://nutriplan-api.vercel.app/api/products/categories
  const data = await fetcData(`products/categories`);
  return data;
}

export async function getProductsByCatrgory(category) {
  // https://nutriplan-api.vercel.app/api/products/category/snacks
  const data = await fetcData(`products/category/${category}`);
  return data;
}

export async function searchProudectByName(proudect) {
  // https://nutriplan-api.vercel.app/api/products/search?q=nutella&page=1&limit=24
  const data = await fetcData(`products/search?q=${proudect}&page=1&limit=24`);
  return data;
}
export async function searchProudectBarcode(barcode) {
  // https://nutriplan-api.vercel.app/api/products/barcode/3017620422003
  const data = await fetcData(`products/barcode/${barcode}`);
  return data;
}
