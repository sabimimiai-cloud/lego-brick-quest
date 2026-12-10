import React, { useState } from 'react';
import { CategoryId } from '../types/brickQuest';

const COVER_IMAGE_URL = '/src/assets/images/cover_brick_world_1796917610462.jpg';

const CATEGORY_IMAGE_MAP: Record<CategoryId, { src: string; alt: string }> = {
  fantasy: {
    src: '/src/assets/images/cat_fantasy_worlds_1796917610126.jpg',
    alt: 'Brick-built fantasy castle keep and tiny trees on green plates',
  },
  space: {
    src: '/src/assets/images/cat_space_future_1796917610402.jpg',
    alt: 'Brick-built exploration spaceship and friendly helper robot on a lunar surface',
  },
  city: {
    src: '/src/assets/images/cat_city_architecture_1796917611162.jpg',
    alt: 'Brick-built modern city buildings, archway bridge, and street trees',
  },
  nature: {
    src: '/src/assets/images/cat_nature_animals_1796917611722.jpg',
    alt: 'Brick-built woodland fox beside a mossy stream and layered trees',
  },
  vehicles: {
    src: '/src/assets/images/cat_vehicles_machines_1796917612136.jpg',
    alt: 'Brick-built endurance racing car with bright livery on a dark road plate',
  },
  everyday: {
    src: '/src/assets/images/cat_everyday_magic_1796917612600.jpg',
    alt: 'Brick-built cosy cutaway bedroom with bookshelf, lamp, and tiny desk',
  },
};

export const CoverDioramaVisual: React.FC<{ className?: string }> = ({ className = '' }) => {
  const [imgFailed, setImgFailed] = useState(false);

  if (imgFailed) {
    return <CoverWorldIllustration className={className} />;
  }

  return (
    <div
      className={`w-full aspect-[16/9] rounded-3xl overflow-hidden border-[3px] border-[#202020] bg-[#FFFDF5] shadow-[0_14px_32px_rgba(32,32,32,0.18)] ${className}`}
    >
      <img
        src={COVER_IMAGE_URL}
        alt="Macro tabletop scene built from colourful plastic bricks featuring a castle tower, spaceship, robot, and miniature town"
        referrerPolicy="no-referrer"
        onError={() => setImgFailed(true)}
        className="w-full h-full object-cover"
      />
    </div>
  );
};

export const CategoryThumbnail: React.FC<{
  category: CategoryId;
  className?: string;
}> = ({ category, className = '' }) => {
  const [imgFailed, setImgFailed] = useState(false);
  const meta = CATEGORY_IMAGE_MAP[category];

  if (imgFailed) {
    return <CategoryIllustration category={category} className={className} />;
  }

  return (
    <img
      src={meta.src}
      alt={meta.alt}
      referrerPolicy="no-referrer"
      onError={() => setImgFailed(true)}
      className={`w-full h-full object-cover ${className}`}
    />
  );
};

export const BrickStudMark: React.FC<{ className?: string }> = ({ className = 'w-7 h-7' }) => (
  <svg viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
    <rect x="2" y="8" width="32" height="24" rx="5" fill="#F5C900" stroke="#202020" strokeWidth="2.2" />
    <rect x="7" y="4" width="9" height="5" rx="2" fill="#F5C900" stroke="#202020" strokeWidth="2" />
    <rect x="20" y="4" width="9" height="5" rx="2" fill="#F5C900" stroke="#202020" strokeWidth="2" />
    <rect x="8" y="15" width="7" height="10" rx="1.5" fill="#E2231A" />
    <rect x="17" y="15" width="11" height="5" rx="1.5" fill="#0055BF" />
    <rect x="17" y="21" width="11" height="4" rx="1.5" fill="#237841" />
  </svg>
);

