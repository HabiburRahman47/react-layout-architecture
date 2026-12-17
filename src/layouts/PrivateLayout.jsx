import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";


function PrivateLayout() {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    function handleLogout() {
        logout();
        navigate("/", {replace: true})
    }

    return (
        <div className="private-shell">
            <aside className="sidebar">
                <NavLink className="brand" to="/dashboard">Task<span>Flow</span></NavLink>
                <p className="sidebar-label">Workspace</p>
                <nav aria-label="Workspace navigation">
                    <ul className="sidebar-nav">
                        <li>
                            <NavLink to="/dashboard">Dashboard</NavLink>
                        </li>
                        <li>
                            <NavLink to="/tasks">My Tasks</NavLink>
                        </li>
                        <li>
                            <NavLink to="/profile">Profile</NavLink>
                        </li>
                        <li>
                            <NavLink to="/billing">Billing</NavLink>
                        </li>
                    </ul>
                </nav>

                <button onClick={handleLogout}>
                    logout
                </button>

                <div className="sidebar-note">
                    <strong>Stay in flow</strong>
                    <p>A little progress each day adds up.</p>
                </div>
            </aside>

            <div className="private-main">
                <header className="private-header">
                    <p>Your workspace</p>
                    <div className="user-chip">
                        <span className="avatar" aria-hidden="true">H</span>
                        <span>Welcome, {user?.email}</span>
                    </div>
                </header>
                <main className="private-content">
                    <Outlet />
                </main>
            </div>
        </div>
    );
}

export default PrivateLayout;