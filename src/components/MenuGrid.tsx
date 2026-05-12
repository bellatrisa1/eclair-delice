'use client';

import { useEffect, useState } from 'react';
import { Product } from '@/types';
import productsData from '@/data/products.json';
import MenuCard from './MenuCard';

export default function MenuGrid() {
  // Инициализируем состояние сразу из данных
  const [products] = useState<Product[]>(productsData as Product[]);

  useEffect(() => {
    // Только анимация, без setState
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('show');
        }
      });
    });

    const hiddenElements = document.querySelectorAll(
      '.menu-card, .feature-card, .contact-card, .about-content, .about-image'
    );

    hiddenElements.forEach((el) => {
      el.classList.add('hidden');
      observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <section className="menu-section" id="menu">
      <div className="section-title">
        <span>Our Collection</span>
        <h2>Signature Desserts</h2>
      </div>
      <div className="menu-grid">
        {products.map((product) => (
          <MenuCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}
