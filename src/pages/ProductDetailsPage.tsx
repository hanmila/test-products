import { useParams, useNavigate } from "react-router-dom";
import { useProductsStore } from "../store/useProductsStore";

export default function ProductDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { products } = useProductsStore();

  const product = products.find((p) => p.id === Number(id));

  if (!product) {
    return (
      <div>
        <h2>Product is not found</h2>
        <button className="back-btn" onClick={() => navigate("/products")}>
          Back
        </button>
      </div>
    );
  }

  return (
    <div className="details-container">
      <button className="back-btn" onClick={() => navigate("/products")}>
        ← Back
      </button>

      <div className="details-card">
        <img src={product.image} alt={product.title} />
        <h2>{product.title}</h2>
        <p>{product.description}</p>
        <h3>${product.price}</h3>
      </div>
    </div>
  );
}
