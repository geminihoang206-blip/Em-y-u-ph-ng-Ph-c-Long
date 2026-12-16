import React from 'react';
import { SceneIllustrationPreset } from '../../types/education';
import { SafeImage } from '../Illustrations';

interface StorySceneIllustrationProps {
  preset: SceneIllustrationPreset;
  customImageUrl?: string;
  mood?: 'happy' | 'curious' | 'concerned' | 'helping' | 'proud';
  title: string;
  className?: string;
}

const CartoonBoyNam: React.FC<{
  x: number;
  y: number;
  scale?: number;
  mood?: 'happy' | 'curious' | 'concerned' | 'helping' | 'proud';
  helmet?: boolean;
  holdingItem?: 'watering' | 'bag' | 'broom' | 'none';
}> = ({ x, y, scale = 1, mood = 'happy', helmet = false, holdingItem = 'none' }) => (
  <g transform={`translate(${x}, ${y}) scale(${scale})`}>
    {/* Backpack */}
    <rect x="-24" y="18" width="16" height="28" rx="6" fill="#2563EB" />
    {/* Legs & Red Shorts */}
    <rect x="-14" y="54" width="11" height="20" rx="4" fill="#FDBA74" />
    <rect x="3" y="54" width="11" height="20" rx="4" fill="#FDBA74" />
    <rect x="-16" y="42" width="32" height="20" rx="5" fill="#DC2626" />
    {/* Shoes */}
    <rect x="-16" y="72" width="14" height="7" rx="3" fill="#EF4444" />
    <rect x="2" y="72" width="14" height="7" rx="3" fill="#EF4444" />
    {/* White Shirt */}
    <rect x="-18" y="14" width="36" height="30" rx="8" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="1.5" />
    {/* Arms */}
    <path
      d={mood === 'proud' || mood === 'happy' ? 'M-18 20 L-32 6' : 'M-18 20 L-28 36'}
      stroke="#FDBA74"
      strokeWidth="7"
      strokeLinecap="round"
    />
    <path
      d={holdingItem !== 'none' ? 'M18 20 L32 32' : 'M18 20 L28 36'}
      stroke="#FDBA74"
      strokeWidth="7"
      strokeLinecap="round"
    />
    {/* Optional Props */}
    {holdingItem === 'watering' && (
      <g transform="translate(28, 22)">
        <rect x="0" y="4" width="18" height="14" rx="4" fill="#16A34A" />
        <path d="M18 8 L28 2" stroke="#16A34A" strokeWidth="4" strokeLinecap="round" />
      </g>
    )}
    {holdingItem === 'bag' && (
      <g transform="translate(24, 28)">
        <rect x="0" y="0" width="16" height="18" rx="4" fill="#F59E0B" />
      </g>
    )}
    {/* Head */}
    <circle cx="0" cy="-6" r="21" fill="#FED7AA" />
    {/* Hair */}
    <path d="M-21 -10 C-21 -30, 21 -30, 21 -10 C12 -18, -12 -18, -21 -10 Z" fill="#1E293B" />
    {/* Optional Helmet */}
    {helmet && (
      <path d="M-23 -8 C-23 -34, 23 -34, 23 -8 Z" fill="#EF4444" stroke="#FFFFFF" strokeWidth="2" />
    )}
    {/* Eyes & Blush */}
    <circle cx="-7" cy="-6" r="2.6" fill="#0F172A" />
    <circle cx="7" cy="-6" r="2.6" fill="#0F172A" />
    <circle cx="-12" cy="0" r="3" fill="#FDA4AF" opacity="0.65" />
    <circle cx="12" cy="0" r="3" fill="#FDA4AF" opacity="0.65" />
    {/* Mouth by mood */}
    {mood === 'concerned' ? (
      <path d="M-5 6 Q0 2 5 6" stroke="#9A3412" strokeWidth="2.2" fill="none" strokeLinecap="round" />
    ) : (
      <path d="M-6 3 Q0 10 6 3" stroke="#9A3412" strokeWidth="2.2" fill="none" strokeLinecap="round" />
    )}
  </g>
);

