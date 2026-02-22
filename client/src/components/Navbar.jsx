import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Navbar = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate("/login");
    };

    return (
        <nav className="navbar">
            <div className="navbar-container">
                <Link to="/" className="navbar-brand">
                    <span className="brand-icon">⚡</span>
                    <span>CodeArena</span>
                </Link>

                <div className="navbar-links">
                    <Link to="/problems" className="nav-link">Problems</Link>
                    <Link to="/leaderboard" className="nav-link">Leaderboard</Link>

                    {user ? (
                        <>
                            <Link to="/submissions" className="nav-link">My Submissions</Link>
                            {user.role === "admin" && (
                                <Link to="/admin" className="nav-link nav-link-admin">Admin</Link>
                            )}
                            <div className="nav-user">
                                <span className="nav-username">{user.name}</span>
                                <button onClick={handleLogout} className="btn btn-outline btn-sm">
                                    Logout
                                </button>
                            </div>
                        </>
                    ) : (
                        <div className="nav-auth">
                            <Link to="/login" className="btn btn-outline btn-sm">Login</Link>
                            <Link to="/register" className="btn btn-primary btn-sm">Sign Up</Link>
                        </div>
                    )}
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
