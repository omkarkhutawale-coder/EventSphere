import React from "react";
import { Outlet } from "react-router-dom";

import AdminNavbar from "../components/admin/AdminNavbar";
import AdminSidebar from "../components/admin/AdminSidebar";

const AdminLayout = () => {

    return (

        <>

            <AdminNavbar />

            <div className="d-flex">

                <AdminSidebar />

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

export default AdminLayout;