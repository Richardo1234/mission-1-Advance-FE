import axios from "axios";

const API_URL = "https://68d9f79990a75154f0db83bc.mockapi.io";

// Login
export const loginApi = async ({ name, password }) => {
  const res = await axios.get(
    `${API_URL}/Login?name=${name}&password=${password}`
  );
  if (res.data.length > 0) {
    return { user: res.data[0], token: "dummy-jwt-token" };
  } else {
    throw new Error("Invalid name or password");
  }
};

// Register
export const registerApi = async ({ name, password }) => {
  const res = await axios.post(`${API_URL}/Login`, { name, password });
  return { user: res.data, token: "dummy-jwt-token" };
};

// Update Password
export const updatePasswordApi = async (id, { oldPassword, newPassword }) => {
  // Ambil user berdasarkan ID
  const res = await axios.get(`${API_URL}/Login/${id}`);
  if (res.data.password !== oldPassword) {
    throw new Error("Old password is incorrect");
  }
  // Update password
  await axios.put(`${API_URL}/Login/${id}`, {
    ...res.data,
    password: newPassword,
  });
  return true;
};

// Delete Account
export const deleteAccountApi = async (id) => {
  await axios.delete(`${API_URL}/Login/${id}`);
  return true;
};
