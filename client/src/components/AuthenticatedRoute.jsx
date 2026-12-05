import { Navigate, Outlet } from "react-router-dom";

import { useAuth } from "../context/AuthContext";

export default function AuthenticatedRoute() {
    const { user, loading } = useAuth();

    if (loading) {
        return <div>Restoring your session...</div>;
    }

    if (!user) {
        return <Navigate to="/login" replace />;
    }

    if (!user.emailVerified) {
        return <Navigate to="/login" replace />;
    }

    return <Outlet />;
}