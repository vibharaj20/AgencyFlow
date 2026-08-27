import { Link } from "react-router-dom";
import "../styles/Navbar.css";

function Navbar() {
    return (
        <nav className="navbar">
            <div className="navbar-container">
                <Link to="/" className="navbar-brand">
                    AgencyFlow
                </Link>
                <div className="navbar-menu">
                    <Link to="/" className="navbar-link">
                        ▣ Dashboard
                    </Link>
                    <Link to="/clients" className="navbar-link">
                        👥 Clients
                    </Link>
                    <Link to="/add-client" className="navbar-link">
                        + Add Client
                    </Link>
                </div>
            </div>
        </nav>
    );
}

export default Navbar;
