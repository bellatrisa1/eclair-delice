import Header from '@/components/Header';
import Footer from '@/components/Footer';
import OrderForm from '@/components/OrderForm';

export default function CheckoutPage() {
  return (
    <>
      <Header />
      <div className="cart-page">
        <h1>Checkout</h1>
        <OrderForm />
      </div>
      <Footer />
    </>
  );
}
