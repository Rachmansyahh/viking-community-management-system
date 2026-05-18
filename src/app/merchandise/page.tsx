"use client";

import { useState } from "react";
import { ShoppingCart, Star, Filter } from "lucide-react";
import Image from "next/image";

export default function Merchandise() {
  const [activeCategory, setActiveCategory] = useState("Semua");

  const handleCategoryChange = (cat: string) => {
    console.log("Category changed to:", cat);
    setActiveCategory(cat);
  };

  const products = [
    {
      id: 1,
      name: "Jersey Viking Anniversary 33th",
      price_normal: 250000,
      price_member: 200000,
      category: "Jersey",
      image: "/images/news/persib_jersey.jpg",
      badge: "Baru",
    },
    {
      id: 2,
      name: "T-Shirt Bobotoh Sejati",
      price_normal: 120000,
      price_member: 100000,
      category: "Kaos",
      image: "/images/news/persib_logo.png",
    },
    {
      id: 3,
      name: "Hoodie Biru Persib",
      price_normal: 350000,
      price_member: 300000,
      category: "Hoodie",
      image: "/images/news/persib_logo.png",
    },
    {
      id: 4,
      name: "Syal Viking Persib Club",
      price_normal: 85000,
      price_member: 70000,
      category: "Aksesoris",
      image: "/images/news/persib_logo.png",
    },
    {
      id: 5,
      name: "Topi Trucker Viking",
      price_normal: 75000,
      price_member: 60000,
      category: "Aksesoris",
      image: "/images/news/persib_logo.png",
    },
    {
      id: 6,
      name: "Sticker Pack Persib",
      price_normal: 25000,
      price_member: 20000,
      category: "Aksesoris",
      image: "/images/news/persib_logo.png",
    }
  ];

  return (
    <div className="min-h-screen bg-viking-black py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-extrabold text-white mb-4">Official Merchandise</h1>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Dukung komunitas dan tim kebanggaan dengan membeli merchandise original. 
            <span className="text-viking-blue-light font-bold"> Diskon khusus untuk Member Resmi!</span>
          </p>
        </div>

        <div className="flex flex-col md:flex-row gap-8 mb-8 justify-between items-center bg-gray-900 p-4 rounded-xl border border-gray-800">
          <div className="flex items-center gap-4 w-full md:w-auto">
            <button className="flex items-center gap-2 px-4 py-2 bg-gray-800 hover:bg-gray-700 text-white rounded-lg transition-colors border border-gray-700">
              <Filter size={18} />
              Kategori
            </button>
            <div className="flex gap-2 overflow-x-auto pb-2 md:pb-0 scrollbar-hide">
              {["Semua", "Jersey", "Kaos", "Hoodie", "Aksesoris"].map((cat) => (
                <button 
                  key={cat}
                  type="button"
                  onClick={(e) => {
                    e.preventDefault();
                    handleCategoryChange(cat);
                  }}
                  className={`px-4 py-2 rounded-full whitespace-nowrap text-sm font-medium transition-all cursor-pointer ${
                    activeCategory === cat 
                      ? "bg-viking-blue text-white" 
                      : "bg-transparent border border-gray-700 text-gray-400 hover:text-white"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
          <div className="w-full md:w-64">
            <input type="text" placeholder="Cari produk..." className="w-full bg-gray-800 border border-gray-700 text-white rounded-lg focus:ring-viking-blue focus:border-viking-blue block p-2.5" />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {products.filter(p => activeCategory === "Semua" || p.category === activeCategory).map((product) => (
            <div key={product.id} className="glass rounded-xl border border-gray-800 overflow-hidden group">
              <div className="aspect-[4/3] bg-gray-800 relative">
                <div className={`absolute inset-0 bg-viking-blue/20 opacity-0 group-hover:opacity-100 transition-opacity z-10 flex items-center justify-center`}>
                  <button className="bg-viking-blue text-white px-4 py-2 rounded-lg font-medium flex items-center gap-2 transform translate-y-4 group-hover:translate-y-0 transition-transform">
                    <ShoppingCart size={18} /> Tambah
                  </button>
                </div>
                {product.badge && (
                  <div className="absolute top-2 left-2 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded z-20">
                    {product.badge}
                  </div>
                )}
                <div className="w-full h-full relative bg-[#0a0a0a]">
                  <Image 
                    src={product.image}
                    alt={product.name}
                    fill
                    className={product.category === 'Jersey' ? "object-cover" : "object-contain p-8 opacity-40"}
                  />
                </div>
              </div>
              <div className="p-5">
                <p className="text-xs text-viking-blue-light font-bold mb-1 uppercase tracking-wider">{product.category}</p>
                <h3 className="text-lg font-bold text-white mb-2 line-clamp-1">{product.name}</h3>
                
                <div className="flex items-center gap-1 mb-4 text-yellow-500">
                  <Star size={14} className="fill-current" />
                  <Star size={14} className="fill-current" />
                  <Star size={14} className="fill-current" />
                  <Star size={14} className="fill-current" />
                  <Star size={14} className="fill-current" />
                  <span className="text-gray-500 text-xs ml-1">(4.9)</span>
                </div>

                <div className="space-y-1">
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-gray-400 line-through">Rp {product.price_normal.toLocaleString('id-ID')}</span>
                    <span className="text-gray-500 text-xs">Harga Normal</span>
                  </div>
                  <div className="flex justify-between items-center font-bold text-lg">
                    <span className="text-viking-blue-light">Rp {product.price_member.toLocaleString('id-ID')}</span>
                    <span className="bg-viking-blue/20 text-viking-blue-light text-[10px] px-2 py-1 rounded border border-viking-blue/30">Member</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
