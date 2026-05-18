"use client";

import { useState, useEffect } from "react";
import { Save, User, Lock, Bell, Shield, Smartphone } from "lucide-react";
import { getCurrentUser, setCurrentUser } from "@/lib/auth";

export default function SettingsDashboard() {
  const [initials, setInitials] = useState("SA");
  const [name, setName] = useState("");
  const [roleName, setRoleName] = useState("Super Admin");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState<string | null>(null);

  useEffect(() => {
    const currentUser = getCurrentUser();
    if (!currentUser) return;

    setName(currentUser.name);
    setEmail(currentUser.email);
    setInitials(currentUser.name.split(" ").map((part) => part[0]).join(""
      ).slice(0, 2).toUpperCase());
    setRoleName(currentUser.role === "member" ? "Member" : currentUser.role === "korwil" ? "Admin Korwil" : "Super Admin");
  }, []);

  const handleSave = () => {
    const currentUser = getCurrentUser();
    if (!currentUser) return;

    const updatedUser = { ...currentUser, name, email };
    setCurrentUser(updatedUser);
    setMessage("Perubahan profil berhasil disimpan.");
  };

  return (
    <div className="space-y-6 max-w-5xl">
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-white mb-2">Pengaturan Sistem</h2>
        <p className="text-gray-400 text-sm">Kelola profil admin, preferensi notifikasi, dan keamanan akun Anda.</p>
      </div>

      {message ? (
        <div className="rounded-xl p-4 bg-green-500/10 border border-green-500 text-green-200">{message}</div>
      ) : null}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-1 space-y-2">
          <button className="w-full flex items-center gap-3 px-4 py-3 bg-viking-blue/10 text-viking-blue-light border-l-4 border-viking-blue text-left font-medium">
            <User size={18} /> Profil Akun
          </button>
          <button className="w-full flex items-center gap-3 px-4 py-3 text-gray-400 hover:bg-gray-800 hover:text-white border-l-4 border-transparent hover:border-gray-600 text-left transition-colors">
            <Lock size={18} /> Kata Sandi
          </button>
          <button className="w-full flex items-center gap-3 px-4 py-3 text-gray-400 hover:bg-gray-800 hover:text-white border-l-4 border-transparent hover:border-gray-600 text-left transition-colors">
            <Bell size={18} /> Notifikasi
          </button>
          <button className="w-full flex items-center gap-3 px-4 py-3 text-gray-400 hover:bg-gray-800 hover:text-white border-l-4 border-transparent hover:border-gray-600 text-left transition-colors">
            <Shield size={18} /> Keamanan Sistem
          </button>
          <button className="w-full flex items-center gap-3 px-4 py-3 text-gray-400 hover:bg-gray-800 hover:text-white border-l-4 border-transparent hover:border-gray-600 text-left transition-colors">
            <Smartphone size={18} /> Sesi Perangkat
          </button>
        </div>

        <div className="lg:col-span-2 space-y-6">
          <div className="glass rounded-xl border border-gray-800 p-6 sm:p-8">
            <h3 className="text-lg font-bold text-white mb-6 border-b border-gray-800 pb-4">Informasi Profil</h3>

            <form className="space-y-6">
              <div className="flex flex-col sm:flex-row gap-6 items-start sm:items-center">
                <div className="w-24 h-24 rounded-full bg-viking-blue-dark flex items-center justify-center text-3xl font-bold text-white border-4 border-gray-800 uppercase">
                  {initials}
                </div>
                <div>
                  <button type="button" className="bg-gray-800 hover:bg-gray-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors border border-gray-700">
                    Ubah Foto Profil
                  </button>
                  <p className="text-xs text-gray-500 mt-2">Format yang diizinkan: JPG, PNG, atau GIF. Maks 2MB.</p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4">
                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-2">Nama Lengkap</label>
                  <input
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    type="text"
                    className="w-full bg-gray-900 border border-gray-700 text-white rounded-lg px-4 py-2.5 focus:outline-none focus:border-viking-blue focus:ring-1 focus:ring-viking-blue transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-2">Peran (Role)</label>
                  <input
                    value={roleName}
                    disabled
                    className="w-full bg-gray-800/50 border border-gray-700 text-gray-500 rounded-lg px-4 py-2.5 cursor-not-allowed"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-sm font-medium text-gray-400 mb-2">Email</label>
                  <input
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    type="email"
                    className="w-full bg-gray-900 border border-gray-700 text-white rounded-lg px-4 py-2.5 focus:outline-none focus:border-viking-blue focus:ring-1 focus:ring-viking-blue transition-colors"
                  />
                </div>
              </div>

              <div className="pt-6 border-t border-gray-800 flex justify-end">
                <button type="button" onClick={handleSave} className="bg-viking-blue hover:bg-viking-blue-light text-white px-6 py-2.5 rounded-lg font-medium transition-colors flex items-center gap-2 shadow-lg shadow-viking-blue/20">
                  <Save size={18} />
                  Simpan Perubahan
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
