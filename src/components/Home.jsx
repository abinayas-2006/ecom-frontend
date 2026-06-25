import { Link } from "react-router-dom";

export default function Home() {
  const categories = ["Electronics", "Fashion"];

  return (
    <>
      {/* Hero Section */}
      <div className="hero">
        <h1>Welcome to ShopEasy</h1>
        <p>Discover Amazing Products at Affordable Prices</p>
        <Link to="/products/Fashion">
          <button className="shop-btn">Shop Now</button>
        </Link>
      </div>

      {/* Categories */}
      <h2 className="section-title">Shop By Category</h2>

      <div className="category-container">
        {categories.map((cat) => (
          <div className="category-card" key={cat}>
            <Link to={`/products/${cat}`}>
              <h2>{cat}</h2>
            </Link>
          </div>
        ))}
      </div>

      {/* Features */}
      <div className="features">
        <div className="feature-card">
          <h3>🚚 Free Delivery</h3>
          <p>Fast and reliable shipping.</p>
        </div>

        <div className="feature-card">
          <h3>💳 Secure Payment</h3>
          <p>100% safe payment options.</p>
        </div>

        <div className="feature-card">
          <h3>⭐ Best Quality</h3>
          <p>Premium products guaranteed.</p>
        </div>
      </div>
    </>
  );
}