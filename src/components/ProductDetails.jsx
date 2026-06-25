import { useParams } from "react-router-dom";
import { products } from "../data/productData";

export default function ProductDetails() {
  const { id } = useParams();

  const product = products.find(
    (p) => p._id === Number(id)
  );

  if (!product) {
    return <h1>Product Not Found</h1>;
  }

  return (
    <div className="details-container">
  <img
  src={product.image}
  alt={product.name}
  width="250"
  height="250"
/>

  <div className="details-info">
    <h1>{product.name}</h1>

    <p className="price">₹{product.price}</p>

    <p className="offer">{product.offer}</p>

    <p>{product.description}</p>

    <br />

    <button className="buy-btn">
      Buy Now
    </button>
  </div>
</div>
  );
}