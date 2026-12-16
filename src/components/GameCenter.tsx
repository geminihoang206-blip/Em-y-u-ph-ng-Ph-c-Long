import React, { useState } from 'react';
import {
  CheckCircle2,
  Gamepad2,
  RotateCcw,
  ShoppingBasket,
  Sparkles,
  Star,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { ASSETS, SCHOOL_NAME } from '../data/curriculum';
import { soundFX } from '../utils/sound';
import { AudioButton } from './AudioControls';
import { SafeImage } from './Illustrations';

type GameId =
  | 'explore-pl'
  | 'sharp-eyes'
  | 'match-pairs'
  | 'true-false'
  | 'go-market'
  | 'traffic-safe';

interface GameCenterProps {
  gameScores: Record<string, number>;
  onSaveScore: (gameId: string, score: number) => void;
}

const GAME_CATALOG: { id: GameId; title: string; subtitle: string; color: string }[] = [
  {
    id: 'explore-pl',
    title: '1. Bé khám phá Phước Long',
    subtitle: 'Trả lời câu hỏi nhận biết trường học và khu phố quanh em',
    color: 'bg-sky-50 border-sky-200 text-sky-900',
  },
  {
    id: 'sharp-eyes',
    title: '2. Ai nhanh mắt hơn?',
    subtitle: 'Tìm nhanh đúng các đồ vật xanh – sạch – an toàn trên bảng',
    color: 'bg-emerald-50 border-emerald-200 text-emerald-900',
  },
  {
    id: 'match-pairs',
    title: '3. Ghép hình đúng',
    subtitle: 'Lật thẻ ghép đúng nghề nghiệp cộng đồng và đồ dùng quen thuộc',
    color: 'bg-amber-50 border-amber-200 text-amber-900',
  },
  {
    id: 'true-false',
    title: '4. Hành động đúng – sai',
    subtitle: 'Phân loại việc nên làm và việc không nên làm mỗi ngày',
    color: 'bg-orange-50 border-orange-200 text-orange-900',
  },
  {
    id: 'go-market',
    title: '5. Bé đi chợ',
    subtitle: 'Chọn đúng thực phẩm tươi ngon giúp mẹ và nói lời lễ phép',
    color: 'bg-pink-50 border-pink-200 text-pink-900',
  },
  {
    id: 'traffic-safe',
    title: '6. Bé tham gia giao thông an toàn',
    subtitle: 'Chọn cách đi đường an toàn cùng ba mẹ và thầy cô',
    color: 'bg-teal-50 border-teal-200 text-teal-900',
  },
];

export const GameCenter: React.FC<GameCenterProps> = ({ gameScores, onSaveScore }) => {
  const [activeGame, setActiveGame] = useState<GameId>('explore-pl');
  const [muted, setMuted] = useState(soundFX.isMuted());

  const toggleSound = () => {
    const next = !muted;
    soundFX.setMuted(next);
    setMuted(next);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="rounded-3xl bg-white border border-orange-200 p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <p className="text-xs font-semibold text-orange-700">
            {SCHOOL_NAME} · Học mà chơi, chơi mà học
          </p>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">
            Góc trò chơi lớp 1
          </h1>
        </div>
        <button
          type="button"
          onClick={toggleSound}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl border border-slate-200 bg-slate-50 hover:bg-slate-100 text-sm font-bold text-slate-800 whitespace-nowrap shrink-0 cursor-pointer"
        >
          {muted ? <VolumeX className="w-4 h-4 text-rose-600" /> : <Volume2 className="w-4 h-4 text-sky-600" />}
          <span>{muted ? 'Đang tắt âm thanh' : 'Âm thanh đang bật'}</span>
        </button>
      </div>

      {/* Game Selector Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {GAME_CATALOG.map((g) => {
          const selected = activeGame === g.id;
          const best = gameScores[g.id] || 0;
          return (
            <button
              key={g.id}
              type="button"
              onClick={() => {
                soundFX.playClick();
                setActiveGame(g.id);
              }}
              className={`p-4 rounded-2xl border text-left transition-all cursor-pointer ${
                selected
                  ? 'bg-orange-600 border-orange-600 text-white shadow-sm'
                  : `${g.color} hover:opacity-95`
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <Gamepad2 className="w-5 h-5 shrink-0" />
                <span className="text-xs font-bold tabular-nums">
                  Cao nhất: {best} điểm
                </span>
              </div>
              <p className="font-extrabold text-base mt-2">{g.title}</p>
              <p className={`text-xs mt-1 leading-relaxed ${selected ? 'text-orange-100' : 'opacity-85'}`}>
                {g.subtitle}
              </p>
            </button>
          );
        })}
      </div>

      {/* Active Game Stage */}
      <div className="rounded-3xl bg-white border border-slate-200 p-6 sm:p-8">
        {activeGame === 'explore-pl' && (
          <QuizGame
            key="explore-pl"
            title="Bé khám phá Phước Long"
            instruction="Đọc kỹ câu hỏi và bấm chọn 1 đáp án đúng nhất về nơi em sống nhé!"
            image={ASSETS.heroNeighborhood}
            questions={[
              {
                q: 'Tên ngôi trường tiểu học thân yêu của em là gì?',
                options: [
                  'TRƯỜNG TIỂU HỌC NGUYỄN VĂN BÁ',
                  'Trường Trung học cơ sở Bình Minh',
                  'Trường Mầm non Hoa Hồng',
                ],
                correct: 0,
              },
              {
                q: 'Phường Phước Long nằm ở thành phố nào?',
                options: ['Thành phố Đà Nẵng', 'Thành phố Hồ Chí Minh', 'Thành phố Hà Nội'],
                correct: 1,
              },
              {
                q: 'Khi đi qua sân trường hoặc công viên, em làm gì để giữ nơi đó sạch đẹp?',
                options: [
                  'Bỏ rác đúng vào thùng rác',
                  'Ngắt hoa mang về nhà',
                  'Vứt giấy xuống bãi cỏ',
                ],
                correct: 0,
              },
              {
                q: 'Gặp cô chú hàng xóm ở khu phố, bạn nhỏ ngoan nên làm gì?',
                options: [
                  'Chạy thật nhanh qua không nói gì',
                  'Mỉm cười và lễ phép chào hỏi',
                  'La hét thật to',
                ],
                correct: 1,
              },
            ]}
            onFinish={(s) => onSaveScore('explore-pl', s)}
          />
        )}

        {activeGame === 'sharp-eyes' && (
          <SharpEyesGame onFinish={(s) => onSaveScore('sharp-eyes', s)} />
        )}

        {activeGame === 'match-pairs' && (
          <MatchPairsGame onFinish={(s) => onSaveScore('match-pairs', s)} />
        )}

        {activeGame === 'true-false' && (
          <TrueFalseGame onFinish={(s) => onSaveScore('true-false', s)} />
        )}

        {activeGame === 'go-market' && (
          <GoMarketGame onFinish={(s) => onSaveScore('go-market', s)} />
        )}

        {activeGame === 'traffic-safe' && (
          <QuizGame
            key="traffic-safe"
            title="Bé tham gia giao thông an toàn"
            instruction="Chọn cách xử lý an toàn nhất khi đi học và đi chơi cùng ba mẹ!"
            image={ASSETS.natureSafety}
            questions={[
              {
                q: 'Khi ngồi sau xe máy cùng ba mẹ, em cần làm gì?',
                options: [
                  'Đội mũ bảo hiểm cài quai chắc chắn và ôm gọn ba mẹ',
                  'Không cần đội mũ bảo hiểm',
                  'Thả cả hai tay ra ngoài',
                ],
                correct: 0,
              },
              {
                q: 'Đèn tín hiệu giao thông chuyển sang màu đỏ, mọi người phải làm gì?',
                options: [
                  'Chạy nhanh qua đường',
                  'Dừng lại trước vạch kẻ đường',
                  'Đi bộ giữa lòng đường',
                ],
                correct: 1,
              },
              {
                q: 'Muốn đi qua đường lớn, học sinh lớp 1 cần làm gì?',
                options: [
                  'Tự chạy một mình qua đường',
                  'Nắm tay người lớn và đi đúng vạch kẻ dành cho người đi bộ',
                  'Vừa đi vừa đá bóng',
                ],
                correct: 1,
              },
              {
                q: 'Khi đi bộ trên đường có vỉa hè, em đi ở phần nào?',
                options: ['Đi trên vỉa hè', 'Đi giữa lòng đường', 'Chạy sang làn xe ô tô'],
                correct: 0,
              },
            ]}
            onFinish={(s) => onSaveScore('traffic-safe', s)}
          />
        )}
      </div>
    </div>
  );
};

/* --- Reusable Final Score Celebration Screen --- */
const GameScoreSummary: React.FC<{
  title: string;
  score: number;
  maxScore: number;
  onReplay: () => void;
}> = ({ title, score, maxScore, onReplay }) => {
  return (
    <div className="rounded-3xl bg-gradient-to-br from-amber-50 via-sky-50 to-emerald-50 border border-amber-200 p-6 sm:p-8 text-center space-y-5 animate-pop-in">
      <div className="flex justify-center items-center gap-4">
        <SafeImage
          src={ASSETS.mascotNam}
          alt="Bạn Nam khen ngợi"
          className="w-16 h-16 sm:w-20 sm:h-20 rounded-full object-cover border-4 border-white shadow-sm"
        />
        <div className="w-14 h-14 rounded-2xl bg-amber-400 text-white flex items-center justify-center shadow-sm">
          <Sparkles className="w-8 h-8" />
        </div>
        <SafeImage
          src={ASSETS.mascotLinh}
          alt="Bạn Linh khen ngợi"
          className="w-16 h-16 sm:w-20 sm:h-20 rounded-full object-cover border-4 border-white shadow-sm"
        />
      </div>

      <div className="space-y-1">
        <p className="text-xs font-bold text-amber-700 uppercase">Hoàn thành trò chơi</p>
        <h3 className="text-2xl font-extrabold text-slate-900">{title}</h3>
        <p className="text-lg font-extrabold text-emerald-700">Chính xác! Bé giỏi quá!</p>
      </div>

      <div className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-white border border-amber-200 shadow-sm">
        <Star className="w-6 h-6 fill-amber-400 text-amber-500" />
        <span className="text-xl font-extrabold text-slate-900 tabular-nums">
          Điểm của bé: {score} / {maxScore}
        </span>
      </div>

      <div>
        <button
          type="button"
          onClick={() => {
            soundFX.playClick();
            onReplay();
          }}
          className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-sky-600 hover:bg-sky-700 text-white font-extrabold text-sm cursor-pointer"
        >
          <RotateCcw className="w-4 h-4" />
          <span>Chơi lại</span>
        </button>
      </div>
    </div>
  );
};

/* --- Game 1 & 6: Multi-round Quiz Game --- */
const QuizGame: React.FC<{
  title: string;
  instruction: string;
  image: string;
  questions: { q: string; options: string[]; correct: number }[];
  onFinish: (score: number) => void;
}> = ({ title, instruction, image, questions, onFinish }) => {
  const [idx, setIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [hadWrongAttempt, setHadWrongAttempt] = useState(false);
  const [finished, setFinished] = useState(false);

  const current = questions[idx];

  const handleChoose = (optIdx: number) => {
    if (picked === current.correct) return;
    setPicked(optIdx);
    if (optIdx === current.correct) {
      soundFX.playSuccess();
      const earned = hadWrongAttempt ? 5 : 10;
      const nextScore = score + earned;
      setScore(nextScore);

      setTimeout(() => {
        if (idx + 1 < questions.length) {
          setIdx((i) => i + 1);
          setPicked(null);
          setHadWrongAttempt(false);
        } else {
          soundFX.playCelebration();
          setFinished(true);
          onFinish(nextScore);
        }
      }, 900);
    } else {
      soundFX.playTryAgain();
      setHadWrongAttempt(true);
    }
  };

  if (finished) {
    return (
      <GameScoreSummary
        title={title}
        score={score}
        maxScore={questions.length * 10}
        onReplay={() => {
          setIdx(0);
          setScore(0);
          setPicked(null);
          setHadWrongAttempt(false);
          setFinished(false);
        }}
      />
    );
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-slate-100">
        <div>
          <h2 className="text-xl font-extrabold text-slate-900">{title}</h2>
          <p className="text-sm text-slate-600">{instruction}</p>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <AudioButton
            text={`${title}. ${instruction}`}
            trackId={`game-inst-${title}`}
            label="NGHE HƯỚNG DẪN"
            size="sm"
            variant="soft"
          />
          <span className="text-sm font-bold text-sky-700 tabular-nums">
            Câu {idx + 1}/{questions.length} · Điểm: {score}
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
        <div className="md:col-span-5 aspect-[4/3] rounded-2xl overflow-hidden border border-slate-200">
          <SafeImage src={image} alt={title} className="w-full h-full object-cover" />
        </div>
        <div className="md:col-span-7 space-y-3">
          <div className="flex items-start justify-between gap-2">
            <h3 className="text-lg sm:text-xl font-bold text-slate-900">{current.q}</h3>
            <AudioButton
              text={`${current.q}. ${current.options.map((o, i) => `Lựa chọn ${i + 1}: ${o}`).join('. ')}`}
              trackId={`game-q-${title}-${idx}`}
              label="Nghe câu hỏi"
              variant="icon"
            />
          </div>
          <div className="space-y-2.5">
            {current.options.map((opt, oIdx) => {
              const isPicked = picked === oIdx;
              const isCorrect = oIdx === current.correct;
              return (
                <div key={oIdx} className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => handleChoose(oIdx)}
                    className={`flex-1 text-left px-4 py-3.5 rounded-2xl border text-sm sm:text-base font-bold transition-colors cursor-pointer ${
                      isPicked && isCorrect
                        ? 'bg-emerald-600 border-emerald-600 text-white'
                        : isPicked && !isCorrect
                        ? 'bg-rose-100 border-rose-300 text-rose-900'
                        : 'bg-slate-50 border-slate-200 hover:bg-sky-50 text-slate-800'
                    }`}
                  >
                    {opt}
                  </button>
                  <AudioButton
                    text={opt}
                    trackId={`game-opt-${title}-${idx}-${oIdx}`}
                    label={`Nghe đáp án ${oIdx + 1}`}
                    variant="icon"
                  />
                </div>
              );
            })}
          </div>
          {picked !== null && (
            <p
              className={`text-base font-extrabold ${
                picked === current.correct ? 'text-emerald-700' : 'text-rose-700'
              }`}
            >
              {picked === current.correct ? 'Chính xác! Bé giỏi quá!' : 'Bé thử lại nhé!'}
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

/* --- Game 2: Ai nhanh mắt hơn? (Visual spotting grid) --- */
const SharpEyesGame: React.FC<{ onFinish: (score: number) => void }> = ({ onFinish }) => {
  const tiles = [
    { id: 1, label: 'Cây xanh', icon: '🌳', isTarget: true },
    { id: 2, label: 'Ổ cắm hở', icon: '⚡', isTarget: false },
    { id: 3, label: 'Thùng rác', icon: '🗑️', isTarget: true },
    { id: 4, label: 'Bông hoa', icon: '🌸', isTarget: true },
    { id: 5, label: 'Kéo sắc', icon: '✂️', isTarget: false },
    { id: 6, label: 'Mũ bảo hiểm', icon: '🪖', isTarget: true },
    { id: 7, label: 'Lửa nóng', icon: '🔥', isTarget: false },
    { id: 8, label: 'Bình tưới cây', icon: '🚿', isTarget: true },
    { id: 9, label: 'Vỏ chai vứt bừa', icon: '🥤', isTarget: false },
  ];

  const targetCount = tiles.filter((t) => t.isTarget).length;
  const [foundIds, setFoundIds] = useState<number[]>([]);
  const [feedback, setFeedback] = useState('');
  const [mistakes, setMistakes] = useState(0);
  const [finished, setFinished] = useState(false);

  const handleTile = (tile: (typeof tiles)[number]) => {
    if (foundIds.includes(tile.id)) return;
    if (tile.isTarget) {
      soundFX.playSuccess();
      const next = [...foundIds, tile.id];
      setFoundIds(next);
      setFeedback('Chính xác! Bé giỏi quá!');
      if (next.length === targetCount) {
        const finalScore = Math.max(20, 50 - mistakes * 5);
        setTimeout(() => {
          soundFX.playCelebration();
          setFinished(true);
          onFinish(finalScore);
        }, 650);
      }
    } else {
      soundFX.playTryAgain();
      setMistakes((m) => m + 1);
      setFeedback('Bé thử lại nhé! Chọn những đồ vật giúp khu phố xanh – sạch – an toàn.');
    }
  };

  if (finished) {
    const finalScore = Math.max(20, 50 - mistakes * 5);
    return (
      <GameScoreSummary
        title="Ai nhanh mắt hơn?"
        score={finalScore}
        maxScore={50}
        onReplay={() => {
          setFoundIds([]);
          setFeedback('');
          setMistakes(0);
          setFinished(false);
        }}
      />
    );
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-slate-100">
        <div>
          <h2 className="text-xl font-extrabold text-slate-900">Ai nhanh mắt hơn?</h2>
          <p className="text-sm text-slate-600">
            Hãy bấm chọn tất cả {targetCount} hình ảnh thân thiện với môi trường và an toàn cho bé!
          </p>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <AudioButton
            text={`Trò chơi Ai nhanh mắt hơn. Hãy bấm chọn tất cả ${targetCount} hình ảnh thân thiện với môi trường và an toàn cho bé!`}
            trackId="game-inst-sharp-eyes"
            label="NGHE HƯỚNG DẪN"
            size="sm"
            variant="soft"
          />
          <span className="text-sm font-bold text-emerald-700 tabular-nums">
            Đã tìm: {foundIds.length}/{targetCount}
          </span>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-3 sm:gap-4 max-w-xl mx-auto">
        {tiles.map((tile) => {
          const found = foundIds.includes(tile.id);
          return (
            <button
              key={tile.id}
              type="button"
              onClick={() => handleTile(tile)}
              className={`p-4 sm:p-5 rounded-2xl border flex flex-col items-center justify-center gap-2 transition-transform cursor-pointer ${
                found
                  ? 'bg-emerald-50 border-emerald-400 text-emerald-900 scale-95'
                  : 'bg-sky-50/70 border-sky-200 hover:bg-sky-100 text-slate-900'
              }`}
            >
              <span className="text-3xl sm:text-4xl" aria-hidden="true">
                {tile.icon}
              </span>
              <span className="text-xs sm:text-sm font-bold text-center">{tile.label}</span>
              {found && <CheckCircle2 className="w-4 h-4 text-emerald-600" />}
            </button>
          );
        })}
      </div>

      {feedback && (
        <p
          className={`text-center text-base font-extrabold ${
            feedback.includes('Chính xác') ? 'text-emerald-700' : 'text-rose-700'
          }`}
        >
          {feedback}
        </p>
      )}
    </div>
  );
};

/* --- Game 3: Ghép hình đúng (Memory Pair Matching) --- */
interface MatchCard {
  uid: number;
  pairId: string;
  label: string;
  icon: string;
}

const INITIAL_CARDS: MatchCard[] = [
  { uid: 1, pairId: 'police', label: 'Chú công an', icon: '👮' },
  { uid: 2, pairId: 'doctor', label: 'Bác sĩ', icon: '🩺' },
  { uid: 3, pairId: 'cleaner', label: 'Cô vệ sinh', icon: '🧹' },
  { uid: 4, pairId: 'teacher', label: 'Cô giáo', icon: '📚' },
  { uid: 5, pairId: 'police', label: 'Đèn giao thông', icon: '🚦' },
  { uid: 6, pairId: 'cleaner', label: 'Thùng rác xanh', icon: '♻️' },
  { uid: 7, pairId: 'teacher', label: 'Bảng lớp học', icon: '🏫' },
  { uid: 8, pairId: 'doctor', label: 'Hộp y tế', icon: '🏥' },
];

const MatchPairsGame: React.FC<{ onFinish: (score: number) => void }> = ({ onFinish }) => {
  const [flipped, setFlipped] = useState<number[]>([]);
  const [matchedPairs, setMatchedPairs] = useState<string[]>([]);
  const [moves, setMoves] = useState(0);
  const [feedback, setFeedback] = useState('');
  const [finished, setFinished] = useState(false);

  const handleCard = (uid: number) => {
    const card = INITIAL_CARDS.find((c) => c.uid === uid);
    if (!card || matchedPairs.includes(card.pairId) || flipped.includes(uid) || flipped.length >= 2) {
      return;
    }

    soundFX.playClick();
    const nextFlipped = [...flipped, uid];
    setFlipped(nextFlipped);

    if (nextFlipped.length === 2) {
      setMoves((m) => m + 1);
      const first = INITIAL_CARDS.find((c) => c.uid === nextFlipped[0])!;
      const second = INITIAL_CARDS.find((c) => c.uid === nextFlipped[1])!;

      if (first.pairId === second.pairId) {
        soundFX.playSuccess();
        const nextMatched = [...matchedPairs, first.pairId];
        setMatchedPairs(nextMatched);
        setFlipped([]);
        setFeedback('Chính xác! Bé giỏi quá!');
        if (nextMatched.length === 4) {
          const finalScore = Math.max(25, 60 - moves * 2);
          setTimeout(() => {
            soundFX.playCelebration();
            setFinished(true);
            onFinish(finalScore);
          }, 700);
        }
      } else {
        soundFX.playTryAgain();
        setFeedback('Bé thử lại nhé!');
        setTimeout(() => {
          setFlipped([]);
        }, 850);
      }
    }
  };

  if (finished) {
    const finalScore = Math.max(25, 60 - Math.max(0, moves - 4) * 3);
    return (
      <GameScoreSummary
        title="Ghép hình đúng"
        score={finalScore}
        maxScore={60}
        onReplay={() => {
          setFlipped([]);
          setMatchedPairs([]);
          setMoves(0);
          setFeedback('');
          setFinished(false);
        }}
      />
    );
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-slate-100">
        <div>
          <h2 className="text-xl font-extrabold text-slate-900">Ghép hình đúng</h2>
          <p className="text-sm text-slate-600">
            Lật mở 2 thẻ cùng cặp (người làm việc và đồ dùng/nơi làm việc phù hợp).
          </p>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <AudioButton
            text="Trò chơi Ghép hình đúng. Lật mở hai thẻ cùng cặp gồm người làm việc và đồ dùng hoặc nơi làm việc phù hợp."
            trackId="game-inst-match-pairs"
            label="NGHE HƯỚNG DẪN"
            size="sm"
            variant="soft"
          />
          <span className="text-sm font-bold text-amber-800 tabular-nums">
            Đã ghép: {matchedPairs.length}/4 cặp · Lượt: {moves}
          </span>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 max-w-2xl mx-auto">
        {INITIAL_CARDS.map((card) => {
          const isOpen = flipped.includes(card.uid) || matchedPairs.includes(card.pairId);
          const isSolved = matchedPairs.includes(card.pairId);
          return (
            <button
              key={card.uid}
              type="button"
              onClick={() => handleCard(card.uid)}
              className={`h-28 rounded-2xl border p-3 flex flex-col items-center justify-center gap-1.5 transition-all cursor-pointer ${
                isSolved
                  ? 'bg-emerald-50 border-emerald-300 text-emerald-900'
                  : isOpen
                  ? 'bg-amber-50 border-amber-400 text-slate-900'
                  : 'bg-sky-600 border-sky-700 text-white hover:bg-sky-700'
              }`}
            >
              {isOpen ? (
                <>
                  <span className="text-3xl" aria-hidden="true">
                    {card.icon}
                  </span>
                  <span className="text-xs sm:text-sm font-bold text-center">{card.label}</span>
                </>
              ) : (
                <span className="text-xl font-extrabold">?</span>
              )}
            </button>
          );
        })}
      </div>

      {feedback && (
        <p
          className={`text-center text-base font-extrabold ${
            feedback.includes('Chính xác') ? 'text-emerald-700' : 'text-rose-700'
          }`}
        >
          {feedback}
        </p>
      )}
    </div>
  );
};

/* --- Game 4: Hành động đúng – sai --- */
const TrueFalseGame: React.FC<{ onFinish: (score: number) => void }> = ({ onFinish }) => {
  const items = [
    { text: 'Xếp hàng ngay ngắn khi vào lớp và khi xuống cầu thang', right: true },
    { text: 'Vẽ bậy lên tường lớp học và ghế đá công viên', right: false },
    { text: 'Nói lời cảm ơn khi được người khác giúp đỡ', right: true },
    { text: 'Đi theo người lạ khi được cho kẹo', right: false },
    { text: 'Tưới nước và chăm sóc cây xanh ở sân trường', right: true },
  ];

  const [step, setStep] = useState(0);
  const [score, setScore] = useState(0);
  const [feedback, setFeedback] = useState('');
  const [finished, setFinished] = useState(false);

  const handleAnswer = (choice: boolean) => {
    const current = items[step];
    if (choice === current.right) {
      soundFX.playSuccess();
      const nextScore = score + 10;
      setScore(nextScore);
      setFeedback('Chính xác! Bé giỏi quá!');
      setTimeout(() => {
        if (step + 1 < items.length) {
          setStep((s) => s + 1);
          setFeedback('');
        } else {
          soundFX.playCelebration();
          setFinished(true);
          onFinish(nextScore);
        }
      }, 750);
    } else {
      soundFX.playTryAgain();
      setFeedback('Bé thử lại nhé!');
    }
  };

  if (finished) {
    return (
      <GameScoreSummary
        title="Hành động đúng – sai"
        score={score}
        maxScore={items.length * 10}
        onReplay={() => {
          setStep(0);
          setScore(0);
          setFeedback('');
          setFinished(false);
        }}
      />
    );
  }

  return (
    <div className="space-y-5 max-w-xl mx-auto text-center">
      <div className="flex items-center justify-between text-sm font-bold text-orange-700 tabular-nums">
        <span>Hành động {step + 1}/{items.length}</span>
        <AudioButton
          text="Trò chơi Hành động đúng sai. Hãy nghe câu và chọn Đúng nếu nên làm, hoặc Sai nếu không nên làm."
          trackId="game-inst-tf"
          label="NGHE HƯỚNG DẪN"
          size="sm"
          variant="soft"
        />
        <span>Điểm: {score}</span>
      </div>

      <div className="rounded-3xl bg-orange-50 border border-orange-200 p-6 sm:p-8 flex items-center justify-between gap-3">
        <p className="text-lg sm:text-xl font-extrabold text-slate-900 leading-relaxed flex-1">
          {items[step].text}
        </p>
        <AudioButton
          text={items[step].text}
          trackId={`game-tf-q-${step}`}
          label="Nghe câu hỏi"
          variant="icon"
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <button
          type="button"
          onClick={() => handleAnswer(true)}
          className="py-4 px-5 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-base cursor-pointer"
        >
          ĐÚNG (Nên làm)
        </button>
        <button
          type="button"
          onClick={() => handleAnswer(false)}
          className="py-4 px-5 rounded-2xl bg-rose-600 hover:bg-rose-700 text-white font-extrabold text-base cursor-pointer"
        >
          SAI (Không nên)
        </button>
      </div>

      {feedback && (
        <p
          className={`text-base font-extrabold ${
            feedback.includes('Chính xác') ? 'text-emerald-700' : 'text-rose-700'
          }`}
        >
          {feedback}
        </p>
      )}
    </div>
  );
};

/* --- Game 5: Bé đi chợ --- */
const GoMarketGame: React.FC<{ onFinish: (score: number) => void }> = ({ onFinish }) => {
  const stallItems = [
    { id: 'rau', name: 'Rau cải xanh', icon: '🥬', needed: true },
    { id: 'cam', name: 'Quả cam tươi', icon: '🍊', needed: true },
    { id: 'ca', name: 'Cà chua đỏ', icon: '🍅', needed: true },
    { id: 'banh', name: 'Kẹo ngọt quá nhiều', icon: '🍬', needed: false },
    { id: 'nuoc', name: 'Nước ngọt có ga', icon: '🥤', needed: false },
    { id: 'hoa', name: 'Bóng bay nhựa', icon: '🎈', needed: false },
  ];

  const [basket, setBasket] = useState<string[]>([]);
  const [politeStep, setPoliteStep] = useState(false);
  const [feedback, setFeedback] = useState('');
  const [finished, setFinished] = useState(false);

  const pickItem = (item: (typeof stallItems)[number]) => {
    if (basket.includes(item.id)) return;
    if (item.needed) {
      soundFX.playSuccess();
      const next = [...basket, item.id];
      setBasket(next);
      setFeedback('Chính xác! Bé giỏi quá!');
      if (next.length === 3) {
        setTimeout(() => {
          setPoliteStep(true);
          setFeedback('');
        }, 700);
      }
    } else {
      soundFX.playTryAgain();
      setFeedback('Bé thử lại nhé! Mẹ dặn mua Rau cải, Quả cam và Cà chua.');
    }
  };

  const pickGreeting = (correct: boolean) => {
    if (correct) {
      soundFX.playCelebration();
      setFinished(true);
      onFinish(40);
    } else {
      soundFX.playTryAgain();
      setFeedback('Bé thử lại nhé! Khi nhận đồ, em nên nói lời thật lễ phép.');
    }
  };

  if (finished) {
    return (
      <GameScoreSummary
        title="Bé đi chợ"
        score={40}
        maxScore={40}
        onReplay={() => {
          setBasket([]);
          setPoliteStep(false);
          setFeedback('');
          setFinished(false);
        }}
      />
    );
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-slate-100">
        <div>
          <h2 className="text-xl font-extrabold text-slate-900">Bé đi chợ cùng mẹ</h2>
          <p className="text-sm text-slate-600">
            Mẹ dặn mua 3 món tươi ngon: <strong>Rau cải xanh, Quả cam tươi, Cà chua đỏ</strong>.
          </p>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <AudioButton
            text="Trò chơi Bé đi chợ cùng mẹ. Mẹ dặn mua ba món tươi ngon là Rau cải xanh, Quả cam tươi và Cà chua đỏ."
            trackId="game-inst-market"
            label="NGHE HƯỚNG DẪN"
            size="sm"
            variant="soft"
          />
          <div className="inline-flex items-center gap-2 text-sm font-bold text-pink-700 tabular-nums">
            <ShoppingBasket className="w-5 h-5" />
            <span>Trong giỏ: {basket.length}/3 món</span>
          </div>
        </div>
      </div>

      {!politeStep ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 max-w-2xl mx-auto">
          {stallItems.map((item) => {
            const inBasket = basket.includes(item.id);
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => pickItem(item)}
                className={`p-4 rounded-2xl border flex flex-col items-center gap-2 transition-colors cursor-pointer ${
                  inBasket
                    ? 'bg-emerald-50 border-emerald-400 text-emerald-900'
                    : 'bg-pink-50/50 border-pink-200 hover:bg-pink-100/70 text-slate-900'
                }`}
              >
                <span className="text-3xl" aria-hidden="true">
                  {item.icon}
                </span>
                <span className="text-sm font-bold">{item.name}</span>
              </button>
            );
          })}
        </div>
      ) : (
        <div className="max-w-xl mx-auto space-y-3 rounded-2xl bg-pink-50 border border-pink-200 p-5">
          <h3 className="font-extrabold text-lg text-slate-900">
            Cô bán hàng đưa giỏ rau quả cho bé. Bé sẽ nói gì?
          </h3>
          <button
            type="button"
            onClick={() => pickGreeting(true)}
            className="w-full text-left p-4 rounded-xl bg-white hover:bg-emerald-50 border border-pink-200 font-bold text-sm sm:text-base cursor-pointer"
          >
            &ldquo;Cháu cảm ơn cô ạ! Cháu chào cô cháu về.&rdquo;
          </button>
          <button
            type="button"
            onClick={() => pickGreeting(false)}
            className="w-full text-left p-4 rounded-xl bg-white hover:bg-rose-50 border border-pink-200 font-bold text-sm sm:text-base cursor-pointer"
          >
            Cầm túi rồi chạy đi ngay không nói gì.
          </button>
        </div>
      )}

      {feedback && (
        <p
          className={`text-center text-base font-extrabold ${
            feedback.includes('Chính xác') ? 'text-emerald-700' : 'text-rose-700'
          }`}
        >
          {feedback}
        </p>
      )}
    </div>
  );
};
