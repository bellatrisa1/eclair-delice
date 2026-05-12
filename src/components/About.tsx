/* eslint-disable @next/next/no-img-element */
import Link from 'next/link';

export default function About() {
  return (
    <section className="about-section" id="about">
      <div className="about-image hidden">
        <img src="/img/fruit-cake.jpg" alt="French Pastry" />
      </div>
      <div className="about-content hidden">
        <span>Our Story</span>
        <h2>The Art of Modern French Pastry</h2>
        <p>
          At Eclair & Délice, every dessert tells a story. Inspired by Parisian
          elegance, we create refined pastries blending French tradition with
          contemporary aesthetics.
        </p>
        <p>
          Our mission is simple: transform every bite into a luxurious, sweet,
          and memorable experience.
        </p>
        <Link href="/#contact" className="primary-btn">
          Book a Tasting
        </Link>
      </div>
    </section>
  );
}
