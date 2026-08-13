import API from "./api";

const login = async (loginData) => {
  const response = await API.post("/auth/login", loginData);
  return response.data;
};

const register = async (registerData) => {
  const response = await API.post("/auth/register", registerData);
  return response.data;
};

const getProfile = async () => {
  const response = await API.get("/auth/me");
  return response.data;
};

const forgotPassword = async (email) => {
  const response = await API.post("/auth/forgot-password", { email });
  return response.data;
};

const resetPassword = async (token, newPassword) => {
  const response = await API.post("/auth/reset-password", { token, newPassword });
  return response.data;
};

export default {
  login,
  register,
  getProfile,
  forgotPassword,
  resetPassword,
};