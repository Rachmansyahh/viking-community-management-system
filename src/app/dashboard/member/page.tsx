"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { User, QrCode, ShoppingCart, Calendar, Bell, ShieldCheck, RefreshCw } from "lucide-react";
import { getCurrentUser } from "@/lib/auth";

const escapePdfText = (text: string) =>
  text.replace(/\\/g, "\\\\").replace(/\(/g, "\\(").replace(/\)/g, "\\)").replace(/\r?\n/g, " ");

const buildPdfBlob = (frontTitle: string, name: string, memberId: string, korwil: string, subkorwil: string) => {
  const frontContent = `BT
/F1 24 Tf
50 760 Td (${escapePdfText(frontTitle)}) Tj
/F1 16 Tf
50 730 Td (Kartu Tanda Anggota Digital) Tj
/F1 20 Tf
50 690 Td (${escapePdfText(name)}) Tj
/F1 14 Tf
50 665 Td (${escapePdfText(memberId)}) Tj
50 645 Td (Korwil: ${escapePdfText(korwil)}) Tj
50 625 Td (Subkorwil: ${escapePdfText(subkorwil)}) Tj
50 605 Td (Status: Member Aktif) Tj
50 585 Td (Berlaku s/d: Okt 2027) Tj
ET`;

  const backContent = `BT
/F1 16 Tf
50 760 Td (KETENTUAN KARTU ANGGOTA:) Tj
/F1 12 Tf
50 730 Td (1. Kartu ini adalah bukti sah keanggotaan Viking Persib Club.) Tj
50 710 Td (2. Kartu tidak dapat dipindahtangankan kepada pihak lain.) Tj
50 690 Td (3. Jika hilang, harap segera laporkan ke Korwil terkait.) Tj
50 670 Td (4. Tunjukkan kartu ini untuk mendapatkan diskon merchandise.) Tj
50 640 Td (Gol. Darah: O+) Tj
50 620 Td (Penerbit: Pusat VPC) Tj
ET`;

  const objects = [
    `1 0 obj
<< /Type /Catalog /Pages 2 0 R >>
endobj
`,
    `2 0 obj
<< /Type /Pages /Kids [3 0 R 4 0 R] /Count 2 >>
endobj
`,
    `3 0 obj
<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 6 0 R >> >> /Contents 5 0 R >>
endobj
`,
    `4 0 obj
<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 6 0 R >> >> /Contents 7 0 R >>
endobj
`,
    `5 0 obj
<< /Length ${frontContent.length} >>
stream
${frontContent}
endstream
endobj
`,
    `6 0 obj
<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>
endobj
`,
    `7 0 obj
<< /Length ${backContent.length} >>
stream
${backContent}
endstream
endobj
`,
  ];

  let content = "%PDF-1.4\n";
  const offsets: number[] = [];
  for (const obj of objects) {
    offsets.push(content.length);
    content += obj;
  }

  const xrefStart = content.length;
  content += `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`;
  for (const offset of offsets) {
    content += `${offset.toString().padStart(10, "0")} 00000 n \n`;
  }

  content += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefStart}\n%%EOF`;
  return new Blob([content], { type: "application/pdf" });
};

export default function MemberDashboard() {
  const [isFlipped, setIsFlipped] = useState(false);
  const [userName, setUserName] = useState("Member Viking");
  const [korwil, setKorwil] = useState("Korwil Cicadas");
  const [subkorwil, setSubkorwil] = useState("Subkorwil Asep Berlian");

  const safeId = userName.toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 6);
  const memberId = `VPC-${new Date().getFullYear()}-${safeId || "000000"}`;

  const downloadKTA = () => {
    const blob = buildPdfBlob("VIKING PERSIB CLUB", userName, memberId, korwil, subkorwil);
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `${memberId}-KTA.pdf`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  };

  useEffect(() => {
    const user = getCurrentUser();
    if (user) {
      setUserName(user.name);
      setKorwil(user.korwil || "Korwil Cicadas");
      setSubkorwil(user.subkorwil || "Subkorwil Asep Berlian");
    }
  }, []);

  return (
    <div className="space-y-6">
      <div className="glass rounded-2xl border border-viking-blue p-8 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-viking-blue/20 to-transparent"></div>
        <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-6">
            <div className="w-20 h-20 rounded-full bg-gray-800 border-2 border-viking-blue flex items-center justify-center overflow-hidden">
              <User size={40} className="text-gray-400" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-white">Selamat Datang, {userName}!</h2>
              <p className="text-gray-300">{korwil} • {subkorwil}</p>
            </div>
          </div>
          <div>
            <span className="bg-green-500/20 text-green-400 border border-green-500/30 px-4 py-2 rounded-full font-medium flex items-center gap-2">
              <ShieldCheck size={18} />
              Status: Member Aktif
            </span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1">
          <div className="glass rounded-2xl border border-gray-800 p-6 flex flex-col items-center">
            <div className="flex justify-between items-center w-full mb-6">
              <h3 className="text-lg font-bold text-white">KTA Digital</h3>
              <button
                onClick={() => setIsFlipped(!isFlipped)}
                className="text-xs flex items-center gap-1 text-viking-blue-light hover:text-white transition-colors bg-viking-blue/10 px-2 py-1 rounded"
              >
                <RefreshCw size={12} className={isFlipped ? "rotate-180 transition-transform" : "transition-transform"} />
                Balik Kartu
              </button>
            </div>

            <div
              className="w-full aspect-[1.6/1] cursor-pointer group"
              style={{ perspective: "1000px" }}
              onClick={() => setIsFlipped(!isFlipped)}
            >
              <div
                className="w-full h-full relative transition-transform duration-700 ease-in-out"
                style={{
                  transformStyle: "preserve-3d",
                  transform: isFlipped ? "rotateY(180deg)" : "rotateY(0deg)",
                }}
              >
                <div
                  className="absolute inset-0 w-full h-full rounded-xl bg-gradient-to-br from-viking-blue-dark via-viking-blue to-viking-black p-4 overflow-hidden shadow-2xl shadow-viking-blue/20 border border-viking-blue/30"
                  style={{ backfaceVisibility: "hidden", WebkitBackfaceVisibility: "hidden" }}
                >
                  <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 opacity-[0.15] pointer-events-none">
                    <Image src="/viking-logo.png" alt="Viking Logo" fill className="object-contain" />
                  </div>

                  <div className="relative z-10 h-full flex flex-col justify-between">
                    <div className="flex justify-between items-start">
                      <div className="text-white font-bold tracking-widest text-lg drop-shadow-md">VIKING PERSIB CLUB</div>
                      <div className="w-8 h-8 bg-white/20 rounded flex items-center justify-center backdrop-blur-sm">
                        <QrCode size={20} className="text-white" />
                      </div>
                    </div>
                    <div>
                      <div className="flex items-end gap-4">
                        <div className="w-16 h-16 rounded bg-gray-300 overflow-hidden flex items-center justify-center border-2 border-white/50 shadow-inner">
                          <User size={32} className="text-gray-500" />
                        </div>
                        <div className="drop-shadow-md">
                          <p className="text-white font-black text-lg leading-tight tracking-wider">{userName.toUpperCase()}</p>
                          <p className="text-viking-silver text-xs font-medium">{`VPC-${new Date().getFullYear()}-0000`}</p>
                          <p className="text-white/80 text-[10px] mt-1 font-medium">Berlaku s/d: Okt 2027</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div
                  className="absolute inset-0 w-full h-full rounded-xl bg-gray-900 border border-gray-700 p-4 overflow-hidden shadow-2xl"
                  style={{
                    backfaceVisibility: "hidden",
                    WebkitBackfaceVisibility: "hidden",
                    transform: "rotateY(180deg)",
                  }}
                >
                  <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-20"></div>
                  <div className="relative z-10 h-full flex flex-col">
                    <div className="w-full h-8 bg-black/80 mt-1 mb-3 rounded-sm shadow-inner"></div>
                    <div className="flex-1 flex flex-col text-[9px] sm:text-[10px] text-gray-300 leading-tight space-y-1.5 px-1">
                      <p className="font-bold text-white mb-0.5 border-b border-gray-700 pb-1 inline-block">KETENTUAN KARTU ANGGOTA:</p>
                      <p>1. Kartu ini adalah bukti sah keanggotaan Viking Persib Club.</p>
                      <p>2. Kartu tidak dapat dipindahtangankan kepada pihak lain.</p>
                      <p>3. Jika hilang, harap segera laporkan ke Korwil terkait.</p>
                      <p>4. Tunjukkan kartu ini untuk mendapatkan diskon merchandise.</p>
                    </div>
                    <div className="mt-auto flex justify-between items-end px-1 pt-2">
                      <div>
                        <p className="text-[9px] text-gray-400">Gol. Darah: <span className="text-red-400 font-bold text-[11px]">O+</span></p>
                        <p className="text-[9px] text-gray-400 mt-0.5">Penerbit: <span className="text-white">Pusat VPC</span></p>
                      </div>
                      <div className="flex flex-col items-end">
                        <div className="w-20 h-6 bg-white/90 rounded-sm overflow-hidden flex flex-col justify-center px-1">
                          <div className="w-full flex justify-between h-4">
                            <div className="w-0.5 bg-black h-full"></div>
                            <div className="w-1 bg-black h-full"></div>
                            <div className="w-0.5 bg-black h-full"></div>
                            <div className="w-1.5 bg-black h-full"></div>
                            <div className="w-0.5 bg-black h-full"></div>
                            <div className="w-0.5 bg-black h-full"></div>
                            <div className="w-1 bg-black h-full"></div>
                            <div className="w-0.5 bg-black h-full"></div>
                          </div>
                        </div>
                        <p className="text-[7px] tracking-widest text-gray-400 mt-0.5">08422026</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <button
              onClick={downloadKTA}
              className="mt-6 w-full py-2 bg-gray-800 hover:bg-gray-700 text-white rounded-lg transition-colors text-sm font-medium border border-gray-700"
            >
              Unduh KTA (PDF)
            </button>
          </div>
        </div>

        <div className="lg:col-span-2 space-y-6">
          <div className="glass rounded-2xl border border-gray-800 p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold text-white flex items-center gap-2">
                <Calendar size={20} className="text-viking-blue-light" />
                Event & Nobar Terdekat
              </h3>
              <button className="text-sm text-viking-blue-light hover:text-white transition-colors">Lihat Semua</button>
            </div>

            <div className="space-y-4">
              <div className="bg-gray-800/50 p-4 rounded-xl border border-gray-700 flex flex-col md:flex-row gap-4 justify-between items-center hover:bg-gray-800 transition-colors">
                <div className="flex gap-4 items-center w-full md:w-auto">
                  <div className="bg-viking-blue/20 text-viking-blue-light rounded-lg p-3 text-center min-w-[60px]">
                    <p className="text-xs font-bold uppercase">Okt</p>
                    <p className="text-xl font-bold">18</p>
                  </div>
                  <div>
                    <h4 className="text-white font-bold">Nobar Persib vs Persija</h4>
                    <p className="text-sm text-gray-400">Gor C-Tra Arena • 15:30 WIB</p>
                  </div>
                </div>
                <button className="w-full md:w-auto px-4 py-2 bg-viking-blue hover:bg-viking-blue-light text-white text-sm font-medium rounded-lg transition-colors">
                  Daftar (Gratis)
                </button>
              </div>

              <div className="bg-gray-800/50 p-4 rounded-xl border border-gray-700 flex flex-col md:flex-row gap-4 justify-between items-center hover:bg-gray-800 transition-colors">
                <div className="flex gap-4 items-center w-full md:w-auto">
                  <div className="bg-gray-700 text-gray-400 rounded-lg p-3 text-center min-w-[60px]">
                    <p className="text-xs font-bold uppercase">Nov</p>
                    <p className="text-xl font-bold">02</p>
                  </div>
                  <div>
                    <h4 className="text-white font-bold">Viking Anniversary 33th</h4>
                    <p className="text-sm text-gray-400">Pusdai Bandung • 09:00 WIB</p>
                  </div>
                </div>
                <button className="w-full md:w-auto px-4 py-2 bg-transparent border border-gray-600 hover:border-gray-500 text-white text-sm font-medium rounded-lg transition-colors">
                  Detail Acara
                </button>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="glass rounded-2xl border border-gray-800 p-6">
              <h3 className="text-lg font-bold text-white flex items-center gap-2 mb-4">
                <ShoppingCart size={20} className="text-purple-400" />
                Promo Merchandise
              </h3>
              <p className="text-gray-400 text-sm mb-4">Diskon 20% khusus member untuk Jersey Original Persib 2026/2027!</p>
              <button className="w-full py-2 bg-purple-600 hover:bg-purple-500 text-white rounded-lg transition-colors text-sm font-medium">
                Beli Sekarang
              </button>
            </div>

            <div className="glass rounded-2xl border border-gray-800 p-6">
              <h3 className="text-lg font-bold text-white flex items-center gap-2 mb-4">
                <Bell size={20} className="text-yellow-400" />
                Pengumuman
              </h3>
              <p className="text-gray-400 text-sm mb-4">Pengambilan kaos member Korwil Cicadas dapat dilakukan di sekretariat mulai Senin besok.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
