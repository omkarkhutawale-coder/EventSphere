import React from "react";
import { Link } from "react-router-dom";

const VendorCard = ({ vendor }) => {

    return (

        <div className="col-md-6 col-lg-4 mb-4">

            <div className="card shadow h-100">

                <img
                    src={vendor.image}
                    className="card-img-top"
                    alt={vendor.name}
                    style={{
                        height: "220px",
                        objectFit: "cover"
                    }}
                />

                <div className="card-body">

                    <h5 className="fw-bold">

                        {vendor.name}

                    </h5>

                    <p className="text-muted">

                        {vendor.city}

                    </p>

                    <p>

                        ⭐ {vendor.rating}

                    </p>

                    <h6 className="text-success">

                        ₹ {vendor.price}

                    </h6>

                    <Link
                       to={`/customer/services/${vendor.id}`}
                        className="btn btn-primary w-100"
                    >

                        View Details

                    </Link>

                </div>

            </div>

        </div>

    );

};

export default VendorCard;