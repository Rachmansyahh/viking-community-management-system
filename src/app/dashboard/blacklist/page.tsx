"use client";

import { useState } from "react";
import { ShieldAlert, Search, Filter, AlertTriangle, UserX, CheckCircle, MoreVertical } from "lucide-react";

type BlacklistRecord = {
  id: string;
  name: string;
  korwil: string;
  reason: string;
  date: string;
  level: "Tinggi" | "Sedang" | "Rendah";
  status: string;
};

const initialBlacklistedMembers: BlacklistRecord[] = [
  { id: "VPC-2025-SUK-0012", name: "Fajar Nugraha", korwil: "Sukabumi", reason: "Keributan di Stadion", date: "14 Jan 2026", level: "Tinggi", status: "Permanen" },
  { id: "VPC-2026-CIM-0274", name: "Deni Setiawan", korwil: "Cimahi", reason: "Penipuan Tiket", date: "02 Mar 2026", level: "Tinggi", status: "Permanen" },
  { id: "VPC-2024-BDG-1102", name: "Rizky Firmansyah", korwil: "Bandung Timur", reason: "Pelanggaran Etika Kopdar", date: "15 Apr 2026", level: "Sedang", status: "Sementara (6 Bulan)" },
  { id: "VPC-2026-GAR-0054", name: "Hendra Lesmana", korwil: "Garut", reason: "Sengketa Iuran Kas", date: "10 Mei 2026", level: "Rendah", status: "Dalam Pantauan" },
];

export default function BlacklistDashboard() {
  const [blacklistedMembers, setBlacklistedMembers] = useState<BlacklistRecord[]>(initialBlacklistedMembers);
  const [search, setSearch] = useState("");

  const filteredMembers = blacklistedMembers.filter((member) =>
    [member.name, member.id, member.korwil, member.reason, member.status].some((value) =>
      value.toLowerCase().includes(search.toLowerCase())
    )
  );

  const handleAddToBlacklist = () => {
    setBlacklistedMembers((current) => [
      {
        id: `VPC-${Math.floor(1000 + Math.random() * 9000)}`,
        name: "Anggota Baru",
        korwil: "Bogor",
        reason: "Pelanggaran Protokol Nobar",
        date: new Date().toLocaleDateString("id-ID", { day: "2-digit", month: "short", year: "numeric" }),
        level: "Sedang",
        status: "Dalam Pantauan",
      },
      ...current,
    ]);
  };

  const handleRestore = (index: number) => {
    setBlacklistedMembers((current) =>
      current.filter((_, idx) => idx !== index)
    );
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
        <div>
          <h2 className="text-2xl font-bold text-white flex items-center gap-2">
            <ShieldAlert className="text-red-500" /> Blacklist & Monitor
          </h2>
          <p className="text-gray-400 text-sm">Sistem peringatan dini dan manajemen anggota bermasalah.</p>
        </div>
        <button onClick={handleAddToBlacklist} className="bg-red-600 hover:bg-red-500 text-white px-4 py-2 rounded-lg font-medium transition-colors flex items-center gap-2 shadow-lg shadow-red-600/20">
          <UserX size={18} />
          Tambah ke Blacklist
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="glass p-6 rounded-xl border border-red-900/50 bg-red-900/10">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-lg bg-red-500/20 flex items-center justify-center text-red-500">
              <ShieldAlert size={24} />
            </div>
            <div>
              <p className="text-gray-400 text-sm font-medium">Total Blacklist Permanen</p>
              <p className="text-2xl font-bold text-white">{blacklistedMembers.filter((member) => member.status.includes("Permanen")).length}</p>
            </div>
          </div>
        </div>
        <div className="glass p-6 rounded-xl border border-orange-900/50 bg-orange-900/10">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-lg bg-orange-500/20 flex items-center justify-center text-orange-500">
              <AlertTriangle size={24} />
            </div>
            <div>
              <p className="text-gray-400 text-sm font-medium">Sanksi Sementara</p>
              <p className="text-2xl font-bold text-white">{blacklistedMembers.filter((member) => member.status.includes("Sementara")).length}</p>
            </div>
          </div>
        </div>
        <div className="glass p-6 rounded-xl border border-gray-800">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-lg bg-viking-blue/20 flex items-center justify-center text-viking-blue-light">
              <CheckCircle size={24} />
            </div>
            <div>
              <p className="text-gray-400 text-sm font-medium">Pemulihan Status (Bulan Ini)</p>
              <p className="text-2xl font-bold text-white">{blacklistedMembers.filter((member) => member.status.includes("Pantauan")).length}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="glass rounded-xl border border-gray-800 overflow-hidden">
        <div className="p-4 border-b border-gray-800 flex flex-col sm:flex-row gap-4 justify-between items-center bg-gray-900/50">
          <div className="relative w-full sm:w-96">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              type="text"
              placeholder="Cari nama atau alasan..."
              className="w-full bg-gray-800 border border-gray-700 text-white rounded-lg pl-10 pr-4 py-2 focus:outline-none focus:border-red-500 focus:ring-1 focus:ring-red-500 transition-colors"
            />
          </div>
          <div className="flex items-center gap-3 w-full sm:w-auto">
            <button className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-4 py-2 bg-gray-800 hover:bg-gray-700 border border-gray-700 text-white rounded-lg transition-colors text-sm font-medium">
              <Filter size={16} /> Tingkat Pelanggaran
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="text-xs text-gray-400 uppercase bg-gray-900/80">
              <tr>
                <th className="px-6 py-4">Nama & ID</th>
                <th className="px-6 py-4">Alasan Pelanggaran</th>
                <th className="px-6 py-4">Tingkat</th>
                <th className="px-6 py-4">Status & Tanggal</th>
                <th className="px-6 py-4 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-800">
              {filteredMembers.map((member, index) => (
                <tr key={member.id} className="hover:bg-gray-800/50 transition-colors">
                  <td className="px-6 py-4">
                    <p className="font-bold text-white">{member.name}</p>
                    <p className="text-xs text-gray-500">{member.id} • {member.korwil}</p>
                  </td>
                  <td className="px-6 py-4 text-gray-300 max-w-xs truncate" title={member.reason}>
                    {member.reason}
                  </td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded text-xs font-medium border ${
                      member.level === 'Tinggi' ? 'bg-red-900/30 text-red-400 border-red-800' :
                      member.level === 'Sedang' ? 'bg-orange-900/30 text-orange-400 border-orange-800' :
                      'bg-yellow-900/30 text-yellow-400 border-yellow-800'
                    }`}>
                      {member.level}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <p className="font-medium text-white">{member.status}</p>
                    <p className="text-xs text-gray-500">Sejak: {member.date}</p>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button onClick={() => handleRestore(index)} className="text-gray-400 hover:text-white p-2 rounded transition-colors bg-gray-900/50">
                      <MoreVertical size={18} />
                    </button>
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
