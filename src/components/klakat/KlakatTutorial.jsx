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
      desc: 'Pilih bambu yang bersih dan baru (sukla), potong sepanjang ±15-18 cm. Belah bambu menjadi bilah-bilah tipis seragam lalu serut kedua sisinya hingga halus agar aman dan lentur saat dianyam.',
      teacherTip: 'Untuk siswa yang masih kecil, kakak fasilitator GenBI menyiapkan bilah bambu yang sudah diserut halus terlebih dahulu agar jari-jari anak aman dan tidak tertusuk serat bambu.',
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
      title: 'Buat Tanda Silang (X) Terlebih Dahulu',
      subtitle: 'Pondasi Awal Menggunakan 2 Bilah Bambu',
      desc: 'Langkah awal menganyam Klakat dimulai dari bagian tengah! Ambil 2 bilah bambu lalu silangkan keduanya membentuk huruf X besar (diagonal) dengan sudut yang seimbang di titik tengah.',
      teacherTip: 'Ajak siswa memegang titik pertemuan silang X dengan ibu jari dan telunjuk agar kedua bilah bambu tidak bergeser saat melangkah ke tahap berikutnya.',
      audioText: 'Langkah kedua: Ambil dua bilah bambu, lalu silangkan terlebih dahulu membentuk huruf X di tengah sebagai pondasi awal klakat.',
      svg: (
        <svg viewBox="0 0 200 200" className="w-full h-full drop-shadow-md">
          {/* Bilah Diagonal 1 (belakang) */}
          <line x1="42" y1="42" x2="158" y2="158" stroke="#c8ab76" strokeWidth="12" strokeLinecap="square" />
          <line x1="42" y1="42" x2="158" y2="158" stroke="#b08d57" strokeWidth="1.5" strokeDasharray="4,3" />
          {/* Bilah Diagonal 2 (depan) */}
          <line x1="158" y1="42" x2="42" y2="158" stroke="#f59e0b" strokeWidth="12" strokeLinecap="square" />
          <line x1="158" y1="42" x2="42" y2="158" stroke="#d97706" strokeWidth="1.5" />
          {/* Titik Tengah */}
          <circle cx="100" cy="100" r="6" fill="#fef08a" stroke="#92400e" strokeWidth="2" />
          <text x="100" y="185" fill="#b45309" fontSize="11" fontWeight="bold" textAnchor="middle">1. Buat Silang X Terlebih Dahulu</text>
        </svg>
      )
    },
    {
      step: 3,
      title: 'Taruh 1 Bilah Horizontal di Belakang Silang X',
      subtitle: 'Menambah Bilah Mendatar Penyangga Tengah',
      desc: 'Ambil 1 bilah bambu lagi, lalu taruh secara mendatar (horizontal) tepat di BELAKANG titik pertemuan silang X. Bilah horizontal di belakang ini akan menahan silang X dan menjadi patokan tengah sebelum membuat kotak-kotaknya.',
      teacherTip: 'Tunjukkan secara perlahan kepada siswa bahwa bilah horizontal berada di belakang silang X sehingga kedua bilah silang X tampak berada di bagian depan.',
      audioText: 'Langkah ketiga: Ambil satu bilah bambu, lalu taruh secara mendatar atau horizontal tepat di belakang titik tengah silang X.',
      svg: (
        <svg viewBox="0 0 200 200" className="w-full h-full drop-shadow-md">
          {/* 1 Bilah Horizontal ditaruh DI BELAKANG Silang X */}
          <rect x="24" y="93" width="152" height="14" rx="2" fill="#059669" stroke="#065f46" strokeWidth="2" />
          {/* Silang X tetap di DEPAN bilah horizontal */}
          <line x1="44" y1="44" x2="156" y2="156" stroke="#e2cc9c" strokeWidth="11" strokeLinecap="square" />
          <line x1="44" y1="44" x2="156" y2="156" stroke="#b08d57" strokeWidth="1.5" />
          <line x1="156" y1="44" x2="44" y2="156" stroke="#f59e0b" strokeWidth="11" strokeLinecap="square" />
          <line x1="156" y1="44" x2="44" y2="156" stroke="#b45309" strokeWidth="1.5" />
          {/* Label panah penunjuk */}
          <text x="100" y="180" fill="#065f46" fontSize="10.5" fontWeight="bold" textAnchor="middle">1 Bilah Horizontal di Belakang Silang X</text>
        </svg>
      )
    },
    {
      step: 4,
      title: 'Mulai Buat Kotak-Kotak Anyaman (Kisi)',
      subtitle: 'Menambahkan Bilah Tegak & Mendatar Mengelilingi Silang',
      desc: 'Setelah silang X dan 1 bilah horizontal di belakangnya terpasang mantap, barulah buat kotak-kotaknya! Selipkan 3 bilah tegak (kiri, tengah, kanan) dan 2 bilah mendatar lagi (atas & bawah) secara selang-seling hingga pola kotak-kotak mulai terbentuk rapi.',
      teacherTip: 'Ajak siswa menyanyikan irama "Atas - Bawah - Atas" saat menyelipkan bilah tegak dan mendatar agar kotak-kotak saling mengunci dan tidak lepas.',
      audioText: 'Langkah keempat: Baru kita buat kotak-kotaknya! Selipkan bilah tegak dan bilah mendatar lainnya secara selang-seling mengelilingi silang X tadi.',
      svg: (
        <svg viewBox="0 0 200 200" className="w-full h-full drop-shadow-md">
          {/* Bilah Horizontal Tengah (belakang) */}
          <line x1="28" y1="98" x2="172" y2="98" stroke="#10b981" strokeWidth="6" />
          {/* Silang X */}
          <line x1="46" y1="46" x2="154" y2="150" stroke="#f59e0b" strokeWidth="6.5" strokeLinecap="round" />
          <line x1="154" y1="46" x2="46" y2="150" stroke="#d97706" strokeWidth="6.5" strokeLinecap="round" />
          {/* 3 Bilah Tegak pembentuk kotak */}
          <line x1="68" y1="28" x2="68" y2="168" stroke="#c8ab76" strokeWidth="6" />
          <line x1="100" y1="28" x2="100" y2="168" stroke="#c8ab76" strokeWidth="6" />
          <line x1="132" y1="28" x2="132" y2="168" stroke="#c8ab76" strokeWidth="6" />
          {/* 2 Bilah Mendatar tambahan (atas & bawah) */}
          <line x1="28" y1="66" x2="172" y2="66" stroke="#e2cc9c" strokeWidth="6" />
          <line x1="28" y1="130" x2="172" y2="130" stroke="#e2cc9c" strokeWidth="6" />
          <text x="100" y="188" fill="#475569" fontSize="11" fontWeight="bold" textAnchor="middle">Buat Kotak-Kotak Anyaman Kisi</text>
        </svg>
      )
    },
    {
      step: 5,
      title: 'Pasang Bingkai Penjepit Luar (4 Sisi)',
      subtitle: 'Membentuk 16 Kotak Rongga (Kisi 4x4) yang Kokoh',
      desc: 'Jepit seluruh ujung bilah di keempat sisi luar (atas, bawah, kiri, dan kanan) menggunakan bilah bingkai luar. Sekarang kotak-kotak kisi 4x4 (16 kotak rongga) beserta silang X di tengahnya sudah terkunci rapat!',
      teacherTip: 'Bantu siswa memastikan keempat sudut bingkai membentuk sudut siku 90 derajat dan tekan perlahan titik persilangan agar kuat.',
      audioText: 'Langkah kelima: Pasang bingkai penjepit di keempat sisi luar agar seluruh kotak kisi empat kali empat dan silang X terkunci rapat.',
      svg: (
        <svg viewBox="0 0 200 200" className="w-full h-full drop-shadow-md">
          {/* Bilah Horizontal Tengah (belakang) */}
          <line x1="34" y1="98" x2="166" y2="98" stroke="#c8ab76" strokeWidth="5" />
          {/* Silang X */}
          <line x1="48" y1="48" x2="152" y2="148" stroke="#d97706" strokeWidth="5.5" strokeLinecap="round" />
          <line x1="152" y1="48" x2="48" y2="148" stroke="#d97706" strokeWidth="5.5" strokeLinecap="round" />
          {/* Kisi Dalam */}
          <line x1="68" y1="32" x2="68" y2="164" stroke="#c8ab76" strokeWidth="4.5" />
          <line x1="100" y1="32" x2="100" y2="164" stroke="#c8ab76" strokeWidth="4.5" />
          <line x1="132" y1="32" x2="132" y2="164" stroke="#c8ab76" strokeWidth="4.5" />
          <line x1="34" y1="67" x2="166" y2="67" stroke="#e2cc9c" strokeWidth="4.5" />
          <line x1="34" y1="129" x2="166" y2="129" stroke="#e2cc9c" strokeWidth="4.5" />
          {/* Bingkai Penjepit Luar 4 Sisi */}
          <line x1="25" y1="36" x2="175" y2="36" stroke="#b45309" strokeWidth="7.5" strokeLinecap="square" />
          <line x1="25" y1="160" x2="175" y2="160" stroke="#b45309" strokeWidth="7.5" strokeLinecap="square" />
          <line x1="36" y1="25" x2="36" y2="171" stroke="#d97706" strokeWidth="7.5" strokeLinecap="square" />
          <line x1="164" y1="25" x2="164" y2="171" stroke="#d97706" strokeWidth="7.5" strokeLinecap="square" />
          <text x="100" y="190" fill="#475569" fontSize="11" fontWeight="bold" textAnchor="middle">Kunci Bingkai Luar 4 Sisi (4x4)</text>
        </svg>
      )
    },
    {
      step: 6,
      title: 'Rapatkan & Rapikan Ujung Bilah — Klakat Siap!',
      subtitle: 'Sentuhan Akhir Anyaman Klakat Bali',
      desc: 'Rapatkan seluruh persilangan bilah agar tidak ada yang longgar. Rapikan ujung-ujung bilah di sekeliling bingkai dengan menyisakan sedikit ujung taji di tiap tepi untuk menahan jepitan. Hore, Klakat buatanmu sudah selesai!',
      teacherTip: 'Berikan apresiasi bintang prestasi kepada setiap siswa yang berhasil menyelesaikan karya kriya Klakat perdananya!',
      audioText: 'Langkah keenam: Rapatkan anyaman dan rapikan ujung-ujung bilah di tepi bingkai. Hore! Klakat buatanmu sudah selesai, rapi, dan sangat kokoh!',
      svg: (
        <svg viewBox="0 0 200 200" className="w-full h-full drop-shadow-md">
          {/* 1 Bilah Horizontal Tengah (belakang silang X) */}
          <line x1="30" y1="100" x2="170" y2="100" stroke="#d4b483" strokeWidth="5.5" />
          {/* 2 Bilah Silang X */}
          <line x1="48" y1="48" x2="152" y2="152" stroke="#d97706" strokeWidth="6" strokeLinecap="round" />
          <line x1="152" y1="48" x2="48" y2="152" stroke="#d97706" strokeWidth="6" strokeLinecap="round" />
          {/* Bilah Kisi Lainnya */}
          <line x1="68" y1="30" x2="68" y2="170" stroke="#c8ab76" strokeWidth="5" />
          <line x1="100" y1="30" x2="100" y2="170" stroke="#c8ab76" strokeWidth="5" />
          <line x1="132" y1="30" x2="132" y2="170" stroke="#c8ab76" strokeWidth="5" />
          <line x1="30" y1="68" x2="170" y2="68" stroke="#e2cc9c" strokeWidth="5" />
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
            Panduan 6 langkah praktis: buat silang X dulu, taruh 1 bambu horizontal di belakangnya, baru buat kotak-kotaknya!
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
