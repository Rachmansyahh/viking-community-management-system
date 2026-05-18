import Link from "next/link";
import { User, Mail, Lock, Image as ImageIcon, MapPin, Phone } from "lucide-react";

export default function Register() {
  return (
    <div className="min-h-screen bg-viking-black py-12 px-4 sm:px-6 lg:px-8 flex items-center justify-center">
      <div className="max-w-2xl w-full space-y-8 glass p-8 sm:p-12 rounded-2xl border border-gray-800">
        <div>
          <div className="w-16 h-16 rounded-full bg-viking-blue mx-auto flex items-center justify-center text-white font-bold text-2xl shadow-lg shadow-viking-blue/40">
            V
          </div>
          <h2 className="mt-6 text-center text-3xl font-extrabold text-white">
            Pendaftaran Anggota Viking
          </h2>
          <p className="mt-2 text-center text-sm text-gray-400">
            Bergabunglah dengan komunitas suporter terbesar dan dapatkan KTA resmi
          </p>
        </div>
        
        <form className="mt-8 space-y-6" action="#" method="POST">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Nama Lengkap */}
            <div className="col-span-1 md:col-span-2">
              <label htmlFor="nama" className="block text-sm font-medium text-gray-300">Nama Lengkap Sesuai KTP</label>
              <div className="mt-1 relative rounded-md shadow-sm">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <User className="h-5 w-5 text-gray-500" />
                </div>
                <input type="text" name="nama" id="nama" className="bg-gray-800 border border-gray-700 text-white rounded-lg focus:ring-viking-blue focus:border-viking-blue block w-full pl-10 p-2.5 transition-colors" placeholder="Masukkan nama lengkap" required />
              </div>
            </div>

            {/* NIK */}
            <div>
              <label htmlFor="nik" className="block text-sm font-medium text-gray-300">Nomor Induk Kependudukan (NIK)</label>
              <div className="mt-1 relative rounded-md shadow-sm">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <User className="h-5 w-5 text-gray-500" />
                </div>
                <input type="text" name="nik" id="nik" className="bg-gray-800 border border-gray-700 text-white rounded-lg focus:ring-viking-blue focus:border-viking-blue block w-full pl-10 p-2.5 transition-colors" placeholder="16 Digit NIK" required />
              </div>
            </div>

            {/* Email */}
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-300">Alamat Email</label>
              <div className="mt-1 relative rounded-md shadow-sm">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Mail className="h-5 w-5 text-gray-500" />
                </div>
                <input type="email" name="email" id="email" className="bg-gray-800 border border-gray-700 text-white rounded-lg focus:ring-viking-blue focus:border-viking-blue block w-full pl-10 p-2.5 transition-colors" placeholder="nama@email.com" required />
              </div>
            </div>

            {/* No HP */}
            <div>
              <label htmlFor="nohp" className="block text-sm font-medium text-gray-300">Nomor Handphone (WhatsApp)</label>
              <div className="mt-1 relative rounded-md shadow-sm">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Phone className="h-5 w-5 text-gray-500" />
                </div>
                <input type="tel" name="nohp" id="nohp" className="bg-gray-800 border border-gray-700 text-white rounded-lg focus:ring-viking-blue focus:border-viking-blue block w-full pl-10 p-2.5 transition-colors" placeholder="08xxxxxxxxxx" required />
              </div>
            </div>

            {/* Wilayah (Simulasi deteksi otomatis) */}
            <div>
              <label htmlFor="wilayah" className="block text-sm font-medium text-gray-300">Wilayah (Pilih Korwil)</label>
              <div className="mt-1 relative rounded-md shadow-sm">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <MapPin className="h-5 w-5 text-gray-500" />
                </div>
                <select name="wilayah" id="wilayah" className="bg-gray-800 border border-gray-700 text-white rounded-lg focus:ring-viking-blue focus:border-viking-blue block w-full pl-10 p-2.5 transition-colors">
                  <option value="">Pilih Wilayah Anda</option>
                  <option value="cicadas">Korwil Cicadas</option>
                  <option value="antapani">Korwil Antapani</option>
                  <option value="garut">Korwil Garut</option>
                  <option value="bekasi">Korwil Bekasi</option>
                </select>
              </div>
            </div>
            
            {/* Subkorwil */}
            <div>
              <label htmlFor="subkorwil" className="block text-sm font-medium text-gray-300">Subkorwil (Opsional)</label>
              <div className="mt-1 relative rounded-md shadow-sm">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <MapPin className="h-5 w-5 text-gray-500" />
                </div>
                <select name="subkorwil" id="subkorwil" className="bg-gray-800 border border-gray-700 text-white rounded-lg focus:ring-viking-blue focus:border-viking-blue block w-full pl-10 p-2.5 transition-colors">
                  <option value="">Pilih Subkorwil</option>
                  <option value="asep_berlian">Subkorwil Asep Berlian</option>
                  <option value="babakan_sari">Subkorwil Babakan Sari</option>
                </select>
              </div>
            </div>

            {/* Password */}
            <div>
              <label htmlFor="password" className="block text-sm font-medium text-gray-300">Password</label>
              <div className="mt-1 relative rounded-md shadow-sm">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Lock className="h-5 w-5 text-gray-500" />
                </div>
                <input type="password" name="password" id="password" className="bg-gray-800 border border-gray-700 text-white rounded-lg focus:ring-viking-blue focus:border-viking-blue block w-full pl-10 p-2.5 transition-colors" placeholder="••••••••" required />
              </div>
            </div>

            {/* Konfirmasi Password */}
            <div>
              <label htmlFor="konfirmasi_password" className="block text-sm font-medium text-gray-300">Konfirmasi Password</label>
              <div className="mt-1 relative rounded-md shadow-sm">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Lock className="h-5 w-5 text-gray-500" />
                </div>
                <input type="password" name="konfirmasi_password" id="konfirmasi_password" className="bg-gray-800 border border-gray-700 text-white rounded-lg focus:ring-viking-blue focus:border-viking-blue block w-full pl-10 p-2.5 transition-colors" placeholder="••••••••" required />
              </div>
            </div>

            {/* Upload KTP */}
            <div className="col-span-1 md:col-span-2">
              <label className="block text-sm font-medium text-gray-300">Upload Foto KTP</label>
              <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-gray-700 border-dashed rounded-lg hover:border-viking-blue transition-colors cursor-pointer bg-gray-800/50">
                <div className="space-y-1 text-center">
                  <ImageIcon className="mx-auto h-12 w-12 text-gray-500" />
                  <div className="flex text-sm text-gray-400 justify-center">
                    <span className="relative cursor-pointer bg-transparent rounded-md font-medium text-viking-blue-light hover:text-viking-blue focus-within:outline-none focus-within:ring-2 focus-within:ring-offset-2 focus-within:ring-viking-blue">
                      Upload a file
                    </span>
                    <p className="pl-1">or drag and drop</p>
                  </div>
                  <p className="text-xs text-gray-500">
                    PNG, JPG up to 5MB
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div>
            <button
              type="submit"
              className="group relative w-full flex justify-center py-3 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-viking-blue hover:bg-viking-blue-light focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-viking-blue shadow-lg transition-colors"
            >
              Daftar Sebagai Anggota
            </button>
          </div>
        </form>
        
        <div className="text-center mt-4">
          <p className="text-sm text-gray-400">
            Sudah memiliki KTA atau akun?{" "}
            <Link href="/login" className="font-medium text-viking-blue-light hover:text-white transition-colors">
              Login di sini
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
