import "./Home.css";
import { Link } from "react-router-dom";

function Home() {
  return (
    <section className="hero">
      <div className="hero-content">
        <span className="tagline">🥭 100% Homemade • Fresh • Authentic</span>

        <h1>Homemade Andhra Delicacies ❤️</h1>

        <p>
          Experience the authentic taste of Andhra with our homemade Pickles,
          Karam Podulu, Pindi Vantalu and Traditional Sweets, prepared using
          premium ingredients and traditional family recipes.
        </p>

        <div className="hero-btns">
          <Link to="/products" className="menu-btn">
            🍽 Explore Menu
          </Link>

          <a
            href="https://wa.me/919704193970"
            target="_blank"
            rel="noopener noreferrer"
            className="whatsapp"
          >
            📲 Order on WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}

export default Home;