export const CoverWorldIllustration: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    viewBox="0 0 680 500"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={`w-full h-auto ${className}`}
    role="img"
    aria-label="Original brick-built world featuring a castle tower, spacecraft, arch bridge, robot companion, and colourful bricks"
  >
    <defs>
      <filter id="brickShadow" x="-10%" y="-10%" width="130%" height="130%">
        <feDropShadow dx="0" dy="10" stdDeviation="8" floodColor="#202020" floodOpacity="0.16" />
      </filter>
      <linearGradient id="tableGlow" x1="0" y1="0" x2="680" y2="500" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#FFFDF5" stopOpacity="0.96" />
        <stop offset="100%" stopColor="#F8E9A1" stopOpacity="0.95" />
      </linearGradient>
    </defs>

    {/* Base studio platform */}
    <rect x="44" y="348" width="592" height="114" rx="24" fill="url(#tableGlow)" stroke="#202020" strokeWidth="3" filter="url(#brickShadow)" />
    {/* Studs across base */}
    {[80, 128, 176, 224, 272, 320, 368, 416, 464, 512, 560].map((x) => (
      <g key={x}>
        <ellipse cx={x} cy="366" rx="13" ry="5" fill="#EDE4C5" stroke="#202020" strokeWidth="1.5" />
        <ellipse cx={x + 18} cy="438" rx="13" ry="5" fill="#EDE4C5" stroke="#202020" strokeWidth="1.5" />
      </g>
    ))}

    {/* Castle Tower (Left) */}
    <g filter="url(#brickShadow)">
      {/* Tower base */}
      <rect x="86" y="210" width="132" height="156" rx="6" fill="#FFFDF5" stroke="#202020" strokeWidth="2.8" />
      {/* Brick seams */}
      <line x1="86" y1="248" x2="218" y2="248" stroke="#202020" strokeWidth="2" strokeOpacity="0.22" />
      <line x1="86" y1="286" x2="218" y2="286" stroke="#202020" strokeWidth="2" strokeOpacity="0.22" />
      <line x1="86" y1="324" x2="218" y2="324" stroke="#202020" strokeWidth="2" strokeOpacity="0.22" />
      {/* Arch door */}
      <path d="M128 366 V318 C128 302 176 302 176 318 V366 Z" fill="#202020" />
      <path d="M136 366 V322 C136 311 168 311 168 322 V366 Z" fill="#0055BF" />
      {/* Window */}
      <rect x="136" y="230" width="32" height="36" rx="16" fill="#F5C900" stroke="#202020" strokeWidth="2.4" />
      {/* Battlements */}
      <rect x="78" y="182" width="38" height="28" rx="3" fill="#E2231A" stroke="#202020" strokeWidth="2.6" />
      <rect x="133" y="182" width="38" height="28" rx="3" fill="#E2231A" stroke="#202020" strokeWidth="2.6" />
      <rect x="188" y="182" width="38" height="28" rx="3" fill="#E2231A" stroke="#202020" strokeWidth="2.6" />
      {/* Turret Spire */}
      <rect x="118" y="128" width="68" height="54" rx="4" fill="#FFFDF5" stroke="#202020" strokeWidth="2.6" />
      <path d="M108 128 L152 68 L196 128 Z" fill="#E2231A" stroke="#202020" strokeWidth="2.8" strokeLinejoin="round" />
      {/* Flag */}
      <line x1="152" y1="68" x2="152" y2="36" stroke="#202020" strokeWidth="3" strokeLinecap="round" />
      <path d="M152 38 L188 48 L152 58 Z" fill="#F5C900" stroke="#202020" strokeWidth="2.2" strokeLinejoin="round" />
    </g>

    {/* Green Arch Bridge & Tree (Center) */}
    <g filter="url(#brickShadow)">
      <path d="M236 366 V300 H392 V366 H356 V332 C356 312 272 312 272 332 V366 Z" fill="#237841" stroke="#202020" strokeWidth="2.8" strokeLinejoin="round" />
      {/* Bridge studs */}
      {[254, 290, 326, 362].map((x) => (
        <rect key={x} x={x} y="291" width="18" height="9" rx="2" fill="#237841" stroke="#202020" strokeWidth="2.2" />
      ))}
      {/* Tree beside bridge */}
      <rect x="404" y="308" width="18" height="58" rx="2" fill="#8D5B32" stroke="#202020" strokeWidth="2.4" />
      <rect x="378" y="264" width="70" height="32" rx="6" fill="#237841" stroke="#202020" strokeWidth="2.6" />
      <rect x="392" y="234" width="44" height="30" rx="6" fill="#2FA358" stroke="#202020" strokeWidth="2.6" />
      <rect x="404" y="224" width="18" height="10" rx="2" fill="#2FA358" stroke="#202020" strokeWidth="2" />
    </g>

    {/* Spacecraft Taking Off (Top Right) */}
    <g transform="translate(320 42) rotate(-14 140 90)" filter="url(#brickShadow)">
      {/* Exhaust flame bricks */}
      <rect x="44" y="102" width="24" height="16" rx="4" fill="#F5C900" stroke="#202020" strokeWidth="2.2" />
      <rect x="20" y="104" width="20" height="12" rx="4" fill="#E2231A" stroke="#202020" strokeWidth="2" />
      {/* Wing */}
      <path d="M72 78 L142 52 L174 84 L72 96 Z" fill="#0055BF" stroke="#202020" strokeWidth="2.6" strokeLinejoin="round" />
      {/* Fuselage */}
      <rect x="68" y="84" width="138" height="44" rx="10" fill="#FFFDF5" stroke="#202020" strokeWidth="2.8" />
      <rect x="68" y="108" width="138" height="20" rx="4" fill="#0055BF" stroke="#202020" strokeWidth="2.4" />
      {/* Nose */}
      <path d="M206 84 L250 106 L206 128 Z" fill="#E2231A" stroke="#202020" strokeWidth="2.6" strokeLinejoin="round" />
      {/* Canopy */}
      <path d="M126 84 C132 58 176 58 184 84 Z" fill="#7DD3FC" stroke="#202020" strokeWidth="2.6" />
      {/* Studs on wing */}
      <rect x="92" y="75" width="16" height="7" rx="2" fill="#FFFDF5" stroke="#202020" strokeWidth="2" />
    </g>

    {/* Friendly Brick Robot (Right) */}
    <g filter="url(#brickShadow)">
      {/* Legs */}
      <rect x="488" y="324" width="26" height="42" rx="4" fill="#0055BF" stroke="#202020" strokeWidth="2.6" />
      <rect x="528" y="324" width="26" height="42" rx="4" fill="#0055BF" stroke="#202020" strokeWidth="2.6" />
      {/* Torso */}
      <rect x="478" y="256" width="86" height="68" rx="8" fill="#E2231A" stroke="#202020" strokeWidth="2.8" />
      <rect x="496" y="274" width="50" height="32" rx="4" fill="#FFFDF5" stroke="#202020" strokeWidth="2.2" />
      <circle cx="511" cy="290" r="6" fill="#F5C900" stroke="#202020" strokeWidth="1.8" />
      <rect x="524" y="284" width="14" height="12" rx="2" fill="#237841" stroke="#202020" strokeWidth="1.8" />
      {/* Arms */}
      <rect x="454" y="268" width="24" height="18" rx="4" fill="#F5C900" stroke="#202020" strokeWidth="2.4" />
      <rect x="564" y="246" width="22" height="38" rx="4" fill="#F5C900" stroke="#202020" strokeWidth="2.4" />
      {/* Head */}
      <rect x="492" y="200" width="58" height="52" rx="8" fill="#FFFDF5" stroke="#202020" strokeWidth="2.8" />
      <rect x="502" y="216" width="38" height="18" rx="5" fill="#202020" />
      <circle cx="514" cy="225" r="4" fill="#F5C900" />
      <circle cx="528" cy="225" r="4" fill="#F5C900" />
      {/* Antenna */}
      <rect x="516" y="182" width="10" height="18" rx="2" fill="#0055BF" stroke="#202020" strokeWidth="2.2" />
      <circle cx="521" cy="176" r="7" fill="#F5C900" stroke="#202020" strokeWidth="2.2" />
    </g>

    {/* Foreground Loose Tactile Bricks */}
    <g filter="url(#brickShadow)">
      {/* Red 2x4 brick */}
      <rect x="92" y="384" width="84" height="34" rx="5" fill="#E2231A" stroke="#202020" strokeWidth="2.6" />
      <rect x="104" y="374" width="16" height="10" rx="2" fill="#E2231A" stroke="#202020" strokeWidth="2.2" />
      <rect x="128" y="374" width="16" height="10" rx="2" fill="#E2231A" stroke="#202020" strokeWidth="2.2" />
      <rect x="152" y="374" width="16" height="10" rx="2" fill="#E2231A" stroke="#202020" strokeWidth="2.2" />

      {/* Blue 2x2 brick */}
      <rect x="214" y="394" width="52" height="32" rx="5" fill="#0055BF" stroke="#202020" strokeWidth="2.6" />
      <rect x="223" y="384" width="14" height="10" rx="2" fill="#0055BF" stroke="#202020" strokeWidth="2.2" />
      <rect x="243" y="384" width="14" height="10" rx="2" fill="#0055BF" stroke="#202020" strokeWidth="2.2" />

      {/* Yellow 2x3 brick */}
      <rect x="330" y="388" width="68" height="34" rx="5" fill="#F5C900" stroke="#202020" strokeWidth="2.6" />
      <rect x="342" y="378" width="16" height="10" rx="2" fill="#F5C900" stroke="#202020" strokeWidth="2.2" />
      <rect x="368" y="378" width="16" height="10" rx="2" fill="#F5C900" stroke="#202020" strokeWidth="2.2" />
    </g>
  </svg>
);

