const API_URL = "http://127.0.0.1:8000/api/addresses/";

const getHeaders = () => {
  const token = localStorage.getItem("token");

  return {
    "Content-Type": "application/json",
    Authorization: `Token ${token}`,
  };
};

// GET - Fetch saved addresses
export const getAddresses = async () => {
  const response = await fetch(API_URL, {
    headers: getHeaders(),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error("Unable to fetch addresses.");
  }

  return data;
};

// POST - Add a new address
export const addAddress = async (addressData) => {
  const response = await fetch(API_URL, {
    method: "POST",
    headers: getHeaders(),
    body: JSON.stringify(addressData),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(JSON.stringify(data));
  }

  return data;
};

// PATCH - Update an address
export const updateAddress = async (id, addressData) => {
  const response = await fetch(`${API_URL}${id}/`, {
    method: "PATCH",
    headers: getHeaders(),
    body: JSON.stringify(addressData),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(JSON.stringify(data));
  }

  return data;
};

// DELETE - Delete an address
export const deleteAddress = async (id) => {
  const response = await fetch(`${API_URL}${id}/`, {
    method: "DELETE",
    headers: getHeaders(),
  });

  if (!response.ok) {
    throw new Error("Unable to delete address.");
  }

  return true;
};