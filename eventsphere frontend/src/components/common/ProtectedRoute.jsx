import { Navigate } from "react-router-dom";

const ProtectedRoute = ({ children, role }) => {

    const token = localStorage.getItem("token");
    const userRole = localStorage.getItem("role");

    if (!token || token === "undefined" || token === "null") {
        return <Navigate to="/login" replace />;
    }

    if (role && userRole && userRole !== "undefined" && role !== userRole) {
        if (userRole === "ROLE_VENDOR") return <Navigate to="/vendor/dashboard" replace />;
        if (userRole === "ROLE_ADMIN") return <Navigate to="/admin/dashboard" replace />;
        if (userRole === "ROLE_CUSTOMER") return <Navigate to="/customer/dashboard" replace />;
        return <Navigate to="/" replace />;
    }

    return children;
};

export default ProtectedRoute;