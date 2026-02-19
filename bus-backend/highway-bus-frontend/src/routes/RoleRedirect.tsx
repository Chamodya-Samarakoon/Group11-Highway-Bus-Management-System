import { Navigate } from "react-router-dom";
import { useAuth } from "../auth/AuthContext";

export default function RoleRedirect() {
    const { isAuthenticated, user } = useAuth();

    // If not logged in at all, send back to home
    if (!isAuthenticated) return <Navigate to="/" replace />;

    // Check for ADMIN role specifically
    if (user?.role === "ADMIN") {
        return <Navigate to="/admin" replace />;
    }

    if (user?.role === "CONDUCTOR" || user?.role === "DRIVER") {
        return <Navigate to="/conductor" replace />;
    }

    // Default for PASSENGER or others
    return <Navigate to="/app" replace />;
}


/*
import { Navigate } from "react-router-dom";
// src/routes/RoleRedirect.tsx

export default function RoleRedirect() {
    // DEVELOPMENT BYPASS: Skip auth checks and force admin access
    return <Navigate to="/admin" replace />;
}
    */