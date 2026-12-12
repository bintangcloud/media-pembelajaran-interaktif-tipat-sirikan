import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import { 
  Trophy, 
  Sparkles, 
  CheckCircle2, 
  XCircle, 
  RotateCcw, 
  ArrowRight, 
  ArrowLeft,
  Award, 
  ListOrdered,
  Users
} from 'lucide-react';
import { sound } from '../../utils/sound';

export default function KlakatGames({ setActiveTab }) {
  // Game 1: Timeline Puzzle (Silang X -> 1 Bambu Horizontal Belakang -> Kotak-Kotak)
  const initialPuzzleItems = [
    { id: 3, text: 'Taruh 1 bilah bambu horizontal tepat di belakang silang X' },
    { id: 1, text: 'Belah dan serut bilah bambu hingga halus dan bersih' },
    { id: 4, text: 'Buat kotak-kotak kisi anyaman 4x4 & kunci bingkai luarnya' },
    { id: 2, text: 'Buat tanda silang (X) terlebih dahulu dengan 2 bilah bambu' }
  ];

  const [puzzleItems, setPuzzleItems] = useState(initialPuzzleItems);
  const [puzzleSuccess, setPuzzleSuccess] = useState(false);
  const [puzzleChecked, setPuzzleChecked] = useState(false);

  const moveItem = (index, direction) => {
    sound.playPop();
    const newItems = [...puzzleItems];
    const targetIdx = index + direction;
    if (targetIdx >= 0 && targetIdx < newItems.length) {
      const temp = newItems[index];
      newItems[index] = newItems[targetIdx];
      newItems[targetIdx] = temp;
      setPuzzleItems(newItems);
      setPuzzleChecked(false);
    }
  };

  const checkPuzzle = () => {
    const isCorrect = puzzleItems.every((item, idx) => item.id === idx + 1);
    setPuzzleChecked(true);
    if (isCorrect) {
      sound.playSuccess();
      setPuzzleSuccess(true);
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 }
      });
    } else {
      sound.playWrong();
      setPuzzleSuccess(false);
    }
  };

  const resetPuzzle = () => {
    sound.playPop();
    setPuzzleItems(initialPuzzleItems);
    setPuzzleChecked(false);
    setPuzzleSuccess(false);
  };

  // Game 2: Per-Question Quiz (1 Soal = 1 Anak, Benar/Salah Langsung, Tanpa Rekap Nilai Akhir)
  const questions = [
    {
      question: 'Bahan alami apakah yang digunakan sebagai bahan utama pembuatan Klakat khas Bali?',
      options: [
        'Kertas karton daur ulang',
        'Bilah bambu (tiing) yang diserut tipis, bersih, dan halus',
        'Plastik cetakan pabrik'
      ],
      correct: 1,
      explanation: 'Klakat dibuat dari bilah bambu pilihan yang bersih (sukla) dan diserut halus.'
    },
    {
      question: 'Apa fungsi utama Klakat dalam tradisi masyarakat Bali?',
      options: [
        'Sebagai alas atau tataan suci banten dan sarana upacara adat Bali',
        'Sebagai alat olahraga di lapangan sekolah',
        'Sebagai wadah pensil di meja belajar'
      ],
      correct: 0,
      explanation: 'Klakat merupakan anyaman bambu datar yang berfungsi sebagai alas atau tataan sarana upacara di Bali.'
    },
    {
      question: 'Berapa banyak kotak rongga kisi-kisi yang terbentuk pada badan Klakat ini?',
      options: [
        '3 kotak rongga segitiga',
        '2 kotak panjang saja',
        '16 kotak rongga (kisi 4x4 dari 5 bilah tegak & 5 bilah mendatar)'
      ],
      correct: 2,
      explanation: 'Kisi-kisi Klakat tersusun dari 5 bilah tegak dan 5 bilah mendatar yang membentuk 16 kotak rongga persegi (4x4).'
    },
    {
      question: 'Apa langkah awal setelah menyiapkan bilah bambu halus saat mulai menganyam Klakat?',
      options: [
        'Langsung memotong bambu menjadi kepingan kecil',
        'Membuat tanda silang (X) dulu, lalu menaruh 1 bilah horizontal di belakangnya',
        'Mengikat semua bambu menjadi satu bundelan bulat'
      ],
      correct: 1,
      explanation: 'Cara membuat Klakat dimulai dengan menyilangkan 2 bilah membentuk X, menaruh 1 bambu horizontal di belakang silang X, barulah menyusun kotak-kotaknya.'
    },
    {
      question: 'Pelajaran budi pekerti apa yang bisa kita teladani dari pohon bambu di lingkungan sekolah?',
      options: [
        'Mau menang sendiri dan suka bertengkar dengan teman',
        'Mudah putus asa saat menghadapi tugas sekolah',
        'Hidup rukun berumpun (gotong royong), ulet, dan selalu rendah hati'
      ],
      correct: 2,
      explanation: 'Pohon bambu mengajarkan hidup berumpun (kebersamaan), lentur, dan kuat menghadapi tantangan.'
    }
  ];

  const [currentQIndex, setCurrentQIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState({});
  const [checkedQuestions, setCheckedQuestions] = useState({});

  const currentQuestion = questions[currentQIndex];
  const selectedOption = selectedAnswers[currentQIndex];
  const isChecked = !!checkedQuestions[currentQIndex];
  const isCorrect = isChecked && selectedOption === currentQuestion.correct;

  const handleSelectOption = (optIdx) => {
    if (isChecked) return;
    sound.playPop();
    setSelectedAnswers({ ...selectedAnswers, [currentQIndex]: optIdx });
  };

  const handleCheckAnswer = () => {
    if (selectedOption === undefined || isChecked) return;
    setCheckedQuestions({ ...checkedQuestions, [currentQIndex]: true });

    if (selectedOption === currentQuestion.correct) {
      sound.playSuccess();
      confetti({
        particleCount: 110,
        spread: 75,
        origin: { y: 0.6 }
      });
    } else {
      sound.playWrong();
    }
  };

  const handleSelectQuestion = (idx) => {
    sound.playPop();
    setCurrentQIndex(idx);
  };

  const handleResetCurrentQuestion = () => {
    sound.playPop();
    const nextSelected = { ...selectedAnswers };
    const nextChecked = { ...checkedQuestions };
    delete nextSelected[currentQIndex];
    delete nextChecked[currentQIndex];
    setSelectedAnswers(nextSelected);
    setCheckedQuestions(nextChecked);
  };

  const handleResetAllQuiz = () => {
    sound.playPop();
    setCurrentQIndex(0);
    setSelectedAnswers({});
    setCheckedQuestions({});
  };

  return (
    <div className="space-y-10">
      {/* SECTION 1: TIMELINE PUZZLE */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-xl border border-amber-100/80 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-slate-100 gap-3">
          <div className="flex items-center gap-3">
            <span className="p-2.5 bg-amber-100 text-amber-800 rounded-2xl">
              <ListOrdered className="w-5 h-5" />
            </span>
            <div>
              <h3 className="text-xl font-black text-slate-800">
                Tantangan 1: Urutkan Tahapan Membuat Klakat
              </h3>
              <p className="text-xs text-slate-500">
                Susun 4 kartu di bawah ini dari langkah pertama hingga langkah terakhir!
              </p>
            </div>
          </div>

          <button
            onClick={resetPuzzle}
            className="px-3 py-1.5 rounded-xl text-xs font-bold text-slate-600 bg-slate-100 hover:bg-slate-200 flex items-center gap-1.5 self-start sm:self-auto"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Acak Ulang
          </button>
        </div>

        {/* Puzzle Drag/Move Cards */}
        <div className="space-y-3">
          {puzzleItems.map((item, idx) => (
            <div
              key={item.id}
              className={`p-4 rounded-2xl border transition-all flex items-center justify-between gap-4 ${
                puzzleChecked
                  ? item.id === idx + 1
                    ? 'bg-emerald-50 border-emerald-300'
                    : 'bg-rose-50 border-rose-300'
                  : 'bg-slate-50/80 border-slate-200 hover:border-slate-300'
              }`}
            >
              <div className="flex items-center gap-3">
                <span className="w-8 h-8 rounded-xl bg-amber-700 text-white font-black text-xs flex items-center justify-center flex-shrink-0 shadow-sm">
                  {idx + 1}
                </span>
                <span className="font-bold text-slate-700 text-sm">{item.text}</span>
              </div>

              <div className="flex items-center gap-1.5 flex-shrink-0">
                <button
                  onClick={() => moveItem(idx, -1)}
                  disabled={idx === 0}
                  className="w-7 h-7 rounded-lg bg-white border border-slate-200 text-slate-600 text-xs font-bold disabled:opacity-30 hover:bg-slate-100 transition-all"
                  title="Pindah ke Atas"
                >
                  ↑
                </button>
                <button
                  onClick={() => moveItem(idx, 1)}
                  disabled={idx === puzzleItems.length - 1}
                  className="w-7 h-7 rounded-lg bg-white border border-slate-200 text-slate-600 text-xs font-bold disabled:opacity-30 hover:bg-slate-100 transition-all"
                  title="Pindah ke Bawah"
                >
                  ↓
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Puzzle Feedback & Check Button */}
        <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            {puzzleChecked && (
              <div className="flex items-center gap-2">
                {puzzleSuccess ? (
                  <span className="text-xs font-extrabold text-emerald-700 bg-emerald-100 px-3 py-1 rounded-full flex items-center gap-1">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                    Hebat! Urutan langkah kriya bambumu 100% tepat!
                  </span>
                ) : (
                  <span className="text-xs font-extrabold text-rose-700 bg-rose-100 px-3 py-1 rounded-full flex items-center gap-1">
                    <XCircle className="w-4 h-4 text-rose-600" />
                    Urutan masih ada yang belum tepat. Coba periksa kembali!
                  </span>
                )}
              </div>
            )}
          </div>

          <button
            onClick={checkPuzzle}
            className="w-full sm:w-auto px-6 py-3 rounded-2xl bg-amber-700 hover:bg-amber-800 text-white font-black text-xs shadow-md shadow-amber-900/20 flex items-center justify-center gap-2 transition-all active:scale-95"
          >
            <Sparkles className="w-4 h-4 text-amber-300" />
            Periksa Urutan Saya
          </button>
        </div>
      </div>

      {/* SECTION 2: 5-QUESTION QUIZ (1 SOAL = 1 ANAK, LANGSUNG BENAR/SALAH) */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-xl border border-amber-100/80 space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between pb-4 border-b border-slate-100 gap-4">
          <div className="flex items-center gap-3">
            <span className="p-2.5 bg-yellow-100 text-yellow-800 rounded-2xl">
              <Trophy className="w-5 h-5" />
            </span>
            <div>
              <h3 className="text-xl font-black text-slate-800">
                Tantangan 2: Kuis Cepat Klakat
              </h3>
              <p className="text-xs text-slate-500 flex items-center gap-1.5 mt-0.5">
                <Users className="w-3.5 h-3.5 text-amber-700" />
                Mode 1 Soal = 1 Siswa Maju (5 Soal) • Langsung cek Benar atau Salah di tiap soal!
              </p>
            </div>
          </div>

          <button
            onClick={handleResetAllQuiz}
            className="px-3 py-1.5 rounded-xl text-xs font-bold text-slate-600 bg-slate-100 hover:bg-slate-200 flex items-center gap-1.5 self-start md:self-auto"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset Semua Soal
          </button>
        </div>

        {/* Question Picker Pills (Peserta 1 - 5) */}
        <div className="flex flex-wrap items-center gap-2">
          {questions.map((q, idx) => {
            const qChecked = !!checkedQuestions[idx];
            const qCorrect = qChecked && selectedAnswers[idx] === q.correct;
            const isActive = currentQIndex === idx;

            return (
              <button
                key={idx}
                onClick={() => handleSelectQuestion(idx)}
                className={`px-3.5 py-2 rounded-xl text-xs font-black flex items-center gap-1.5 border transition-all ${
                  isActive
                    ? 'bg-amber-700 text-white border-amber-700 shadow-md scale-105'
                    : qChecked
                    ? qCorrect
                      ? 'bg-emerald-50 text-emerald-700 border-emerald-300'
                      : 'bg-rose-50 text-rose-700 border-rose-300'
                    : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
                }`}
              >
                <span>Soal {idx + 1}</span>
                {qChecked && (
                  qCorrect ? (
                    <CheckCircle2 className={`w-3.5 h-3.5 ${isActive ? 'text-amber-300' : 'text-emerald-600'}`} />
                  ) : (
                    <XCircle className={`w-3.5 h-3.5 ${isActive ? 'text-rose-200' : 'text-rose-600'}`} />
                  )
                )}
              </button>
            );
          })}
        </div>

        {/* Active Question Card */}
        <div className="space-y-5">
          <div className="p-5 rounded-2xl bg-amber-50/60 border border-amber-200">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[11px] font-black uppercase text-amber-700 tracking-wider">
                Soal {currentQIndex + 1} dari {questions.length} • Giliran Peserta {currentQIndex + 1}
              </span>
              {isChecked && (
                <button
                  onClick={handleResetCurrentQuestion}
                  className="text-[11px] font-bold text-slate-500 hover:text-slate-800 flex items-center gap-1"
                >
                  <RotateCcw className="w-3 h-3" />
                  Ulangi Soal Ini
                </button>
              )}
            </div>
            <h4 className="text-base sm:text-lg font-black text-slate-800 mt-1.5 leading-snug">
              {currentQuestion.question}
            </h4>
          </div>

          {/* Answer Options */}
          <div className="space-y-3">
            {currentQuestion.options.map((optionText, oIdx) => {
              const isSelected = selectedOption === oIdx;
              const isCorrectOption = oIdx === currentQuestion.correct;

              let cardStyle = 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50';
              let badgeStyle = 'bg-slate-100 text-slate-500';

              if (isChecked) {
                if (isCorrectOption) {
                  cardStyle = 'bg-emerald-50 border-emerald-500 ring-2 ring-emerald-200 text-emerald-950 shadow-sm';
                  badgeStyle = 'bg-emerald-600 text-white';
                } else if (isSelected && !isCorrectOption) {
                  cardStyle = 'bg-rose-50 border-rose-400 ring-2 ring-rose-200 text-rose-950';
                  badgeStyle = 'bg-rose-600 text-white';
                } else {
                  cardStyle = 'bg-slate-50/70 border-slate-200 text-slate-400 opacity-75';
                }
              } else if (isSelected) {
                cardStyle = 'bg-amber-50 border-amber-500 ring-2 ring-amber-300 text-slate-900 shadow-sm';
                badgeStyle = 'bg-amber-700 text-white';
              }

              return (
                <button
                  key={oIdx}
                  onClick={() => handleSelectOption(oIdx)}
                  disabled={isChecked}
                  className={`w-full text-left p-4 rounded-2xl border transition-all flex items-center justify-between ${cardStyle} ${
                    isChecked ? 'cursor-default' : 'cursor-pointer'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className={`w-7 h-7 rounded-xl text-xs font-black flex items-center justify-center flex-shrink-0 ${badgeStyle}`}>
                      {String.fromCharCode(65 + oIdx)}
                    </span>
                    <span className="font-bold text-sm">{optionText}</span>
                  </div>

                  {isChecked && isCorrectOption && (
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 flex-shrink-0" />
                  )}
                  {isChecked && isSelected && !isCorrectOption && (
                    <XCircle className="w-5 h-5 text-rose-600 flex-shrink-0" />
                  )}
                  {!isChecked && isSelected && (
                    <CheckCircle2 className="w-5 h-5 text-amber-700 flex-shrink-0" />
                  )}
                </button>
              );
            })}
          </div>

          {/* Instant Per-Question Feedback Banner */}
          {isChecked && (
            <div
              className={`p-5 rounded-2xl border-2 flex items-start gap-3.5 transition-all ${
                isCorrect
                  ? 'bg-emerald-50 border-emerald-400 text-emerald-950'
                  : 'bg-rose-50 border-rose-400 text-rose-950'
              }`}
            >
              <div className={`p-2 rounded-xl flex-shrink-0 ${
                isCorrect ? 'bg-emerald-600 text-white' : 'bg-rose-600 text-white'
              }`}>
                {isCorrect ? <CheckCircle2 className="w-6 h-6" /> : <XCircle className="w-6 h-6" />}
              </div>
              <div className="space-y-1">
                <h5 className={`text-base font-black ${isCorrect ? 'text-emerald-800' : 'text-rose-800'}`}>
                  {isCorrect ? 'JAWABAN BENAR! Hebat Sekali!' : 'JAWABAN MASIH SALAH! Tetap Semangat!'}
                </h5>
                <p className="text-xs sm:text-sm font-medium leading-relaxed opacity-90">
                  {currentQuestion.explanation}
                </p>
              </div>
            </div>
          )}

          {/* Action Buttons */}
          <div className="pt-2 flex flex-wrap items-center justify-between gap-3">
            <button
              onClick={() => handleSelectQuestion(currentQIndex - 1)}
              disabled={currentQIndex === 0}
              className="px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs flex items-center gap-1.5 disabled:opacity-40 disabled:cursor-not-allowed transition-all"
            >
              <ArrowLeft className="w-4 h-4" />
              Soal Sebelumnya
            </button>

            <div className="flex flex-wrap items-center gap-2.5">
              {!isChecked ? (
                <button
                  onClick={handleCheckAnswer}
                  disabled={selectedOption === undefined}
                  className="px-6 py-3 rounded-2xl bg-amber-700 hover:bg-amber-800 text-white font-black text-xs shadow-md shadow-amber-900/20 flex items-center gap-2 disabled:opacity-40 disabled:cursor-not-allowed transition-all active:scale-95"
                >
                  <Sparkles className="w-4 h-4 text-amber-300" />
                  Cek Jawaban Soal {currentQIndex + 1}
                </button>
              ) : currentQIndex < questions.length - 1 ? (
                <button
                  onClick={() => handleSelectQuestion(currentQIndex + 1)}
                  className="px-6 py-3 rounded-2xl bg-amber-700 hover:bg-amber-800 text-white font-black text-xs shadow-md shadow-amber-900/20 flex items-center gap-2 transition-all active:scale-95"
                >
                  Lanjut ke Soal {currentQIndex + 2} (Peserta Berikutnya)
                  <ArrowRight className="w-4 h-4" />
                </button>
              ) : (
                <button
                  onClick={() => { sound.playSuccess(); setActiveTab('sertifikat'); }}
                  className="px-6 py-3 rounded-2xl bg-amber-700 hover:bg-amber-800 text-white font-black text-xs shadow-lg shadow-amber-900/20 flex items-center gap-2 transition-all active:scale-95"
                >
                  <Award className="w-4 h-4 text-amber-300" />
                  Lanjut ke Sertifikat Pengrajin Cilik
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
