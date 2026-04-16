import { Link, useNavigate } from 'react-router-dom';
import { Trash2, ShoppingBag, ArrowLeft, CreditCard, Shield, Truck } from 'lucide-react';
import { useCart } from '../context/CartContext';

export default function Cart() {
  const { cartItems, removeFromCart, cartTotal } = useCart();
  const navigate = useNavigate();

  const formatPrice = (price) =>
    new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(price);

  const tax = cartTotal * 0.08;
  const total = cartTotal + tax;

  if (cartItems.length === 0) {
    return (
      <div className="min-h-screen bg-gray-950 pt-16 flex items-center justify-center">
        <div className="text-center px-4">
          <div className="w-24 h-24 bg-gray-900 rounded-3xl flex items-center justify-center mx-auto mb-6">
            <ShoppingBag className="w-10 h-10 text-gray-600" />
          </div>
          <h2 className="text-white text-2xl font-black mb-3">Your cart is empty</h2>
          <p className="text-gray-400 mb-8">Looks like you have not added any cars yet.</p>
          <Link
            to="/cars"
            className="inline-flex items-center gap-2 px-8 py-4 bg-blue-600 hover:bg-blue-500 text-white font-semibold rounded-xl transition-all"
          >
            Browse Cars
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-950 pt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex items-center gap-4 mb-8">
          <Link to="/cars" className="flex items-center gap-2 text-gray-400 hover:text-white text-sm transition-colors group">
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            Continue Shopping
          </Link>
          <div className="h-4 w-px bg-gray-700" />
          <h1 className="text-2xl font-black text-white">
            Your Cart <span className="text-gray-500 font-normal text-base">({cartItems.length} {cartItems.length === 1 ? 'item' : 'items'})</span>
          </h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-4">
            {cartItems.map((item) => (
              <div key={item.id} className="bg-gray-900 border border-gray-800 rounded-2xl p-5 flex gap-4 group">
                <div className="w-36 h-24 rounded-xl overflow-hidden shrink-0">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-gray-500 text-xs mb-0.5">{item.brand} · {item.year}</p>
                      <Link
                        to={`/cars/${item.id}`}
                        className="text-white font-bold text-lg hover:text-blue-400 transition-colors leading-tight"
                      >
                        {item.name}
                      </Link>
                    </div>
                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="p-2 text-gray-600 hover:text-red-400 hover:bg-red-400/10 rounded-lg transition-all"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                  <div className="flex flex-wrap gap-2 mt-3">
                    <span className="bg-gray-800 text-gray-400 text-xs px-2.5 py-1 rounded-md">{item.type}</span>
                    <span className="bg-gray-800 text-gray-400 text-xs px-2.5 py-1 rounded-md">{item.color}</span>
                    <span className="bg-gray-800 text-gray-400 text-xs px-2.5 py-1 rounded-md">{item.transmission}</span>
                  </div>
                  <p className="text-white font-black text-xl mt-4">{formatPrice(item.price)}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="lg:col-span-1">
            <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6 sticky top-24">
              <h2 className="text-white font-bold text-lg mb-6">Order Summary</h2>
              <div className="space-y-3 mb-6">
                {cartItems.map((item) => (
                  <div key={item.id} className="flex items-center justify-between text-sm">
                    <span className="text-gray-400 truncate max-w-[160px]">{item.name}</span>
                    <span className="text-gray-300 font-medium shrink-0">{formatPrice(item.price)}</span>
                  </div>
                ))}
              </div>
              <div className="border-t border-gray-800 pt-4 space-y-3 mb-6">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-400">Subtotal</span>
                  <span className="text-gray-300">{formatPrice(cartTotal)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-400">Tax (8%)</span>
                  <span className="text-gray-300">{formatPrice(tax)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-400">Delivery</span>
                  <span className="text-green-400 font-medium">Free</span>
                </div>
              </div>
              <div className="border-t border-gray-800 pt-4 mb-6">
                <div className="flex justify-between">
                  <span className="text-white font-bold">Total</span>
                  <span className="text-white font-black text-xl">{formatPrice(total)}</span>
                </div>
              </div>
              <button
                onClick={() => navigate('/payment')}
                className="w-full flex items-center justify-center gap-2 py-4 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-xl transition-all hover:shadow-lg hover:shadow-blue-500/30 mb-4"
              >
                <CreditCard className="w-5 h-5" />
                Proceed to Checkout
              </button>
              <div className="space-y-2.5 pt-4 border-t border-gray-800">
                {[
                  { icon: Shield, text: 'Secure & encrypted checkout' },
                  { icon: Truck, text: 'Free nationwide delivery' },
                ].map((badge) => (
                  <div key={badge.text} className="flex items-center gap-2.5">
                    <badge.icon className="w-4 h-4 text-green-400 shrink-0" />
                    <span className="text-gray-400 text-xs">{badge.text}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
