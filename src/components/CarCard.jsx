import { Link } from 'react-router-dom';
import { Heart, Star, Zap, Gauge, Users } from 'lucide-react';
import { useCart } from '../context/CartContext';

export default function CarCard({ car }) {
  const { addToCart, toggleWishlist, isInWishlist, isInCart } = useCart();
  const inWishlist = isInWishlist(car.id);
  const inCart = isInCart(car.id);

  const formatPrice = (price) =>
    new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(price);

  return (
    <div className="bg-gray-900 rounded-2xl overflow-hidden border border-gray-800 hover:border-gray-600 transition-all duration-300 group hover:shadow-2xl hover:shadow-blue-950/40 hover:-translate-y-1">
      <div className="relative overflow-hidden h-52">
        <img
          src={car.image}
          alt={car.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-gray-900/80 via-transparent to-transparent" />
        {car.badge && (
          <span className={`absolute top-3 left-3 ${car.badgeColor} text-white text-xs font-semibold px-2.5 py-1 rounded-full`}>
            {car.badge}
          </span>
        )}
        <button
          onClick={(e) => { e.preventDefault(); toggleWishlist(car); }}
          className={`absolute top-3 right-3 p-2 rounded-full backdrop-blur-sm transition-all ${
            inWishlist ? 'bg-red-500 text-white' : 'bg-black/40 text-white hover:bg-red-500'
          }`}
        >
          <Heart className={`w-4 h-4 ${inWishlist ? 'fill-current' : ''}`} />
        </button>
        <div className="absolute bottom-3 left-3">
          <span className="bg-black/50 backdrop-blur-sm text-gray-300 text-xs px-2 py-1 rounded-md border border-gray-700">
            {car.type}
          </span>
        </div>
      </div>

      <div className="p-5">
        <div className="mb-3">
          <p className="text-gray-500 text-xs font-medium uppercase tracking-wider mb-1">{car.brand} · {car.year}</p>
          <h3 className="text-white font-bold text-lg leading-tight">{car.name}</h3>
        </div>

        <div className="grid grid-cols-3 gap-3 mb-4">
          <div className="text-center bg-gray-800/60 rounded-lg py-2">
            <Gauge className="w-3.5 h-3.5 text-blue-400 mx-auto mb-1" />
            <p className="text-white text-xs font-semibold">{car.horsepower}</p>
            <p className="text-gray-500 text-[10px]">HP</p>
          </div>
          <div className="text-center bg-gray-800/60 rounded-lg py-2">
            <Zap className="w-3.5 h-3.5 text-yellow-400 mx-auto mb-1" />
            <p className="text-white text-xs font-semibold">{car.transmission.slice(0, 4)}</p>
            <p className="text-gray-500 text-[10px]">Trans</p>
          </div>
          <div className="text-center bg-gray-800/60 rounded-lg py-2">
            <Users className="w-3.5 h-3.5 text-green-400 mx-auto mb-1" />
            <p className="text-white text-xs font-semibold">{car.seats}</p>
            <p className="text-gray-500 text-[10px]">Seats</p>
          </div>
        </div>

        <div className="flex items-center gap-1.5 mb-4">
          <Star className="w-3.5 h-3.5 text-yellow-400 fill-yellow-400" />
          <span className="text-white text-sm font-semibold">{car.rating}</span>
          <span className="text-gray-500 text-xs">({car.reviews} reviews)</span>
        </div>

        <div className="flex items-center justify-between">
          <div>
            <p className="text-gray-500 text-xs">Starting at</p>
            <p className="text-white font-bold text-xl">{formatPrice(car.price)}</p>
          </div>
          <div className="flex gap-2">
            <Link
              to={`/cars/${car.id}`}
              className="px-3 py-2 border border-gray-700 hover:border-gray-500 text-gray-300 hover:text-white text-xs font-medium rounded-lg transition-colors"
            >
              Details
            </Link>
            <button
              onClick={() => addToCart(car)}
              disabled={inCart}
              className={`px-3 py-2 text-xs font-medium rounded-lg transition-all ${
                inCart
                  ? 'bg-green-600/20 text-green-400 border border-green-600/40 cursor-default'
                  : 'bg-blue-600 hover:bg-blue-500 text-white'
              }`}
            >
              {inCart ? 'Added' : 'Add to Cart'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
