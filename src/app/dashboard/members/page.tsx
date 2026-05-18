"use client";

import { useEffect, useState } from "react";
import { Users, Search, Filter, ShieldCheck, UserX, UserCheck, MoreVertical, ShieldAlert } from "lucide-react";
import { getCurrentUser, getUsers, saveUsers } from "@/lib/auth";

type Member = {
  id: string;
  name: string;
  korwil: string;
  joinDate: string;
  status: "Aktif" | "Menunggu" | "Blacklist";
};

export default function MembersDashboard() {
  const [members, setMembers] = useState<Member[]>([]);
  const [search, setSearch] = useState("");

  const normalizeMemberStatus = (status: string): Member["status"] => {
    if (status === "approved") return "Aktif";
    if (status === "blacklist") return "Blacklist";
    return "Menunggu";
  };

  useEffect(() => {
    const currentUser = getCurrentUser();
    const users = getUsers();
    const memberUsers = users
      .filter((user) => {
        if (user.role !== "member") return false;
        if (!currentUser) return false;
        if (currentUser.role === "superadmin") return true;
        return user.korwil === currentUser.korwil;
      })
      .map((user) => ({
        id: user.id,
        name: user.name,
        korwil: user.korwil,
        joinDate: user.registeredAt,
        status: normalizeMemberStatus(user.status),
      }));

    setMembers(memberUsers);
  }, []);

  const persistMembers = (updatedMembers: Member[]) => {
    const users = getUsers();
    const updatedUsers = users.map((user) => {
      if (user.role !== "member") return user;
      const updated = updatedMembers.find((member) => member.id === user.id);
      if (!updated) return user;

      const status: "approved" | "pending" | "blacklist" =
        updated.status === "Aktif"
          ? "approved"
          : updated.status === "Blacklist"
          ? "blacklist"
          : "pending";
      return { ...user, status };
    });
    saveUsers(updatedUsers);
  };

  const filteredMembers = members.filter((member) =>
    [member.name, member.id, member.korwil, member.status]
      .some((value) => value.toLowerCase().includes(search.toLowerCase()))
  );

  const handleVerifyAll = () => {
    const nextMembers: Member[] = members.map((member) =>
      member.status === "Menunggu" ? { ...member, status: "Aktif" } : member
    );
    setMembers(nextMembers);
    persistMembers(nextMembers);
  };

  const handleToggleStatus = (index: number) => {
    const nextMembers: Member[] = members.map((member, idx) => {
      if (idx !== index) return member;
      if (member.status === "Menunggu") return { ...member, status: "Aktif" };
      if (member.status === "Aktif") return { ...member, status: "Blacklist" };
      return { ...member, status: "Aktif" };
    });
    setMembers(nextMembers);
    persistMembers(nextMembers);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
        <div>
          <h2 className="text-2xl font-bold text-white">Data Anggota Viking</h2>
          <p className="text-gray-400 text-sm">Kelola seluruh data pendaftaran dan status anggota.</p>
        </div>
        <button onClick={handleVerifyAll} className="bg-viking-blue hover:bg-viking-blue-light text-white px-4 py-2 rounded-lg font-medium transition-colors flex items-center gap-2 shadow-lg shadow-viking-blue/20">
          <UserCheck size={18} />
          Verifikasi Massal
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="glass p-6 rounded-xl border border-gray-800">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-lg bg-viking-blue/20 flex items-center justify-center text-viking-blue-light">
              <Users size={24} />
            </div>
            <div>
              <p className="text-gray-400 text-sm font-medium">Total Anggota</p>
              <p className="text-2xl font-bold text-white">{members.length}</p>
            </div>
          </div>
        </div>
        <div className="glass p-6 rounded-xl border border-gray-800">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-lg bg-green-500/20 flex items-center justify-center text-green-400">
              <ShieldCheck size={24} />
            </div>
            <div>
              <p className="text-gray-400 text-sm font-medium">Anggota Aktif</p>
              <p className="text-2xl font-bold text-white">{members.filter((member) => member.status === "Aktif").length}</p>
            </div>
          </div>
        </div>
        <div className="glass p-6 rounded-xl border border-yellow-900/50 bg-yellow-900/10">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-lg bg-yellow-500/20 flex items-center justify-center text-yellow-500">
              <UserX size={24} />
            </div>
            <div>
              <p className="text-gray-400 text-sm font-medium">Menunggu Verifikasi</p>
              <p className="text-2xl font-bold text-white">{members.filter((member) => member.status === "Menunggu").length}</p>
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
              placeholder="Cari nama, NIK, atau ID Anggota..."
              className="w-full bg-gray-800 border border-gray-700 text-white rounded-lg pl-10 pr-4 py-2 focus:outline-none focus:border-viking-blue focus:ring-1 focus:ring-viking-blue transition-colors"
            />
          </div>
          <div className="flex items-center gap-3 w-full sm:w-auto">
            <button className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-4 py-2 bg-gray-800 hover:bg-gray-700 border border-gray-700 text-white rounded-lg transition-colors text-sm font-medium">
              <Filter size={16} /> Filter Korwil
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="text-xs text-gray-400 uppercase bg-gray-900/80">
              <tr>
                <th className="px-6 py-4">Nama & ID</th>
                <th className="px-6 py-4">Korwil</th>
                <th className="px-6 py-4">Tanggal Daftar</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-800">
              {filteredMembers.map((member, index) => (
                <tr key={member.id} className="hover:bg-gray-800/50 transition-colors">
                  <td className="px-6 py-4">
                    <p className="font-bold text-white">{member.name}</p>
                    <p className="text-xs text-gray-500">{member.id}</p>
                  </td>
                  <td className="px-6 py-4 text-gray-300">{member.korwil}</td>
                  <td className="px-6 py-4 text-gray-400">{member.joinDate}</td>
                  <td className="px-6 py-4">
                    {member.status === "Aktif" && (
                      <span className="inline-flex items-center gap-1 bg-green-500/10 text-green-400 border border-green-500/20 px-2.5 py-1 rounded text-xs font-medium">
                        <ShieldCheck size={12} /> Aktif
                      </span>
                    )}
                    {member.status === "Menunggu" && (
                      <span className="inline-flex items-center gap-1 bg-yellow-500/10 text-yellow-500 border border-yellow-500/20 px-2.5 py-1 rounded text-xs font-medium">
                        Menunggu
                      </span>
                    )}
                    {member.status === "Blacklist" && (
                      <span className="inline-flex items-center gap-1 bg-red-500/10 text-red-400 border border-red-500/20 px-2.5 py-1 rounded text-xs font-medium">
                        <ShieldAlert size={12} /> Blacklist
                      </span>
                    )}
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button onClick={() => handleToggleStatus(index)} className="text-gray-400 hover:text-white p-2 rounded transition-colors bg-gray-900/50">
                      <MoreVertical size={18} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="p-4 border-t border-gray-800 flex items-center justify-between text-sm text-gray-400 bg-gray-900/30">
          <p>Menampilkan {filteredMembers.length} dari {members.length} anggota</p>
          <div className="flex gap-1">
            <button className="px-3 py-1 rounded border border-gray-700 bg-gray-800 hover:bg-gray-700 text-white disabled:opacity-50" disabled>Prev</button>
            <button className="px-3 py-1 rounded border border-viking-blue bg-viking-blue text-white">1</button>
            <button className="px-3 py-1 rounded border border-gray-700 bg-gray-800 hover:bg-gray-700 text-white">Next</button>
          </div>
        </div>
      </div>
    </div>
  );
}
