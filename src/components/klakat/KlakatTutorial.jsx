import React, { useState } from 'react';
import { 
  Scissors, 
  ChevronLeft, 
  ChevronRight, 
  Volume2, 
  Sparkles, 
  Lightbulb 
} from 'lucide-react';
import { sound, speakText, stopSpeech } from '../../utils/sound';

export default function KlakatTutorial({ setActiveTab }) {
  const [currentStep, setCurrentStep] = useState(0);
  const [isSpeaking, setIsSpeaking] = useState(false);

  const steps = [
    {
      step: 1,
      title: 'Pilih & Serut Bilah Bambu (Nyebit & Nyisip)',
      subtitle: 'Persiapan Bilah Bambu yang Halus dan Sukla',
      desc: 'Pilih bambu yang bersih dan baru (sukla), potong sepanjang ±15-18 cm. Belah bambu menjadi bilah-bilah tipis seragam (sekitar 14-16 bilah) lalu serut kedua sisinya hingga halus agar aman dan lentur saat dianyam.',
      teacherTip: 'Untuk siswa kelas 1-3 SD, kakak fasilitator GenBI menyiapkan bilah bambu yang sudah diserut halus terlebih dahulu agar jari-jari anak aman dan tidak tertusuk serat bambu.',
      audioText: 'Langkah pertama: Siapkan bilah-bilah bambu yang sudah dipotong rapi dan diserut halus. Pastikan bilah bambu bersih dan lentur ya adik-adik.',
      svg: (
        <svg viewBox="0 0 200 200" className="w-full h-full drop-shadow-md">
          <rect x="25" y="65" width="38" height="72" rx="4" fill="#a3e635" stroke="#4d7c0f" strokeWidth="2.5" />
          <line x1="25" y1="95" x2="63" y2="95" stroke="#3f6212" strokeWidth="2" />
          <path d="M 73 102 L 96 102" stroke="#d97706" strokeWidth="3.5" strokeLinecap="round" />
          <path d="M 90 96 L 97 102 L 90 108" fill="none" stroke="#d97706" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="108" y="50" width="68" height="10" rx="2" fill="#efe2c2" stroke="#b08d57" strokeWidth="1.5" />
          <rect x="108" y="70" width="68" height="10" rx="2" fill="#e5d2a4" stroke="#b08d57" strokeWidth="1.5" />
          <rect x="108" y="90" width="68" height="10" rx="2" fill="#efe2c2" stroke="#b08d57" strokeWidth="1.5" />
          <rect x="108" y="110" width="68" height="10" rx="2" fill="#e5d2a4" stroke="#b08d57" strokeWidth="1.5" />
          <rect x="108" y="130" width="68" height="10" rx="2" fill="#efe2c2" stroke="#b08d57" strokeWidth="1.5" />
          <text x="100" y="182" fill="#475569" fontSize="11" fontWeight="bold" textAnchor="middle">Bilah Bambu Diserut Halus</text>
        </svg>
      )
    },
    {
      step: 2,
      title: 'Susun 3 Bilah Tegak & 3 Bilah Mendatar',
      subtitle: 'Membuat Anyaman Kisi-Kisi Bagian Dalam',
      desc: 'Letakkan 3 bilah bambu secara tegak (vertikal) dengan jarak sejajar. Lalu anyamkan 3 bilah mendatar (horizontal) secara selang-seling (atas - bawah - atas) melintasi 3 bilah tegak tersebut.',
      teacherTip: 'Ajak siswa meraba pola selang-seling "atas - bawah - atas" agar kisi-kisi bagian dalam saling mengunci dan tidak mudah bergeser.',
      audioText: 'Langkah kedua: Susun tiga bilah bambu tegak sejajar, lalu anyam tiga bilah mendatar secara selang-seling atas, bawah, atas.',
      svg: (
        <svg viewBox="0 0 200 200" className="w-full h-full drop-shadow-md">
          {/* 3 Bilah Tegak */}
          <line x1="68" y1="32" x2="68" y2="162" stroke="#c8ab76" strokeWidth="7" />
          <line x1="100" y1="32" x2="100" y2="162" stroke="#c8ab76" strokeWidth="7" />
          <line x1="132" y1="32" x2="132" y2="162" stroke="#c8ab76" strokeWidth="7" />
          {/* 3 Bilah Mendatar */}
          <line x1="35" y1="65" x2="165" y2="65" stroke="#e2cc9c" strokeWidth="7" />
          <line x1="35" y1="97" x2="165" y2="97" stroke="#e2cc9c" strokeWidth="7" />
          <line x1="35" y1="129" x2="165" y2="129" stroke="#e2cc9c" strokeWidth="7" />
          <text x="100" y="185" fill="#475569" fontSize="11" fontWeight="bold" textAnchor="middle">Anyaman 3x3 Bilah Dalam</text>
        </svg>
      )
    },
    {
      step: 3,
      title: 'Pasang Bingkai Penjepit Luar (4 Sisi)',
      subtitle: 'Membentuk 16 Kotak Rongga (Kisi 4x4)',
      desc: 'Jepit seluruh ujung kisi-kisi di keempat tepinya (atas, bawah, kiri, dan kanan) menggunakan bilah bingkai luar ganda. Sekarang terbentuk 5 baris x 5 kolom bilah yang menghasilkan 16 kotak rongga persegi (4x4)!',
      teacherTip: 'Bantu siswa mengecek agar keempat sudut bingkai membentuk sudut siku 90 derajat yang simetris.',
      audioText: 'Langkah ketiga: Pasang bingkai penjepit di keempat sisi luar hingga terbentuk kotak persegi rapi dengan enam belas rongga.',
      svg: (
        <svg viewBox="0 0 200 200" className="w-full h-full drop-shadow-md">
          {/* 3 Bilah Dalam */}
          <line x1="68" y1="32" x2="68" y2="164" stroke="#c8ab76" strokeWidth="5.5" />
          <line x1="100" y1="32" x2="100" y2="164" stroke="#c8ab76" strokeWidth="5.5" />
          <line x1="132" y1="32" x2="132" y2="164" stroke="#c8ab76" strokeWidth="5.5" />
          <line x1="34" y1="66" x2="166" y2="66" stroke="#e2cc9c" strokeWidth="5.5" />
          <line x1="34" y1="98" x2="166" y2="98" stroke="#e2cc9c" strokeWidth="5.5" />
          <line x1="34" y1="130" x2="166" y2="130" stroke="#e2cc9c" strokeWidth="5.5" />
          {/* Bingkai Penjepit Luar 4 Sisi */}
          <line x1="25" y1="36" x2="175" y2="36" stroke="#b45309" strokeWidth="7.5" strokeLinecap="square" />
          <line x1="25" y1="160" x2="175" y2="160" stroke="#b45309" strokeWidth="7.5" strokeLinecap="square" />
          <line x1="36" y1="25" x2="36" y2="171" stroke="#d97706" strokeWidth="7.5" strokeLinecap="square" />
          <line x1="164" y1="25" x2="164" y2="171" stroke="#d97706" strokeWidth="7.5" strokeLinecap="square" />
          <text x="100" y="190" fill="#475569" fontSize="11" fontWeight="bold" textAnchor="middle">Bingkai Penjepit (Kisi 4x4)</text>
        </svg>
      )
    },
    {
      step: 4,
      title: 'Selipkan 2 Bilah Diagonal (Pola Silang X)',
      subtitle: 'Mengunci Anyaman Tepat Melewati Titik Tengah',
      desc: 'Inilah ciri khas utama Klakat! Ambil 2 bilah bambu panjang, selipkan secara menyilang (diagonal) dari sudut kiri atas ke kanan bawah, dan dari kanan atas ke kiri bawah hingga bertemu di titik pusat membentuk huruf X besar.',
      teacherTip: 'Pastikan kedua bilah silang X diselipkan berselang-seling di antara bilah mendatar dan tegak agar mengunci sangat kuat!',
      audioText: 'Langkah keempat: Selipkan dua bilah bambu panjang secara menyilang membentuk huruf X besar melewati titik tengah klakat.',
      svg: (
        <svg viewBox="0 0 200 200" className="w-full h-full drop-shadow-md">
          {/* Grid tipis sebagai latar */}
          <rect x="36" y="36" width="128" height="124" fill="none" stroke="#d4b483" strokeWidth="6" />
          <line x1="68" y1="36" x2="68" y2="160" stroke="#d4b483" strokeWidth="4.5" />
          <line x1="100" y1="36" x2="100" y2="160" stroke="#d4b483" strokeWidth="4.5" />
          <line x1="132" y1="36" x2="132" y2="160" stroke="#d4b483" strokeWidth="4.5" />
          <line x1="36" y1="67" x2="164" y2="67" stroke="#d4b483" strokeWidth="4.5" />
          <line x1="36" y1="98" x2="164" y2="98" stroke="#d4b483" strokeWidth="4.5" />
          <line x1="36" y1="129" x2="164" y2="129" stroke="#d4b483" strokeWidth="4.5" />
          {/* 2 Bilah Silang X Menonjol */}
          <line x1="48" y1="48" x2="152" y2="148" stroke="#f59e0b" strokeWidth="8" strokeLinecap="round" />
          <line x1="152" y1="48" x2="48" y2="148" stroke="#d97706" strokeWidth="8" strokeLinecap="round" />
          <circle cx="100" cy="98" r="6" fill="#fef08a" stroke="#b45309" strokeWidth="2" />
          <text x="100" y="186" fill="#b45309" fontSize="11" fontWeight="bold" textAnchor="middle">2 Bilah Silang X di Tengah</text>
        </svg>
      )
    },
    {
      step: 5,
      title: 'Kunci & Rapatkan Seluruh Persilangan',
      subtitle: 'Meratakan Posisi Bilah dan Sudut Bingkai',
      desc: 'Tekan dan rapatkan seluruh titik pertemuan bilah kisi-kisi, bingkai luar, dan silang X di tengah. Pastikan posisi kotak-kotak seragam dan tidak ada bilah yang longgar saat klakat diangkat.',
      teacherTip: 'Bantu siswa menekan perlahan titik persilangan bambu agar bilah terkunci rapat tanpa membuat bambu retak.',
      audioText: 'Langkah kelima: Rapatkan seluruh titik persilangan bilah bambu dan bingkai luar agar klakat terasa kokoh dan kuat.',
      svg: (
        <svg viewBox="0 0 200 200" className="w-full h-full drop-shadow-md">
          <rect x="40" y="38" width="120" height="120" fill="#fef9ec" stroke="#b45309" strokeWidth="6" />
          <line x1="50" y1="48" x2="150" y2="148" stroke="#d97706" strokeWidth="6" />
          <line x1="150" y1="48" x2="50" y2="148" stroke="#d97706" strokeWidth="6" />
          <line x1="70" y1="38" x2="70" y2="158" stroke="#c8ab76" strokeWidth="4.5" />
          <line x1="100" y1="38" x2="100" y2="158" stroke="#c8ab76" strokeWidth="4.5" />
          <line x1="130" y1="38" x2="130" y2="158" stroke="#c8ab76" strokeWidth="4.5" />
          <line x1="40" y1="68" x2="160" y2="68" stroke="#c8ab76" strokeWidth="4.5" />
          <line x1="40" y1="98" x2="160" y2="98" stroke="#c8ab76" strokeWidth="4.5" />
          <line x1="40" y1="128" x2="160" y2="128" stroke="#c8ab76" strokeWidth="4.5" />
          {/* Panah merapatkan */}
          <path d="M 18 98 L 33 98" stroke="#059669" strokeWidth="4" strokeLinecap="round" />
          <path d="M 182 98 L 167 98" stroke="#059669" strokeWidth="4" strokeLinecap="round" />
          <text x="100" y="185" fill="#475569" fontSize="11" fontWeight="bold" textAnchor="middle">Rapatkan & Kunci Bingkai</text>
        </svg>
      )
    },
    {
      step: 6,
      title: 'Rapikan Ujung Bilah & Klakat Siap!',
      subtitle: 'Sentuhan Akhir Anyaman Klakat Bali',
      desc: 'Periksa kembali ujung-ujung bilah di sekeliling bingkai. Potong ujung yang terlalu panjang dan sisakan sedikit ujung taji di tiap tepi untuk menahan jepitan. Hore, Klakat buatanmu sudah selesai!',
      teacherTip: 'Berikan apresiasi bintang prestasi kepada setiap siswa yang berhasil menyelesaikan karya kriya Klakat perdananya!',
      audioText: 'Langkah keenam: Rapikan ujung-ujung bilah di tepi bingkai. Hore! Klakat buatanmu sudah selesai, rapi, dan sangat kokoh!',
      svg: (
        <svg viewBox="0 0 200 200" className="w-full h-full drop-shadow-md">
          {/* 2 Bilah Silang X */}
          <line x1="48" y1="48" x2="152" y2="152" stroke="#d97706" strokeWidth="6" strokeLinecap="round" />
          <line x1="152" y1="48" x2="48" y2="152" stroke="#d97706" strokeWidth="6" strokeLinecap="round" />
          {/* 3 Bilah Dalam */}
          <line x1="68" y1="30" x2="68" y2="170" stroke="#c8ab76" strokeWidth="5" />
          <line x1="100" y1="30" x2="100" y2="170" stroke="#c8ab76" strokeWidth="5" />
          <line x1="132" y1="30" x2="132" y2="170" stroke="#c8ab76" strokeWidth="5" />
          <line x1="30" y1="68" x2="170" y2="68" stroke="#e2cc9c" strokeWidth="5" />
          <line x1="30" y1="100" x2="170" y2="100" stroke="#e2cc9c" strokeWidth="5.5" />
          <line x1="30" y1="132" x2="170" y2="132" stroke="#e2cc9c" strokeWidth="5" />
          {/* Bingkai Luar dengan ujung taji rapi */}
          <line x1="24" y1="36" x2="176" y2="36" stroke="#b08d57" strokeWidth="7" strokeLinecap="square" />
          <line x1="24" y1="164" x2="176" y2="164" stroke="#b08d57" strokeWidth="7" strokeLinecap="square" />
          <line x1="36" y1="24" x2="36" y2="176" stroke="#d4b483" strokeWidth="7" strokeLinecap="square" />
          <line x1="164" y1="24" x2="164" y2="176" stroke="#d4b483" strokeWidth="7" strokeLinecap="square" />
          <text x="100" y="194" fill="#b45309" fontSize="11" fontWeight="bold" textAnchor="middle">Klakat Siap Digunakan!</text>
        </svg>
      )
    }
  ];

  const handleNext = () => {
    sound.playPop();
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePrev = () => {
    sound.playPop();
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleStepSelect = (idx) => {
    sound.playPop();
    setCurrentStep(idx);
  };

  const handleSpeakCurrentStep = () => {
    sound.playPop();
    if (isSpeaking) {
      stopSpeech();
      setIsSpeaking(false);
    } else {
      setIsSpeaking(true);
      speakText(steps[currentStep].audioText, () => setIsSpeaking(false));
    }
  };

  const stepData = steps[currentStep];

  return (
    <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-xl border border-amber-100/80 space-y-6">
      {/* Title */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-slate-100 gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-2 bg-amber-50 text-amber-700 rounded-xl">
              <Scissors className="w-5 h-5" />
            </span>
            <h2 className="text-xl sm:text-2xl font-black text-slate-800">
              Tutorial Menganyam Klakat
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Panduan 6 langkah praktis kriya anyaman bambu Bali untuk siswa Kelas 1 - 6 SD.
          </p>
        </div>

        {/* Step Indicator Circles */}
        <div className="flex items-center gap-1.5 bg-slate-100 p-1.5 rounded-2xl">
          {steps.map((s, idx) => (
            <button
              key={idx}
              onClick={() => handleStepSelect(idx)}
              className={`w-8 h-8 rounded-xl text-xs font-black transition-all ${
                currentStep === idx
                  ? 'bg-amber-700 text-white shadow-md scale-105'
                  : currentStep > idx
                  ? 'bg-amber-100 text-amber-800'
                  : 'bg-white text-slate-500 hover:text-slate-800'
              }`}
            >
              {idx + 1}
            </button>
          ))}
        </div>
      </div>

      {/* Main Step Display Container */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-slate-50/70 p-6 rounded-3xl border border-slate-100">
        {/* Left: SVG Diagram */}
        <div className="lg:col-span-5 flex flex-col items-center justify-center">
          <div className="w-64 h-64 sm:w-72 sm:h-72 bg-white rounded-3xl p-5 shadow-inner border border-slate-200 flex items-center justify-center relative overflow-hidden">
            {stepData.svg}
          </div>
          <span className="mt-3 text-xs font-bold text-slate-400">
            Ilustrasi Langkah Ke-{stepData.step} dari 6 (Klakat)
          </span>
        </div>

        {/* Right: Step Description & Teacher Tips */}
        <div className="lg:col-span-7 space-y-4">
          <div className="flex items-center justify-between">
            <span className="px-3 py-1 text-xs font-black rounded-full bg-amber-100 text-amber-800">
              Langkah {stepData.step} dari 6
            </span>

            <button
              onClick={handleSpeakCurrentStep}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all ${
                isSpeaking
                  ? 'bg-rose-500 text-white animate-pulse'
                  : 'bg-amber-50 text-amber-800 border border-amber-200 hover:bg-amber-100'
              }`}
            >
              <Volume2 className="w-4 h-4" />
              {isSpeaking ? 'Hentikan Suara' : 'Dengarkan Narasi'}
            </button>
          </div>

          <div>
            <h3 className="text-xl sm:text-2xl font-black text-slate-800">
              {stepData.title}
            </h3>
            <p className="text-xs font-bold text-amber-700 mt-0.5">
              {stepData.subtitle}
            </p>
          </div>

          <p className="text-sm text-slate-700 leading-relaxed font-medium">
            {stepData.desc}
          </p>

          {/* Teacher's Tips Box */}
          <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 flex items-start gap-3">
            <Lightbulb className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
            <div>
              <h5 className="font-bold text-xs text-amber-900">Tips untuk Guru & Fasilitator GenBI:</h5>
              <p className="text-xs text-amber-800 mt-0.5 leading-relaxed">
                {stepData.teacherTip}
              </p>
            </div>
          </div>

          {/* Navigation Controls */}
          <div className="pt-2 flex items-center justify-between">
            <button
              onClick={handlePrev}
              disabled={currentStep === 0}
              className={`px-4 py-2.5 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all ${
                currentStep === 0
                  ? 'opacity-40 cursor-not-allowed bg-slate-200 text-slate-400'
                  : 'bg-white hover:bg-slate-100 text-slate-700 border border-slate-200 shadow-sm'
              }`}
            >
              <ChevronLeft className="w-4 h-4" />
              Sebelumnya
            </button>

            {currentStep < steps.length - 1 ? (
              <button
                onClick={handleNext}
                className="px-5 py-2.5 rounded-xl bg-amber-700 hover:bg-amber-800 text-white text-xs font-black shadow-md flex items-center gap-1.5 transition-all"
              >
                Langkah Berikutnya
                <ChevronRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                onClick={() => { sound.playSuccess(); setActiveTab('games'); }}
                className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-black shadow-md flex items-center gap-1.5 transition-all"
              >
                Ayo Main Kuis & Puzzle!
                <Sparkles className="w-4 h-4 text-amber-300" />
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
