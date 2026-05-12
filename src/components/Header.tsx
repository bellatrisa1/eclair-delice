/* eslint-disable @next/next/no-img-element */
'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useCartStore } from '@/store/cartStore';
import CartIcon from './CartIcon';

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const totalItems = useCartStore((state) => state.totalItems);

  return (
    <header className="header">
      <nav className="navbar">
        <div className="nav-logo">
          <Link href="/">
            <img src="/img/logo-eclair.png" alt="Eclair & Délice Logo" />
          </Link>
        </div>

        <ul className={`nav-links ${mobileMenuOpen ? 'nav-links--open' : ''}`}>
          <li>
            <Link href="/#home">Home</Link>
          </li>
          <li>
            <Link href="/#menu">Menu</Link>
          </li>
          <li>
            <Link href="/#about">About</Link>
          </li>
          <li>
            <Link href="/#contact">Contact</Link>
          </li>
        </ul>

        <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
          <CartIcon count={totalItems()} />
          <Link href="/checkout" className="nav-btn">
            Order Now
          </Link>
        </div>

        <div
          className="burger"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          <span></span>
          <span></span>
          <span></span>
        </div>
      </nav>

      {mobileMenuOpen && (
        <div className="mobile-menu">
          <Link href="/#home" onClick={() => setMobileMenuOpen(false)}>
            Home
          </Link>
          <Link href="/#menu" onClick={() => setMobileMenuOpen(false)}>
            Menu
          </Link>
          <Link href="/#about" onClick={() => setMobileMenuOpen(false)}>
            About
          </Link>
          <Link href="/#contact" onClick={() => setMobileMenuOpen(false)}>
            Contact
          </Link>
          <Link href="/cart" onClick={() => setMobileMenuOpen(false)}>
            Cart ({totalItems()})
          </Link>
        </div>
      )}
    </header>
  );
}
