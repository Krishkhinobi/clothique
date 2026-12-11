
"use client";

import Link from "next/link";

export default function AboutPage() {
  return (
    <main className="about-page">
      <section className="about-hero">
        <div className="about-copy">
          <p className="eyebrow">OUR FINAL PROJECT</p>
          <h1>Clothes for real life.</h1>
          <p>
            CLOTHIQUE creates considered everyday clothing that feels comfortable,
            looks effortless, and lets your personality come through.
          </p>
          <Link href="/shop" className="btn-primary">
            Shop the collection
          </Link>
        </div>
        <div className="about-image">
          <img
            src="https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=1200&auto=format&fit=crop&q=88"
            alt="CLOTHIQUE clothing and style"
          />
        </div>
      </section>
    </main>
  );
}
