const API_URL =
  "http://127.0.0.1:8000/api/orders/admin-dashboard/";

export const getDashboardData = async () => {
  const token = localStorage.getItem("token");

  const response = await fetch(API_URL, {
    headers: {
      Authorization: `Token ${token}`,
    },
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(
      data.detail || "Unable to load admin dashboard."
    );
  }

  return data;
};