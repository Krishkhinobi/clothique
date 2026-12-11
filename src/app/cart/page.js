"use client";

import Link from "next/link";
import { useCart } from "../CartContext";

export default function CartPage() {
  const { cart, removeFromCart, updateQuantity } = useCart();

  const subtotal = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0,
  );

  if (cart.length === 0) {
    return (
      <main className="cart-page">
        <div className="cart-empty">
          <p className="eyebrow">YOUR BAG</p>
          <h1>Your bag is empty.</h1>
          <Link href="/shop" className="shop-button">
            EXPLORE THE COLLECTION
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="cart-page">
      <div className="cart-layout">
        <section>
          <p className="eyebrow">YOUR SELECTION</p>
          <h1>Shopping bag</h1>
          <div className="cart-items">
            {cart.map((item) => (
              <article className="cart-row" key={item.id}>
                <img src={item.image} alt={item.name} />
                <div className="cart-row-details">
                  <div>
                    <h2>{item.name}</h2>
                    <p>{item.category}</p>
                  </div>
                  <strong>
                    ₱{(item.price * item.quantity).toLocaleString()}
                  </strong>
                  <div className="cart-quantity">
                    <button
                      type="button"
                      onClick={() => updateQuantity(item.id, -1)}
                      aria-label={`Decrease quantity of ${item.name}`}
                    >
                      −
                    </button>
                    <span>{item.quantity}</span>
                    <button
                      type="button"
                      onClick={() => updateQuantity(item.id, 1)}
                      aria-label={`Increase quantity of ${item.name}`}
                    >
                      +
                    </button>
                  </div>
                  <button
                    className="cart-remove"
                    type="button"
                    onClick={() => removeFromCart(item.id)}
                  >
                    Remove
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>

        <aside className="cart-summary">
          <h2>Order summary</h2>
          <div>
            <span>Subtotal</span>
            <strong>₱{subtotal.toLocaleString()}</strong>
          </div>
          <p>Shipping and taxes are calculated at checkout.</p>
          <button type="button" disabled>
            CHECKOUT COMING SOON
          </button>
          <Link href="/shop">Continue shopping</Link>
        </aside>
      </div>
    </main>
  );
}
