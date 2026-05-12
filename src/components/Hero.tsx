/* eslint-disable @next/next/no-img-element */
import Link from 'next/link';

export default function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-content">
        <span className="subtitle">FRENCH PASTRY SHOP</span>
        <h1>
          Sweet Elegance <br />
          in the Heart of Paris
        </h1>
        <p>
          Discover our artisanal éclairs, French tarts, delicate macarons, and
          refined desserts prepared daily with passion and premium ingredients.
        </p>
        <div className="hero-buttons">
          <Link href="/#menu" className="primary-btn">
            Explore Our Menu
          </Link>
          <Link href="/#menu" className="secondary-btn">
            See Full Menu
          </Link>
        </div>
      </div>
      <div className="hero-image">
        <img src="/img/background.png" alt="French Eclair" />
      </div>
    </section>
  );
}
