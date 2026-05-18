"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { LayoutDashboard, Users, ShoppingCart, Ticket, Settings, LogOut, Bell, ShieldAlert } from "lucide-react";
import { getCurrentUser, logout as authLogout } from "@/lib/auth";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const [role, setRole] = useState<"superadmin" | "korwil" | "member">("superadmin");
  const [userName, setUserName] = useState("");
  const [userKorwil, setUserKorwil] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const currentUser = getCurrentUser();
    if (!currentUser) {
      router.push("/login");
      return;
    }

    setRole(currentUser.role);
    setUserName(currentUser.name);
    setUserKorwil(currentUser.korwil || "");
    setLoading(false);
  }, [router]);

  useEffect(() => {
    const currentUser = getCurrentUser();
    if (!currentUser) return;

    const isMemberAllowedRoute = ["/dashboard/member", "/dashboard/merchandise", "/dashboard/tickets"].some(
      (route) => pathname === route
    );

    if (currentUser.role === "member" && pathname.startsWith("/dashboard") && !isMemberAllowedRoute) {
      router.push("/dashboard/member");
      return;
    }

    if (currentUser.role !== "member" && pathname === "/dashboard/member") {
      router.push("/dashboard");
      return;
    }
  }, [pathname, router]);

  const isActive = (path: string) => {
    if (path === "/dashboard") {
      return pathname === "/dashboard" || pathname === "/dashboard/" || pathname === "/dashboard/member";
    }
    return pathname.startsWith(path);
  };

  const handleLogout = () => {
    authLogout();
    router.push("/login");
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-viking-black flex items-center justify-center text-white">
        Memuat dashboard...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-viking-black flex flex-col md:flex-row">
      <aside className="w-full md:w-64 bg-gray-900 border-r border-gray-800 flex-shrink-0">
        <div className="p-6">
          <div className="flex items-center gap-2 mb-8">
            <div className="w-8 h-8 relative rounded-full bg-viking-blue flex items-center justify-center">
              <Image src="/viking-logo.png" alt="Viking Logo" fill className="object-contain p-1" />
            </div>
            <div>
              <p className="text-white font-bold tracking-wider">CMS DASHBOARD</p>
              <p className="text-xs text-gray-400">Halo, {userName}</p>
            </div>
          </div>

          <nav className="space-y-2">
            <Link href={role === "member" ? "/dashboard/member" : "/dashboard"} className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${isActive(role === "member" ? "/dashboard/member" : "/dashboard") ? "bg-viking-blue text-white" : "text-gray-400 hover:bg-gray-800 hover:text-white"}`}>
              <LayoutDashboard size={20} />
              <span className="font-medium">Dashboard</span>
            </Link>
            {role !== "member" && (
              <Link href="/dashboard/members" className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${isActive("/dashboard/members") ? "bg-viking-blue text-white" : "text-gray-400 hover:bg-gray-800 hover:text-white"}`}>
                <Users size={20} />
                <span className="font-medium">Data Anggota</span>
              </Link>
            )}
            <Link href="/dashboard/merchandise" className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${isActive("/dashboard/merchandise") ? "bg-viking-blue text-white" : "text-gray-400 hover:bg-gray-800 hover:text-white"}`}>
              <ShoppingCart size={20} />
              <span className="font-medium">Merchandise</span>
            </Link>
            <Link href="/dashboard/tickets" className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${isActive("/dashboard/tickets") ? "bg-viking-blue text-white" : "text-gray-400 hover:bg-gray-800 hover:text-white"}`}>
              <Ticket size={20} />
              <span className="font-medium">Tiket & Event</span>
            </Link>
            {role !== "member" && (
              <Link href="/dashboard/blacklist" className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors mt-8 ${isActive("/dashboard/blacklist") ? "bg-red-600 text-white" : "text-red-400 hover:bg-gray-800"}`}>
                <ShieldAlert size={20} />
                <span className="font-medium">Blacklist & Monitor</span>
              </Link>
            )}
          </nav>
        </div>

        <div className="p-6 border-t border-gray-800 mt-auto">
          <Link href="/dashboard/settings" className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${isActive("/dashboard/settings") ? "bg-viking-blue text-white" : "text-gray-400 hover:bg-gray-800 hover:text-white"}`}>
            <Settings size={20} />
            <span className="font-medium">Pengaturan</span>
          </Link>
          <button onClick={handleLogout} className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-gray-400 hover:bg-gray-800 hover:text-white transition-colors mt-2">
            <LogOut size={20} />
            <span className="font-medium">Keluar</span>
          </button>
        </div>
      </aside>

      <main className="flex-1 flex flex-col min-h-0 overflow-hidden">
        <header className="h-16 border-b border-gray-800 bg-gray-900/50 flex items-center justify-between px-8">
          <div>
            <h1 className="text-xl font-bold text-white">Overview</h1>
            <p className="text-sm text-gray-400">Peran: {role === "superadmin" ? "Super Admin" : role === "korwil" ? "Admin Korwil" : "Member"}</p>
          </div>
          <div className="flex items-center gap-4">
            <button className="text-gray-400 hover:text-white relative">
              <Bell size={20} />
              <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-gray-900"></span>
            </button>
            <div className="flex items-center gap-3 border-l border-gray-800 pl-4">
              <div className="w-8 h-8 rounded-full bg-viking-blue-dark flex items-center justify-center text-white font-bold text-sm uppercase">
                {role === "superadmin" ? "SA" : role === "korwil" ? "AK" : "MB"}
              </div>
              <div className="hidden md:block">
                <p className="text-sm font-medium text-white capitalize">{userName}</p>
                <p className="text-xs text-gray-400">
                  {role === "superadmin"
                    ? "Pusat"
                    : role === "korwil"
                    ? `Korwil ${userKorwil}`
                    : "Member Resmi"}
                </p>
              </div>
            </div>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto p-8">
          {children}
        </div>
      </main>
    </div>
  );
}
