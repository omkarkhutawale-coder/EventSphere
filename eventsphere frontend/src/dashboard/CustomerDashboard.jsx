import React from "react";
import { Outlet } from "react-router-dom";
import CustomerNavbar from "../components/customer/CustomerNavbar";
import CustomerSidebar from "../components/customer/CustomerSidebar";

const CustomerDashboard = () => {
  return (
    <div className="d-flex flex-column vh-100">
      {/* Top Navbar */}
      <CustomerNavbar />

      {/* Main Content */}
      <div className="d-flex flex-grow-1 overflow-hidden">
        {/* Sidebar */}
        <CustomerSidebar />

        {/* Page Content */}
        <main
          className="flex-grow-1 bg-light p-4 overflow-auto"
          style={{ minHeight: 0 }}
        >
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default CustomerDashboard;