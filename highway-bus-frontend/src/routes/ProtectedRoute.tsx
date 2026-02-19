import { Navigate, Outlet } from "react-router-dom";
import type { Role } from "../types";
import { useAuth } from "../auth/AuthContext";

/**
 * ProtectedRoute Component
 * Wraps routes to ensure only authenticated users with specific roles can access them.
 * Updated to support multiple roles per route (e.g., both CONDUCTOR and DRIVER).
 */
export default function ProtectedRoute({ roles }: { roles: Role[] }) {
    const { isAuthenticated, user } = useAuth();

    // 1. If not logged in, redirect to the login page
    if (!isAuthenticated) {
        return <Navigate to="/login" replace />;
    }

    // 2. If the user's role is not in the allowed roles array, redirect to home
    // Note: We cast user.role as Role to match the types defined in index.ts
    if (user && !roles.includes(user.role as Role)) {
        return <Navigate to="/" replace />;
    }

    // 3. User is authorized; render the child components
    return <Outlet />;
}
/*
// src/routes/ProtectedRoute.tsx
import { Outlet } from "react-router-dom";

export default function ProtectedRoute() {
    // DEVELOPMENT BYPASS: Always render children
    return <Outlet />;
}*/
