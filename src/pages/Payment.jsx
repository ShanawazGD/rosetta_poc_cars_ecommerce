import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowLeft, CreditCard, Lock, CheckCircle, ShoppingBag,
  User, Mail, Phone, MapPin, Shield, Truck, ChevronRight,
} from 'lucide-react';
import { useCart } from '../context/CartContext';

const formatPrice = (price) =>
  new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(price);

const formatCardNumber = (val) =>
  val.replace(/\D/g, '').slice(0, 16).replace(/(.{4})/g, '$1 ').trim();

const formatExpiry = (val) => {
  const digits = val.replace(/\D/g, '').slice(0, 4);
  if (digits.length >= 3) return `${digits.slice(0, 2)}/${digits.slice(2)}`;
  return digits;
};

const INITIAL_FORM = {
  firstName: '', lastName: '', email: '', phone: '',
  address: '', city: '', state: '', zip: '',
  cardNumber: '', cardName: '', expiry: '', cvv: '',
};

const STEPS = ['Contact', 'Address', 'Payment'];

export default function Payment() {
  const { cartItems, cartTotal, clearCart } = useCart();
  const navigate = useNavigate();
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [step, setStep] = useState(0);
  const [placing, setPlacing] = useState(false);
  const [success, setSuccess] = useState(false);
  const [orderId] = useState(() => `DL-${Math.random().toString(36).slice(2, 8).toUpperCase()}`);

  const tax = cartTotal * 0.08;
  const total = cartTotal + tax;

  useEffect(() => {
    if (!success && cartItems.length === 0) navigate('/cart');
  }, [cartItems, success, navigate]);

  const update = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: '' }));
  };

  const validateStep = () => {
    const e = {};
    if (step === 0) {
      if (!form.firstName.trim()) e.firstName = 'Required';
      if (!form.lastName.trim()) e.lastName = 'Required';
      if (!form.email.trim() || !/\S+@\S+\.\S+/.test(form.email)) e.email = 'Valid email required';
      if (!form.phone.trim()) e.phone = 'Required';
    }
    if (step === 1) {
      if (!form.address.trim()) e.address = 'Required';
      if (!form.city.trim()) e.city = 'Required';
      if (!form.state.trim()) e.state = 'Required';
      if (!form.zip.trim()) e.zip = 'Required';
    }
    if (step === 2) {
      const digits = form.cardNumber.replace(/\s/g, '');
      if (digits.length !== 16) e.cardNumber = 'Enter a 16-digit card number';
      if (!form.cardName.trim()) e.cardName = 'Required';
      if (!/^\d{2}\/\d{2}$/.test(form.expiry)) e.expiry = 'MM/YY format';
      if (!/^\d{3,4}$/.test(form.cvv)) e.cvv = '3 or 4 digits';
    }
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const next = () => {
    if (!validateStep()) return;
    if (step < 2) setStep((s) => s + 1);
    else handlePlaceOrder();
  };

  const handlePlaceOrder = () => {
    setPlacing(true);
    setTimeout(() => {
      clearCart();
      setPlacing(false);
      setSuccess(true);
    }, 1800);
  };

  if (success) {
    return (
      <div className="min-h-screen bg-gray-950 pt-16 flex items-center justify-center px-4">
        <div className="max-w-md w-full text-center">
          <div className="w-24 h-24 bg-green-500/10 rounded-3xl flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="w-12 h-12 text-green-400" />
          </div>
          <h1 className="text-white text-3xl font-black mb-2">Order Confirmed!</h1>
          <p className="text-gray-400 mb-1">Thank you, {form.firstName}. Your order has been placed.</p>
          <p className="text-blue-400 text-sm font-mono font-semibold mb-8">Order ID: {orderId}</p>

          <div className="bg-gray-900 border border-gray-800 rounded-2xl p-5 text-left mb-8 space-y-3">
            <div className="flex items-start gap-3">
              <MapPin className="w-4 h-4 text-gray-500 mt-0.5 shrink-0" />
              <div>
                <p className="text-gray-400 text-xs mb-0.5">Delivery to</p>
                <p className="text-white text-sm">{form.address}, {form.city}, {form.state} {form.zip}</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Mail className="w-4 h-4 text-gray-500 mt-0.5 shrink-0" />
              <div>
                <p className="text-gray-400 text-xs mb-0.5">Confirmation sent to</p>
                <p className="text-white text-sm">{form.email}</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <CreditCard className="w-4 h-4 text-gray-500 mt-0.5 shrink-0" />
              <div>
                <p className="text-gray-400 text-xs mb-0.5">Charged</p>
                <p className="text-white text-sm font-bold">{formatPrice(total)}</p>
              </div>
            </div>
          </div>

          <div className="flex gap-3">
            <Link
              to="/"
              className="flex-1 py-3 bg-gray-800 hover:bg-gray-700 text-white font-semibold rounded-xl transition-all text-sm"
            >
              Back to Home
            </Link>
            <Link
              to="/cars"
              className="flex-1 py-3 bg-blue-600 hover:bg-blue-500 text-white font-semibold rounded-xl transition-all text-sm"
            >
              Browse More Cars
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-950 pt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">

        <div className="flex items-center gap-4 mb-8">
          <Link to="/cart" className="flex items-center gap-2 text-gray-400 hover:text-white text-sm transition-colors group">
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            Back to Cart
          </Link>
          <div className="h-4 w-px bg-gray-700" />
          <h1 className="text-2xl font-black text-white">Checkout</h1>
        </div>

        {/* Step indicator */}
        <div className="flex items-center gap-2 mb-8">
          {STEPS.map((label, i) => (
            <div key={label} className="flex items-center gap-2">
              <button
                onClick={() => i < step && setStep(i)}
                className={`flex items-center gap-2 text-sm font-medium transition-colors ${
                  i === step ? 'text-white' : i < step ? 'text-blue-400 cursor-pointer hover:text-blue-300' : 'text-gray-600 cursor-default'
                }`}
              >
                <span className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold transition-all ${
                  i < step ? 'bg-blue-600 text-white' : i === step ? 'bg-blue-600 text-white ring-4 ring-blue-600/20' : 'bg-gray-800 text-gray-500'
                }`}>
                  {i < step ? <CheckCircle className="w-4 h-4" /> : i + 1}
                </span>
                {label}
              </button>
              {i < STEPS.length - 1 && (
                <ChevronRight className={`w-4 h-4 ${i < step ? 'text-blue-500' : 'text-gray-700'}`} />
              )}
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Form */}
          <div className="lg:col-span-2">
            <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6 md:p-8">

              {/* Step 0: Contact */}
              {step === 0 && (
                <div>
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-10 h-10 bg-blue-600/10 rounded-xl flex items-center justify-center">
                      <User className="w-5 h-5 text-blue-400" />
                    </div>
                    <div>
                      <h2 className="text-white font-bold text-lg">Contact Information</h2>
                      <p className="text-gray-500 text-sm">We'll use this to confirm your order</p>
                    </div>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <Field label="First Name" value={form.firstName} error={errors.firstName}
                      onChange={(v) => update('firstName', v)} placeholder="John" />
                    <Field label="Last Name" value={form.lastName} error={errors.lastName}
                      onChange={(v) => update('lastName', v)} placeholder="Doe" />
                    <Field label="Email Address" type="email" value={form.email} error={errors.email}
                      onChange={(v) => update('email', v)} placeholder="john@example.com" className="sm:col-span-2" />
                    <Field label="Phone Number" type="tel" value={form.phone} error={errors.phone}
                      onChange={(v) => update('phone', v)} placeholder="+1 (555) 000-0000" className="sm:col-span-2" />
                  </div>
                </div>
              )}

              {/* Step 1: Address */}
              {step === 1 && (
                <div>
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-10 h-10 bg-blue-600/10 rounded-xl flex items-center justify-center">
                      <MapPin className="w-5 h-5 text-blue-400" />
                    </div>
                    <div>
                      <h2 className="text-white font-bold text-lg">Delivery Address</h2>
                      <p className="text-gray-500 text-sm">Where should we deliver your vehicle?</p>
                    </div>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <Field label="Street Address" value={form.address} error={errors.address}
                      onChange={(v) => update('address', v)} placeholder="123 Main Street" className="sm:col-span-2" />
                    <Field label="City" value={form.city} error={errors.city}
                      onChange={(v) => update('city', v)} placeholder="Los Angeles" />
                    <Field label="State" value={form.state} error={errors.state}
                      onChange={(v) => update('state', v)} placeholder="CA" />
                    <Field label="ZIP Code" value={form.zip} error={errors.zip}
                      onChange={(v) => update('zip', v.replace(/\D/g, '').slice(0, 5))} placeholder="90001" />
                  </div>
                </div>
              )}

              {/* Step 2: Payment */}
              {step === 2 && (
                <div>
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-10 h-10 bg-blue-600/10 rounded-xl flex items-center justify-center">
                      <CreditCard className="w-5 h-5 text-blue-400" />
                    </div>
                    <div>
                      <h2 className="text-white font-bold text-lg">Payment Details</h2>
                      <p className="text-gray-500 text-sm">Your card info is encrypted and secure</p>
                    </div>
                  </div>

                  {/* Card visual */}
                  <div className="relative w-full h-44 rounded-2xl bg-gradient-to-br from-blue-600 via-blue-700 to-purple-800 p-6 mb-6 overflow-hidden select-none">
                    <div className="absolute -top-8 -right-8 w-40 h-40 rounded-full bg-white/5" />
                    <div className="absolute -bottom-10 -left-6 w-40 h-40 rounded-full bg-white/5" />
                    <div className="flex justify-between items-start mb-6">
                      <CreditCard className="w-8 h-8 text-white/80" />
                      <span className="text-white/60 text-xs font-mono uppercase tracking-widest">VISA</span>
                    </div>
                    <p className="text-white font-mono text-lg tracking-[0.2em] mb-4 h-7">
                      {form.cardNumber || '•••• •••• •••• ••••'}
                    </p>
                    <div className="flex items-end justify-between">
                      <div>
                        <p className="text-white/50 text-[10px] uppercase tracking-wider mb-0.5">Card Holder</p>
                        <p className="text-white text-sm font-medium truncate max-w-[180px]">
                          {form.cardName || 'YOUR NAME'}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="text-white/50 text-[10px] uppercase tracking-wider mb-0.5">Expires</p>
                        <p className="text-white text-sm font-medium">{form.expiry || 'MM/YY'}</p>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <Field
                      label="Card Number" value={form.cardNumber} error={errors.cardNumber}
                      onChange={(v) => update('cardNumber', formatCardNumber(v))}
                      placeholder="1234 5678 9012 3456" className="sm:col-span-2"
                      inputMode="numeric"
                    />
                    <Field
                      label="Name on Card" value={form.cardName} error={errors.cardName}
                      onChange={(v) => update('cardName', v)}
                      placeholder="John Doe" className="sm:col-span-2"
                    />
                    <Field
                      label="Expiry Date" value={form.expiry} error={errors.expiry}
                      onChange={(v) => update('expiry', formatExpiry(v))}
                      placeholder="MM/YY" inputMode="numeric"
                    />
                    <Field
                      label="CVV" value={form.cvv} error={errors.cvv}
                      onChange={(v) => update('cvv', v.replace(/\D/g, '').slice(0, 4))}
                      placeholder="•••" inputMode="numeric" type="password"
                    />
                  </div>

                  <div className="flex items-center gap-2 mt-5 p-3.5 bg-green-500/5 border border-green-500/20 rounded-xl">
                    <Lock className="w-4 h-4 text-green-400 shrink-0" />
                    <p className="text-green-400 text-xs">All payment information is SSL encrypted and never stored.</p>
                  </div>
                </div>
              )}

              {/* Navigation buttons */}
              <div className={`flex gap-3 mt-8 ${step > 0 ? 'justify-between' : 'justify-end'}`}>
                {step > 0 && (
                  <button
                    onClick={() => setStep((s) => s - 1)}
                    className="px-6 py-3 bg-gray-800 hover:bg-gray-700 text-white font-semibold rounded-xl transition-all text-sm"
                  >
                    Back
                  </button>
                )}
                <button
                  onClick={next}
                  disabled={placing}
                  className="flex items-center gap-2 px-8 py-3 bg-blue-600 hover:bg-blue-500 disabled:opacity-60 disabled:cursor-not-allowed text-white font-bold rounded-xl transition-all hover:shadow-lg hover:shadow-blue-500/30"
                >
                  {placing ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      Processing…
                    </>
                  ) : step < 2 ? (
                    <>Continue <ChevronRight className="w-4 h-4" /></>
                  ) : (
                    <>
                      <Lock className="w-4 h-4" />
                      Place Order · {formatPrice(total)}
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6 sticky top-24">
              <h2 className="text-white font-bold text-lg mb-5">Order Summary</h2>

              <div className="space-y-3 mb-5 max-h-60 overflow-y-auto pr-1">
                {cartItems.map((item) => (
                  <div key={item.id} className="flex gap-3 group">
                    <div className="w-14 h-10 rounded-lg overflow-hidden shrink-0 bg-gray-800">
                      <img src={item.image} alt={item.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-white text-xs font-semibold leading-tight truncate">{item.name}</p>
                      <p className="text-gray-500 text-[11px]">{item.brand} · {item.year}</p>
                    </div>
                    <span className="text-gray-300 text-xs font-semibold shrink-0">{formatPrice(item.price)}</span>
                  </div>
                ))}
              </div>

              <div className="border-t border-gray-800 pt-4 space-y-2.5 mb-5">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-400">Subtotal ({cartItems.length} {cartItems.length === 1 ? 'item' : 'items'})</span>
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

              <div className="border-t border-gray-800 pt-4 mb-5">
                <div className="flex justify-between">
                  <span className="text-white font-bold">Total</span>
                  <span className="text-white font-black text-xl">{formatPrice(total)}</span>
                </div>
              </div>

              <div className="space-y-2.5 pt-4 border-t border-gray-800">
                {[
                  { icon: Shield, text: 'Secure & encrypted checkout' },
                  { icon: Truck, text: 'Free nationwide delivery' },
                  { icon: Lock, text: 'SSL protected payment' },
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

function Field({ label, value, onChange, error, placeholder, type = 'text', className = '', inputMode }) {
  return (
    <div className={className}>
      <label className="block text-gray-400 text-xs font-medium mb-1.5">{label}</label>
      <input
        type={type}
        inputMode={inputMode}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className={`w-full bg-gray-800 border rounded-xl px-4 py-3 text-white text-sm placeholder-gray-600 outline-none transition-all focus:ring-2 ${
          error
            ? 'border-red-500/60 focus:ring-red-500/20 focus:border-red-500'
            : 'border-gray-700 focus:ring-blue-500/20 focus:border-blue-500'
        }`}
      />
      {error && <p className="text-red-400 text-xs mt-1">{error}</p>}
    </div>
  );
}
