import React, { useState } from 'react';
import { BookOpen } from 'lucide-react';

interface SafeImageProps {
  src?: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
}

export const SafeImage: React.FC<SafeImageProps> = ({
  src,
  alt,
  className = '',
  fallbackTitle,
}) => {
  const [hasError, setHasError] = useState(false);

  if (!src || hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-sky-100 via-emerald-50 to-amber-50 text-sky-800 p-4 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <BookOpen className="w-8 h-8 mb-2 text-sky-600" />
        <span className="text-xs font-semibold leading-snug line-clamp-2">
          {fallbackTitle || alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
};

interface PlantPartInfo {
  id: string;
  name: string;
  description: string;
  color: string;
}

const PLANT_PARTS: PlantPartInfo[] = [
  {
    id: 'la',
    name: 'Lá cây',
    description: 'Lá cây màu xanh giúp cây đón ánh nắng và tạo không khí trong lành cho khu phố.',
    color: 'text-emerald-700 bg-emerald-50 border-emerald-200',
  },
  {
    id: 'hoa',
    name: 'Hoa tươi',
    description: 'Hoa có nhiều màu sắc đẹp, làm sân Trường Tiểu học Nguyễn Văn Bá thêm rực rỡ.',
    color: 'text-pink-700 bg-pink-50 border-pink-200',
  },
  {
    id: 'qua',
    name: 'Quả ngọt',
    description: 'Quả chứa hạt giúp cây sinh trưởng và mang lại thức ăn bổ dưỡng.',
    color: 'text-orange-700 bg-orange-50 border-orange-200',
  },
  {
    id: 'than',
    name: 'Thân cây',
    description: 'Thân cây đứng vững, nâng đỡ cành lá và dẫn nước từ rễ lên trên.',
    color: 'text-amber-800 bg-amber-50 border-amber-200',
  },
  {
    id: 're',
    name: 'Rễ cây',
    description: 'Rễ cây bám chắc vào đất và hút nước cùng chất dinh dưỡng nuôi cây lớn lên.',
    color: 'text-sky-800 bg-sky-50 border-sky-200',
  },
];

export const PlantPartsDiagram: React.FC<{ onInteract?: () => void }> = ({ onInteract }) => {
  const [selectedId, setSelectedId] = useState<string>('la');
  const activePart = PLANT_PARTS.find((p) => p.id === selectedId) || PLANT_PARTS[0];

  const handleSelect = (id: string) => {
    setSelectedId(id);
    if (onInteract) onInteract();
  };

  return (
    <div className="rounded-2xl border border-emerald-200 bg-white p-5">
      <div className="flex flex-col md:flex-row gap-6 items-center">
        <div className="w-full md:w-1/2 flex justify-center">
          <svg
            viewBox="0 0 280 260"
            className="w-full max-w-[280px] h-auto select-none"
            aria-label="Sơ đồ các bộ phận của cây xanh"
          >
            <rect x="0" y="0" width="280" height="260" rx="18" fill="#F0FDF4" />
            {/* Đất */}
            <path d="M 15 205 Q 140 192 265 205 L 265 245 Q 140 250 15 245 Z" fill="#D97706" opacity="0.25" />
            <line x1="20" y1="204" x2="260" y2="204" stroke="#B45309" strokeWidth="3" strokeLinecap="round" />

            {/* Rễ */}
            <g
              onClick={() => handleSelect('re')}
              className="cursor-pointer transition-opacity hover:opacity-80"
            >
              <path
                d="M140 202 C135 218, 110 226, 92 238 M140 202 C140 222, 142 234, 140 245 M140 202 C148 218, 174 226, 190 238"
                stroke={selectedId === 're' ? '#0284C7' : '#92400E'}
                strokeWidth={selectedId === 're' ? '5' : '4'}
                fill="none"
                strokeLinecap="round"
              />
            </g>

            {/* Thân */}
            <g
              onClick={() => handleSelect('than')}
              className="cursor-pointer transition-opacity hover:opacity-80"
            >
              <path
                d="M132 204 L134 115 L146 115 L148 204 Z"
                fill={selectedId === 'than' ? '#D97706' : '#A16207'}
              />
              <path
                d="M140 140 L108 112 M140 132 L175 108"
                stroke={selectedId === 'than' ? '#D97706' : '#A16207'}
                strokeWidth="7"
                strokeLinecap="round"
              />
            </g>

            {/* Tán lá */}
            <g
              onClick={() => handleSelect('la')}
              className="cursor-pointer transition-transform hover:scale-[1.02]"
              style={{ transformOrigin: '140px 88px' }}
            >
              <circle cx="140" cy="72" r="42" fill={selectedId === 'la' ? '#16A34A' : '#22C55E'} />
              <circle cx="102" cy="94" r="32" fill={selectedId === 'la' ? '#15803D' : '#4ADE80'} />
              <circle cx="178" cy="94" r="32" fill={selectedId === 'la' ? '#15803D' : '#4ADE80'} />
            </g>

            {/* Hoa */}
            <g
              onClick={() => handleSelect('hoa')}
              className="cursor-pointer transition-transform hover:scale-110"
              style={{ transformOrigin: '105px 72px' }}
            >
              <circle cx="105" cy="72" r="10" fill="#F472B6" stroke="#FFFFFF" strokeWidth="2" />
              <circle cx="105" cy="72" r="4" fill="#FACC15" />
            </g>

            {/* Quả */}
            <g
              onClick={() => handleSelect('qua')}
              className="cursor-pointer transition-transform hover:scale-110"
              style={{ transformOrigin: '176px 86px' }}
            >
              <circle cx="176" cy="86" r="11" fill="#FB923C" stroke="#FFFFFF" strokeWidth="2" />
              <path d="M176 75 Q180 70 185 73" stroke="#15803D" strokeWidth="2.5" fill="none" />
            </g>
          </svg>
        </div>

        <div className="w-full md:w-1/2 space-y-3">
          <p className="text-sm font-semibold text-slate-600">
            Bấm vào từng nút hoặc trực tiếp trên hình cây để tìm hiểu:
          </p>
          <div className="flex flex-wrap gap-2">
            {PLANT_PARTS.map((part) => (
              <button
                key={part.id}
                type="button"
                onClick={() => handleSelect(part.id)}
                className={`px-3.5 py-2 rounded-xl text-sm font-semibold border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  selectedId === part.id
                    ? 'bg-emerald-600 text-white border-emerald-600'
                    : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-emerald-50'
                }`}
              >
                {part.name}
              </button>
            ))}
          </div>
          <div className={`p-4 rounded-xl border ${activePart.color}`}>
            <h4 className="font-bold text-base mb-1">{activePart.name}</h4>
            <p className="text-sm leading-relaxed">{activePart.description}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export const TrafficSignalGuide: React.FC = () => {
  const [light, setLight] = useState<'red' | 'yellow' | 'green'>('red');

  const info = {
    red: {
      title: 'Đèn đỏ: Dừng lại',
      desc: 'Khi thấy đèn đỏ, xe cộ và người đi bộ phải dừng lại trước vạch kẻ đường.',
      boxClass: 'bg-red-50 border-red-200 text-red-900',
    },
    yellow: {
      title: 'Đèn vàng: Đi chậm và dừng trước vạch',
      desc: 'Đèn vàng báo hiệu sắp chuyển sang đèn đỏ, em cùng người lớn dừng lại an toàn.',
      boxClass: 'bg-amber-50 border-amber-200 text-amber-900',
    },
    green: {
      title: 'Đèn xanh: Được phép đi',
      desc: 'Khi đèn xanh bật sáng, em quan sát hai bên và nắm tay người lớn đi qua đường.',
      boxClass: 'bg-emerald-50 border-emerald-200 text-emerald-900',
    },
  }[light];

  return (
    <div className="rounded-2xl border border-sky-200 bg-white p-5 flex flex-col sm:flex-row items-center gap-5">
      <div className="bg-slate-800 rounded-2xl p-3 flex sm:flex-col gap-3 shrink-0">
        <button
          type="button"
          onClick={() => setLight('red')}
          aria-label="Chọn đèn đỏ"
          className={`w-11 h-11 rounded-full transition-transform cursor-pointer ${
            light === 'red' ? 'bg-red-500 scale-110 ring-4 ring-red-200' : 'bg-red-900/60'
          }`}
        />
        <button
          type="button"
          onClick={() => setLight('yellow')}
          aria-label="Chọn đèn vàng"
          className={`w-11 h-11 rounded-full transition-transform cursor-pointer ${
            light === 'yellow' ? 'bg-amber-400 scale-110 ring-4 ring-amber-200' : 'bg-amber-900/60'
          }`}
        />
        <button
          type="button"
          onClick={() => setLight('green')}
          aria-label="Chọn đèn xanh"
          className={`w-11 h-11 rounded-full transition-transform cursor-pointer ${
            light === 'green' ? 'bg-emerald-500 scale-110 ring-4 ring-emerald-200' : 'bg-emerald-900/60'
          }`}
        />
      </div>

      <div className={`flex-1 rounded-xl border p-4 w-full ${info.boxClass}`}>
        <p className="text-xs font-semibold uppercase tracking-wide mb-1">
          Bấm vào từng màu đèn để xem ý nghĩa
        </p>
        <h4 className="font-bold text-lg mb-1">{info.title}</h4>
        <p className="text-sm leading-relaxed">{info.desc}</p>
      </div>
    </div>
  );
};