const CartoonGirlLinh: React.FC<{
  x: number;
  y: number;
  scale?: number;
  mood?: 'happy' | 'curious' | 'concerned' | 'helping' | 'proud';
  helmet?: boolean;
  holdingItem?: 'watering' | 'bag' | 'basket' | 'none';
}> = ({ x, y, scale = 1, mood = 'happy', helmet = false, holdingItem = 'none' }) => (
  <g transform={`translate(${x}, ${y}) scale(${scale})`}>
    {/* Backpack */}
    <rect x="8" y="18" width="15" height="26" rx="6" fill="#FACC15" />
    {/* Legs */}
    <rect x="-12" y="56" width="9" height="18" rx="4" fill="#FDBA74" />
    <rect x="3" y="56" width="9" height="18" rx="4" fill="#FDBA74" />
    {/* Red Pleated Skirt */}
    <path d="M-16 40 L16 40 L21 60 L-21 60 Z" fill="#DC2626" />
    {/* Shoes */}
    <rect x="-14" y="72" width="13" height="7" rx="3" fill="#EF4444" />
    <rect x="1" y="72" width="13" height="7" rx="3" fill="#EF4444" />
    {/* White Shirt */}
    <rect x="-16" y="14" width="32" height="28" rx="8" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="1.5" />
    {/* Arms */}
    <path
      d={mood === 'proud' || mood === 'happy' ? 'M-16 20 L-30 8' : 'M-16 20 L-26 36'}
      stroke="#FDBA74"
      strokeWidth="6.5"
      strokeLinecap="round"
    />
    <path
      d={holdingItem !== 'none' ? 'M16 20 L30 32' : 'M16 20 L26 36'}
      stroke="#FDBA74"
      strokeWidth="6.5"
      strokeLinecap="round"
    />
    {holdingItem === 'watering' && (
      <g transform="translate(24, 22)">
        <rect x="0" y="4" width="18" height="14" rx="4" fill="#16A34A" />
        <path d="M18 8 L28 2" stroke="#16A34A" strokeWidth="4" strokeLinecap="round" />
      </g>
    )}
    {holdingItem === 'basket' && (
      <g transform="translate(20, 28)">
        <rect x="0" y="4" width="22" height="15" rx="4" fill="#D97706" />
        <path d="M2 4 Q11 -6 20 4" stroke="#92400E" strokeWidth="2.5" fill="none" />
      </g>
    )}
    {holdingItem === 'bag' && (
      <g transform="translate(22, 28)">
        <rect x="0" y="0" width="16" height="18" rx="4" fill="#22C55E" />
      </g>
    )}
    {/* Pigtails */}
    <circle cx="-22" cy="-6" r="8" fill="#1E293B" />
    <circle cx="22" cy="-6" r="8" fill="#1E293B" />
    <circle cx="-18" cy="-12" r="4" fill="#EC4899" />
    <circle cx="18" cy="-12" r="4" fill="#EC4899" />
    {/* Head */}
    <circle cx="0" cy="-6" r="20" fill="#FED7AA" />
    <path d="M-20 -10 C-18 -29, 18 -29, 20 -10 C8 -17, -8 -17, -20 -10 Z" fill="#1E293B" />
    {helmet && (
      <path d="M-22 -8 C-22 -33, 22 -33, 22 -8 Z" fill="#EC4899" stroke="#FFFFFF" strokeWidth="2" />
    )}
    <circle cx="-7" cy="-6" r="2.5" fill="#0F172A" />
    <circle cx="7" cy="-6" r="2.5" fill="#0F172A" />
    <circle cx="-11" cy="0" r="3" fill="#FDA4AF" opacity="0.65" />
    <circle cx="11" cy="0" r="3" fill="#FDA4AF" opacity="0.65" />
    {mood === 'concerned' ? (
      <path d="M-5 6 Q0 2 5 6" stroke="#9A3412" strokeWidth="2.2" fill="none" strokeLinecap="round" />
    ) : (
      <path d="M-6 3 Q0 10 6 3" stroke="#9A3412" strokeWidth="2.2" fill="none" strokeLinecap="round" />
    )}
  </g>
);

