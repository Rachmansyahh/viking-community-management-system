"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Lock, Mail } from "lucide-react";
import { useRouter } from "next/navigation";

export default function Login() {
  const router = useRouter();
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const emailStr = identifier.toLowerCase();
    
    if (emailStr.includes("superadmin")) {
      localStorage.setItem("userRole", "superadmin");
      router.push("/dashboard");
    } else if (emailStr.includes("korwil")) {
      localStorage.setItem("userRole", "korwil");
      router.push("/dashboard"); 
    } else {
      localStorage.setItem("userRole", "member");
      router.push("/dashboard/member");
    }
  };

  return (
    <div className="min-h-screen bg-viking-black py-12 px-4 sm:px-6 lg:px-8 flex items-center justify-center">
      <div className="max-w-md w-full space-y-8 glass p-8 sm:p-12 rounded-2xl border border-gray-800">
        <div>
          <div className="w-16 h-16 relative rounded-full bg-viking-blue mx-auto flex items-center justify-center shadow-lg shadow-viking-blue/40">
            <Image src="/viking-logo.png" alt="Viking Logo" fill className="object-contain p-2" />
          </div>
          <h2 className="mt-6 text-center text-3xl font-extrabold text-white">
            Login ke Akun Viking
          </h2>
          <p className="mt-2 text-center text-sm text-gray-400">
            Akses dashboard member, KTA digital, dan benefit lainnya
          </p>
        </div>

        {/* Demo Accounts Helper */}
        <div className="bg-viking-blue/10 border border-viking-blue/30 p-4 rounded-lg text-sm text-gray-300">
          <p className="font-bold text-viking-blue-light mb-2">Akun Testing (Pilih salah satu):</p>
          <ul className="space-y-1 list-disc pl-4">
            <li><span className="text-white font-medium">Super Admin:</span> superadmin@viking.com</li>
            <li><span className="text-white font-medium">Admin Korwil:</span> korwil@viking.com</li>
            <li><span className="text-white font-medium">Member:</span> member@viking.com</li>
            <li><span className="text-white font-medium">Guest:</span> (Tidak perlu login, akses menu langsung)</li>
          </ul>
          <p className="mt-2 text-xs text-gray-400 italic">*Password bebas diisi apa saja.</p>
        </div>
        
        <form className="mt-8 space-y-6" onSubmit={handleLogin}>
          <div className="space-y-4">
            {/* Email / NIK */}
            <div>
              <label htmlFor="identifier" className="block text-sm font-medium text-gray-300">Email atau NIK</label>
              <div className="mt-1 relative rounded-md shadow-sm">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Mail className="h-5 w-5 text-gray-500" />
                </div>
                <input 
                  type="text" 
                  name="identifier" 
                  id="identifier" 
                  value={identifier}
                  onChange={(e) => setIdentifier(e.target.value)}
                  className="bg-gray-800 border border-gray-700 text-white rounded-lg focus:ring-viking-blue focus:border-viking-blue block w-full pl-10 p-2.5 transition-colors" 
                  placeholder="Email atau NIK terdaftar" 
                  required 
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label htmlFor="password" className="block text-sm font-medium text-gray-300">Password</label>
              <div className="mt-1 relative rounded-md shadow-sm">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Lock className="h-5 w-5 text-gray-500" />
                </div>
                <input 
                  type="password" 
                  name="password" 
                  id="password" 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="bg-gray-800 border border-gray-700 text-white rounded-lg focus:ring-viking-blue focus:border-viking-blue block w-full pl-10 p-2.5 transition-colors" 
                  placeholder="••••••••" 
                  required 
                />
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <input id="remember-me" name="remember-me" type="checkbox" className="h-4 w-4 text-viking-blue focus:ring-viking-blue border-gray-600 rounded bg-gray-800" />
              <label htmlFor="remember-me" className="ml-2 block text-sm text-gray-300">
                Ingat saya
              </label>
            </div>

            <div className="text-sm">
              <a href="#" className="font-medium text-viking-blue-light hover:text-white transition-colors">
                Lupa password?
              </a>
            </div>
          </div>

          <div>
            <button
              type="submit"
              className="group relative w-full flex justify-center py-3 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-viking-blue hover:bg-viking-blue-light focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-viking-blue shadow-lg transition-colors"
            >
              Masuk
            </button>
          </div>
        </form>
        
        <div className="text-center mt-4">
          <p className="text-sm text-gray-400">
            Belum menjadi anggota?{" "}
            <Link href="/register" className="font-medium text-viking-blue-light hover:text-white transition-colors">
              Daftar sekarang
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
