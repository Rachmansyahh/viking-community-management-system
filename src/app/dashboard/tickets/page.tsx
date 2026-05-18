"use client";

import { useState, useEffect } from "react";
import { Calendar, Ticket, Plus, Search, Filter, MapPin, Users, Edit, Trash2, CheckCircle2 } from "lucide-react";
import { getCurrentUser } from "@/lib/auth";

type EventItem = {
  id: string;
  title: string;
  type: "Nobar" | "Kopdar" | "Sosial";
  date: string;
  time: string;
  location: string;
  sold: number;
  quota: number;
  price: number;
  status: "Aktif" | "Selesai";
};

export default function TicketsDashboard() {
  const [role, setRole] = useState<"superadmin" | "korwil" | "member">("superadmin");
  const [events, setEvents] = useState<EventItem[]>([
    { id: "EVT-001", title: "Nobar Akbar El Clasico: Persib vs Persija", type: "Nobar", date: "12 Okt 2026", time: "15:00 WIB", location: "Gor Saparua", sold: 1000, quota: 1500, price: 25000, status: "Aktif" },
    { id: "EVT-002", title: "Kopdar Gabungan Viking Jawa Barat", type: "Kopdar", date: "20 Okt 2026", time: "19:00 WIB", location: "Viking Headquarters", sold: 450, quota: 500, price: 0, status: "Aktif" },
    { id: "EVT-003", title: "Nobar Away: Arema FC vs Persib", type: "Nobar", date: "25 Okt 2026", time: "18:30 WIB", location: "Cafe 1933", sold: 150, quota: 200, price: 35000, status: "Aktif" },
    { id: "EVT-004", title: "Kegiatan Baksos Viking", type: "Sosial", date: "28 Okt 2026", time: "08:00 WIB", location: "Panti Asuhan Al-Falah", sold: 120, quota: 200, price: 0, status: "Aktif" },
    { id: "EVT-005", title: "Nobar Persib vs Persebaya", type: "Nobar", date: "05 Sep 2026", time: "15:30 WIB", location: "Gor Saparua", sold: 1500, quota: 1500, price: 25000, status: "Selesai" },
  ]);

  useEffect(() => {
    const currentUser = getCurrentUser();
    if (currentUser) {
      setRole(currentUser.role);
    }
  }, []);

  const handleRegisterEvent = (index: number) => {
    setEvents((current) =>
      current.map((event, idx) => {
        if (idx !== index || event.status === "Selesai" || event.sold >= event.quota) return event;
        const sold = event.sold + 1;
        return {
          ...event,
          sold,
          status: sold >= event.quota ? "Selesai" : event.status,
        };
      })
    );
  };

  const handleAddEvent = () => {
    setEvents((current) => [
      {
        id: `EVT-${String(current.length + 1).padStart(3, "0")}`,
        title: "Event Baru Viking",
        type: "Kopdar",
        date: "10 Nov 2026",
        time: "19:00 WIB",
        location: "Viking Basecamp",
        sold: 0,
        quota: 200,
        price: 0,
        status: "Aktif",
      },
      ...current,
    ]);
  };

  const handleDeleteEvent = (index: number) => {
    setEvents((current) => current.filter((_, idx) => idx !== index));
  };

  if (role === "member") {
    return (
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
          <div>
            <h2 className="text-2xl font-bold text-white flex items-center gap-2">
              <Ticket className="text-viking-blue-light" /> Event & Nobar
            </h2>
            <p className="text-gray-400 text-sm">Beli tiket nobar dan daftar kegiatan komunitas dengan mudah.</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {events.map((event, index) => (
            <div key={event.id} className="glass rounded-xl border border-gray-800 overflow-hidden flex flex-col hover:border-viking-blue/50 transition-colors">
              <div className={`p-4 border-b ${
                event.type === "Nobar" ? "border-blue-900/50 bg-blue-900/10" :
                event.type === "Kopdar" ? "border-green-900/50 bg-green-900/10" :
                "border-orange-900/50 bg-orange-900/10"
              }`}>
                <div className="flex justify-between items-start mb-2">
                  <span className={`inline-block text-xs font-bold px-2.5 py-1 rounded border ${
                    event.type === "Nobar" ? "bg-blue-900/30 text-blue-400 border-blue-800" :
                    event.type === "Kopdar" ? "bg-green-900/30 text-green-400 border-green-800" :
                    "bg-orange-900/30 text-orange-400 border-orange-800"
                  }`}>
                    {event.type}
                  </span>
                  {event.status === "Selesai" ? (
                    <span className="text-xs font-bold text-gray-500 bg-gray-800 px-2 py-1 rounded">SELESAI</span>
                  ) : event.sold >= event.quota ? (
                    <span className="text-xs font-bold text-red-500 bg-red-900/30 px-2 py-1 rounded border border-red-800">PENUH</span>
                  ) : (
                    <span className="text-xs font-bold text-viking-blue-light bg-viking-blue/20 px-2 py-1 rounded border border-viking-blue/30">BUKA</span>
                  )}
                </div>
                <h3 className="font-bold text-white text-lg line-clamp-2">{event.title}</h3>
              </div>

              <div className="p-5 flex flex-col flex-1 gap-4">
                <div className="space-y-3">
                  <div className="flex items-center gap-3 text-gray-300">
                    <div className="w-8 h-8 rounded-full bg-gray-800 flex items-center justify-center text-viking-blue-light">
                      <Calendar size={14} />
                    </div>
                    <div>
                      <p className="text-xs text-gray-500">Jadwal</p>
                      <p className="text-sm font-medium">{event.date} • {event.time}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 text-gray-300">
                    <div className="w-8 h-8 rounded-full bg-gray-800 flex items-center justify-center text-viking-blue-light">
                      <MapPin size={14} />
                    </div>
                    <div>
                      <p className="text-xs text-gray-500">Lokasi</p>
                      <p className="text-sm font-medium line-clamp-1">{event.location}</p>
                    </div>
                  </div>
                </div>

                <div className="mt-auto pt-4 border-t border-gray-800 flex items-center justify-between">
                  <div>
                    <p className="text-xs text-gray-500 mb-0.5">Harga Tiket</p>
                    <p className="text-lg font-bold text-white">
                      {event.price === 0 ? "GRATIS" : `Rp ${event.price.toLocaleString("id-ID")}`}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleRegisterEvent(index)}
                    disabled={event.status === "Selesai" || event.sold >= event.quota}
                    className={`px-6 py-2.5 rounded-lg font-medium transition-colors text-sm ${
                      event.status === "Selesai" || event.sold >= event.quota
                        ? "bg-gray-800 text-gray-500 cursor-not-allowed"
                        : "bg-viking-blue hover:bg-viking-blue-light text-white shadow-lg shadow-viking-blue/20"
                    }`}
                  >
                    {event.price === 0 ? "Daftar" : "Beli Tiket"}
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
          <h2 className="text-2xl font-bold text-white">Manajemen Tiket & Event</h2>
          <p className="text-gray-400 text-sm">Kelola jadwal event, penjualan tiket nobar, dan pendaftaran kopdar.</p>
        </div>
        <button onClick={handleAddEvent} className="bg-viking-blue hover:bg-viking-blue-light text-white px-4 py-2 rounded-lg font-medium transition-colors flex items-center gap-2 shadow-lg shadow-viking-blue/20">
          <Plus size={18} />
          Buat Event Baru
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="glass p-6 rounded-xl border border-gray-800">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-lg bg-viking-blue/20 flex items-center justify-center text-viking-blue-light">
              <Calendar size={24} />
            </div>
            <div>
              <p className="text-gray-400 text-sm font-medium">Event Aktif</p>
              <p className="text-2xl font-bold text-white">{events.filter((event) => event.status === "Aktif").length}</p>
            </div>
          </div>
        </div>
        <div className="glass p-6 rounded-xl border border-gray-800">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-lg bg-green-500/20 flex items-center justify-center text-green-400">
              <Ticket size={24} />
            </div>
            <div>
              <p className="text-gray-400 text-sm font-medium">Total Tiket Terjual</p>
              <p className="text-2xl font-bold text-white">{events.reduce((sum, event) => sum + event.sold, 0)}</p>
            </div>
          </div>
        </div>
        <div className="glass p-6 rounded-xl border border-gray-800">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-lg bg-purple-500/20 flex items-center justify-center text-purple-400">
              <Users size={24} />
            </div>
            <div>
              <p className="text-gray-400 text-sm font-medium">Pendaftar Menunggu</p>
              <p className="text-2xl font-bold text-white">{events.filter((event) => event.status === "Aktif" && event.sold < event.quota).length * 20}</p>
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
              placeholder="Cari event..."
              className="w-full bg-gray-800 border border-gray-700 text-white rounded-lg pl-10 pr-4 py-2 focus:outline-none focus:border-viking-blue focus:ring-1 focus:ring-viking-blue transition-colors"
            />
          </div>
          <div className="flex items-center gap-3 w-full sm:w-auto">
            <button className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-4 py-2 bg-gray-800 hover:bg-gray-700 border border-gray-700 text-white rounded-lg transition-colors text-sm font-medium">
              <Filter size={16} /> Filter Tipe
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="text-xs text-gray-400 uppercase bg-gray-900/80">
              <tr>
                <th className="px-6 py-4">Informasi Event</th>
                <th className="px-6 py-4">Waktu & Lokasi</th>
                <th className="px-6 py-4">Penjualan Tiket</th>
                <th className="px-6 py-4">Harga</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-800">
              {events.map((event, index) => (
                <tr key={event.id} className="hover:bg-gray-800/50 transition-colors">
                  <td className="px-6 py-4">
                    <p className="font-bold text-white mb-1 line-clamp-1">{event.title}</p>
                    <span className={`inline-block text-xs font-bold px-2 py-0.5 rounded border ${
                      event.type === "Nobar" ? "bg-blue-900/30 text-blue-400 border-blue-800" :
                      event.type === "Kopdar" ? "bg-green-900/30 text-green-400 border-green-800" :
                      "bg-orange-900/30 text-orange-400 border-orange-800"
                    }`}>
                      {event.type}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex flex-col gap-1 text-gray-300">
                      <div className="flex items-center gap-1.5">
                        <Calendar size={12} className="text-gray-500" />
                        <span>{event.date} • {event.time}</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <MapPin size={12} className="text-gray-500" />
                        <span className="line-clamp-1">{event.location}</span>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="w-full max-w-[120px]">
                      <div className="flex justify-between text-xs mb-1">
                        <span className="text-white font-medium">{event.sold}</span>
                        <span className="text-gray-500">/ {event.quota}</span>
                      </div>
                      <div className="w-full bg-gray-800 rounded-full h-1.5">
                        <div
                          className={`h-1.5 rounded-full ${event.sold >= event.quota ? 'bg-red-500' : 'bg-viking-blue'}`}
                          style={{ width: `${(event.sold / event.quota) * 100}%` }}
                        ></div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-gray-300">{event.price === 0 ? "Gratis" : `Rp ${event.price.toLocaleString("id-ID")}`}</td>
                  <td className="px-6 py-4">
                    {event.status === "Aktif" ? (
                      <span className="inline-flex items-center gap-1 text-green-400 text-xs font-medium">
                        <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
                        Aktif
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 text-gray-500 text-xs font-medium">
                        <CheckCircle2 size={12} />
                        Selesai
                      </span>
                    )}
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <button className="text-gray-400 hover:text-white p-1 rounded transition-colors" title="Edit">
                        <Edit size={16} />
                      </button>
                      <button onClick={() => handleDeleteEvent(index)} className="text-gray-400 hover:text-red-500 p-1 rounded transition-colors" title="Hapus">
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
