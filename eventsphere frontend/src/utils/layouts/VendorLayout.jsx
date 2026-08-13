import React from "react";
import { Outlet } from "react-router-dom";

import VendorNavbar from "../components/vendor/VendorNavbar";
import VendorSidebar from "../components/vendor/VendorSidebar";

const VendorLayout = () => {

    return (

        <>

            <VendorNavbar />

            <div className="d-flex">

                <VendorSidebar />

                <div
                    style={{
                        flex: 1,
                        padding: "20px",
                        background: "#f8f9fa",
                        minHeight: "100vh",
                    }}
                >

                    <Outlet />

                </div>

            </div>

        </>

    );

};

export default VendorLayout;