export const StorySceneIllustration: React.FC<StorySceneIllustrationProps> = ({
  preset,
  customImageUrl,
  mood = 'happy',
  title,
  className = '',
}) => {
  if (customImageUrl) {
    return (
      <div className={`rounded-2xl overflow-hidden border border-sky-200 bg-sky-50 ${className}`}>
        <SafeImage src={customImageUrl} alt={title} className="w-full h-full object-cover" />
      </div>
    );
  }

  return (
    <div className={`rounded-2xl overflow-hidden border border-sky-200 bg-sky-50 ${className}`}>
      <svg viewBox="0 0 640 360" className="w-full h-auto block" role="img" aria-label={title}>
        {/* Sky Base */}
        <rect width="640" height="360" fill="#E0F2FE" />
        <circle cx="560" cy="60" r="32" fill="#FDE047" />
        <g fill="#FFFFFF" opacity="0.9">
          <ellipse cx="110" cy="65" rx="44" ry="18" />
          <ellipse cx="135" cy="58" rx="30" ry="16" />
          <ellipse cx="380" cy="52" rx="48" ry="16" />
        </g>

        {/* Ground */}
        <rect x="0" y="238" width="640" height="122" fill="#BBF7D0" />

        {/* Scene-specific Environment */}
        {(preset === 'neighborhood-trash' ||
          preset === 'park-discussion' ||
          preset === 'cleaning-together' ||
          preset === 'watering-trees') && (
          <>
            {/* Park trees & path */}
            <path d="M0 280 Q320 250 640 280 L640 360 L0 360 Z" fill="#F1F5F9" />
            <rect x="82" y="140" width="18" height="104" fill="#92400E" />
            <circle cx="91" cy="126" r="46" fill="#22C55E" />
            <rect x="520" y="155" width="16" height="88" fill="#92400E" />
            <circle cx="528" cy="142" r="40" fill="#4ADE80" />
            {/* Small sapling in center */}
            <rect x="316" y="200" width="8" height="46" fill="#78350F" />
            <circle cx="320" cy="190" r="24" fill="#16A34A" />
            {preset === 'neighborhood-trash' && (
              <g>
                <rect x="278" y="242" width="18" height="9" rx="3" fill="#60A5FA" transform="rotate(-12 278 242)" />
                <rect x="342" y="246" width="16" height="10" rx="2" fill="#FDE047" transform="rotate(14 342 246)" />
                <circle cx="298" cy="254" r="6" fill="#CBD5E1" />
              </g>
            )}
            {preset === 'park-discussion' && (
              <g>
                <rect x="240" y="220" width="160" height="14" rx="4" fill="#D97706" />
                <rect x="255" y="234" width="10" height="18" fill="#78350F" />
                <rect x="375" y="234" width="10" height="18" fill="#78350F" />
              </g>
            )}
            {preset === 'cleaning-together' && (
              <g>
                <rect x="440" y="200" width="34" height="46" rx="5" fill="#16A34A" />
                <rect x="480" y="200" width="34" height="46" rx="5" fill="#EAB308" />
                <text x="457" y="226" fontSize="11" fill="#FFFFFF" textAnchor="middle" fontWeight="bold">RÁC</text>
              </g>
            )}
            <CartoonBoyNam
              x={210}
              y={215}
              mood={mood}
              holdingItem={preset === 'watering-trees' ? 'watering' : 'none'}
            />
            <CartoonGirlLinh
              x={405}
              y={218}
              mood={mood}
              holdingItem={preset === 'watering-trees' ? 'watering' : 'none'}
            />
          </>
        )}

        {(preset === 'school-gate-morning' ||
          preset === 'classroom-greeting' ||
          preset === 'school-break-play' ||
          preset === 'classroom-tidy') && (
          <>
            {preset === 'classroom-greeting' || preset === 'classroom-tidy' ? (
              <>
                {/* Classroom Interior */}
                <rect x="0" y="0" width="640" height="245" fill="#FEF9C3" />
                <rect x="0" y="245" width="640" height="115" fill="#FDE68A" />
                {/* Chalkboard */}
                <rect x="170" y="45" width="300" height="125" rx="10" fill="#14532D" stroke="#92400E" strokeWidth="8" />
                <text x="320" y="98" fontSize="16" fill="#FFFFFF" textAnchor="middle" fontWeight="bold">
                  TRƯỜNG TIỂU HỌC NGUYỄN VĂN BÁ
                </text>
                <text x="320" y="128" fontSize="13" fill="#BBF7D0" textAnchor="middle">
                  Lớp 1 chăm ngoan – học giỏi
                </text>
                {/* Desks */}
                <rect x="115" y="240" width="110" height="16" rx="4" fill="#D97706" />
                <rect x="415" y="240" width="110" height="16" rx="4" fill="#D97706" />
              </>
            ) : (
              <>
                {/* School Building Exterior */}
                <rect x="145" y="95" width="350" height="145" rx="8" fill="#FEF08A" stroke="#EAB308" strokeWidth="2" />
                <polygon points="130,100 320,42 510,100" fill="#EF4444" />
                <rect x="210" y="132" width="220" height="32" rx="6" fill="#DC2626" />
                <text x="320" y="153" fontSize="11.5" fill="#FFFFFF" textAnchor="middle" fontWeight="bold">
                  TRƯỜNG TIỂU HỌC NGUYỄN VĂN BÁ
                </text>
                <rect x="290" y="180" width="60" height="60" rx="6" fill="#38BDF8" />
                <rect x="0" y="240" width="640" height="120" fill="#86EFAC" />
              </>
            )}
            <CartoonBoyNam x={235} y={215} mood={mood} />
            <CartoonGirlLinh x={395} y={218} mood={mood} />
          </>
        )}

        {(preset === 'market-entrance' || preset === 'market-veggies' || preset === 'market-polite') && (
          <>
            <rect x="0" y="240" width="640" height="120" fill="#E2E8F0" />
            {/* Market Stall Awning */}
            <rect x="330" y="90" width="260" height="155" rx="10" fill="#FFF7ED" stroke="#FDBA74" strokeWidth="2" />
            <path d="M320 90 L600 90 L585 130 L335 130 Z" fill="#F97316" />
            {/* Fruit & Veg Crates */}
            <rect x="355" y="195" width="65" height="35" rx="6" fill="#22C55E" />
            <circle cx="375" cy="192" r="10" fill="#16A34A" />
            <circle cx="398" cy="192" r="10" fill="#4ADE80" />
            <rect x="435" y="195" width="65" height="35" rx="6" fill="#F59E0B" />
            <circle cx="455" cy="190" r="10" fill="#FB923C" />
            <circle cx="478" cy="190" r="10" fill="#EF4444" />
            {/* Shopkeeper */}
            <circle cx="545" cy="160" r="18" fill="#FED7AA" />
            <rect x="526" y="178" width="38" height="44" rx="8" fill="#EC4899" />
            {/* Mother + Linh */}
            <circle cx="145" cy="155" r="20" fill="#FED7AA" />
            <rect x="125" y="176" width="40" height="72" rx="10" fill="#0EA5E9" />
            <CartoonGirlLinh x={225} y={218} mood={mood} holdingItem="basket" />
          </>
        )}

        {(preset === 'traffic-helmet' ||
          preset === 'traffic-sidewalk' ||
          preset === 'traffic-light' ||
          preset === 'traffic-crosswalk') && (
          <>
            {/* Road & Sidewalk */}
            <rect x="0" y="220" width="640" height="38" fill="#F1F5F9" />
            <rect x="0" y="258" width="640" height="102" fill="#475569" />
            {/* Crosswalk */}
            {[170, 230, 290, 350, 410].map((cx) => (
              <rect key={cx} x={cx} y="272" width="38" height="72" rx="4" fill="#FFFFFF" />
            ))}
            {/* Traffic Light */}
            <rect x="525" y="110" width="10" height="115" fill="#1E293B" />
            <rect x="506" y="60" width="48" height="96" rx="12" fill="#0F172A" />
            <circle cx="530" cy="82" r="11" fill={preset === 'traffic-light' ? '#EF4444' : '#7F1D1D'} />
            <circle cx="530" cy="108" r="11" fill="#92400E" />
            <circle cx="530" cy="134" r="11" fill={preset === 'traffic-crosswalk' ? '#22C55E' : '#14532D'} />

            <CartoonBoyNam
              x={160}
              y={188}
              mood={mood}
              helmet={preset === 'traffic-helmet'}
            />
            <CartoonGirlLinh
              x={275}
              y={preset === 'traffic-crosswalk' ? 235 : 192}
              mood={mood}
              helmet={preset === 'traffic-helmet'}
            />
          </>
        )}

        {(preset === 'neighbor-heavy-bags' ||
          preset === 'neighbor-helping' ||
          preset === 'neighbor-thank-you') && (
          <>
            <rect x="0" y="242" width="640" height="118" fill="#F1F5F9" />
            {/* Warm House */}
            <rect x="380" y="120" width="190" height="122" rx="8" fill="#FEF3C7" stroke="#F59E0B" strokeWidth="2" />
            <polygon points="365,124 475,70 585,124" fill="#EA580C" />
            <rect x="445" y="172" width="54" height="70" rx="5" fill="#92400E" />
            {/* Elderly Neighbor */}
            <circle cx="315" cy="160" r="20" fill="#FED7AA" />
            <circle cx="315" cy="144" r="14" fill="#E2E8F0" />
            <rect x="294" y="180" width="42" height="68" rx="10" fill="#8B5CF6" />
            <CartoonGirlLinh
              x={205}
              y={216}
              mood={mood}
              holdingItem={preset === 'neighbor-helping' ? 'bag' : 'none'}
            />
          </>
        )}

        {(preset === 'explore-houses' ||
          preset === 'explore-school-map' ||
          preset === 'explore-park-family' ||
          preset === 'green-street-happy' ||
          preset === 'celebration-phuoc-long') && (
          <>
            <rect x="0" y="246" width="640" height="114" fill="#86EFAC" />
            {/* Houses & Apartments */}
            <rect x="55" y="140" width="95" height="106" rx="6" fill="#FDBA74" />
            <polygon points="48,142 102,104 156,142" fill="#EA580C" />
            <rect x="480" y="105" width="105" height="141" rx="8" fill="#93C5FD" />
            <rect x="500" y="125" width="24" height="24" rx="4" fill="#FFFFFF" />
            <rect x="540" y="125" width="24" height="24" rx="4" fill="#FFFFFF" />
            <rect x="500" y="165" width="24" height="24" rx="4" fill="#FFFFFF" />
            <rect x="540" y="165" width="24" height="24" rx="4" fill="#FFFFFF" />
            {/* Trees */}
            <circle cx="195" cy="185" r="34" fill="#22C55E" />
            <circle cx="430" cy="185" r="34" fill="#16A34A" />

            {preset === 'celebration-phuoc-long' && (
              <g>
                <circle cx="280" cy="95" r="6" fill="#FACC15" />
                <circle cx="320" cy="75" r="7" fill="#EC4899" />
                <circle cx="365" cy="98" r="6" fill="#0EA5E9" />
              </g>
            )}
            <CartoonBoyNam x={265} y={214} mood={mood} />
            <CartoonGirlLinh x={360} y={216} mood={mood} />
          </>
        )}
      </svg>
    </div>
  );
};
