'use client';
import { useState, useEffect } from 'react';

export default function Home() {
  const [timeLeft, setTimeLeft] = useState(1800);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => (prev > 0 ? prev - 1 : 1800));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (seconds) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  return (
    <div className="bg-gray-100 min-h-screen font-sans">
      <div className="bg-red-600 text-white text-center py-2 text-sm font-semibold">
        🔥 Free Shipping over $45 | Daily Deals Update Every 30 Mins!
      </div>
      <header className="bg-white shadow-md p-4 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
          <h1 className="text-3xl font-black text-red-600 tracking-tighter">WIZI</h1>
          <div className="flex-1 max-w-2xl relative">
            <input type="text" placeholder="Search for products..." className="w-full border-2 border-red-600 rounded-full py-2 px-4 outline-none" />
            <button className="absolute right-0 top-0 bg-red-600 text-white h-full px-6 rounded-r-full font-bold">Search</button>
          </div>
          <div className="flex gap-4 text-sm font-semibold text-gray-700">
            <button>Sign In</button>
            <button>Cart</button>
          </div>
        </div>
      </header>
      <main className="max-w-7xl mx-auto p-4 space-y-8">
        <section className="bg-gradient-to-r from-red-500 to-orange-500 rounded-xl p-6 text-white shadow-lg">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-2xl font-bold italic">⚡ Flash Deals</h2>
            <div className="bg-black/30 px-4 py-2 rounded-full font-mono text-xl">{formatTime(timeLeft)}</div>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[1, 2, 3, 4].map((item) => (
              <div key={item} className="bg-white text-black p-2 rounded-lg">
                <div className="aspect-square bg-gray-200 rounded-md mb-2"></div>
                <p className="text-sm font-semibold truncate">Trending Product {item}</p>
                <p className="text-red-600 font-bold">$19.99</p>
              </div>
            ))}
          </div>
        </section>
        <section>
          <h2 className="text-xl font-bold mb-4">Today's Picks for You</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((item) => (
              <div key={item} className="bg-white p-3 rounded-lg shadow-sm hover:shadow-md transition">
                <div className="aspect-square bg-gray-100 rounded-md mb-3 relative">
                   <span className="absolute top-2 left-2 bg-red-600 text-white text-xs px-2 py-1 rounded">-50%</span>
                </div>
                <h3 className="text-sm text-gray-800 line-clamp-2">Amazing Product {item}</h3>
                <div className="mt-2 flex items-center gap-2">
                  <span className="text-lg font-bold text-red-600">$12.99</span>
                  <span className="text-xs text-gray-400 line-through">$25.99</span>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