export const CategoryIllustration: React.FC<{
  category: CategoryId;
  className?: string;
}> = ({ category, className = '' }) => {
  switch (category) {
    case 'fantasy':
      return (
        <svg viewBox="0 0 400 280" fill="none" className={`w-full h-full ${className}`} aria-hidden="true">
          <rect width="400" height="280" fill="#FDF2F2" />
          <circle cx="318" cy="64" r="34" fill="#F5C900" fillOpacity="0.45" />
          {/* Hill base */}
          <rect x="36" y="214" width="328" height="36" rx="10" fill="#237841" stroke="#202020" strokeWidth="2.5" />
          {/* Castle Keep */}
          <rect x="116" y="106" width="136" height="108" rx="6" fill="#FFFDF5" stroke="#202020" strokeWidth="2.5" />
          <rect x="104" y="84" width="32" height="24" rx="3" fill="#E2231A" stroke="#202020" strokeWidth="2.5" />
          <rect x="168" y="84" width="32" height="24" rx="3" fill="#E2231A" stroke="#202020" strokeWidth="2.5" />
          <rect x="232" y="84" width="32" height="24" rx="3" fill="#E2231A" stroke="#202020" strokeWidth="2.5" />
          <path d="M164 214 V162 C164 148 204 148 204 162 V214 Z" fill="#202020" />
          {/* Side Spire */}
          <rect x="252" y="128" width="52" height="86" rx="4" fill="#FFFDF5" stroke="#202020" strokeWidth="2.5" />
          <path d="M244 128 L278 72 L312 128 Z" fill="#E2231A" stroke="#202020" strokeWidth="2.5" strokeLinejoin="round" />
          <line x1="278" y1="72" x2="278" y2="48" stroke="#202020" strokeWidth="2.5" />
          <path d="M278 50 L304 58 L278 66 Z" fill="#F5C900" stroke="#202020" strokeWidth="2" />
          {/* Tree */}
          <rect x="64" y="172" width="16" height="42" fill="#8D5B32" stroke="#202020" strokeWidth="2.2" />
          <rect x="46" y="138" width="52" height="34" rx="6" fill="#237841" stroke="#202020" strokeWidth="2.4" />
        </svg>
      );
    case 'space':
      return (
        <svg viewBox="0 0 400 280" fill="none" className={`w-full h-full ${className}`} aria-hidden="true">
          <rect width="400" height="280" fill="#EFF5FC" />
          {/* Planet ring */}
          <circle cx="304" cy="72" r="28" fill="#F5C900" stroke="#202020" strokeWidth="2.4" />
          <ellipse cx="304" cy="76" rx="48" ry="12" stroke="#0055BF" strokeWidth="3" transform="rotate(-14 304 76)" />
          {/* Lunar Plate */}
          <rect x="40" y="218" width="320" height="32" rx="10" fill="#D8E2EF" stroke="#202020" strokeWidth="2.5" />
          {/* Spacecraft */}
          <g transform="translate(52 68) rotate(-10 120 70)">
            <rect x="66" y="68" width="128" height="38" rx="8" fill="#FFFDF5" stroke="#202020" strokeWidth="2.5" />
            <path d="M194 68 L234 87 L194 106 Z" fill="#E2231A" stroke="#202020" strokeWidth="2.5" strokeLinejoin="round" />
            <path d="M84 68 L138 40 L166 68 Z" fill="#0055BF" stroke="#202020" strokeWidth="2.5" strokeLinejoin="round" />
            <path d="M126 68 C132 48 168 48 174 68 Z" fill="#7DD3FC" stroke="#202020" strokeWidth="2.4" />
            <rect x="38" y="79" width="28" height="16" rx="4" fill="#F5C900" stroke="#202020" strokeWidth="2.2" />
          </g>
          {/* Mini Bot */}
          <rect x="282" y="168" width="44" height="50" rx="6" fill="#0055BF" stroke="#202020" strokeWidth="2.4" />
          <rect x="290" y="140" width="28" height="28" rx="5" fill="#FFFDF5" stroke="#202020" strokeWidth="2.4" />
          <circle cx="300" cy="154" r="3.5" fill="#F5C900" />
          <circle cx="310" cy="154" r="3.5" fill="#F5C900" />
        </svg>
      );
    case 'city':
      return (
        <svg viewBox="0 0 400 280" fill="none" className={`w-full h-full ${className}`} aria-hidden="true">
          <rect width="400" height="280" fill="#F4F3EF" />
          {/* Base plate */}
          <rect x="36" y="216" width="328" height="32" rx="10" fill="#D6D3C9" stroke="#202020" strokeWidth="2.5" />
          {/* Tall Building */}
          <rect x="74" y="70" width="76" height="146" rx="5" fill="#202020" stroke="#202020" strokeWidth="2.5" />
          {[90, 122, 154].map((y) => (
            <g key={y}>
              <rect x="88" y={y} width="18" height="18" rx="2" fill="#F5C900" />
              <rect x="118" y={y} width="18" height="18" rx="2" fill="#FFFDF5" />
            </g>
          ))}
          {/* Modern Cantilever House */}
          <rect x="180" y="148" width="110" height="68" rx="5" fill="#FFFDF5" stroke="#202020" strokeWidth="2.5" />
          <rect x="160" y="106" width="118" height="44" rx="5" fill="#0055BF" stroke="#202020" strokeWidth="2.5" />
          <rect x="176" y="118" width="52" height="20" rx="2" fill="#FFFDF5" />
          <rect x="236" y="118" width="26" height="20" rx="2" fill="#7DD3FC" />
          {/* Park Tree */}
          <rect x="318" y="176" width="14" height="40" fill="#8D5B32" stroke="#202020" strokeWidth="2.2" />
          <rect x="298" y="138" width="54" height="38" rx="8" fill="#237841" stroke="#202020" strokeWidth="2.4" />
        </svg>
      );
    case 'nature':
      return (
        <svg viewBox="0 0 400 280" fill="none" className={`w-full h-full ${className}`} aria-hidden="true">
          <rect width="400" height="280" fill="#EFF7F2" />
          {/* Stream & Meadow */}
          <rect x="36" y="214" width="328" height="34" rx="10" fill="#237841" stroke="#202020" strokeWidth="2.5" />
          <rect x="190" y="214" width="136" height="20" rx="4" fill="#0055BF" stroke="#202020" strokeWidth="2.2" />
          {/* Layered Tree */}
          <rect x="86" y="144" width="22" height="70" rx="3" fill="#8D5B32" stroke="#202020" strokeWidth="2.4" />
          <rect x="52" y="104" width="90" height="42" rx="8" fill="#237841" stroke="#202020" strokeWidth="2.5" />
          <rect x="68" y="70" width="58" height="36" rx="8" fill="#2FA358" stroke="#202020" strokeWidth="2.5" />
          {/* Brick Fox */}
          <rect x="198" y="160" width="76" height="42" rx="6" fill="#E2231A" stroke="#202020" strokeWidth="2.5" />
          <rect x="206" y="202" width="14" height="14" rx="2" fill="#202020" />
          <rect x="252" y="202" width="14" height="14" rx="2" fill="#202020" />
          <rect x="260" y="132" width="44" height="36" rx="6" fill="#E2231A" stroke="#202020" strokeWidth="2.5" />
          <path d="M264 132 L274 112 L284 132 Z" fill="#E2231A" stroke="#202020" strokeWidth="2.2" />
          <path d="M286 132 L296 112 L304 132 Z" fill="#E2231A" stroke="#202020" strokeWidth="2.2" />
          <rect x="164" y="152" width="34" height="24" rx="5" fill="#FFFDF5" stroke="#202020" strokeWidth="2.4" />
        </svg>
      );
    case 'vehicles':
      return (
        <svg viewBox="0 0 400 280" fill="none" className={`w-full h-full ${className}`} aria-hidden="true">
          <rect width="400" height="280" fill="#FEF9E2" />
          {/* Road plate */}
          <rect x="36" y="216" width="328" height="32" rx="10" fill="#202020" />
          <rect x="76" y="229" width="48" height="6" rx="3" fill="#F5C900" />
          <rect x="176" y="229" width="48" height="6" rx="3" fill="#F5C900" />
          <rect x="276" y="229" width="48" height="6" rx="3" fill="#F5C900" />
          {/* Racing Car */}
          <rect x="64" y="128" width="24" height="40" rx="4" fill="#F5C900" stroke="#202020" strokeWidth="2.5" />
          <rect x="86" y="148" width="218" height="44" rx="8" fill="#E2231A" stroke="#202020" strokeWidth="2.6" />
          <rect x="150" y="148" width="84" height="44" fill="#F5C900" stroke="#202020" strokeWidth="2.2" />
          <path d="M142 148 L164 114 H228 L250 148 Z" fill="#FFFDF5" stroke="#202020" strokeWidth="2.5" strokeLinejoin="round" />
          <path d="M294 160 L330 176 V192 H294 Z" fill="#E2231A" stroke="#202020" strokeWidth="2.5" strokeLinejoin="round" />
          {/* Wheels */}
          <circle cx="130" cy="196" r="24" fill="#202020" stroke="#FFFDF5" strokeWidth="3" />
          <circle cx="130" cy="196" r="10" fill="#F5C900" />
          <circle cx="268" cy="196" r="24" fill="#202020" stroke="#FFFDF5" strokeWidth="3" />
          <circle cx="268" cy="196" r="10" fill="#F5C900" />
        </svg>
      );
    case 'everyday':
      return (
        <svg viewBox="0 0 400 280" fill="none" className={`w-full h-full ${className}`} aria-hidden="true">
          <rect width="400" height="280" fill="#FDF5F0" />
          {/* Floor */}
          <rect x="44" y="214" width="312" height="32" rx="10" fill="#F5C900" stroke="#202020" strokeWidth="2.5" />
          {/* Cutaway room walls */}
          <rect x="74" y="78" width="252" height="136" rx="8" fill="#FFFDF5" stroke="#202020" strokeWidth="2.6" />
          {/* Window */}
          <rect x="104" y="102" width="68" height="58" rx="6" fill="#7DD3FC" stroke="#202020" strokeWidth="2.4" />
          <line x1="138" y1="102" x2="138" y2="160" stroke="#202020" strokeWidth="2.2" />
          {/* Bookshelf */}
          <rect x="208" y="96" width="88" height="80" rx="4" fill="#0055BF" stroke="#202020" strokeWidth="2.4" />
          <rect x="218" y="108" width="18" height="26" rx="2" fill="#E2231A" />
          <rect x="240" y="112" width="14" height="22" rx="2" fill="#F5C900" />
          <rect x="260" y="108" width="24" height="26" rx="2" fill="#237841" />
          {/* Desk & Lamp */}
          <rect x="96" y="182" width="110" height="32" rx="4" fill="#E2231A" stroke="#202020" strokeWidth="2.4" />
          <rect x="116" y="158" width="18" height="24" rx="3" fill="#F5C900" stroke="#202020" strokeWidth="2.2" />
        </svg>
      );
  }
};

