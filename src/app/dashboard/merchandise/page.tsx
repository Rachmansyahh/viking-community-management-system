"use client";

import { useState, useEffect } from "react";
import { ShoppingBag, Package, TrendingUp, Plus, Search, Filter, Edit, Trash2, ShoppingCart } from "lucide-react";
import Image from "next/image";
import { getCurrentUser } from "@/lib/auth";

type Product = {
  id: string;
  name: string;
  category: string;
  stock: number;
  price: number;
  priceMember: number;
  status: "Tersedia" | "Stok Menipis" | "Habis";
  image: string;
};

export default function MerchandiseDashboard() {
  const [role, setRole] = useState<"superadmin" | "korwil" | "member">("superadmin");
  const [products, setProducts] = useState<Product[]>([
    { id: "PROD-001", name: "Jersey Viking Anniversary 33th", category: "Jersey", stock: 145, price: 250000, priceMember: 200000, status: "Tersedia", image: "/images/news/persib_jersey.jpg" },
    { id: "PROD-002", name: "T-Shirt Bobotoh Sejati", category: "Kaos", stock: 12, price: 120000, priceMember: 100000, status: "Stok Menipis", image: "/viking-logo.png" },
    { id: "PROD-003", name: "Hoodie Biru Persib", category: "Hoodie", stock: 50, price: 350000, priceMember: 300000, status: "Tersedia", image: "/viking-logo.png" },
    { id: "PROD-004", name: "Syal Viking Persib Club", category: "Aksesoris", stock: 0, price: 85000, priceMember: 70000, status: "Habis", image: "/viking-logo.png" },
    { id: "PROD-005", name: "Topi Trucker Viking", category: "Aksesoris", stock: 85, price: 75000, priceMember: 60000, status: "Tersedia", image: "/viking-logo.png" },
  ]);

  useEffect(() => {
    const currentUser = getCurrentUser();
    if (currentUser) {
      setRole(currentUser.role);
    }
  }, []);

  const handleBuyProduct = (index: number) => {
    setProducts((current) =>
      current.map((product, idx) => {
        if (idx !== index || product.stock <= 0) return product;
        const stock = product.stock - 1;
        return {
          ...product,
          stock,
          status: stock === 0 ? "Habis" : stock <= 10 ? "Stok Menipis" : "Tersedia",
        };
      })
    );
  };

  const handleAddProduct = () => {
    setProducts((current) => [
      {
        id: `PROD-${String(current.length + 1).padStart(3, "0")}`,
        name: "Produk Baru Viking",
        category: "Aksesoris",
        stock: 50,
        price: 95000,
        priceMember: 85000,
        status: "Tersedia",
        image: "/viking-logo.png",
      },
      ...current,
    ]);
  };

  const handleDeleteProduct = (index: number) => {
    setProducts((current) => current.filter((_, idx) => idx !== index));
  };

  if (role === "member") {
    return (
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
          <div>
            <h2 className="text-2xl font-bold text-white flex items-center gap-2">
              <ShoppingCart className="text-viking-blue-light" /> Viking Official Store
            </h2>
            <p className="text-gray-400 text-sm">Dapatkan harga khusus member untuk semua merchandise asli VPC.</p>
          </div>
          <div className="relative w-full sm:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
            <input
              type="text"
              placeholder="Cari produk..."
              className="w-full bg-gray-900 border border-gray-800 text-white rounded-lg pl-10 pr-4 py-2 focus:outline-none focus:border-viking-blue focus:ring-1 focus:ring-viking-blue transition-colors"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {products.map((product, index) => (
            <div key={product.id} className="glass rounded-xl border border-gray-800 overflow-hidden flex flex-col group hover:border-viking-blue/50 transition-colors">
              <div className="aspect-square bg-gray-900 relative overflow-hidden">
                {product.status === "Habis" && (
                  <div className="absolute inset-0 bg-black/60 z-10 flex items-center justify-center">
                    <span className="bg-red-600 text-white font-bold px-4 py-1 rounded shadow-lg transform -rotate-12">HABIS TERJUAL</span>
                  </div>
                )}
                <Image src={product.image} alt={product.name} fill className="object-cover group-hover:scale-110 transition-transform duration-500" />
                <div className="absolute top-3 right-3 bg-viking-blue text-white text-xs font-bold px-2 py-1 rounded z-10 shadow-lg">
                  MEMBER SALE
                </div>
              </div>
              <div className="p-5 flex flex-col flex-1">
                <span className="text-xs text-viking-blue-light font-bold uppercase mb-1">{product.category}</span>
                <h3 className="font-bold text-white mb-2 line-clamp-2">{product.name}</h3>
                <div className="mt-auto pt-4">
                  <p className="text-xs text-gray-500 line-through mb-0.5">Rp {product.price.toLocaleString("id-ID")}</p>
                  <p className="text-lg font-bold text-viking-blue-light mb-4">Rp {product.priceMember.toLocaleString("id-ID")}</p>
                  <button
                    type="button"
                    onClick={() => handleBuyProduct(index)}
                    disabled={product.status === "Habis"}
                    className={`w-full py-2.5 rounded-lg font-medium transition-colors flex items-center justify-center gap-2 ${
                      product.status === "Habis" ? "bg-gray-800 text-gray-500 cursor-not-allowed" : "bg-viking-blue hover:bg-viking-blue-light text-white shadow-lg shadow-viking-blue/20"
                    }`}
                  >
                    <ShoppingBag size={18} />
                    {product.status === "Habis" ? "Stok Habis" : "Beli Sekarang"}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
        <div>
          <h2 className="text-2xl font-bold text-white">Manajemen Merchandise</h2>
          <p className="text-gray-400 text-sm">Kelola inventaris stok, harga, dan katalog produk di toko.</p>
        </div>
        <button onClick={handleAddProduct} className="bg-viking-blue hover:bg-viking-blue-light text-white px-4 py-2 rounded-lg font-medium transition-colors flex items-center gap-2 shadow-lg shadow-viking-blue/20">
          <Plus size={18} />
          Tambah Produk
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="glass p-6 rounded-xl border border-gray-800">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-lg bg-viking-blue/20 flex items-center justify-center text-viking-blue-light">
              <ShoppingBag size={24} />
            </div>
            <div>
              <p className="text-gray-400 text-sm font-medium">Total Produk</p>
              <p className="text-2xl font-bold text-white">{products.length}</p>
            </div>
          </div>
        </div>
        <div className="glass p-6 rounded-xl border border-gray-800">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-lg bg-green-500/20 flex items-center justify-center text-green-400">
              <TrendingUp size={24} />
            </div>
            <div>
              <p className="text-gray-400 text-sm font-medium">Terjual Bulan Ini</p>
              <p className="text-2xl font-bold text-white">842</p>
            </div>
          </div>
        </div>
        <div className="glass p-6 rounded-xl border border-red-900/50 bg-red-900/10">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-lg bg-red-500/20 flex items-center justify-center text-red-500">
              <Package size={24} />
            </div>
            <div>
              <p className="text-gray-400 text-sm font-medium">Stok Menipis / Habis</p>
              <p className="text-2xl font-bold text-white">{products.filter((p) => p.stock <= 10).length}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="glass rounded-xl border border-gray-800 overflow-hidden">
        <div className="p-4 border-b border-gray-800 flex flex-col sm:flex-row gap-4 justify-between items-center bg-gray-900/50">
          <div className="relative w-full sm:w-96">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
            <input
              type="text"
              placeholder="Cari produk..."
              className="w-full bg-gray-800 border border-gray-700 text-white rounded-lg pl-10 pr-4 py-2 focus:outline-none focus:border-viking-blue focus:ring-1 focus:ring-viking-blue transition-colors"
            />
          </div>
          <div className="flex items-center gap-3 w-full sm:w-auto">
            <button className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-4 py-2 bg-gray-800 hover:bg-gray-700 border border-gray-700 text-white rounded-lg transition-colors text-sm font-medium">
              <Filter size={16} /> Kategori
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="text-xs text-gray-400 uppercase bg-gray-900/80">
              <tr>
                <th className="px-6 py-4">Produk</th>
                <th className="px-6 py-4">Kategori</th>
                <th className="px-6 py-4">Stok</th>
                <th className="px-6 py-4">Harga Normal</th>
                <th className="px-6 py-4">Harga Member</th>
                <th className="px-6 py-4 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-800">
              {products.map((product, index) => (
                <tr key={product.id} className="hover:bg-gray-800/50 transition-colors">
                  <td className="px-6 py-4 flex items-center gap-3">
                    <div className="w-12 h-12 bg-gray-800 rounded relative overflow-hidden flex-shrink-0">
                      <Image src={product.image} alt={product.name} fill className="object-cover" />
                    </div>
                    <div>
                      <p className="font-bold text-white">{product.name}</p>
                      <p className="text-xs text-gray-500">{product.id}</p>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-gray-300">{product.category}</td>
                  <td className="px-6 py-4">
                    <div className="flex flex-col">
                      <span className="font-medium text-white">{product.stock} pcs</span>
                      {product.status === "Stok Menipis" && <span className="text-[10px] text-yellow-500 font-bold uppercase">{product.status}</span>}
                      {product.status === "Habis" && <span className="text-[10px] text-red-500 font-bold uppercase">{product.status}</span>}
                    </div>
                  </td>
                  <td className="px-6 py-4 text-gray-400">Rp {product.price.toLocaleString("id-ID")}</td>
                  <td className="px-6 py-4 text-viking-blue-light font-bold">Rp {product.priceMember.toLocaleString("id-ID")}</td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <button className="text-gray-400 hover:text-white p-1 rounded transition-colors" title="Edit">
                        <Edit size={16} />
                      </button>
                      <button onClick={() => handleDeleteProduct(index)} className="text-gray-400 hover:text-red-500 p-1 rounded transition-colors" title="Hapus">
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
