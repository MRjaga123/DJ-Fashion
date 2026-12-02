const API_URL = "http://127.0.0.1:8000/api/wishlist/";

const headers = () => ({
  "Content-Type": "application/json",
  Authorization: `Token ${localStorage.getItem("token")}`,
});

export const getWishlist = async () => {
  const response = await fetch(API_URL, {
    headers: headers(),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error("Unable to load wishlist.");
  }

  return data;
};

export const addWishlistItem = async (productId) => {
  const response = await fetch(API_URL, {
    method: "POST",
    headers: headers(),
    body: JSON.stringify({ product_id: productId }),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.error || "Unable to add product.");
  }

  return data;
};

export const removeWishlistItem = async (id) => {
  const response = await fetch(`${API_URL}${id}/`, {
    method: "DELETE",
    headers: headers(),
  });

  if (!response.ok) {
    throw new Error("Unable to remove product.");
  }

  return true;
};