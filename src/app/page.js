  "use client";

  import Link from "next/link";
  import { products } from "./products";
  import { useCart } from "./CartContext";

  const featuredProducts = [
    { id: 16, label: "BESTSELLER" },
    { id: 8, label: "CUSTOMER FAVORITE" },
    { id: 12, label: "EDITOR'S PICK" },
    { id: 18, label: "JUST IN" },
  ]
    .map(({ id, label }) => {
      const product = products.find((item) => item.id === id);
      return product ? { ...product, label } : null;
    })
    .filter(Boolean);

  export default function Home() {
    const { addToCart } = useCart();

    return (
      <main className="editorial-home">
        <section className="editorial-hero">
          <div className="editorial-image">
            <img
              src="https://images.unsplash.com/photo-1483985988355-763728e1935b?w=1600&auto=format&fit=crop&q=88"
              alt="CLOTHIQUE new collection"
              fetchPriority="high"
            />
            <span className="image-label">THE NEW EDIT / 2026</span>
          </div>

          <div className="editorial-copy">
            <p className="eyebrow">NEW COLLECTION</p>
            <h1>
              Wear your
              <br />
              identity.
            </h1>
            <p className="hero-description">
              Timeless everyday pieces, thoughtfully made for the way you move,
              live, and express yourself.
            </p>
            <Link href="/shop" className="btn-primary">
              Shop the collection
            </Link>
          </div>
        </section>

        <section className="editorial-statement">
          <p className="eyebrow">CLOTHIQUE — FINAL PROJECT</p>
          <h2>
            Style is a way to say
            <br />
            who you are.
          </h2>
        </section>

        <section className="featured-section">
          <div className="featured-heading">
            <div>
              <p className="eyebrow">THE PIECES YOU LOVE</p>
              <h2>Best sellers &amp; good finds</h2>
            </div>
            <Link href="/shop" className="view-all">
              View all products 
            </Link>
          </div>

          <div className="editorial-products">
            {featuredProducts.map((product) => (
              <article className="editorial-product" key={product.id}>
                <Link
                  href="/shop"
                  className="editorial-product-image"
                  aria-label={`View ${product.name} in the shop`}
                >
                  <img src={product.image} alt={product.name} loading="lazy" />
                  <span className="featured-badge">{product.label}</span>
                </Link>
                <p>{product.category}</p>
                <div className="featured-product-row">
                  <h3>{product.name}</h3>
                  <strong>₱{product.price.toLocaleString("en-PH")}</strong>
                </div>
                <button
                  type="button"
                  className="add-to-cart-button"
                  onClick={() => addToCart(product)}
                >
                  Add to cart
                </button>
              </article>
            ))}
          </div>
        </section>

        <section className="brand-story">
          <div className="brand-story-image">
            <img
              src="https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=1200&auto=format&fit=crop&q=88"
              alt="CLOTHIQUE everyday fashion"
              loading="lazy"
            />
          </div>
          <div className="brand-story-copy">
            <p className="eyebrow">OUR PHILOSOPHY</p>
            <h2>
              Made for your
              <br />
              everyday identity.
            </h2>
            <p>
              Simple shapes, thoughtful details, and comfortable fabrics come
              together in pieces designed to become part of your everyday story.
            </p>
            <Link href="/about" className="btn-secondary">
              Discover our story
            </Link>
          </div>
        </section>

        <footer className="home-footer">
          <div>
            <h2>CLOTHIQUE</h2>
            <p>BSIT 2F.</p>
          </div>
          <nav aria-label="Footer navigation">
            <Link href="/shop">Shop</Link>
            <Link href="/about">About</Link>
            <Link href="/cart">Cart</Link>
          </nav>
          <p>CLOTHIQUE.Group 2.</p>
        </footer>
      </main>
    );
  }
