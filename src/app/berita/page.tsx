import { Calendar, Clock, ArrowRight } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

export default function Berita() {
  const news = [
    {
      id: 1,
      title: "Persiapan Persib Menghadapi Persija di Gelora Bandung Lautan Api",
      category: "Pertandingan",
      date: "12 Okt 2026",
      excerpt: "Pelatih Bojan Hodak memastikan seluruh skuad utama siap tempur untuk pertandingan El Clasico Indonesia akhir pekan ini.",
      image: "/images/news/persib_logo.png",
      imageClass: "object-contain p-8 md:p-12",
      featured: true,
    },
    {
      id: 2,
      title: "Viking Persib Club Buka Pendaftaran Anggota Baru Korwil Cirebon",
      category: "Komunitas",
      date: "10 Okt 2026",
      excerpt: "Bagi Bobotoh di wilayah Cirebon dan sekitarnya, pendaftaran anggota resmi VPC telah dibuka melalui sistem CMS.",
      image: "/images/news/persib_logo.png",
      imageClass: "object-contain p-6",
      featured: false,
    },
    {
      id: 3,
      title: "Rilis Jersey Edisi Khusus Anniversary ke-33 Viking",
      category: "Merchandise",
      date: "08 Okt 2026",
      excerpt: "Merchandise resmi merilis jersey edisi terbatas yang hanya bisa dibeli oleh member dengan KTA aktif.",
      image: "/images/news/persib_jersey.jpg",
      imageClass: "object-cover",
      featured: false,
    },
    {
      id: 4,
      title: "Hasil Evaluasi Tim: Persib Fokus Perbaiki Lini Pertahanan",
      category: "Tim",
      date: "05 Okt 2026",
      excerpt: "Setelah kebobolan di menit akhir pada pertandingan sebelumnya, fokus latihan minggu ini adalah transisi bertahan.",
      image: "/images/news/persib_logo.png",
      imageClass: "object-contain p-6",
      featured: false,
    }
  ];

  return (
    <div className="min-h-screen bg-viking-black py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-extrabold text-white mb-4">Berita Persib & Viking</h1>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Dapatkan informasi terbaru seputar tim Persib Bandung dan kegiatan komunitas Viking Persib Club.
          </p>
        </div>

        {/* Featured News */}
        {news.filter(n => n.featured).map(featured => (
          <div key={featured.id} className="mb-12 glass rounded-2xl border border-gray-800 overflow-hidden relative group cursor-pointer">
            <div className="flex flex-col md:flex-row">
              <div className="w-full md:w-2/3 h-64 md:h-96 relative bg-gray-900 overflow-hidden">
                 {/* Mock Image using texture */}
                 <div className="w-full h-full relative group-hover:scale-105 transition-transform duration-700">
                  <Image 
                    src={featured.image}
                    alt={featured.title}
                    fill
                    className={featured.imageClass}
                    sizes="(max-width: 768px) 100vw, 66vw"
                    priority
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#111] via-transparent to-transparent opacity-80"></div>
                </div>
              </div>
              <div className="w-full md:w-1/3 p-8 flex flex-col justify-center relative">
                <div className="absolute top-0 right-0 bg-viking-blue text-white text-xs font-bold px-4 py-2 rounded-bl-xl">
                  {featured.category}
                </div>
                <div className="flex items-center gap-2 text-gray-400 text-sm mb-4">
                  <Calendar size={16} /> {featured.date}
                </div>
                <h2 className="text-2xl md:text-3xl font-bold text-white mb-4 group-hover:text-viking-blue-light transition-colors">
                  {featured.title}
                </h2>
                <p className="text-gray-400 mb-6 line-clamp-3">
                  {featured.excerpt}
                </p>
                <Link href="#" className="flex items-center gap-2 text-viking-blue-light font-bold hover:text-white transition-colors">
                  Baca Selengkapnya <ArrowRight size={20} />
                </Link>
              </div>
            </div>
          </div>
        ))}

        {/* Regular News Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {news.filter(n => !n.featured).map(item => (
            <div key={item.id} className="glass rounded-xl border border-gray-800 overflow-hidden group cursor-pointer flex flex-col">
              <div className="h-48 relative bg-gray-900 overflow-hidden">
                <div className="w-full h-full relative group-hover:scale-105 transition-transform duration-700">
                  <Image 
                    src={item.image}
                    alt={item.title}
                    fill
                    className={item.imageClass}
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#111] via-transparent to-transparent opacity-50"></div>
                </div>
                <div className="absolute top-4 left-4 bg-viking-blue text-white text-xs font-bold px-3 py-1 rounded">
                  {item.category}
                </div>
              </div>
              <div className="p-6 flex flex-col flex-1">
                <div className="flex items-center gap-2 text-gray-400 text-xs mb-3">
                  <Clock size={14} /> {item.date}
                </div>
                <h3 className="text-xl font-bold text-white mb-3 group-hover:text-viking-blue-light transition-colors line-clamp-2">
                  {item.title}
                </h3>
                <p className="text-gray-400 text-sm mb-6 line-clamp-3 flex-1">
                  {item.excerpt}
                </p>
                <Link href="#" className="flex items-center gap-2 text-viking-blue-light text-sm font-bold hover:text-white transition-colors mt-auto">
                  Baca Selengkapnya <ArrowRight size={16} />
                </Link>
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-12 text-center">
          <button className="px-8 py-3 bg-transparent border border-gray-700 text-white rounded-full hover:bg-gray-800 transition-colors font-medium">
            Muat Lebih Banyak
          </button>
        </div>
      </div>
    </div>
  );
}
