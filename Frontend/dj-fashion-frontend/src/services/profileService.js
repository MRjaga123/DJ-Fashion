const API_URL = "http://127.0.0.1:8000/api/auth/profile/";

export const getProfile = async () => {
  const response = await fetch(API_URL, {
    headers: {
      Authorization: `Token ${localStorage.getItem("token")}`,
    },
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error("Unable to load profile.");
  }

  return data;
};

export const updateProfile = async (profileData) => {
  const response = await fetch(API_URL, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Token ${localStorage.getItem("token")}`,
    },
    body: JSON.stringify(profileData),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error("Unable to update profile.");
  }

  return data;
};