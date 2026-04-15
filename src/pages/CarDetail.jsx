import { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, Heart, ShoppingCart, Star, Zap, Gauge, Users, CheckCircle, ChevronLeft, ChevronRight, Share2 } from 'lucide-react';
import { cars } from '../data/cars';
import { useCart } from '../context/CartContext';
import CarCard from '../components/CarCard';

export default function CarDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const car = cars.find((c) => c.id === parseInt(id));
  const { addToCart, toggleWishlist, isInWishlist, isInCart } = useCart();
  const [activeImage, setActiveImage] = useState(0);

  if (!car) {
    return (
      <div className="min-h-screen bg-gray-950 pt-16 flex items-center justify-center">
        <div className="text-center">
          <p className="text-6xl mb-4">🚗</p>
          <h2 className="text-white text-2xl font-bold mb-4">Car not found</h2>
          <Link to="/cars" className="text-blue-400 hover:text-blue-300">Back to listings</Link>
        </div>
      </div>
    );
  }

  const inWishlist = isInWishlist(car.id);
  const inCart = isInCart(car.id);

  const formatPrice = (price) =>
    new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(price);

  const similar = cars.filter((c) => c.id !== car.id && (c.type === car.type || c.brand === car.brand)).slice(0, 3);

  const specs = [
    { label: 'Brand', value: car.brand },
    { label: 'Year', value: car.year },
    { label: 'Type', value: car.type },
    { label: 'Color', value: car.color },
    { label: 'Transmission', value: car.transmission },
    { label: 'Horsepower', value: `${car.horsepower} HP` },
    { label: 'Seats', value: car.seats },
    { label: 'Range', value: car.range },
  ];

  return (
    <div className="min-h-screen bg-gray-950 pt-16">
      <div className="border-b border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 text-gray-400 hover:text-white text-sm transition-colors group"
          >
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            Back to listings
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Gallery */}
          <div>
            <div className="relative rounded-2xl overflow-hidden bg-gray-900 aspect-video mb-4 group">
              <img
                src={car.gallery[activeImage]}
                alt={car.name}
                className="w-full h-full object-cover"
              />
              {car.badge && (
                <span className={`absolute top-4 left-4 ${car.badgeColor} text-white text-xs font-semibold px-3 py-1 rounded-full`}>
                  {car.badge}
                </span>
              )}
              {car.gallery.length > 1 && (
                <>
                  <button
                    onClick={() => setActiveImage((p) => (p - 1 + car.gallery.length) % car.gallery.length)}
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 bg-black/50 hover:bg-black/80 rounded-full flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    onClick={() => setActiveImage((p) => (p + 1) % car.gallery.length)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 bg-black/50 hover:bg-black/80 rounded-full flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>
            <div className="flex gap-3">
              {car.gallery.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setActiveImage(i)}
                  className={`relative flex-1 aspect-video rounded-xl overflow-hidden border-2 transition-all ${
                    activeImage === i ? 'border-blue-500' : 'border-transparent hover:border-gray-600'
                  }`}
                >
                  <img src={img} alt="" className="w-full h-full object-cover" />
                  {activeImage !== i && <div className="absolute inset-0 bg-black/40" />}
                </button>
              ))}
            </div>
          </div>

          {/* Details */}
          <div>
            <div className="flex items-start justify-between mb-4">
              <div>
                <p className="text-gray-500 text-sm font-medium mb-1">{car.brand} · {car.year}</p>
                <h1 className="text-3xl sm:text-4xl font-black text-white">{car.name}</h1>
              </div>
              <button
                onClick={() => toggleWishlist(car)}
                className={`p-3 rounded-xl border transition-all ${
                  inWishlist
                    ? 'bg-red-500/10 border-red-500/30 text-red-400'
                    : 'bg-gray-800 border-gray-700 text-gray-400 hover:border-red-500/30 hover:text-red-400'
                }`}
              >
                <Heart className={`w-5 h-5 ${inWishlist ? 'fill-current' : ''}`} />
              </button>
            </div>

            <div className="flex items-center gap-3 mb-6">
              <div className="flex items-center gap-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className={`w-4 h-4 ${i < Math.floor(car.rating) ? 'text-yellow-400 fill-yellow-400' : 'text-gray-600'}`} />
                ))}
              </div>
              <span className="text-white font-semibold">{car.rating}</span>
              <span className="text-gray-500 text-sm">({car.reviews} reviews)</span>
            </div>

            <div className="grid grid-cols-3 gap-3 mb-6">
              {[
                { icon: Gauge, label: 'Horsepower', value: `${car.horsepower} HP`, color: 'text-blue-400' },
                { icon: Zap, label: 'Transmission', value: car.transmission, color: 'text-yellow-400' },
                { icon: Users, label: 'Seats', value: `${car.seats} Seats`, color: 'text-green-400' },
              ].map((stat) => (
                <div key={stat.label} className="bg-gray-900 border border-gray-800 rounded-xl p-4 text-center">
                  <stat.icon className={`w-5 h-5 ${stat.color} mx-auto mb-2`} />
                  <p className="text-white font-bold text-sm">{stat.value}</p>
                  <p className="text-gray-500 text-xs mt-0.5">{stat.label}</p>
                </div>
              ))}
            </div>

            <p className="text-gray-400 text-sm leading-relaxed mb-6">{car.description}</p>

            <div className="mb-8">
              <h3 className="text-white font-bold mb-3">Key Features</h3>
              <div className="grid grid-cols-2 gap-2">
                {car.features.map((feature) => (
                  <div key={feature} className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-green-400 shrink-0" />
                    <span className="text-gray-300 text-sm">{feature}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <p className="text-gray-500 text-sm">Starting price</p>
                  <p className="text-3xl font-black text-white">{formatPrice(car.price)}</p>
                </div>
                <div className="text-right">
                  <p className="text-gray-500 text-xs">Financing from</p>
                  <p className="text-green-400 font-bold">${Math.round(car.price / 60).toLocaleString()}/mo</p>
                  <p className="text-gray-600 text-xs">60 months</p>
                </div>
              </div>
              <div className="flex gap-3">
                <button
                  onClick={() => addToCart(car)}
                  disabled={inCart}
                  className={`flex-1 flex items-center justify-center gap-2 py-3.5 font-semibold rounded-xl transition-all ${
                    inCart
                      ? 'bg-green-600/20 text-green-400 border border-green-600/30 cursor-default'
                      : 'bg-blue-600 hover:bg-blue-500 text-white hover:shadow-lg hover:shadow-blue-500/30'
                  }`}
                >
                  <ShoppingCart className="w-5 h-5" />
                  {inCart ? 'Added to Cart' : 'Add to Cart'}
                </button>
                <button className="px-4 py-3.5 bg-gray-800 hover:bg-gray-700 text-gray-400 hover:text-white border border-gray-700 rounded-xl transition-colors">
                  <Share2 className="w-5 h-5" />
                </button>
              </div>
              {inCart && (
                <Link
                  to="/cart"
                  className="mt-3 flex items-center justify-center gap-2 py-3 border border-blue-500/30 text-blue-400 hover:text-blue-300 text-sm font-medium rounded-xl transition-colors"
                >
                  View Cart
                </Link>
              )}
            </div>
          </div>
        </div>

        {/* Specs */}
        <div className="mt-16">
          <h2 className="text-2xl font-black text-white mb-6">Full Specifications</h2>
          <div className="bg-gray-900 border border-gray-800 rounded-2xl overflow-hidden">
            <div className="grid grid-cols-2 sm:grid-cols-4">
              {specs.map((spec, i) => (
                <div key={spec.label} className={`p-5 ${i % 2 !== 0 ? 'border-l border-gray-800' : ''} ${i >= 4 ? 'border-t border-gray-800' : ''}`}>
                  <p className="text-gray-500 text-xs uppercase tracking-wider mb-1">{spec.label}</p>
                  <p className="text-white font-semibold">{spec.value}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Similar Cars */}
        {similar.length > 0 && (
          <div className="mt-16">
            <h2 className="text-2xl font-black text-white mb-6">You Might Also Like</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {similar.map((c) => (
                <CarCard key={c.id} car={c} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
