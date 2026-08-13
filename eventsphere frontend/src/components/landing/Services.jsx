import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import {
  FaCamera,
  FaUtensils,
  FaMusic,
  FaPaintBrush,
  FaBuilding,
  FaBirthdayCake,
  FaRing,
  FaGlassCheers,
} from "react-icons/fa";
import CategoryService from "../../services/CategoryService";

const defaultCategories = [
  {
    id: 1,
    title: "Photography",
    name: "Photography",
    description: "Capture unforgettable moments with professional photographers, cinematic video shoots & drone coverage.",
    icon: <FaCamera size={44} className="text-primary" />,
    gradient: "linear-gradient(135deg, rgba(13,110,253,0.1) 0%, rgba(13,110,253,0.2) 100%)",
  },
  {
    id: 2,
    title: "Catering",
    name: "Catering",
    description: "Delight your guests with multi-cuisine live food counters, buffet setups, gourmet desserts & mocktails.",
    icon: <FaUtensils size={44} className="text-success" />,
    gradient: "linear-gradient(135deg, rgba(25,135,84,0.1) 0%, rgba(25,135,84,0.2) 100%)",
  },
  {
    id: 3,
    title: "Decoration",
    name: "Decoration",
    description: "Exquisite stage decorations, floral backdrops, LED lighting ambiance & royal mandate themes.",
    icon: <FaPaintBrush size={44} className="text-warning" />,
    gradient: "linear-gradient(135deg, rgba(255,193,7,0.1) 0%, rgba(255,193,7,0.2) 100%)",
  },
  {
    id: 4,
    title: "DJ & Sound",
    name: "DJ & Sound",
    description: "High-energy DJs, concert sound systems, laser light shows, smoke machines & dance floor setups.",
    icon: <FaMusic size={44} className="text-danger" />,
    gradient: "linear-gradient(135deg, rgba(220,53,69,0.1) 0%, rgba(220,53,69,0.2) 100%)",
  },
  {
    id: 5,
    title: "Venue & Banquets",
    name: "Venue & Banquets",
    description: "Discover luxury banquet halls, open-air lawns, beachfront resorts & air-conditioned AC convention centers.",
    icon: <FaBuilding size={44} className="text-info" />,
    gradient: "linear-gradient(135deg, rgba(13,202,240,0.1) 0%, rgba(13,202,240,0.2) 100%)",
  },
  {
    id: 6,
    title: "Birthday Planner",
    name: "Birthday Planner",
    description: "Theme birthday setups, balloon sculpting, magic shows, custom cakes & interactive game hosts.",
    icon: <FaBirthdayCake size={44} className="text-secondary" />,
    gradient: "linear-gradient(135deg, rgba(108,117,125,0.1) 0%, rgba(108,117,125,0.2) 100%)",
  },
  {
    id: 7,
    title: "Wedding Planner",
    name: "Wedding Planner",
    description: "Full-service wedding coordination from Haldi, Mehendi, Sangeet to grand reception management.",
    icon: <FaRing size={44} className="text-danger" />,
    gradient: "linear-gradient(135deg, rgba(214,51,132,0.1) 0%, rgba(214,51,132,0.2) 100%)",
  },
  {
    id: 8,
    title: "Party Organizer",
    name: "Party Organizer",
    description: "Corporate galas, cocktail nights, private bashes, anniversary celebrations & live band management.",
    icon: <FaGlassCheers size={44} className="text-primary" />,
    gradient: "linear-gradient(135deg, rgba(102,16,242,0.1) 0%, rgba(102,16,242,0.2) 100%)",
  },
];

const iconMap = {
  Photography: <FaCamera size={44} className="text-primary" />,
  Catering: <FaUtensils size={44} className="text-success" />,
  Decoration: <FaPaintBrush size={44} className="text-warning" />,
  "DJ & Sound": <FaMusic size={44} className="text-danger" />,
  DJ: <FaMusic size={44} className="text-danger" />,
  "Venue & Banquets": <FaBuilding size={44} className="text-info" />,
  Venue: <FaBuilding size={44} className="text-info" />,
  "Birthday Planner": <FaBirthdayCake size={44} className="text-secondary" />,
  "Wedding Planner": <FaRing size={44} className="text-danger" />,
  "Party Organizer": <FaGlassCheers size={44} className="text-primary" />,
};

