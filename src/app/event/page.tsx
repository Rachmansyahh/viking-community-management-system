import Link from "next/link";
import Image from "next/image";
import { Calendar, MapPin, Clock, Users, ArrowRight, Ticket } from "lucide-react";

export const metadata = {
  title: "Event & Nobar | Viking Community Management System",
  description: "Informasi jadwal nonton bareng dan event resmi komunitas Viking Persib Club.",
};

export default function EventPage() {
  const events = [
    {
      id: 1,
      title: "Nobar Akbar El Clasico: Persib vs Persija",
      type: "Nobar",
      date: "Minggu, 12 Okt 2026",
      time: "15:00 WIB",
      location: "Gor Saparua, Bandung",
      quota: "1000/1500 Tersisa",
      price: "Rp 25.000 (Termasuk Softdrink)",
      image: "/images/news/persib_logo.png",
      featured: true,
    },
    {
      id: 2,
      title: "Kopdar Gabungan Viking Jawa Barat",
      type: "Kopdar",
      date: "Sabtu, 20 Okt 2026",
      time: "19:00 WIB",
      location: "Viking Headquarters, Bandung",
      quota: "Khusus Member Resmi",
      price: "Gratis",
      image: "/images/news/persib_logo.png",
      featured: false,
    },
    {
      id: 3,
      title: "Nobar Away: Arema FC vs Persib",
      type: "Nobar",
      date: "Rabu, 25 Okt 2026",
      time: "18:30 WIB",
      location: "Cafe 1933, Jl. Riau Bandung",
      quota: "50/200 Tersisa",
      price: "Rp 35.000 (Makan + Minum)",
      image: "/images/news/persib_logo.png",
      featured: false,
    },
    {
      id: 4,
      title: "Kegiatan Baksos Viking & Bobotoh Berbagi",
      type: "Sosial",
      date: "Jumat, 28 Okt 2026",
      time: "08:00 WIB",
      location: "Panti Asuhan Al-Falah, Bandung",
      quota: "Terbuka untuk Umum",
      price: "Donasi Sukarela",
      image: "/images/news/persib_logo.png",
      featured: false,
    }
  ];

  return (
    <div className="min-h-screen bg-viking-black py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16 relative">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-64 h-64 bg-viking-blue/20 rounded-full blur-[100px] pointer-events-none"></div>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight mb-4 relative z-10 pt-8">
            Jadwal <span className="text-viking-blue-light">Event & Nobar</span>
          </h1>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto relative z-10">
            Jangan lewatkan momen berkumpul bersama sesama Bobotoh. Cek jadwal nonton bareng dan kegiatan komunitas terbaru di sini.
          </p>
        </div>

        {/* Featured Event */}
        {events.filter(e => e.featured).map(featured => (
          <div key={featured.id} className="mb-16 bg-[#0b1221] rounded-3xl border border-viking-blue/30 overflow-hidden shadow-[0_0_30px_rgba(25,90,192,0.15)] relative">
            <div className="absolute top-0 right-0 w-96 h-96 bg-viking-blue/10 rounded-full blur-[80px] pointer-events-none"></div>
            <div className="flex flex-col lg:flex-row">
              <div className="w-full lg:w-2/5 p-8 flex items-center justify-center bg-[#0a0f1c] relative border-r border-gray-800">
                <div className="absolute top-4 left-4 bg-viking-blue text-white text-xs font-bold px-3 py-1.5 rounded-lg z-20 shadow-lg">
                  {featured.type} Spesial
                </div>
                <div className="relative w-48 h-48 lg:w-64 lg:h-64 drop-shadow-[0_0_15px_rgba(25,90,192,0.5)]">
                  <Image 
                    src={featured.image}
                    alt={featured.title}
                    fill
                    className="object-contain"
                  />
                </div>
              </div>
              
              <div className="w-full lg:w-3/5 p-8 lg:p-12 relative z-10 flex flex-col justify-center">
                <h2 className="text-3xl lg:text-4xl font-bold text-white mb-6 leading-tight">
                  {featured.title}
                </h2>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                  <div className="flex items-start gap-3">
                    <div className="bg-viking-blue/20 p-2 rounded-lg text-viking-blue-light">
                      <Calendar size={20} />
                    </div>
                    <div>
                      <p className="text-gray-400 text-sm">Tanggal</p>
                      <p className="text-white font-medium">{featured.date}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="bg-viking-blue/20 p-2 rounded-lg text-viking-blue-light">
                      <Clock size={20} />
                    </div>
                    <div>
                      <p className="text-gray-400 text-sm">Waktu Kick-off</p>
                      <p className="text-white font-medium">{featured.time}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="bg-viking-blue/20 p-2 rounded-lg text-viking-blue-light">
                      <MapPin size={20} />
                    </div>
                    <div>
                      <p className="text-gray-400 text-sm">Lokasi</p>
                      <p className="text-white font-medium">{featured.location}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="bg-viking-blue/20 p-2 rounded-lg text-viking-blue-light">
                      <Users size={20} />
                    </div>
                    <div>
                      <p className="text-gray-400 text-sm">Kapasitas</p>
                      <p className="text-white font-medium">{featured.quota}</p>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row items-center gap-6 pt-6 border-t border-gray-800">
                  <div className="flex-1">
                    <p className="text-gray-400 text-sm mb-1">Harga Tiket Masuk</p>
                    <p className="text-2xl font-bold text-viking-blue-light">{featured.price}</p>
                  </div>
                  <button className="w-full sm:w-auto bg-viking-blue hover:bg-viking-blue-light text-white font-bold py-3 px-8 rounded-full shadow-lg shadow-viking-blue/30 transition-all flex items-center justify-center gap-2">
                    <Ticket size={20} /> Beli Tiket
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}

        {/* Regular Events Grid */}
        <h3 className="text-2xl font-bold text-white mb-8 border-l-4 border-viking-blue pl-4">Agenda Lainnya</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {events.filter(e => !e.featured).map(item => (
            <div key={item.id} className="glass rounded-2xl border border-gray-800 overflow-hidden hover:border-viking-blue/50 transition-colors group flex flex-col">
              <div className="p-6 flex-1">
                <div className="flex justify-between items-start mb-4">
                  <span className={`text-xs font-bold px-3 py-1 rounded-full ${
                    item.type === 'Nobar' ? 'bg-blue-900/50 text-blue-300 border border-blue-800' :
                    item.type === 'Kopdar' ? 'bg-green-900/50 text-green-300 border border-green-800' :
                    'bg-orange-900/50 text-orange-300 border border-orange-800'
                  }`}>
                    {item.type}
                  </span>
                  <Image 
                    src={item.image} 
                    alt="Logo" 
                    width={32} 
                    height={32} 
                    className="opacity-50"
                  />
                </div>
                
                <h4 className="text-xl font-bold text-white mb-4 line-clamp-2 group-hover:text-viking-blue-light transition-colors">
                  {item.title}
                </h4>
                
                <div className="space-y-3 mb-6">
                  <div className="flex items-center gap-3 text-gray-400 text-sm">
                    <Calendar size={16} className="text-viking-blue" />
                    <span>{item.date} • {item.time}</span>
                  </div>
                  <div className="flex items-center gap-3 text-gray-400 text-sm">
                    <MapPin size={16} className="text-viking-blue" />
                    <span className="truncate">{item.location}</span>
                  </div>
                  <div className="flex items-center gap-3 text-gray-400 text-sm">
                    <Users size={16} className="text-viking-blue" />
                    <span>{item.quota}</span>
                  </div>
                </div>
              </div>
              
              <div className="p-6 pt-0 mt-auto">
                <div className="flex items-center justify-between pt-4 border-t border-gray-800">
                  <span className="font-bold text-white">{item.price}</span>
                  <Link href="#" className="text-viking-blue-light hover:text-white font-medium text-sm flex items-center gap-1 transition-colors">
                    Daftar <ArrowRight size={16} />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}
