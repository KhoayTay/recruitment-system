import { Link, useNavigate } from "react-router";
import { useAuth } from "../context/useAuth";

function NavBar() {
    const navigate = useNavigate();
    const { isAuthenticated, isAdmin, logout } = useAuth();

    const handleLogout = () => {
        logout();
        navigate("/login", { replace: true });
    };

    return (
        <nav className="navbar">
            <Link to="/">Jobs</Link>

            <div className="nav-links">
                {isAuthenticated ? (
                    <>
                        {isAdmin && (
                            <Link to="/admin">
                                Admin Dashboard
                            </Link>
                        )}

                        <Link to="/my-applications">
                            My Applications
                        </Link>

                        <button
                            type="button"
                            onClick={handleLogout}
                        >
                            Logout
                        </button>
                    </>
                ) : (
                    <>
                        <Link to="/login">Login</Link>
                        <Link to="/register">Register</Link>
                    </>
                )}
            </div>
        </nav>
    );
}

export default NavBar;