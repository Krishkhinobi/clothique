
"use client";

import Link from "next/link";
import { useCart } from "./CartContext";

export default function Header() {
  const { cart } = useCart();

  const cartCount = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  return (
    <header className="site-header">
      <nav className="header-left">
        <Link href="/">Home</Link>
        <Link href="/shop">Shop</Link>
        <Link href="/about">About</Link>
      </nav>

      <Link href="/" className="brand-logo">
        CLOTHIQUE
      </Link>

      <div className="header-right">
        <Link href="/cart" className="cart-link">
          Cart ({cartCount})
        </Link>
      </div>
    </header>
  );
}
