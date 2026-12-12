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
import { sound } from '../utils/sound';

export default function Games({ setActiveTab }) {
  // Game 1: Timeline Puzzle State (4x4 Tipat Sirikan)
  const initialPuzzleItems = [
    { id: 3, text: 'Anyam mendatar selang-seling (Atas - Bawah - Atas - Bawah)' },
    { id: 1, text: 'Belah daun janur & hilangkan lidinya' },
    { id: 4, text: 'Isi beras di Pojok Kiri Atas & kunci rapat' },
    { id: 2, text: 'Buat 4 kolom lilitan tegak di tangan kiri' }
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
      question: 'Berapa helai janur yang digunakan untuk menganyam Tipat Sirikan?',
      options: [
        '4 helai janur dipotong pendek',
        'Hanya 1 helai janur utuh yang lentur',
        '8 helai janur berbeda pohon'
      ],
      correct: 1,
      explanation: 'Tipat Sirikan unik karena hanya dibuat dari 1 helai janur utuh yang melambangkan kerukunan dan persatuan.'
    },
    {
      question: 'Di pojok sebelah mana celah untuk memasukkan beras pada Tipat Sirikan?',
      options: [
        'Tepat di tengah-tengah badan tipat',
        'Pojok Kanan Atas',
        'Pojok Kiri Atas (di dekat sisa janur panjang)'
      ],
      correct: 2,
      explanation: 'Celah pengisian beras berada di Pojok Kiri Atas di tempat janur dilonggarkan sedikit sebelum ditarik kencang.'
    },
    {
      question: 'Berapa banyak kotak anyaman bujur sangkar yang terbentuk pada Tipat Sirikan?',
      options: [
        '16 kotak (pola Sasak 4x4 bujur sangkar)',
        '6 kotak (pola 2x3)',
        '25 kotak (pola 5x5)'
      ],
      correct: 0,
      explanation: 'Pola anyaman Sasak pada Tipat Sirikan menghasilkan bujur sangkar 4x4 dengan total 16 kotak anyaman yang rapi.'
    },
    {
      question: 'Dalam adat istiadat Bali, Tipat Sirikan menjadi sajian khas penting pada upacara apa?',
      options: [
        'Upacara potong gigi saja',
        'Upacara menyambut tahun baru kalender Masehi',
        'Upacara Mejauman / Mepamit (Pernikahan adat)'
      ],
      correct: 2,
      explanation: 'Tipat Sirikan dibawa oleh keluarga mempelai pada Upacara Mejauman sebagai lambang tali persaudaraan yang erat.'
    },
    {
      question: 'Pelajaran budi pekerti apa yang bisa kita teladani dari Tipat Sirikan di sekolah?',
      options: [
        'Belajar sendiri dan tidak mau berteman',
        'Gotong royong, hidup rukun, dan saling menyayangi antar teman',
        'Membeli jajan berlebihan tanpa berbagi'
      ],
      correct: 1,
      explanation: '1 helai janur yang saling mengikat mengajarkan persatuan, kerukunan, dan gotong royong Profil Pelajar Pancasila.'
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
      <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-xl border border-emerald-100/80 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-slate-100 gap-3">
          <div className="flex items-center gap-3">
            <span className="p-2.5 bg-violet-100 text-violet-700 rounded-2xl">
              <ListOrdered className="w-5 h-5" />
            </span>
            <div>
              <h3 className="text-xl font-black text-slate-800">
                Tantangan 1: Urutkan Langkah Pembuatan (Anyaman 4x4)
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
                <span className="w-8 h-8 rounded-xl bg-violet-600 text-white font-black text-xs flex items-center justify-center flex-shrink-0 shadow-sm">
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
                    Hebat! Urutan langkahmu 100% benar!
                  </span>
                ) : (
                  <span className="text-xs font-extrabold text-rose-700 bg-rose-100 px-3 py-1 rounded-full flex items-center gap-1">
                    <XCircle className="w-4 h-4 text-rose-600" />
                    Urutan masih ada yang tertukar. Coba periksa lagi!
                  </span>
                )}
              </div>
            )}
          </div>

          <button
            onClick={checkPuzzle}
            className="w-full sm:w-auto px-6 py-3 rounded-2xl bg-violet-600 hover:bg-violet-700 text-white font-black text-xs shadow-md shadow-violet-200 flex items-center justify-center gap-2 transition-all active:scale-95"
          >
            <Sparkles className="w-4 h-4 text-amber-300" />
            Periksa Urutan Saya
          </button>
        </div>
      </div>

      {/* SECTION 2: 5-QUESTION QUIZ (1 SOAL = 1 ANAK, LANGSUNG BENAR/SALAH) */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-xl border border-emerald-100/80 space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between pb-4 border-b border-slate-100 gap-4">
          <div className="flex items-center gap-3">
            <span className="p-2.5 bg-amber-100 text-amber-700 rounded-2xl">
              <Trophy className="w-5 h-5" />
            </span>
            <div>
              <h3 className="text-xl font-black text-slate-800">
                Tantangan 2: Kuis Cepat Tipat Sirikan
              </h3>
              <p className="text-xs text-slate-500 flex items-center gap-1.5 mt-0.5">
                <Users className="w-3.5 h-3.5 text-emerald-600" />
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
                    ? 'bg-emerald-600 text-white border-emerald-600 shadow-md scale-105'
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
          <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[11px] font-black uppercase text-amber-600 tracking-wider">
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
                cardStyle = 'bg-amber-50 border-amber-400 ring-2 ring-amber-200 text-slate-900 shadow-sm';
                badgeStyle = 'bg-amber-500 text-white';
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
                    <CheckCircle2 className="w-5 h-5 text-amber-600 flex-shrink-0" />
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
                  className="px-6 py-3 rounded-2xl bg-amber-500 hover:bg-amber-600 text-white font-black text-xs shadow-md shadow-amber-200 flex items-center gap-2 disabled:opacity-40 disabled:cursor-not-allowed transition-all active:scale-95"
                >
                  <Sparkles className="w-4 h-4 text-white" />
                  Cek Jawaban Soal {currentQIndex + 1}
                </button>
              ) : currentQIndex < questions.length - 1 ? (
                <button
                  onClick={() => handleSelectQuestion(currentQIndex + 1)}
                  className="px-6 py-3 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-black text-xs shadow-md shadow-emerald-200 flex items-center gap-2 transition-all active:scale-95"
                >
                  Lanjut ke Soal {currentQIndex + 2} (Peserta Berikutnya)
                  <ArrowRight className="w-4 h-4" />
                </button>
              ) : (
                <button
                  onClick={() => { sound.playSuccess(); setActiveTab('sertifikat'); }}
                  className="px-6 py-3 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-black text-xs shadow-lg shadow-emerald-200 flex items-center gap-2 transition-all active:scale-95"
                >
                  <Award className="w-4 h-4 text-amber-300" />
                  Lanjut ke Sertifikat Kelulusan
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