export const BuildPlaceholderIllustration: React.FC<{
  category?: CategoryId;
  className?: string;
}> = ({ category = 'fantasy', className = '' }) => {
  const accentMap: Record<CategoryId, string> = {
    fantasy: '#E2231A',
    space: '#0055BF',
    city: '#202020',
    nature: '#237841',
    vehicles: '#F5C900',
    everyday: '#E2231A',
  };
  const accent = accentMap[category];

  return (
    <svg viewBox="0 0 400 280" fill="none" className={`w-full h-full ${className}`} aria-hidden="true">
      <rect width="400" height="280" fill="#F8F5EA" />
      <rect x="64" y="206" width="272" height="26" rx="8" fill="#EAE4D2" stroke="#202020" strokeWidth="2.2" />
      {/* Trophy brick stack */}
      <rect x="150" y="156" width="100" height="50" rx="6" fill={accent} stroke="#202020" strokeWidth="2.5" />
      <rect x="170" y="116" width="60" height="40" rx="5" fill="#F5C900" stroke="#202020" strokeWidth="2.5" />
      <path d="M200 58 L213 84 L242 88 L221 108 L226 136 L200 122 L174 136 L179 108 L158 88 L187 84 Z" fill="#F5C900" stroke="#202020" strokeWidth="2.4" strokeLinejoin="round" />
      {/* Loose side bricks */}
      <rect x="86" y="180" width="44" height="26" rx="4" fill="#0055BF" stroke="#202020" strokeWidth="2.2" />
      <rect x="270" y="180" width="44" height="26" rx="4" fill="#237841" stroke="#202020" strokeWidth="2.2" />
    </svg>
  );
};
