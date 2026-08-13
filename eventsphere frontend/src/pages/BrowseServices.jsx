import React, { useEffect, useState } from "react";
import VendorService from "../../services/VendorService";
import VendorCard from "../../components/customer/VendorCard";

const BrowseServices = () => {

    const [vendors, setVendors] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {

        loadVendors();

    }, []);

    const loadVendors = async () => {

        try {

            const data = await VendorService.getAllVendors();

            setVendors(data);

        } catch (error) {

            console.error("Error loading vendors:", error);

        } finally {

            setLoading(false);

        }

    };

    if (loading) {

        return (

            <div className="text-center mt-5">

                <div className="spinner-border text-primary"></div>

                <h5 className="mt-3">Loading Vendors...</h5>

            </div>

        );

    }

    return (

        <div className="container py-5">

            <h2 className="text-center fw-bold text-primary mb-5">

                Browse Vendors

            </h2>

            <div className="row">

                {
                    vendors.map((vendor) => (

                        <VendorCard
                            key={vendor.id}
                            vendor={vendor}
                        />

                    ))
                }

            </div>

        </div>

    );

};

export default BrowseServices;