import { useLocation, Link } from 'react-router-dom'

type NavLink = {
    label: string;
    href: string;
}

const navLinks: NavLink[] = [
  { label: 'Home',          href: '/'             },
  { label: 'Documentation', href: '/documentation' },
]

export default function Navbar() {
    const location = useLocation() // gives you the current URL path

    return (
        <nav className="navbar">
            
            <div className="navbar_logo">
                <span>The</span><span>House</span>
                <strong>Kraft.</strong>
            </div>
            
            <ul className="navbar_links">
                {navLinks.map((link) => (
                    <li key={link.label}>
                        <Link
                            to={link.href}
                            className={location.pathname === link.href ? 'active' : ''}
                        >
                            {link.label}
                        </Link>
                    </li>
                ))}
            </ul>

            <button className="navbar_cta">
                Login Now →
            </button>

        </nav>
    )
}