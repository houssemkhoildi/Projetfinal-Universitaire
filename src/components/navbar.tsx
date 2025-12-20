import { Link } from 'react-router-dom';

function Navbar() {
    return (
        <nav>
            <ul className="navbar">
                <li className="nav-item">
                    <Link to="/" className="nav-link">All events</Link>
                </li>
                <li className="nav-item">
                    <Link to="/add" className="nav-link">Add event</Link>
                </li>
            </ul>
        </nav>
    );
}

export default Navbar;


