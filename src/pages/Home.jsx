import { Link } from 'react-router-dom';
import { ArrowRight, Shield, Truck, CreditCard, HeadphonesIcon, Star, ChevronRight } from 'lucide-react';
import { cars } from '../data/cars';
import CarCard from '../components/CarCard';

const stats = [
  { value: '500+', label: 'Cars Available' },
  { value: '50K+', label: 'Happy Customers' },
  { value: '30+', label: 'Brands' },
  { value: '4.9★', label: 'Avg Rating' },
];

const features = [
  {
    icon: Shield,
    title: 'Certified Quality',
    desc: 'Every vehicle undergoes a rigorous 200-point inspection before listing.',
    color: 'text-blue-400',
    bg: 'bg-blue-500/10',
  },
  {
    icon: Truck,
    title: 'Home Delivery',
    desc: 'We deliver your dream car right to your doorstep, anywhere in the US.',
    color: 'text-green-400',
    bg: 'bg-green-500/10',
  },
  {
    icon: CreditCard,
    title: 'Flexible Financing',
    desc: 'Get pre-approved in minutes with competitive rates tailored to you.',
    color: 'text-purple-400',
    bg: 'bg-purple-500/10',
  },
  {
    icon: HeadphonesIcon,
    title: '24/7 Support',
    desc: 'Our team of experts is always available to guide your purchase.',
    color: 'text-yellow-400',
    bg: 'bg-yellow-500/10',
  },
];

const testimonials = [
  {
    name: 'James R.',
    role: 'Bought a Tesla Model S',
    avatar: 'JR',
    text: 'The entire process was seamless. From browsing to delivery in under a week. DriveLuxe made buying my dream EV effortless.',
    rating: 5,
  },
  {
    name: 'Sarah M.',
    role: 'Bought a Porsche 911',
    avatar: 'SM',
    text: 'I was skeptical about buying online, but the team was incredibly professional. The car was exactly as described.',
    rating: 5,
  },
  {
    name: 'Carlos T.',
    role: 'Bought a BMW M4',
    avatar: 'CT',
    text: "Amazing selection, transparent pricing, and fast delivery. I've bought three cars through DriveLuxe and will never go back to a dealership.",
    rating: 5,
  },
];

export default function Home() {
  const featuredCars = cars.slice(0, 3);

  return (
    <div className="min-h-screen bg-gray-950 text-white">
      {/* Hero */}
      <section className="relative min-h-screen flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=1600&q=90"
            alt="Luxury car"
            className="w-full h-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-gray-950 via-gray-950/80 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-gray-950 via-transparent to-gray-950/60" />
        </div>
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-600/20 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-600/10 rounded-full blur-3xl" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 bg-blue-500/10 border border-blue-500/20 rounded-full px-4 py-1.5 mb-6">
              <div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse" />
              <span className="text-blue-400 text-sm font-medium">New 2024 Models Available</span>
            </div>
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black leading-none mb-6">
              Drive Your
              <span className="block bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                Dream Car
              </span>
            </h1>
            <p className="text-gray-400 text-lg sm:text-xl leading-relaxed mb-10 max-w-lg">
              Discover our curated collection of premium and exotic vehicles. From electric supercars to luxury SUVs — your perfect ride awaits.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                to="/cars"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-blue-600 hover:bg-blue-500 text-white font-semibold rounded-xl transition-all hover:shadow-lg hover:shadow-blue-500/30 hover:scale-105"
              >
                Browse Collection
                <ArrowRight className="w-5 h-5" />
              </Link>
              <Link
                to="/cars"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white/5 hover:bg-white/10 border border-white/10 text-white font-semibold rounded-xl transition-all backdrop-blur-sm"
              >
                View Showcase
              </Link>
            </div>
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
          <span className="text-gray-500 text-xs uppercase tracking-widest">Scroll</span>
          <div className="w-px h-12 bg-gradient-to-b from-gray-500 to-transparent animate-pulse" />
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 border-y border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <p className="text-4xl font-black text-white mb-1">{stat.value}</p>
                <p className="text-gray-500 text-sm">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Cars */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between mb-12">
            <div>
              <p className="text-blue-400 text-sm font-semibold uppercase tracking-wider mb-2">Handpicked For You</p>
              <h2 className="text-4xl font-black text-white">Featured Vehicles</h2>
            </div>
            <Link
              to="/cars"
              className="hidden md:flex items-center gap-2 text-gray-400 hover:text-white text-sm font-medium transition-colors group"
            >
              View All
              <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredCars.map((car) => (
              <CarCard key={car.id} car={car} />
            ))}
          </div>
          <div className="mt-8 text-center md:hidden">
            <Link to="/cars" className="inline-flex items-center gap-2 text-blue-400 hover:text-blue-300 font-medium transition-colors">
              View All Cars <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-24 bg-gray-900/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <p className="text-blue-400 text-sm font-semibold uppercase tracking-wider mb-2">Why Choose Us</p>
            <h2 className="text-4xl font-black text-white">The DriveLuxe Experience</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((f) => (
              <div key={f.title} className="bg-gray-900 border border-gray-800 rounded-2xl p-6 hover:border-gray-700 transition-colors">
                <div className={`w-12 h-12 ${f.bg} rounded-xl flex items-center justify-center mb-4`}>
                  <f.icon className={`w-6 h-6 ${f.color}`} />
                </div>
                <h3 className="text-white font-bold text-lg mb-2">{f.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-blue-600 to-purple-700 p-12 text-center">
            <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=1200&q=80')] bg-cover bg-center opacity-10" />
            <div className="relative">
              <h2 className="text-4xl sm:text-5xl font-black text-white mb-4">Ready to Find Your Car?</h2>
              <p className="text-blue-100 text-lg mb-8 max-w-xl mx-auto">
                Browse 500+ premium vehicles with transparent pricing, no hidden fees, and white-glove delivery.
              </p>
              <Link
                to="/cars"
                className="inline-flex items-center gap-2 px-8 py-4 bg-white text-blue-600 font-bold rounded-xl hover:bg-blue-50 transition-all hover:shadow-xl hover:scale-105"
              >
                Start Browsing
                <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-gray-900/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <p className="text-blue-400 text-sm font-semibold uppercase tracking-wider mb-2">Customer Stories</p>
            <h2 className="text-4xl font-black text-white">What Our Customers Say</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t) => (
              <div key={t.name} className="bg-gray-900 border border-gray-800 rounded-2xl p-6">
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                  ))}
                </div>
                <p className="text-gray-300 text-sm leading-relaxed mb-6">"{t.text}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white text-xs font-bold">
                    {t.avatar}
                  </div>
                  <div>
                    <p className="text-white font-semibold text-sm">{t.name}</p>
                    <p className="text-gray-500 text-xs">{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-800 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                <span className="text-white text-xs font-bold">DL</span>
              </div>
              <span className="text-white font-bold">Drive<span className="text-blue-400">Luxe</span></span>
            </div>
            <p className="text-gray-500 text-sm">© 2024 DriveLuxe. All rights reserved.</p>
            <div className="flex gap-6">
              {['Privacy', 'Terms', 'Contact'].map((link) => (
                <a key={link} href="#" className="text-gray-500 hover:text-white text-sm transition-colors">{link}</a>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
