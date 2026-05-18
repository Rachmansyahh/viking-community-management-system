"use client";

import { useState, useEffect } from "react";
import { Save, User, Lock, Bell, Shield, Smartphone } from "lucide-react";

export default function SettingsDashboard() {
  const [role, setRole] = useState("superadmin");

  useEffect(() => {
    const savedRole = localStorage.getItem("userRole");
    if (savedRole) {
      setRole(savedRole);
    }
  }, []);

  const getProfileData = () => {
    switch (role) {
      case "member":
        return { initials: "MB", name: "Member Biasa", roleName: "Member", email: "member@viking.com" };
      case "korwil":
        return { initials: "AK", name: "Admin Korwil", roleName: "Admin Korwil", email: "korwil@viking.com" };
      default:
        return { initials: "SA", name: "Super Admin Pusat", roleName: "Super Admin", email: "superadmin@viking.com" };
    }
  };

  const profile = getProfileData();
  return (
    <div className="space-y-6 max-w-5xl">
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-white mb-2">Pengaturan Sistem</h2>
        <p className="text-gray-400 text-sm">Kelola profil admin, preferensi notifikasi, dan keamanan akun Anda.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Settings Navigation Sidebar */}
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

        {/* Settings Content Area */}
        <div className="lg:col-span-2 space-y-6">
          <div className="glass rounded-xl border border-gray-800 p-6 sm:p-8">
            <h3 className="text-lg font-bold text-white mb-6 border-b border-gray-800 pb-4">Informasi Profil</h3>
            
            <form className="space-y-6">
              <div className="flex flex-col sm:flex-row gap-6 items-start sm:items-center">
                <div className="w-24 h-24 rounded-full bg-viking-blue-dark flex items-center justify-center text-3xl font-bold text-white border-4 border-gray-800 uppercase">
                  {profile.initials}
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
                    type="text" 
                    key={profile.name}
                    defaultValue={profile.name}
                    className="w-full bg-gray-900 border border-gray-700 text-white rounded-lg px-4 py-2.5 focus:outline-none focus:border-viking-blue focus:ring-1 focus:ring-viking-blue transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-2">Peran (Role)</label>
                  <input 
                    type="text" 
                    key={profile.roleName}
                    defaultValue={profile.roleName}
                    disabled
                    className="w-full bg-gray-800/50 border border-gray-700 text-gray-500 rounded-lg px-4 py-2.5 cursor-not-allowed"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-sm font-medium text-gray-400 mb-2">Email</label>
                  <input 
                    type="email" 
                    key={profile.email}
                    defaultValue={profile.email}
                    className="w-full bg-gray-900 border border-gray-700 text-white rounded-lg px-4 py-2.5 focus:outline-none focus:border-viking-blue focus:ring-1 focus:ring-viking-blue transition-colors"
                  />
                </div>
              </div>

              <div className="pt-6 border-t border-gray-800 flex justify-end">
                <button type="button" className="bg-viking-blue hover:bg-viking-blue-light text-white px-6 py-2.5 rounded-lg font-medium transition-colors flex items-center gap-2 shadow-lg shadow-viking-blue/20">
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
