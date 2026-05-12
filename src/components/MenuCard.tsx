/* eslint-disable @next/next/no-img-element */
'use client';

import { Product } from '@/types';
import { useCartStore } from '@/store/cartStore';

interface MenuCardProps {
  product: Product;
}

export default function MenuCard({ product }: MenuCardProps) {
  const items = useCartStore((state) => state.items);
  const addItem = useCartStore((state) => state.addItem);
  const removeItem = useCartStore((state) => state.removeItem);

  const cartItem = items.find((item) => item.id === product.id);
  const quantity = cartItem ? cartItem.quantity : 0;

  return (
    <div className="menu-card hidden">
      <div className="menu-image">
        <img src={product.image} alt={product.name} />
      </div>
      <div className="menu-info">
        <h3>{product.name}</h3>
        <p>{product.description}</p>
        <span>€{product.price}</span>

        {quantity === 0 ? (
          <button className="add-to-cart-btn" onClick={() => addItem(product)}>
            Add to Cart
          </button>
        ) : (
          <div
            className="quantity-controls"
            style={{ marginTop: '15px', justifyContent: 'center' }}
          >
            <button onClick={() => removeItem(product.id)}>−</button>
            <span>{quantity}</span>
            <button onClick={() => addItem(product)}>+</button>
          </div>
        )}
      </div>
    </div>
  );
}
