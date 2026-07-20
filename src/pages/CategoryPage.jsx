import "./CategoryPage.css";
import { useParams } from "react-router-dom";
import products from "../data/products";

function CategoryPage() {
  const { category } = useParams();

  const categoryData = products[category];

  if (!categoryData) {
    return (
      <div className="category-page">
        <h2>Category not found.</h2>
      </div>
    );
  }

  return (
    <div className="category-page">

      <h1 className="category-title">
        {categoryData.title}
      </h1>

      <div className="products-grid">

        {categoryData.items.map((item, index) => (

          <div className="product-card" key={index}>

            <h2>{item.name}</h2>

            <h3>{item.price}</h3>

            <p className="fresh">
              🟢 Freshly Prepared
            </p>

          </div>

        ))}

      </div>

      <div className="order-section">

        <h2>Ready to Order?</h2>

        <p>
          Send us the names of the products you want on WhatsApp.
        </p>

        <a
          href="https://wa.me/919704193970"
          target="_blank"
          rel="noreferrer"
          className="order-btn"
        >
          📱 Order on WhatsApp
        </a>

      </div>

    </div>
  );
}

export default CategoryPage;