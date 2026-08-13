import React from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import {
  FaMapMarkerAlt,
  FaStar,
  FaRupeeSign,
} from "react-icons/fa";

const vendors = [
  {
    id: 1,
    name: "Starlight Cine Studio",
    category: "Photography",
    city: "Pune",
    rating: 4.9,
    price: 45000,
    image:
      "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 2,
    name: "Delicious Gourmet Caterers",
    category: "Catering",
    city: "Mumbai",
    rating: 4.8,
    price: 25000,
    image:
      "https://images.unsplash.com/photo-1555244162-803834f70033?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 3,
    name: "Royal Mandap & Floral Decor",
    category: "Decoration",
    city: "Nashik",
    rating: 4.9,
    price: 35000,
    image:
      "https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 4,
    name: "Concert Beats DJ & Sound",
    category: "DJ & Sound",
    city: "Pune",
    rating: 4.7,
    price: 18000,
    image:
      "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?auto=format&fit=crop&w=800&q=80",
  },
];

const FeaturedVendors = () => {
  const navigate = useNavigate();

  const handleViewDetails = (vendorId) => {
    const token = localStorage.getItem("token");
    if (!token) {
      toast.info("Please register or login first to view vendor details!");
      navigate("/register");
    } else {
      navigate(`/customer/services/${vendorId}`);
    }
  };

  return (
    <section className="py-5 bg-light">
      <div className="container">

        {/* Heading */}
        <div className="text-center mb-5">
          <span className="badge bg-warning text-dark px-3 py-2 rounded-pill fw-semibold mb-2">
            ⭐ Highest Rated Partners
          </span>
          <h2 className="fw-bold text-dark display-6">
            Top Rated Vendors
          </h2>

          <p className="text-muted fs-5">
            Handpicked verified vendors with 4.8+ ratings from real event hosts.
          </p>
        </div>

        <div className="row g-4">
          {vendors.map((vendor) => (
            <div className="col-md-6 col-lg-3" key={vendor.id}>
              <div className="card shadow-sm border-0 h-100 rounded-4 overflow-hidden card-hover">

                <img
                  src={vendor.image}
                  className="card-img-top"
                  alt={vendor.name}
                  style={{
                    height: "220px",
                    objectFit: "cover",
                  }}
                />

                <div className="card-body">

                  <h5 className="fw-bold text-dark">
                    {vendor.name}
                  </h5>

                  <p className="text-primary fw-semibold mb-2">
                    {vendor.category}
                  </p>

                  <p className="text-muted mb-2">
                    <FaMapMarkerAlt className="me-2 text-danger" />
                    {vendor.city}
                  </p>

                  <p className="mb-2">
                    <FaStar className="text-warning me-2" />
                    {vendor.rating} / 5
                  </p>

                  <p className="fw-bold text-success fs-5 mb-0">
                    <FaRupeeSign />
                    {vendor.price.toLocaleString("en-IN")}
                    <small className="text-muted fs-6 fw-normal">
                      {" "}
                      Starting
                    </small>
                  </p>

                </div>

                <div className="card-footer bg-white border-0 p-3">

                  <button
                    className="btn btn-primary rounded-pill w-100 fw-semibold"
                    onClick={() => handleViewDetails(vendor.id)}
                  >
                    View Details
                  </button>

                </div>

              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default FeaturedVendors;