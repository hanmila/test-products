import { useNavigate } from "react-router-dom";
import type { Product } from "../types/product";
import { useProductsStore } from "../store/useProductsStore";

interface Props {
  product: Product;
}

export default function ProductCard({ product }: Props) {
  const navigate = useNavigate();
  const { toggleLike, deleteProduct } = useProductsStore();

  return (
    <div className="card" onClick={() => navigate(`/products/${product.id}`)}>
      <img src={product.image} alt={product.title} />
      <h3>{product.title}</h3>
      <p className="truncate">{product.description}</p>

      <div className="actions">
        <button className="card-btn"
          onClick={(e) => {
            e.stopPropagation();
            toggleLike(product.id);
          }}
        >
          {product.isLiked ? "❤️" : "🤍"}
        </button>

        <button className="card-btn"
          onClick={(e) => {
            e.stopPropagation();
            deleteProduct(product.id);
          }}
        >
          🗑
        </button>
      </div>
    </div>
  );
}
