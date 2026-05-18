import Link from "next/link";
import Image from "next/image";
import { Menu, User } from "lucide-react";

export default function Navbar() {
  return (
    <nav className="fixed w-full z-50 glass">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <Link href="/" className="flex-shrink-0 flex items-center gap-2">
              {/* Persib Logo */}
              <div className="w-10 h-10 relative">
                <Image 
                  src="/viking-logo.png" 
                  alt="Viking Logo" 
                  fill 
                  className="object-contain"
                />
              </div>
              <span className="text-white font-bold text-xl tracking-wider">VIKING CMS</span>
            </Link>
            <div className="hidden md:block">
              <div className="ml-10 flex items-baseline space-x-4">
                <Link href="/" className="text-gray-300 hover:text-white hover:bg-viking-blue-dark px-3 py-2 rounded-md text-sm font-medium transition-colors">Beranda</Link>
                <Link href="/tentang" className="text-gray-300 hover:text-white hover:bg-viking-blue-dark px-3 py-2 rounded-md text-sm font-medium transition-colors">Tentang Viking</Link>
                <Link href="/berita" className="text-gray-300 hover:text-white hover:bg-viking-blue-dark px-3 py-2 rounded-md text-sm font-medium transition-colors">Berita</Link>
                <Link href="/merchandise" className="text-gray-300 hover:text-white hover:bg-viking-blue-dark px-3 py-2 rounded-md text-sm font-medium transition-colors">Merchandise</Link>
                <Link href="/event" className="text-gray-300 hover:text-white hover:bg-viking-blue-dark px-3 py-2 rounded-md text-sm font-medium transition-colors">Event & Nobar</Link>
              </div>
            </div>
          </div>
          <div className="hidden md:block">
            <div className="ml-4 flex items-center md:ml-6">
              <Link href="/login" className="flex items-center gap-2 bg-viking-blue hover:bg-viking-blue-light text-white px-4 py-2 rounded-md text-sm font-medium transition-colors">
                <User size={16} />
                Login / Register
              </Link>
            </div>
          </div>
          <div className="-mr-2 flex md:hidden">
            <button className="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-white hover:bg-gray-700 focus:outline-none">
              <Menu className="block h-6 w-6" />
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}
