import { Link, NavLink, Outlet } from "react-router-dom";

function PublicLayout() {
    return (
        <div className="public-shell">
            <header className="public-header">
                <nav className="public-nav" aria-label="Main navigation">
                    <Link className="brand" to="/">Task<span>Flow</span></Link>
                    <div className="public-links">
                        <NavLink to="/">Home</NavLink>
                        <NavLink to="/about">About</NavLink>
                        <NavLink className="nav-login" to="/login">Log in</NavLink>
                    </div>
                </nav>
            </header>

            <main className="public-main">
                <Outlet />
            </main>

            <footer className="public-footer">
                <p>© 2026 TaskFlow. All rights reserved.</p>
            </footer>
        </div>
    );
}

export default PublicLayout;