import { Link } from 'react-router-dom';
import { Heart, ShoppingCart, ArrowLeft } from 'lucide-react';
import { useCart } from '../context/CartContext';

export default function Wishlist() {
  const { wishlist, toggleWishlist, addToCart, isInCart } = useCart();

  const formatPrice = (price) =>
    new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(price);

  if (wishlist.length === 0) {
    return (
      <div className="min-h-screen bg-gray-950 pt-16 flex items-center justify-center">
        <div className="text-center px-4">
          <div className="w-24 h-24 bg-gray-900 rounded-3xl flex items-center justify-center mx-auto mb-6">
            <Heart className="w-10 h-10 text-gray-600" />
          </div>
          <h2 className="text-white text-2xl font-black mb-3">Your wishlist is empty</h2>
          <p className="text-gray-400 mb-8">Save cars you love by clicking the heart icon.</p>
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
            Back to Cars
          </Link>
          <div className="h-4 w-px bg-gray-700" />
          <h1 className="text-2xl font-black text-white">
            Wishlist <span className="text-gray-500 font-normal text-base">({wishlist.length} saved)</span>
          </h1>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {wishlist.map((car) => (
            <div key={car.id} className="bg-gray-900 border border-gray-800 rounded-2xl overflow-hidden group hover:border-gray-700 transition-all">
              <div className="relative h-48 overflow-hidden">
                <img
                  src={car.image}
                  alt={car.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-gray-900/80 to-transparent" />
                <button
                  onClick={() => toggleWishlist(car)}
                  className="absolute top-3 right-3 p-2 bg-red-500 rounded-full text-white hover:bg-red-600 transition-colors"
                >
                  <Heart className="w-4 h-4 fill-current" />
                </button>
              </div>
              <div className="p-5">
                <p className="text-gray-500 text-xs mb-1">{car.brand} · {car.year}</p>
                <Link to={`/cars/${car.id}`} className="text-white font-bold text-lg hover:text-blue-400 transition-colors">
                  {car.name}
                </Link>
                <p className="text-white font-black text-xl mt-3 mb-4">{formatPrice(car.price)}</p>
                <div className="flex gap-2">
                  <Link
                    to={`/cars/${car.id}`}
                    className="flex-1 text-center py-2.5 border border-gray-700 hover:border-gray-500 text-gray-300 hover:text-white text-sm font-medium rounded-lg transition-colors"
                  >
                    View Details
                  </Link>
                  <button
                    onClick={() => addToCart(car)}
                    disabled={isInCart(car.id)}
                    className={`flex-1 flex items-center justify-center gap-1.5 py-2.5 text-sm font-medium rounded-lg transition-all ${
                      isInCart(car.id)
                        ? 'bg-green-600/20 text-green-400 border border-green-600/30 cursor-default'
                        : 'bg-blue-600 hover:bg-blue-500 text-white'
                    }`}
                  >
                    <ShoppingCart className="w-4 h-4" />
                    {isInCart(car.id) ? 'In Cart' : 'Add to Cart'}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
