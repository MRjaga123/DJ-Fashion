
const API_URL = "http://127.0.0.1:8000/api/products/";

export async function getProducts({
  search = "",
  category = "ALL",
  ordering = "",
  page = 1,
} = {}) {
  const params = new URLSearchParams();

  if (search.trim()) params.append("search", search.trim());
  if (category !== "ALL") params.append("category", category);
  if (ordering) params.append("ordering", ordering);

  params.append("page", page);

  const response = await fetch(`${API_URL}?${params.toString()}`);

  if (!response.ok) {
    throw new Error("Unable to fetch products");
  }

  return response.json();
}




// const API_URL = "http://127.0.0.1:8000/api/products/";

// // GET - Fetch all products
// export const getProducts = async () => {
//   try {
//     const response = await fetch(API_URL);

//     if (!response.ok) {
//       throw new Error("Failed to fetch products");
//     }

//     const data = await response.json();

//     return data;
//   } catch (error) {
//     console.error("Product API Error:", error);
//     throw error;
//   }
// };