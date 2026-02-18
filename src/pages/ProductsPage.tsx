import { useEffect } from "react";
import { useProductsStore } from "../store/useProductsStore";
import ProductCard from "../components/ProductCard.tsx";
import { Link } from "react-router-dom";

export default function ProductsPage() {
  const { products, fetchProducts, filter, setFilter, loading } =
    useProductsStore();

  useEffect(() => {
    if (products.length === 0) fetchProducts();
  }, []);

  const filtered =
    filter === "favorites"
      ? products.filter((p) => p.isLiked)
      : products;

  if (loading) return <p>Loading...</p>;

  return (
    <div>
      <h1>Products</h1>

      <Link to="/create-product">To create a product</Link>

      <div className="filter-btns">
        <button className="filter-btn all" onClick={() => setFilter("all")}>All</button>
        <button className="filter-btn favourites" onClick={() => setFilter("favorites")}>❤️</button>
      </div>

      <div className="grid">
        {filtered.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}
