import Link from "next/link";
import { ArrowLeft, Users, History, Shield, Globe } from "lucide-react";

export const metadata = {
  title: "Tentang Viking | Viking Community Management System",
  description: "Pelajari lebih lanjut tentang sejarah, visi, dan misi Viking Persib Club.",
};

export default function TentangPage() {
  return (
    <div className="min-h-screen bg-[#0b1221] pt-12 pb-12 px-4 sm:px-6 lg:px-8">
      {/* Container */}
      <div className="max-w-7xl mx-auto">
        
        {/* Header/Hero */}
        <div className="text-center mb-16 relative">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-64 h-64 bg-viking-blue/20 rounded-full blur-[100px] pointer-events-none"></div>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight mb-4 relative z-10 pt-16">
            Sejarah & Perjalanan <span className="text-viking-blue-light">Viking Persib Club</span>
          </h1>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto relative z-10">
            Dari tribun untuk kebanggaan. Menyatukan dukungan dan cinta untuk Persib Bandung sejak 1993.
          </p>
        </div>

        {/* Sejarah Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-24">
          <div className="relative group">
            <div className="absolute -inset-1 bg-gradient-to-r from-viking-blue to-viking-blue-dark rounded-2xl blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
            <div className="relative glass p-8 rounded-2xl border border-gray-800">
              <div className="w-16 h-16 bg-viking-blue/20 rounded-2xl flex items-center justify-center mb-6 text-viking-blue-light">
                <History size={32} />
              </div>
              <h2 className="text-3xl font-bold text-white mb-4">Lahirnya Viking</h2>
              <p className="text-gray-300 leading-relaxed mb-4">
                Viking Persib Club didirikan pada 17 Juli 1993 di Jalan Kancra No. 34, Kota Bandung. Didirikan oleh sekumpulan pemuda yang memiliki semangat dan cinta yang sama terhadap tim kebanggaan Jawa Barat, Persib Bandung.
              </p>
              <p className="text-gray-300 leading-relaxed">
                Nama "Viking" dipilih melambangkan keberanian, semangat pantang menyerah, dan jiwa penjelajah yang selalu mendampingi dan mendukung Persib di mana pun mereka bertanding, baik di laga kandang maupun tandang.
              </p>
            </div>
          </div>

          <div className="flex flex-col gap-6">
            <div className="glass p-6 rounded-xl border border-gray-800 flex gap-6 items-start hover:border-viking-blue transition-colors">
              <div className="bg-gray-800 p-3 rounded-lg text-viking-blue-light">
                <Users size={24} />
              </div>
              <div>
                <h3 className="text-xl font-bold text-white mb-2">Komunitas Terbesar</h3>
                <p className="text-gray-400">Berkembang menjadi salah satu kelompok suporter terbesar di Indonesia dengan ratusan ribu anggota terdaftar dan tidak terdaftar yang tersebar di seluruh Nusantara hingga mancanegara.</p>
              </div>
            </div>
            <div className="glass p-6 rounded-xl border border-gray-800 flex gap-6 items-start hover:border-viking-blue transition-colors">
              <div className="bg-gray-800 p-3 rounded-lg text-viking-blue-light">
                <Globe size={24} />
              </div>
              <div>
                <h3 className="text-xl font-bold text-white mb-2">Jaringan Luas</h3>
                <p className="text-gray-400">Memiliki struktur organisasi yang rapi, dengan ratusan Distrik, Korwil (Koordinator Wilayah), dan Subkorwil yang aktif.</p>
              </div>
            </div>
            <div className="glass p-6 rounded-xl border border-gray-800 flex gap-6 items-start hover:border-viking-blue transition-colors">
              <div className="bg-gray-800 p-3 rounded-lg text-viking-blue-light">
                <Shield size={24} />
              </div>
              <div>
                <h3 className="text-xl font-bold text-white mb-2">Loyalitas Tanpa Batas</h3>
                <p className="text-gray-400">Berkomitmen menjaga nama baik Persib Bandung dan menyajikan koreografi serta atraksi kreatif di dalam stadion demi memotivasi para pemain.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Visi Misi */}
        <div className="bg-viking-black rounded-3xl p-8 sm:p-12 border border-gray-800 shadow-2xl relative overflow-hidden mb-12">
          <div className="absolute top-0 right-0 w-64 h-64 bg-viking-blue/10 rounded-full blur-[80px] pointer-events-none"></div>
          
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-white mb-4">Visi & Misi</h2>
            <div className="w-24 h-1 bg-viking-blue mx-auto rounded-full"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="relative z-10">
              <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                <span className="bg-viking-blue/20 p-2 rounded-lg text-viking-blue-light">Visi</span>
              </h3>
              <p className="text-gray-300 leading-relaxed text-lg border-l-4 border-viking-blue pl-4">
                Menjadi pelopor kelompok suporter yang kreatif, inovatif, mandiri, serta cerdas yang selalu menjunjung tinggi nilai-nilai sportivitas, loyalitas, dan perdamaian sepakbola di Indonesia.
              </p>
            </div>
            <div className="relative z-10">
              <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                <span className="bg-viking-blue/20 p-2 rounded-lg text-viking-blue-light">Misi</span>
              </h3>
              <ul className="space-y-4 text-gray-300">
                <li className="flex gap-4 items-start">
                  <div className="w-2 h-2 rounded-full bg-viking-blue mt-2.5 shrink-0 shadow-[0_0_8px_rgba(25,90,192,0.8)]"></div>
                  <span>Memberikan dukungan moril dan materil secara maksimal, kreatif, dan sportif kepada Persib Bandung.</span>
                </li>
                <li className="flex gap-4 items-start">
                  <div className="w-2 h-2 rounded-full bg-viking-blue mt-2.5 shrink-0 shadow-[0_0_8px_rgba(25,90,192,0.8)]"></div>
                  <span>Mempererat tali persaudaraan dan solidaritas antar sesama anggota Viking dan suporter lainnya.</span>
                </li>
                <li className="flex gap-4 items-start">
                  <div className="w-2 h-2 rounded-full bg-viking-blue mt-2.5 shrink-0 shadow-[0_0_8px_rgba(25,90,192,0.8)]"></div>
                  <span>Menyelenggarakan berbagai kegiatan sosial yang bermanfaat bagi lingkungan dan masyarakat luas.</span>
                </li>
                <li className="flex gap-4 items-start">
                  <div className="w-2 h-2 rounded-full bg-viking-blue mt-2.5 shrink-0 shadow-[0_0_8px_rgba(25,90,192,0.8)]"></div>
                  <span>Mengelola administrasi dan organisasi keanggotaan secara profesional, transparan, dan modern melalui teknologi.</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Back Button */}
        <div className="text-center mt-12 pb-12">
          <Link href="/" className="inline-flex items-center gap-2 text-gray-400 hover:text-white transition-colors bg-gray-800/50 hover:bg-gray-800 px-6 py-3 rounded-full border border-gray-700">
            <ArrowLeft size={20} />
            Kembali ke Beranda
          </Link>
        </div>

      </div>
    </div>
  );
}
