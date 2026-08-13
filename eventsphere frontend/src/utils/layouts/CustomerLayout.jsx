import React from "react";
import { Outlet } from "react-router-dom";

import CustomerNavbar from "../components/customer/CustomerNavbar";
import CustomerSidebar from "../components/customer/CustomerSidebar";

const CustomerLayout = () => {

    return (

        <>

            <CustomerNavbar />

            <div className="d-flex">

                <CustomerSidebar />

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

export default CustomerLayout;