const categoryDescriptionMap = {
  Photography: "Capture unforgettable moments with professional photographers, 4K cinematic video shoots & drone coverage.",
  Catering: "Delight your guests with multi-cuisine live food counters, buffet setups, gourmet desserts & mocktails.",
  Decoration: "Exquisite stage decorations, floral backdrops, LED lighting ambiance & royal mandate themes.",
  "DJ & Sound": "High-energy DJs, concert sound systems, laser light shows, smoke machines & dance floor setups.",
  DJ: "High-energy DJs, concert sound systems, laser light shows, smoke machines & dance floor setups.",
  "Venue & Banquets": "Discover luxury banquet halls, open-air lawns, beachfront resorts & air-conditioned AC convention centers.",
  Venue: "Discover luxury banquet halls, open-air lawns, beachfront resorts & air-conditioned AC convention centers.",
  "Birthday Planner": "Theme birthday setups, balloon sculpting, magic shows, custom cakes & interactive game hosts.",
  "Wedding Planner": "Full-service wedding coordination from Haldi, Mehendi, Sangeet to grand reception management.",
  "Party Organizer": "Corporate galas, cocktail nights, private bashes, anniversary celebrations & live band management.",
};

const Services = () => {
  const navigate = useNavigate();
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchServices();
  }, []);

  const fetchServices = async () => {
    try {
      const data = await CategoryService.getAllCategories();
      if (Array.isArray(data) && data.length > 0) {
        // Filter out standalone 'Music' and 'Venue' for Landing Page presentation
        const filtered = data.filter((item) => {
          const name = item.name ? item.name.trim() : "";
          return name !== "Music" && name !== "Venue";
        });

        // Map backend category format to frontend format
        const mapped = filtered.map((item) => ({
          id: item.id,
          title: item.name,
          name: item.name,
          description: categoryDescriptionMap[item.name] || (item.description && !item.description.includes("Top rated") ? item.description : "Professional " + item.name + " services provided by verified vendors."),
          icon: iconMap[item.name] || <FaGlassCheers size={44} className="text-primary" />,
        }));

        setServices(mapped.length >= 8 ? mapped.slice(0, 8) : mapped);
      } else {
        setServices(defaultCategories);
      }
    } catch (error) {
      console.warn("Backend categories unavailable, fallback to default 8 categories:", error);
      setServices(defaultCategories);
    } finally {
      setLoading(false);
    }
  };

  const handleExplore = (service) => {
    const catName = typeof service === "object" ? (service.name || service.title) : service;
    const token = localStorage.getItem("token");
    if (!token) {
      toast.info("Please login first to explore vendor services!");
      navigate("/login");
    } else {
      navigate(`/customer/services?category=${encodeURIComponent(catName)}`);
    }
  };

  return (
    <section id="services" className="py-5" style={{ background: "linear-gradient(180deg, #f8f9fa 0%, #e9ecef 100%)" }}>
      <div className="container py-4">
        {/* Header */}
        <div className="text-center mb-5">
          <span className="badge bg-primary-subtle text-primary px-3 py-2 rounded-pill fw-semibold mb-2">
            ✨ Premium Offerings
          </span>
          <h2 className="fw-bold display-5 text-dark">
            Our 8 Core Event Services
          </h2>
          <p className="text-muted fs-5 mx-auto" style={{ maxWidth: "680px" }}>
            Explore our end-to-end verified services, designed to elevate your weddings, parties, corporate meets, and special occasions.
          </p>
        </div>

        {/* Loading Spinner */}
        {loading ? (
          <div className="text-center py-5">
            <div className="spinner-border text-primary" style={{ width: "3rem", height: "3rem" }} role="status">
              <span className="visually-hidden">Loading Services...</span>
            </div>
            <p className="mt-3 text-muted fw-semibold">Fetching Event Sphere Services...</p>
          </div>
        ) : (
          <div className="row g-4">
            {services.map((service, index) => (
              <div className="col-md-6 col-lg-3" key={service.id || index}>
                <div
                  className="card h-100 border-0 shadow-sm p-3 rounded-4 transition-all"
                  style={{
                    backgroundColor: "#ffffff",
                    transition: "transform 0.3s ease, box-shadow 0.3s ease",
                    cursor: "pointer",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = "translateY(-8px)";
                    e.currentTarget.style.boxShadow = "0 15px 30px rgba(0,0,0,0.12)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = "translateY(0px)";
                    e.currentTarget.style.boxShadow = "0 4px 12px rgba(0,0,0,0.05)";
                  }}
                  onClick={() => handleExplore(service)}
                >
                  <div className="card-body d-flex flex-column text-center">
                    <div
                      className="d-inline-flex align-items-center justify-content-center mx-auto mb-4 rounded-circle p-3"
                      style={{
                        width: "80px",
                        height: "80px",
                        background: service.gradient || "rgba(13,110,253,0.08)",
                      }}
                    >
                      {service.icon || iconMap[service.title]}
                    </div>
                    <h5 className="fw-bold mb-2 text-dark">{service.title || service.name}</h5>
                    <p className="text-muted small flex-grow-1 mb-4" style={{ lineHeight: "1.6" }}>
                      {service.description}
                    </p>
                    <button
                      className="btn btn-outline-primary btn-sm rounded-pill fw-semibold w-100 py-2 mt-auto"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleExplore(service);
                      }}
                    >
                      Explore Vendors →
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default Services;