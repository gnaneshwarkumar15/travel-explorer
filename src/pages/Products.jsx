import "./Products.css";
import { Link } from "react-router-dom";

const categories = [
  {
    name: "Veg Pickles",
    icon: "🥭",
    desc: "Traditional homemade vegetarian pickles.",
    link: "/category/veg-pickles",
  },
  {
    name: "Non-Veg Pickles",
    icon: "🍗",
    desc: "Authentic chicken, prawn and fish pickles.",
    link: "/category/nonveg-pickles",
  },
  {
    name: "Karam Podulu",
    icon: "🌶️",
    desc: "Freshly ground spicy Andhra podis.",
    link: "/category/karam-podulu",
  },
  {
    name: "Pindi Vantalu",
    icon: "🥨",
    desc: "Crispy homemade traditional snacks.",
    link: "/category/pindi-vantalu",
  },
  {
    name: "Traditional Sweets",
    icon: "🍬",
    desc: "Delicious homemade Andhra sweets.",
    link: "/category/traditional-sweets",
  },
];

function Products() {
  return (
    <div className="products-page">
      <div className="heading">
        <h1>🍽 Our Menu</h1>
        <p>Choose your favourite category</p>
      </div>

      <div className="category-grid">
        {categories.map((item) => (
          <div className="category-card" key={item.name}>
            <div className="icon">{item.icon}</div>

            <h2>{item.name}</h2>

            <p>{item.desc}</p>

            <Link to={item.link} className="view-btn">
              View Products →
            </Link>
          </div>
        ))}
      </div>

      <a
        href="https://wa.me/919704193970"
        className="floating-whatsapp"
        target="_blank"
        rel="noreferrer"
      >
        📱 Order on WhatsApp
      </a>
    </div>
  );
}

export default Products;