import React from 'react';
import { 
  Sparkles, 
  HeartHandshake, 
  Grid, 
  Trees, 
  ShieldCheck, 
  BookOpen, 
  ChevronRight 
} from 'lucide-react';
import { sound } from '../../utils/sound';

export default function KlakatPhilosophy({ setActiveTab }) {
  const pillars = [
    {
      title: 'Kisi-Kisi Bujur Sangkar 4x4',
      subtitle: 'Keseimbangan, Kerapian & Keteraturan',
      icon: Grid,
      badgeColor: 'bg-amber-100 text-amber-800 border-amber-200',
      iconBg: 'bg-amber-50 text-amber-600',
      description: 'Susunan bilah tegak dan mendatar yang membentuk 16 kotak rongga persegi melambangkan keteraturan hidup dan keseimbangan empat penjuru alam. Ini melatih siswa untuk disiplin, teliti, serta menjaga keseimbangan Tri Hita Karana.',
      moral: 'Nilai Karakter: Ketelitian, Disiplin & Keseimbangan Hidup'
    },
    {
      title: 'Dua Bilah Silang X di Tengah',
      subtitle: 'Penguat, Pengunci & Pusat Harmoni',
      icon: HeartHandshake,
      badgeColor: 'bg-rose-100 text-rose-800 border-rose-200',
      iconBg: 'bg-rose-50 text-rose-600',
      description: 'Dua bilah bambu diagonal yang menyilang di titik pusat membuat seluruh bingkai klakat tetap kokoh dan tidak mudah bergeser. Ini mengajarkan bahwa rasa saling menguatkan dan bersatu adalah kunci agar persahabatan dan keluarga tetap harmonis.',
      moral: 'Nilai Kebersamaan: Saling Menguatkan & Menjaga Persatuan'
    },
    {
      title: 'Kearifan Pohon Bambu (Tiing)',
      subtitle: 'Kelenturan, Keteguhan & Hidup Berumpun',
      icon: Trees,
      badgeColor: 'bg-emerald-100 text-emerald-800 border-emerald-200',
      iconBg: 'bg-emerald-50 text-emerald-600',
      description: 'Bambu selalu tumbuh berumpun (gotong royong), memiliki akar kuat menahan tanah, serta lentur mengikuti angin tanpa mudah patah. Anak-anak diajak meneladani bambu: kuat menghadapi tantangan, ulet belajar, dan selalu rendah hati.',
      moral: 'Profil Pelajar Pancasila: Gotong Royong, Ketabahan & Kerendahan Hati'
    }
  ];

  return (
    <div className="space-y-8">
      {/* Title Section */}
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-bold border border-amber-200">
          <BookOpen className="w-3.5 h-3.5 text-amber-700" />
          Kearifan Lokal Anyaman Bambu Bali
        </div>
        <h2 className="text-2xl sm:text-3xl font-black text-slate-800 tracking-tight">
          Filosofi & Nilai Luhur Klakat Bali
        </h2>
        <p className="text-sm text-slate-600 leading-relaxed font-medium">
          Di balik anyaman bilah bambu yang sederhana dan kokoh, tersimpan makna kebersamaan dan pedoman budi pekerti bagi anak Indonesia.
        </p>
      </div>

      {/* 3 Pillars Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {pillars.map((item, idx) => {
          const Icon = item.icon;
          return (
            <div
              key={idx}
              className="bg-white rounded-3xl p-6 shadow-md border border-slate-100 flex flex-col justify-between hover:shadow-xl hover:-translate-y-1 transition-all"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className={`px-2.5 py-1 text-[11px] font-black rounded-lg border ${item.badgeColor}`}>
                    Pilar Ke-{idx + 1}
                  </span>
                  <div className={`p-2.5 rounded-xl ${item.iconBg}`}>
                    <Icon className="w-5 h-5" />
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-black text-slate-800">{item.title}</h3>
                  <p className="text-xs font-bold text-slate-400 mt-0.5">{item.subtitle}</p>
                </div>

                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {item.description}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-100">
                <div className="flex items-start gap-2">
                  <ShieldCheck className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                  <p className="text-[11px] font-bold text-emerald-800">
                    {item.moral}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Upakara & Budaya Story Box */}
      <div className="bg-gradient-to-br from-amber-800 via-amber-900 to-amber-950 text-white rounded-3xl p-6 sm:p-8 shadow-xl relative overflow-hidden">
        <div className="absolute right-0 top-0 w-72 h-72 bg-white/10 rounded-full blur-2xl pointer-events-none" />

        <div className="relative z-10 max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-xs font-extrabold text-amber-200">
            <Sparkles className="w-3.5 h-3.5 text-amber-300" />
            Fungsi Budaya & Tradisi Bali
          </div>

          <h3 className="text-xl sm:text-2xl font-black">
            Peran Klakat dalam Kehidupan Masyarakat Bali
          </h3>

          <p className="text-xs sm:text-sm text-amber-100 leading-relaxed">
            Dalam tradisi masyarakat Bali, <strong>Klakat</strong> adalah anyaman bambu datar berbentuk bujur sangkar yang dibuat dari bambu baru dan bersih (<em>sukla</em>). Klakat digunakan sebagai alas atau tataan suci untuk meletakkan banten, kelengkapan upacara yadnya, hingga sarana syukur atas hasil bumi.
          </p>

          <p className="text-xs sm:text-sm text-amber-100 leading-relaxed">
            Anyaman kisi-kisi yang dikunci kuat oleh dua bilah silang di bagian tengah mencerminkan rasa syukur yang tulus, ketertiban, serta keharmonisan manusia dengan Tuhan, sesama, dan alam sekitar.
          </p>

          <div className="pt-2 flex flex-wrap gap-3">
            <button
              onClick={() => { sound.playPop(); setActiveTab('tutorial'); }}
              className="px-4 py-2.5 rounded-xl bg-amber-400 text-slate-900 hover:bg-amber-300 font-extrabold text-xs shadow flex items-center gap-2 transition-all"
            >
              Pelajari Langkah Menganyamnya <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
