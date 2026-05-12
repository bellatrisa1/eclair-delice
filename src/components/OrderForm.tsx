'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { orderSchema, OrderFormData } from '@/lib/validators';
import { useCartStore } from '@/store/cartStore';

export default function OrderForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [orderSuccess, setOrderSuccess] = useState(false);
  const { items, totalPrice, clearCart } = useCartStore();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<OrderFormData>({
    resolver: zodResolver(orderSchema),
  });

  const onSubmit = async (data: OrderFormData) => {
    setIsSubmitting(true);

    try {
      const response = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...data,
          items,
          total: totalPrice(),
        }),
      });

      if (response.ok) {
        setOrderSuccess(true);
        clearCart();
      }
    } catch (error) {
      console.error('Order failed:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (orderSuccess) {
    return (
      <div
        className="contact-card"
        style={{ textAlign: 'center', padding: '60px' }}
      >
        <h3 style={{ fontSize: '2.5rem', marginBottom: '20px' }}>Merci! 🎉</h3>
        <p style={{ fontSize: '1.2rem' }}>
          Your order has been placed successfully!
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="profile-form">
      <div className="form-group">
        <label>Full Name</label>
        <input {...register('name')} placeholder="Jean Dupont" />
        {errors.name && (
          <span className="error-message">{errors.name.message}</span>
        )}
      </div>

      <div className="form-group">
        <label>Email</label>
        <input
          {...register('email')}
          type="email"
          placeholder="jean@example.com"
        />
        {errors.email && (
          <span className="error-message">{errors.email.message}</span>
        )}
      </div>

      <div className="form-group">
        <label>Phone</label>
        <input {...register('phone')} placeholder="+33 6 12 34 56 78" />
        {errors.phone && (
          <span className="error-message">{errors.phone.message}</span>
        )}
      </div>

      <div className="form-group">
        <label>Delivery Address</label>
        <textarea
          {...register('address')}
          placeholder="12 Rue de Paris, 75001 Paris"
        />
        {errors.address && (
          <span className="error-message">{errors.address.message}</span>
        )}
      </div>

      <div className="form-group">
        <label>Order Notes (optional)</label>
        <textarea
          {...register('notes')}
          placeholder="Special instructions..."
        />
      </div>

      <button
        type="submit"
        className="checkout-btn"
        disabled={isSubmitting}
        style={{ width: '100%' }}
      >
        {isSubmitting ? 'Placing Order...' : `Place Order - €${totalPrice()}`}
      </button>
    </form>
  );
}
