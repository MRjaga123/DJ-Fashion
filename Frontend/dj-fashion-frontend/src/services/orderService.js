
const API_URL = "http://127.0.0.1:8000/api/orders/";

export const placeOrder = async (orderData) => {
  const token = localStorage.getItem("token");

  const response = await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Token ${token}`,
    },
    body: JSON.stringify(orderData),
  });

  const data = await response.json();

  if (!response.ok) {
    const errorMessage =
      typeof data === "object"
        ? Object.values(data).flat().join(" ")
        : "Unable to place order.";

    throw new Error(errorMessage);
  }

  return data;
};


export const cancelOrder = async (orderId) => {
  const token = localStorage.getItem("token");

  const response = await fetch(
    `http://127.0.0.1:8000/api/orders/${orderId}/cancel/`,
    {
      method: "POST",
      headers: {
        Authorization: `Token ${token}`,
        "Content-Type": "application/json",
      },
    }
  );

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.error || "Unable to cancel order.");
  }

  return data;
};