"use client";

import { useState, useEffect } from "react";
import { Users, CreditCard, ShoppingBag, TrendingUp, AlertTriangle } from "lucide-react";
import { getCurrentUser } from "@/lib/auth";

export default function AdminDashboard() {
  const [userName, setUserName] = useState("Administrator");
  const [roleName, setRoleName] = useState("Super Admin");

  useEffect(() => {
    const user = getCurrentUser();
    if (user) {
      setUserName(user.name);
      setRoleName(user.role === "member" ? "Member" : user.role === "korwil" ? "Admin Korwil" : "Super Admin");
    }
  }, []);

  return (
    <div className="space-y-6">
      <div className="glass rounded-2xl border border-gray-800 p-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div>
            <p className="text-sm text-gray-400">Halo, {userName}</p>
            <h1 className="text-3xl font-bold text-white">Dashboard {roleName}</h1>
          </div>
          <div className="text-sm text-gray-400">Ringkasan data komunitas Viking dan pengelolaan operasional.</div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="glass p-6 rounded-xl border border-gray-800">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-gray-400 font-medium">Total Anggota</h3>
            <div className="w-10 h-10 rounded-lg bg-viking-blue/20 flex items-center justify-center text-viking-blue-light">
              <Users size={20} />
            </div>
          </div>
          <div className="flex items-end justify-between">
            <div>
              <p className="text-3xl font-bold text-white">12,450</p>
              <p className="text-sm text-green-400 mt-1 flex items-center gap-1">
                <TrendingUp size={14} /> +120 minggu ini
              </p>
            </div>
          </div>
        </div>

        <div className="glass p-6 rounded-xl border border-gray-800">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-gray-400 font-medium">Pendapatan KTA</h3>
            <div className="w-10 h-10 rounded-lg bg-green-500/20 flex items-center justify-center text-green-400">
              <CreditCard size={20} />
            </div>
          </div>
          <div className="flex items-end justify-between">
            <div>
              <p className="text-3xl font-bold text-white">Rp 45.2M</p>
              <p className="text-sm text-green-400 mt-1 flex items-center gap-1">
                <TrendingUp size={14} /> +12% bulan ini
              </p>
            </div>
          </div>
        </div>

        <div className="glass p-6 rounded-xl border border-gray-800">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-gray-400 font-medium">Penjualan Merch</h3>
            <div className="w-10 h-10 rounded-lg bg-purple-500/20 flex items-center justify-center text-purple-400">
              <ShoppingBag size={20} />
            </div>
          </div>
          <div className="flex items-end justify-between">
            <div>
              <p className="text-3xl font-bold text-white">842</p>
              <p className="text-sm text-gray-400 mt-1">Item terjual bulan ini</p>
            </div>
          </div>
        </div>

        <div className="glass p-6 rounded-xl border border-red-900/50 bg-red-900/10">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-gray-400 font-medium">Anggota Bermasalah</h3>
            <div className="w-10 h-10 rounded-lg bg-red-500/20 flex items-center justify-center text-red-400">
              <AlertTriangle size={20} />
            </div>
          </div>
          <div className="flex items-end justify-between">
            <div>
              <p className="text-3xl font-bold text-white">14</p>
              <p className="text-sm text-red-400 mt-1">Dalam pantauan (Blacklist)</p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 glass rounded-xl border border-gray-800">
          <div className="p-6 border-b border-gray-800 flex items-center justify-between">
            <h3 className="text-lg font-bold text-white">Pendaftaran Terbaru</h3>
            <button className="text-sm text-viking-blue-light hover:text-white transition-colors">Lihat Semua</button>
          </div>
          <div className="p-6">
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead className="text-xs text-gray-400 uppercase bg-gray-800/50">
                  <tr>
                    <th className="px-4 py-3 rounded-l-lg">Nama</th>
                    <th className="px-4 py-3">Korwil</th>
                    <th className="px-4 py-3">Tanggal</th>
                    <th className="px-4 py-3 rounded-r-lg">Status</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-gray-800">
                    <td className="px-4 py-4 font-medium text-white">Ahmad Fauzi</td>
                    <td className="px-4 py-4 text-gray-300">Cicadas</td>
                    <td className="px-4 py-4 text-gray-400">12 Okt 2026</td>
                    <td className="px-4 py-4">
                      <span className="bg-yellow-500/20 text-yellow-500 py-1 px-2 rounded text-xs font-medium">Menunggu Verifikasi</span>
                    </td>
                  </tr>
                  <tr className="border-b border-gray-800">
                    <td className="px-4 py-4 font-medium text-white">Budi Santoso</td>
                    <td className="px-4 py-4 text-gray-300">Antapani</td>
                    <td className="px-4 py-4 text-gray-400">11 Okt 2026</td>
                    <td className="px-4 py-4">
                      <span className="bg-green-500/20 text-green-500 py-1 px-2 rounded text-xs font-medium">Aktif</span>
                    </td>
                  </tr>
                  <tr>
                    <td className="px-4 py-4 font-medium text-white">Cepi Irawan</td>
                    <td className="px-4 py-4 text-gray-300">Garut</td>
                    <td className="px-4 py-4 text-gray-400">10 Okt 2026</td>
                    <td className="px-4 py-4">
                      <span className="bg-green-500/20 text-green-500 py-1 px-2 rounded text-xs font-medium">Aktif</span>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="glass p-6 rounded-xl border border-gray-800">
            <h3 className="text-lg font-bold text-white mb-4">Aksi Cepat</h3>
            <div className="space-y-3">
              <button className="w-full py-2.5 px-4 bg-gray-800 hover:bg-gray-700 text-white rounded-lg border border-gray-700 transition-colors text-sm font-medium flex justify-between items-center">
                Verifikasi 5 Anggota Baru
                <span className="bg-viking-blue text-white text-xs px-2 py-0.5 rounded-full">5</span>
              </button>
              <button className="w-full py-2.5 px-4 bg-gray-800 hover:bg-gray-700 text-white rounded-lg border border-gray-700 transition-colors text-sm font-medium flex justify-between items-center">
                Proses 12 Pesanan Merch
                <span className="bg-purple-500 text-white text-xs px-2 py-0.5 rounded-full">12</span>
              </button>
              <button className="w-full py-2.5 px-4 bg-gray-800 hover:bg-gray-700 text-white rounded-lg border border-gray-700 transition-colors text-sm font-medium flex justify-between items-center">
                Buat Pengumuman Pusat
              </button>
            </div>
          </div>
          <div className="glass p-6 rounded-xl border border-gray-800">
            <h3 className="text-lg font-bold text-white mb-4">Status Sistem (Face Recog Mock)</h3>
            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-gray-300">Akurasi Pencocokan</span>
                  <span className="text-green-400">98.5%</span>
                </div>
                <div className="w-full bg-gray-800 rounded-full h-2">
                  <div className="bg-green-500 h-2 rounded-full" style={{ width: '98.5%' }}></div>
                </div>
              </div>
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-gray-300">Server Load</span>
                  <span className="text-yellow-400">64%</span>
                </div>
                <div className="w-full bg-gray-800 rounded-full h-2">
                  <div className="bg-yellow-500 h-2 rounded-full" style={{ width: '64%' }}></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
