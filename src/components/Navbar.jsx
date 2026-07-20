import { Link } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  return (
    <nav className="navbar">

      <Link to="/" className="logo">
        🍲 <span>Vijji's Kitchen</span>
      </Link>

      <ul className="nav-links">

        <li>
          <Link to="/">Home</Link>
        </li>

        <li>
          <Link to="/products">Menu</Link>
        </li>

        <li>
          <a
            href="https://wa.me/919704193970"
            className="order-btn-nav"
          >
            Order
          </a>
        </li>

      </ul>

    </nav>
  );
}

export default Navbar;