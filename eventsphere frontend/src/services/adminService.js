import API from "./api";

const adminService = {
  getAllUsers: async () => {
    const response = await API.get("/admin/users");
    return response.data;
  },

  getAllVendors: async () => {
    const response = await API.get("/admin/vendors");
    return response.data;
  },

  getAllCustomers: async () => {
    const response = await API.get("/admin/customers");
    return response.data;
  },

  getAllBookings: async () => {
    const response = await API.get("/admin/bookings");
    return response.data;
  },

  getAllPayments: async () => {
    const response = await API.get("/admin/payments");
    return response.data;
  },

  toggleUserActive: async (userId) => {
    const response = await API.put(`/admin/users/${userId}/toggle-active`);
    return response.data;
  },

  deleteUser: async (userId) => {
    const response = await API.delete(`/admin/users/${userId}`);
    return response.data;
  },
};

export default adminService;
