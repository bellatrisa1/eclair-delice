/* eslint-disable @next/next/no-img-element */
'use client';

import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { useCartStore } from '@/store/cartStore';

export default function CartPage() {
  const { items, removeItem, updateQuantity, totalPrice } = useCartStore();

  if (items.length === 0) {
    return (
      <>
        <Header />
        <div
          className="cart-page"
          style={{ textAlign: 'center', padding: '100px 0' }}
        >
          <h1>Your Cart is Empty</h1>
          <p style={{ marginBottom: '30px', color: '#6b4f3d' }}>
            Add some delicious pastries!
          </p>
          <Link href="/#menu" className="primary-btn">
            Browse Menu
          </Link>
        </div>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Header />
      <div className="cart-page">
        <h1>Shopping Cart</h1>

        {items.map((item) => (
          <div key={item.id} className="cart-item">
            <img src={item.image} alt={item.name} />
            <div className="cart-item-info">
              <h3>{item.name}</h3>
              <p>€{item.price} each</p>
            </div>
            <div className="quantity-controls">
              <button
                onClick={() => updateQuantity(item.id, item.quantity - 1)}
              >
                -
              </button>
              <span>{item.quantity}</span>
              <button
                onClick={() => updateQuantity(item.id, item.quantity + 1)}
              >
                +
              </button>
            </div>
            <div>
              <p style={{ fontWeight: 'bold', fontSize: '1.2rem' }}>
                €{(item.price * item.quantity).toFixed(2)}
              </p>
              <button
                onClick={() => removeItem(item.id)}
                style={{
                  background: 'none',
                  border: 'none',
                  color: '#c0392b',
                  cursor: 'pointer',
                  marginTop: '10px',
                  textDecoration: 'underline',
                }}
              >
                Remove
              </button>
            </div>
          </div>
        ))}

        <div className="cart-total">
          <h2>Total: €{totalPrice().toFixed(2)}</h2>
          <Link href="/checkout" className="checkout-btn">
            Proceed to Checkout
          </Link>
        </div>
      </div>
      <Footer />
    </>
  );
}
