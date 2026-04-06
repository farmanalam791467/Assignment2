import { NavLink } from 'react-router-dom';

const NavBar = () => {
    return (
        <nav className="navbar">
            <div className="navbar-brand">Portfolio</div>
            <div className="nav-links">
                <NavLink to="/" className={({ isActive }) => isActive ? 'nav-item active' : 'nav-item'}>Home</NavLink>
                <NavLink to="/education" className={({ isActive }) => isActive ? 'nav-item active' : 'nav-item'}>Education</NavLink>
                <NavLink to="/skills" className={({ isActive }) => isActive ? 'nav-item active' : 'nav-item'}>Skills</NavLink>
                <NavLink to="/weather" className={({ isActive }) => isActive ? 'nav-item active' : 'nav-item'}>Weather</NavLink>
                <NavLink to="/contact" className={({ isActive }) => isActive ? 'nav-item active' : 'nav-item'}>Contact</NavLink>
            </div>
        </nav>
    );
};

export default NavBar;
