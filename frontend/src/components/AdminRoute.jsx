import { Navigate } from "react-router";
import { useAuth } from "../context/useAuth.js";

function AdminRoute({ children }) {
    const { isAuthenticated, isAdmin } = useAuth();

    if (!isAuthenticated) {
        return <Navigate to="/login" replace />;
    }

    if (!isAdmin) {
        return (
            <div className="admin-dashboard">
                <h2>Access Denied</h2>
                <p>
                    You do not have permission to access
                    the Admin Dashboard.
                </p>
            </div>
        );
    }

    return children;
}

export default AdminRoute;