
const API_URL = "http://127.0.0.1:8000/api/cart/";

const getHeaders = () => {
  const token = localStorage.getItem("token");

  return {
    "Content-Type": "application/json",
    Authorization: `Token ${token}`,
  };
};

// Get logged-in user's cart
export const getCart = async () => {
  const response = await fetch(API_URL, {
    headers: getHeaders(),
  });

  if (!response.ok) {
    throw new Error("Unable to load cart.");
  }

  return await response.json();
};

// Add product to cart
export const addCartItem = async (productId, size, quantity = 1) => {
  const response = await fetch(API_URL, {
    method: "POST",
    headers: getHeaders(),
    body: JSON.stringify({
      product_id: productId,
      selected_size: size,
      quantity: quantity,
    }),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.error || "Unable to add product.");
  }

  return data;
};

// Update cart item quantity
export const updateCartItem = async (itemId, quantity) => {
  const response = await fetch(`${API_URL}${itemId}/`, {
    method: "PATCH",
    headers: getHeaders(),
    body: JSON.stringify({ quantity }),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.error || "Unable to update quantity.");
  }

  return data;
};

// Remove cart item
export const removeCartItem = async (itemId) => {
  const response = await fetch(`${API_URL}${itemId}/`, {
    method: "DELETE",
    headers: getHeaders(),
  });

  if (!response.ok) {
    throw new Error("Unable to remove cart item.");
  }

  return true;
};
