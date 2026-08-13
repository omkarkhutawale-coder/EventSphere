import React from "react";
import { FaStar, FaQuoteLeft } from "react-icons/fa";

const testimonials = [
  {
    id: 1,
    name: "Priya Sharma",
    role: "Bride & Event Host",
    city: "Mumbai",
    image:
      "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&w=300&q=80",
    rating: 5,
    review:
      "EventSphere made planning our wedding so easy. We booked an extraordinary cinematic photographer and floral decorator in just a few clicks!",
  },
  {
    id: 2,
    name: "Ananya Kulkarni",
    role: "Birthday Party Host",
    city: "Pune",
    image:
      "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=300&q=80",
    rating: 5,
    review:
      "The booking process was super smooth and the catering service exceeded our expectations. The live food counters were a huge hit!",
  },
  {
    id: 3,
    name: "Rohan Verma",
    role: "Corporate Event Manager",
    city: "Nashik",
    image:
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=300&q=80",
    rating: 5,
    review:
      "Great platform with verified vendors! The sound setup and DJ team made our anniversary gala unforgettable. Highly recommended!",
  },
];

const Testimonials = () => {
  return (
    <section className="py-5">
      <div className="container">

        {/* Heading */}
        <div className="text-center mb-5">
          <h2 className="fw-bold text-primary">
            What Our Customers Say
          </h2>

          <p className="text-muted">
            Thousands of customers trust EventSphere to make their events memorable.
          </p>
        </div>

        <div className="row g-4">
          {testimonials.map((item) => (
            <div className="col-lg-4" key={item.id}>
              <div className="card border-0 shadow h-100">

                <div className="card-body">

                  <FaQuoteLeft
                    className="text-primary mb-3"
                    size={30}
                  />

                  <p className="text-muted">
                    "{item.review}"
                  </p>

                  <div className="mb-3">
                    {[...Array(item.rating)].map((_, index) => (
                      <FaStar
                        key={index}
                        className="text-warning me-1"
                      />
                    ))}
                  </div>

                  <div className="d-flex align-items-center">

                    <img
                      src={item.image}
                      alt={item.name}
                      className="rounded-circle me-3"
                      style={{
                        width: "60px",
                        height: "60px",
                        objectFit: "cover",
                      }}
                    />

                    <div>
                      <h6 className="mb-0 fw-bold">
                        {item.name}
                      </h6>

                      <small className="text-muted">
                        {item.city}
                      </small>
                    </div>

                  </div>

                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Testimonials;