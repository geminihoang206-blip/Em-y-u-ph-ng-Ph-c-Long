import React, { useState } from 'react';
import { CheckCircle2, Info, MapPin, School, ShoppingBag, Trees, Users, Home } from 'lucide-react';
import { SCHOOL_NAME } from '../data/curriculum';
import { MapLocationNode, PageId } from '../types/education';
import { extractYouTubeEmbedUrl } from '../services/storage';
import { soundFX } from '../utils/sound';
import { AudioButton } from './AudioControls';
import { SafeImage } from './Illustrations';
import { MascotGuide } from './MascotGuide';

interface PhuocLongMapProps {
  nodes: MapLocationNode[];
  onNavigate: (page: PageId) => void;
}

export const PhuocLongMap: React.FC<PhuocLongMapProps> = ({ nodes, onNavigate }) => {
  const [selectedId, setSelectedId] = useState<string>(nodes[0]?.id || 'map-school');
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [exploredIds, setExploredIds] = useState<string[]>(['map-school']);

  const activeNode = nodes.find((n) => n.id === selectedId) || nodes[0];
  const embedUrl = extractYouTubeEmbedUrl(activeNode?.videoUrl);

  const handleSelectNode = (nodeId: string) => {
    soundFX.playClick();
    setSelectedId(nodeId);
    setSelectedAnswer(null);
    if (!exploredIds.includes(nodeId)) {
      setExploredIds((prev) => [...prev, nodeId]);
    }
  };

  const handleAnswer = (idx: number) => {
    setSelectedAnswer(idx);
    if (idx === activeNode.correctOptionIndex) {
      soundFX.playSuccess();
    } else {
      soundFX.playTryAgain();
    }
  };

  const getPinIcon = (category: string) => {
    if (category.includes('Trường')) return <School className="w-4 h-4" />;
    if (category.includes('Công viên')) return <Trees className="w-4 h-4" />;
    if (category.includes('Chợ')) return <ShoppingBag className="w-4 h-4" />;
    if (category.includes('Khu dân cư')) return <Home className="w-4 h-4" />;
    return <Users className="w-4 h-4" />;
  };

  return (
    <div className="space-y-6">
      <div className="rounded-3xl bg-white border border-sky-200 p-6 space-y-3">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div>
            <p className="text-xs font-semibold text-emerald-700">
              {SCHOOL_NAME} · Học liệu trực quan lớp 1
            </p>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">
              BẢN ĐỒ KHÁM PHÁ PHƯỜNG PHƯỚC LONG
            </h1>
          </div>
          <p className="text-sm font-semibold text-sky-700 tabular-nums">
            Đã khám phá {exploredIds.length}/{nodes.length} điểm
          </p>
        </div>

        <div className="rounded-2xl bg-sky-50 border border-sky-100 p-3.5 flex items-start gap-2.5 text-xs sm:text-sm text-sky-900">
          <Info className="w-4 h-4 text-sky-600 shrink-0 mt-0.5" />
          <p>
            Đây là bản đồ minh họa phục vụ học tập cho học sinh lớp 1, không thay thế bản đồ địa
            giới hành chính chính thức. Giáo viên có thể cập nhật ảnh chụp thực tế tại{' '}
            <button
              type="button"
              onClick={() => onNavigate('teacher')}
              className="font-bold underline cursor-pointer"
            >
              Góc giáo viên
            </button>
            .
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Interactive Illustrated Map Canvas */}
        <div className="lg:col-span-7 rounded-3xl bg-white border border-emerald-200 p-4 sm:p-5">
          <div className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden bg-[#E7F7EE] border border-emerald-100">
            {/* Illustrated SVG neighborhood map background */}
            <svg
              viewBox="0 0 800 600"
              className="w-full h-full"
              aria-label="Bản đồ minh họa phường Phước Long"
            >
              {/* Soft green parks & ground */}
              <rect width="800" height="600" fill="#E8F8EE" />
              <ellipse cx="630" cy="195" rx="130" ry="95" fill="#BBF7D0" />
              <ellipse cx="180" cy="360" rx="140" ry="110" fill="#E0F2FE" />

              {/* Clean roads */}
              <path
                d="M 0 300 Q 250 285 400 300 T 800 280"
                stroke="#CBD5E1"
                strokeWidth="44"
                fill="none"
              />
              <path
                d="M 0 300 Q 250 285 400 300 T 800 280"
                stroke="#FFFFFF"
                strokeWidth="3"
                strokeDasharray="16 14"
                fill="none"
              />

              <path
                d="M 400 0 Q 390 300 415 600"
                stroke="#CBD5E1"
                strokeWidth="38"
                fill="none"
              />
              <path
                d="M 400 0 Q 390 300 415 600"
                stroke="#FFFFFF"
                strokeWidth="3"
                strokeDasharray="14 14"
                fill="none"
              />

              {/* Decorative trees */}
              {[
                [120, 120],
                [560, 150],
                [690, 210],
                [580, 240],
                [130, 480],
                [670, 480],
              ].map(([cx, cy], idx) => (
                <g key={idx}>
                  <circle cx={cx} cy={cy} r="22" fill="#4ADE80" opacity="0.7" />
                  <circle cx={cx - 8} cy={cy - 6} r="14" fill="#22C55E" opacity="0.7" />
                </g>
              ))}

              {/* Houses illustration */}
              <rect x="110" y="330" width="54" height="40" rx="6" fill="#FDBA74" />
              <polygon points="105,332 137,306 169,332" fill="#EA580C" />
              <rect x="180" y="318" width="46" height="52" rx="6" fill="#93C5FD" />

              {/* School building illustration in center */}
              <rect x="355" y="220" width="94" height="58" rx="8" fill="#FEF08A" stroke="#EAB308" strokeWidth="2" />
              <polygon points="348,224 402,188 456,224" fill="#EF4444" />
            </svg>

            {/* Clickable Pins */}
            {nodes.map((node) => {
              const isSelected = node.id === activeNode?.id;
              const isVisited = exploredIds.includes(node.id);
              return (
                <button
                  key={node.id}
                  type="button"
                  onClick={() => handleSelectNode(node.id)}
                  style={{ left: `${node.xPercent}%`, top: `${node.yPercent}%` }}
                  className={`absolute -translate-x-1/2 -translate-y-1/2 flex items-center gap-1.5 px-3 py-2 rounded-2xl text-xs sm:text-sm font-bold shadow-md border transition-transform duration-150 cursor-pointer whitespace-nowrap ${
                    isSelected
                      ? 'bg-sky-600 text-white border-white scale-105 z-20'
                      : isVisited
                      ? 'bg-white text-emerald-900 border-emerald-400 hover:scale-105 z-10'
                      : 'bg-white text-slate-800 border-sky-300 hover:scale-105 z-10'
                  }`}
                >
                  {getPinIcon(node.category)}
                  <span className="max-w-[140px] truncate">{node.category}</span>
                </button>
              );
            })}
          </div>

          {/* Quick list of nodes below map for easy keyboard/touch access */}
          <div className="mt-4 flex flex-wrap gap-2">
            {nodes.map((node) => (
              <button
                key={node.id}
                type="button"
                onClick={() => handleSelectNode(node.id)}
                className={`px-3 py-2 rounded-xl text-xs sm:text-sm font-semibold border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  node.id === activeNode?.id
                    ? 'bg-sky-600 text-white border-sky-600'
                    : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-sky-50'
                }`}
              >
                {node.title}
              </button>
            ))}
          </div>
        </div>

        {/* Detail Panel */}
        {activeNode && (
          <div className="lg:col-span-5 rounded-3xl bg-white border border-sky-200 p-6 space-y-5">
            <div className="space-y-1">
              <p className="text-xs font-semibold text-sky-700">
                {activeNode.category} ·{' '}
                {activeNode.isIllustrative ? 'Ảnh minh họa' : 'Điểm trường chính'}
              </p>
              <h2 className="text-xl font-extrabold text-slate-900">{activeNode.title}</h2>
            </div>

            <div className="aspect-[4/3] rounded-2xl overflow-hidden bg-sky-50 border border-slate-100">
              <SafeImage
                src={activeNode.imageUrl}
                alt={activeNode.title}
                className="w-full h-full object-cover"
              />
            </div>

            {activeNode.notice && (
              <p className="text-xs text-slate-500 leading-relaxed">{activeNode.notice}</p>
            )}

            <div className="flex items-start justify-between gap-3">
              <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                {activeNode.description}
              </p>
              <AudioButton
                text={`${activeNode.title}. ${activeNode.description}`}
                trackId={`map-desc-${activeNode.id}`}
                label="NGHE ĐỌC"
                variant="icon"
              />
            </div>

            {embedUrl && (
              <div className="aspect-video rounded-2xl overflow-hidden border border-slate-200">
                <iframe
                  src={embedUrl}
                  title={activeNode.title}
                  className="w-full h-full"
                  allowFullScreen
                />
              </div>
            )}

            {/* Mini learning activity */}
            <div className="rounded-2xl bg-amber-50 border border-amber-200 p-4 space-y-3">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="text-xs font-bold text-amber-800 uppercase">Hoạt động khám phá nhanh</p>
                  <p className="font-bold text-sm sm:text-base text-slate-900 mt-1">
                    {activeNode.activityQuestion}
                  </p>
                </div>
                <AudioButton
                  text={`${activeNode.activityQuestion}. ${activeNode.activityOptions.join('. ')}`}
                  trackId={`map-quiz-${activeNode.id}`}
                  label="Nghe câu hỏi"
                  variant="icon"
                />
              </div>
              <div className="space-y-2">
                {activeNode.activityOptions.map((opt, idx) => {
                  const isPicked = selectedAnswer === idx;
                  const isCorrect = idx === activeNode.correctOptionIndex;
                  let btnStyle = 'bg-white border-amber-200 text-slate-800 hover:bg-amber-100/60';
                  if (isPicked && isCorrect) {
                    btnStyle = 'bg-emerald-600 border-emerald-600 text-white';
                  } else if (isPicked && !isCorrect) {
                    btnStyle = 'bg-rose-100 border-rose-300 text-rose-900';
                  }

                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => handleAnswer(idx)}
                      className={`w-full text-left px-4 py-3 rounded-xl border text-sm font-semibold transition-colors cursor-pointer flex items-center justify-between gap-2 ${btnStyle}`}
                    >
                      <span>{opt}</span>
                      {isPicked && isCorrect && <CheckCircle2 className="w-5 h-5 shrink-0" />}
                    </button>
                  );
                })}
              </div>

              {selectedAnswer !== null && (
                <p
                  className={`text-sm font-bold ${
                    selectedAnswer === activeNode.correctOptionIndex
                      ? 'text-emerald-700'
                      : 'text-rose-700'
                  }`}
                >
                  {selectedAnswer === activeNode.correctOptionIndex
                    ? 'Chính xác! Bé giỏi quá!'
                    : 'Bé thử lại nhé!'}
                </p>
              )}
            </div>

            <MascotGuide
              character="nam"
              message="Bấm vào các điểm khác trên bản đồ để khám phá thêm nhiều nơi quanh phường Phước Long nhé!"
              tone="sky"
            />
          </div>
        )}
      </div>
    </div>
  );
};
