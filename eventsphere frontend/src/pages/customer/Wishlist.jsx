import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { FaHeart, FaTrash, FaStar, FaMapMarkerAlt, FaRupeeSign, FaCalendarCheck, FaSearch } from "react-icons/fa";
import { toast } from "react-toastify";

const defaultSampleWishlist = [
  {
    id: 1,
    title: "Starlight Cine Studio",
    vendorName: "Starlight Studio",
    categoryName: "Photography",
    city: "Pune",
    price: 45000,
    rating: 4.9,
    photoUrl: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=600&q=80",
    description: "Complete 4K Cinematic Video & High-Res Photography package for weddings and celebrations.",
  },
  {
    id: 3,
    title: "Royal Mandap & Floral Decor",
    vendorName: "Dream Decorations",
    categoryName: "Decoration",
    city: "Nashik",
    price: 35000,
    rating: 4.9,
    photoUrl: "https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=600&q=80",
    description: "Exquisite stage decorations, floral backdrops, LED lighting ambiance & royal mandate themes.",
  },
];

const Wishlist = () => {
  const navigate = useNavigate();
  const [wishlist, setWishlist] = useState([]);

  useEffect(() => {
    loadWishlist();
  }, []);

  const loadWishlist = () => {
    try {
      const stored = localStorage.getItem("eventsphere_wishlist");
      if (stored) {
        setWishlist(JSON.parse(stored));
      } else {
        setWishlist(defaultSampleWishlist);
        localStorage.setItem("eventsphere_wishlist", JSON.stringify(defaultSampleWishlist));
      }
    } catch (e) {
      setWishlist(defaultSampleWishlist);
    }
  };

  const handleRemove = (id) => {
    const updated = wishlist.filter((item) => item.id !== id);
    setWishlist(updated);
    localStorage.setItem("eventsphere_wishlist", JSON.stringify(updated));
    toast.info("Vendor removed from Wishlist");
  };

  return (
    <div className="container-fluid py-3">
      {/* Header */}
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h2 className="fw-bold text-dark mb-1 d-flex align-items-center">
            <FaHeart className="text-danger me-2" /> My Saved Wishlist
          </h2>
          <p className="text-muted mb-0">Quickly access and book your favorite saved vendors</p>
        </div>
        <button className="btn btn-outline-primary rounded-pill px-4" onClick={() => navigate("/customer/services")}>
          <FaSearch className="me-2" /> Browse More Vendors
        </button>
      </div>

      {wishlist.length === 0 ? (
        <div className="card border-0 shadow-sm rounded-4 p-5 text-center bg-white my-4">
          <div className="rounded-circle bg-danger-subtle p-4 mx-auto mb-3" style={{ width: "80px", height: "80px" }}>
            <FaHeart className="text-danger" size={32} />
          </div>
          <h4 className="fw-bold text-dark">Your Wishlist is Empty</h4>
          <p className="text-muted mx-auto" style={{ maxWidth: "450px" }}>
            Explore our 8 event categories and click the heart icon on any vendor listing to save them here!
          </p>
          <button className="btn btn-primary rounded-pill px-4 py-2 mt-2 mx-auto" onClick={() => navigate("/customer/services")}>
            Explore Vendor Services
          </button>
        </div>
      ) : (
        <div className="row g-4">
          {wishlist.map((item) => (
            <div className="col-md-6 col-lg-4" key={item.id}>
              <div className="card border-0 shadow-sm rounded-4 overflow-hidden h-100 bg-white">
                <div className="position-relative">
                  <img
                    src={item.photoUrl || "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=600&q=80"}
                    alt={item.title}
                    className="card-img-top"
                    style={{ height: "220px", objectFit: "cover" }}
                  />
                  <button
                    className="btn btn-light rounded-circle position-absolute top-0 end-0 m-3 shadow-sm text-danger"
                    onClick={() => handleRemove(item.id)}
                    title="Remove from Wishlist"
                  >
                    <FaTrash size={14} />
                  </button>
                </div>

                <div className="card-body d-flex flex-column">
                  <div className="d-flex justify-content-between align-items-center mb-2">
                    <span className="badge bg-primary-subtle text-primary rounded-pill px-3 py-1 fw-semibold">
                      {item.categoryName || "Event Service"}
                    </span>
                    <span className="badge bg-warning text-dark rounded-pill px-2 py-1 fw-bold">
                      <FaStar className="me-1" /> {item.rating || "4.9"}
                    </span>
                  </div>

                  <h5 className="fw-bold text-dark mb-1">{item.title}</h5>
                  <p className="text-primary small fw-semibold mb-2">Vendor: {item.vendorName || "Verified Partner"}</p>
                  
                  <p className="text-muted small mb-3">
                    <FaMapMarkerAlt className="text-danger me-1" /> {item.city || "Available Nationwide"}
                  </p>

                  <p className="text-secondary small flex-grow-1 mb-3">
                    {item.description || "Top rated event management service provided by experienced verified professionals."}
                  </p>

                  <div className="d-flex align-items-center justify-content-between border-top pt-3 mt-auto">
                    <div>
                      <small className="text-muted d-block">Starting Price</small>
                      <h5 className="fw-bold text-success m-0">
                        <FaRupeeSign /> {Number(item.price || 0).toLocaleString("en-IN")}
                      </h5>
                    </div>

                    <button
                      className="btn btn-primary rounded-pill px-4 fw-semibold"
                      onClick={() => navigate(`/customer/services/${item.id}`)}
                    >
                      <FaCalendarCheck className="me-1" /> Book Now
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Wishlist;