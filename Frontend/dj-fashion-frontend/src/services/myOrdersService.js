const API_URL = "http://127.0.0.1:8000/api/orders/my-orders/";

export const getMyOrders = async () => {
  const token = localStorage.getItem("token");

  const response = await fetch(API_URL, {
    headers: {
      Authorization: `Token ${token}`,
    },
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error("Unable to fetch your orders.");
  }

  return data;
};