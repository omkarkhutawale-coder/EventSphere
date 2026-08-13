import API from "./api";


const bookingService = {


    // Customer creates booking
    createBooking: async (bookingData) => {

        /*
          bookingData format:

          {
             listingId: 1,
             eventDate: "2026-08-20"
          }

        */

        const response = await API.post(
            "/bookings",
            bookingData
        );

        return response.data;
    },


    // Customer bookings
    getMyBookings: async () => {

        const response = await API.get(
            "/bookings/me"
        );

        return response.data;
    },


    // Get booking details
    getBookingById: async (id) => {

        const response = await API.get(
            `/bookings/${id}`
        );

        return response.data;
    },


    // Cancel booking
    cancelBooking: async (id) => {

        const response = await API.put(
            `/bookings/${id}/status`,
            {
                status:"CANCELLED"
            }
        );

        return response.data;
    },


    // Vendor bookings
    getVendorBookings: async () => {

        const response = await API.get(
            "/bookings/vendor/me"
        );

        return response.data;
    },


    // Vendor update status
    updateBookingStatus: async(id,status)=>{

        const response = await API.put(
            `/bookings/${id}/status`,
            {
                status
            }
        );

        return response.data;
    }


};


export default bookingService;