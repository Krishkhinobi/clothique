
"use client";

import { products } from "../products";
import { useCart } from "../CartContext";

export default function ShopPage() {
  const { addToCart } = useCart();

  return (
    <main className="shop-page">
      <div className="shop-heading">
        <p className="eyebrow">THE CLOTHIQUE</p>
        <h1>Shop the collection</h1>
        <p>Discover your style with CLOTHIQUE.</p>
      </div>
      <div className="shop-grid">
          {products.map((product) => (
            <article className="shop-card" key={product.id}>
              <img
                src={product.image}
                alt={product.name}
              />
              <div className="shop-card-info">
                <p>{product.category}</p>
                <h2>{product.name}</h2>
                <strong>₱{product.price.toLocaleString("en-PH")}</strong>
                <button
                  type="button"
                  className="add-to-cart-button"
                  onClick={() => addToCart(product)}
                >
                  Add to cart
                </button>
              </div>
            </article>
          ))}
      </div>
    </main>
  );
}
