// src/features/auth/authAPI.js
export const loginUser = async ({ username, password }) => {
  // Step 1: Login
  const loginRes = await fetch("https://dummyjson.com/auth/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username, password }),
  });

  const loginData = await loginRes.json();

  if (!loginRes.ok) {
    throw new Error(loginData.message || "Invalid credentials");
  }

  const token = loginData.token;

  // Step 2: Fetch current user
  const meRes = await fetch("https://dummyjson.com/auth/me", {
    method: "GET",
    headers: { "Authorization": `Bearer ${token}` },
  });

  const currentUser = await meRes.json();

  if (!currentUser || currentUser.message === "user invalid") {
    throw new Error("Fetching current user failed");
  }

  return { ...currentUser, token };
};
