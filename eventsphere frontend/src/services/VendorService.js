import API from "./api";

const VendorService = {
  // Public / Customer Endpoints
  getListings: async (city, catId) => {
    let url = "/listings";
    const params = [];
    if (city) params.push(`city=${encodeURIComponent(city)}`);
    if (catId) params.push(`catId=${catId}`);
    if (params.length > 0) {
      url += `?${params.join("&")}`;
    }
    const response = await API.get(url);
    return response.data;
  },

  getListingById: async (id) => {
    const response = await API.get(`/listings/${id}`);
    return response.data;
  },

  getVendorById: async (id) => {
    const response = await API.get(`/listings/${id}`);
    return response.data;
  },

  // Vendor Endpoints
  getMyListings: async () => {
    const response = await API.get("/vendors/me/listings");
    return response.data;
  },

  createMyListing: async (listingData) => {
    const response = await API.post("/vendors/me/listings", listingData);
    return response.data;
  },

  updateMyListing: async (id, listingData) => {
    const response = await API.put(`/vendors/me/listings/${id}`, listingData);
    return response.data;
  },

  deleteMyListing: async (id) => {
    const response = await API.delete(`/vendors/me/listings/${id}`);
    return response.data;
  },
};

export default VendorService;