import React from 'react';
import { ASSETS } from '../data/curriculum';
import { SafeImage } from './Illustrations';

interface MascotGuideProps {
  character?: 'nam' | 'linh' | 'both';
  title?: string;
  message: string;
  tone?: 'sky' | 'green' | 'amber' | 'pink';
}

export const MascotGuide: React.FC<MascotGuideProps> = ({
  character = 'linh',
  title,
  message,
  tone = 'sky',
}) => {
  const toneClasses = {
    sky: 'bg-sky-50 border-sky-200 text-sky-950',
    green: 'bg-emerald-50 border-emerald-200 text-emerald-950',
    amber: 'bg-amber-50 border-amber-200 text-amber-950',
    pink: 'bg-pink-50 border-pink-200 text-pink-950',
  }[tone];

  return (
    <div className={`rounded-2xl border p-4 flex items-center gap-4 ${toneClasses}`}>
      <div className="flex -space-x-2 shrink-0">
        {(character === 'nam' || character === 'both') && (
          <SafeImage
            src={ASSETS.mascotNam}
            alt="Bạn Nam học sinh lớp 1"
            className="w-14 h-14 sm:w-16 sm:h-16 rounded-full object-cover border-2 border-white shadow-sm"
          />
        )}
        {(character === 'linh' || character === 'both') && (
          <SafeImage
            src={ASSETS.mascotLinh}
            alt="Bạn Linh học sinh lớp 1"
            className="w-14 h-14 sm:w-16 sm:h-16 rounded-full object-cover border-2 border-white shadow-sm"
          />
        )}
      </div>
      <div className="min-w-0">
        {title && <p className="font-bold text-sm sm:text-base mb-0.5">{title}</p>}
        <p className="text-sm sm:text-base leading-relaxed">{message}</p>
      </div>
    </div>
  );
};
