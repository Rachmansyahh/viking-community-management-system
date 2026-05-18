import Link from "next/link";
import { ArrowRight, Ticket, ShoppingBag, ShieldCheck, Users } from "lucide-react";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-viking-black pt-32 pb-20 px-4 sm:px-6 lg:px-8 overflow-hidden min-h-[80vh] flex items-center">
        {/* Animated Supporter Background */}
        <div className="absolute inset-0 flex items-center justify-center overflow-hidden pointer-events-none z-0">
          <div className="w-[120%] h-[120%] md:w-[80%] md:h-[80%] bg-[url('/viking-logo.png')] bg-no-repeat bg-center bg-contain opacity-100 animate-supporter drop-shadow-[0_0_100px_rgba(68,108,217,1)]"></div>
        </div>
        {/* Minimal gradient just to blend the bottom edge with the next section */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-viking-black z-0 pointer-events-none"></div>

        <div className="max-w-7xl mx-auto relative z-10 text-center w-full">
          <h1 className="text-4xl sm:text-6xl font-extrabold text-white tracking-tight mb-6">
            Bersatu Bersama <span className="text-viking-blue-light">Bobotoh Viking</span>
          </h1>
          <p className="mt-4 text-xl text-gray-300 max-w-3xl mx-auto mb-10">
            Platform resmi manajemen komunitas Viking Persib Club. Dapatkan KTA resmi, akses tiket prioritas, dan diskon merchandise eksklusif.
          </p>
          <div className="flex justify-center gap-4">
            <Link href="/register" className="bg-viking-blue hover:bg-viking-blue-light text-white font-bold py-3 px-8 rounded-full shadow-lg shadow-viking-blue/30 transition-all flex items-center gap-2">
              Gabung Sekarang <ArrowRight size={20} />
            </Link>
            <Link href="/tentang" className="bg-transparent border border-viking-silver text-white hover:bg-white/10 font-bold py-3 px-8 rounded-full transition-all">
              Pelajari Lebih Lanjut
            </Link>
          </div>
        </div>
      </section>

      {/* Keuntungan Section */}
      <section className="py-20 bg-viking-black px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-white mb-4">Keuntungan Menjadi Anggota</h2>
            <p className="text-gray-400 max-w-2xl mx-auto">Bergabung menjadi member resmi dan nikmati berbagai benefit eksklusif yang hanya tersedia untuk Bobotoh sejati.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="glass p-8 rounded-2xl border border-gray-800 hover:border-viking-blue transition-colors">
              <div className="w-14 h-14 rounded-full bg-viking-blue/20 flex items-center justify-center text-viking-blue-light mb-6">
                <Ticket size={28} />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">Prioritas Tiket</h3>
              <p className="text-gray-400">Dapatkan akses prioritas untuk pembelian tiket pertandingan kandang Persib Bandung sebelum dijual ke publik.</p>
            </div>
            
            <div className="glass p-8 rounded-2xl border border-gray-800 hover:border-viking-blue transition-colors">
              <div className="w-14 h-14 rounded-full bg-viking-blue/20 flex items-center justify-center text-viking-blue-light mb-6">
                <ShoppingBag size={28} />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">Diskon Merchandise</h3>
              <p className="text-gray-400">Nikmati potongan harga khusus untuk setiap pembelian merchandise original Viking Persib Club.</p>
            </div>
            
            <div className="glass p-8 rounded-2xl border border-gray-800 hover:border-viking-blue transition-colors">
              <div className="w-14 h-14 rounded-full bg-viking-blue/20 flex items-center justify-center text-viking-blue-light mb-6">
                <ShieldCheck size={28} />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">KTA Digital Resmi</h3>
              <p className="text-gray-400">Identitas resmi Bobotoh Viking dalam bentuk digital yang terintegrasi dengan berbagai event dan nobar.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Struktur Komunitas Section */}
      <section className="py-20 bg-[#0b1221] px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-12">
          <div className="w-full md:w-1/2">
            <h2 className="text-3xl font-bold text-white mb-6">Terintegrasi Hingga Tingkat Subkorwil</h2>
            <p className="text-gray-400 mb-6 text-lg">
              Sistem manajemen yang terstruktur memungkinkan pendaftaran anggota baru otomatis terhubung dengan pengurus Korwil dan Subkorwil di daerah masing-masing.
            </p>
            <ul className="space-y-4">
              <li className="flex items-center gap-3 text-gray-300">
                <div className="text-viking-blue-light"><Users size={24} /></div>
                <span>Koordinasi mudah dengan admin daerah</span>
              </li>
              <li className="flex items-center gap-3 text-gray-300">
                <div className="text-viking-blue-light"><Users size={24} /></div>
                <span>Informasi nobar dan event lokal terpadu</span>
              </li>
              <li className="flex items-center gap-3 text-gray-300">
                <div className="text-viking-blue-light"><Users size={24} /></div>
                <span>Pemantauan keamanan komunitas yang lebih baik</span>
              </li>
            </ul>
          </div>
          <div className="w-full md:w-1/2">
            <div className="glass p-6 rounded-2xl border border-gray-700 shadow-2xl relative">
              <div className="absolute inset-0 bg-gradient-to-tr from-viking-blue/10 to-transparent rounded-2xl"></div>
              <div className="relative z-10 flex flex-col gap-4">
                <div className="bg-gray-800 p-4 rounded-lg border border-gray-700 flex items-center justify-between">
                  <div>
                    <h4 className="text-white font-bold">Viking Pusat</h4>
                    <p className="text-xs text-gray-400">Bandung</p>
                  </div>
                  <span className="bg-viking-blue text-xs px-2 py-1 rounded text-white">Pusat</span>
                </div>
                <div className="ml-8 border-l-2 border-gray-700 pl-4 py-2 flex flex-col gap-4">
                  <div className="bg-gray-800 p-4 rounded-lg border border-gray-700">
                    <h4 className="text-white font-bold">Korwil Cicadas</h4>
                    <p className="text-xs text-gray-400">12 Subkorwil • 1,200 Anggota</p>
                  </div>
                  <div className="ml-8 border-l-2 border-gray-700 pl-4 flex flex-col gap-2">
                    <div className="bg-gray-800 p-3 rounded-lg border border-gray-700">
                      <h4 className="text-sm text-white font-medium">Subkorwil Asep Berlian</h4>
                    </div>
                    <div className="bg-gray-800 p-3 rounded-lg border border-gray-700">
                      <h4 className="text-sm text-white font-medium">Subkorwil Babakan Sari</h4>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      {/* CTA Section */}
      <section className="py-20 bg-viking-blue px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl font-bold text-white mb-6">Siap Menjadi Bagian Dari Sejarah?</h2>
        <p className="text-blue-100 max-w-2xl mx-auto mb-8 text-lg">
          Jangan lewatkan kesempatan untuk menjadi anggota resmi Viking Persib Club dan dukung tim kebanggaan kita dengan lebih nyata.
        </p>
        <Link href="/register" className="inline-block bg-white text-viking-blue hover:bg-gray-100 font-bold py-3 px-10 rounded-full shadow-lg transition-all text-lg">
          Daftar Sekarang
        </Link>
      </section>
    </div>
  );
}
