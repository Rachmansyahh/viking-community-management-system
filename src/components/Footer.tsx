import Link from "next/link";
import Image from "next/image";

export default function Footer() {
  return (
    <footer className="bg-viking-black border-t border-gray-800 pt-12 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 relative rounded-full bg-viking-blue flex items-center justify-center p-1">
                <Image src="/viking-logo.png" alt="Viking Logo" fill className="object-contain p-1" />
              </div>
              <span className="text-white font-bold text-xl tracking-wider">VIKING CMS</span>
            </div>
            <p className="text-gray-400 text-sm">
              Platform resmi manajemen komunitas Bobotoh Viking Persib Club. Mengelola keanggotaan, merchandise, dan informasi dengan lebih baik.
            </p>
          </div>
          
          <div>
            <h3 className="text-white font-semibold mb-4 tracking-wider">NAVIGASI</h3>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><Link href="/" className="hover:text-viking-blue-light transition-colors">Beranda</Link></li>
              <li><Link href="/tentang" className="hover:text-viking-blue-light transition-colors">Tentang Kami</Link></li>
              <li><Link href="/struktur" className="hover:text-viking-blue-light transition-colors">Struktur Organisasi</Link></li>
              <li><Link href="/berita" className="hover:text-viking-blue-light transition-colors">Berita Persib</Link></li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-white font-semibold mb-4 tracking-wider">LAYANAN</h3>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><Link href="/register" className="hover:text-viking-blue-light transition-colors">Pendaftaran Anggota</Link></li>
              <li><Link href="/merchandise" className="hover:text-viking-blue-light transition-colors">Viking Merchandise</Link></li>
              <li><Link href="/tiket" className="hover:text-viking-blue-light transition-colors">Tiket Pertandingan</Link></li>
              <li><Link href="/event" className="hover:text-viking-blue-light transition-colors">Event & Nobar</Link></li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-white font-semibold mb-4 tracking-wider">SOSIAL MEDIA</h3>
            <div className="flex space-x-4 font-bold text-gray-400 text-sm">
              <a href="#" className="hover:text-viking-blue-light transition-colors">Facebook</a>
              <a href="#" className="hover:text-viking-blue-light transition-colors">Twitter</a>
              <a href="#" className="hover:text-viking-blue-light transition-colors">Instagram</a>
              <a href="#" className="hover:text-viking-blue-light transition-colors">YouTube</a>
            </div>
            <p className="text-gray-400 text-sm mt-4">
              Email: info@vikingpersib.co.id<br/>
              Telp: (022) 1234567
            </p>
          </div>
        </div>
        
        <div className="border-t border-gray-800 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-500 text-sm">
            &copy; {new Date().getFullYear()} Viking Persib Club. All rights reserved.
          </p>
          <div className="flex space-x-4 mt-4 md:mt-0 text-sm text-gray-500">
            <Link href="/privacy" className="hover:text-gray-300">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-gray-300">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
