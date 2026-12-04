import { BrainCircuit } from 'lucide-react';
import { memo, useRef, type CSSProperties } from 'react';
import { usePointerVars } from '../hooks/usePointerVars';
import type { TechTile as TechTileData } from '../data/techStack';

type TechTileProps = {
  tile: TechTileData;
  stage: string;
  /** Duplicate copies (used for seamless looping) are hidden from assistive tech. */
  duplicate?: boolean;
  flip?: boolean;
};

function Badge({ tile }: { tile: TechTileData }) {
  if (tile.badge === 'aws-tile') {
    return (
      <div className="badge3d">
        <div className="badge3d__face">
          <img src={tile.logo} alt="" className="h-full w-full" draggable={false} />
        </div>
      </div>
    );
  }
  if (tile.badge === 'wordmark') {
    return (
      <div className="badge3d">
        <div className="badge3d__face badge3d__face--glass">
          <img src={tile.logo} alt="" className="badge3d__wordmark" draggable={false} />
        </div>
      </div>
    );
  }
  if (tile.badge === 'custom-ai') {
    return (
      <div className="badge3d">
        <div
          className="badge3d__face"
          style={{ background: 'linear-gradient(135deg, #18011F 0%, #B600A8 45%, #7621B0 75%, #BE4C00 100%)' }}
        >
          <BrainCircuit className="relative h-[52%] w-[52%] text-white drop-shadow-[0_2px_6px_rgba(0,0,0,0.5)]" strokeWidth={1.6} aria-hidden="true" />
        </div>
      </div>
    );
  }
  return (
    <div className="badge3d">
      <div className="badge3d__face badge3d__face--glass">
        <img src={tile.logo} alt="" className="badge3d__glyph" draggable={false} />
      </div>
    </div>
  );
}

function TechTile({ tile, stage, duplicate = false, flip = false }: TechTileProps) {
  const ref = useRef<HTMLDivElement>(null);
  usePointerVars(ref, { maxTilt: 7 });

  return (
    <div
      ref={ref}
      aria-hidden={duplicate || undefined}
      role={duplicate ? undefined : 'listitem'}
      className="tech-tile tilt relative h-[193px] w-[300px] shrink-0 overflow-hidden rounded-2xl border border-white/[0.07] bg-[#0f1012] sm:h-[270px] sm:w-[420px]"
      style={{ '--brand': tile.color, '--light': 'rgba(255,255,255,0.08)' } as CSSProperties}
    >
      {/* Original generated 3D stage */}
      <img
        src={stage}
        alt=""
        loading="lazy"
        decoding="async"
        draggable={false}
        className={`absolute inset-0 h-full w-full object-cover ${flip ? '-scale-x-100' : ''}`}
      />
      {/* Brand-tinted key light */}
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          background: `radial-gradient(55% 60% at 50% 32%, color-mix(in srgb, ${tile.color} 24%, transparent), transparent 70%), radial-gradient(40% 18% at 50% 72%, color-mix(in srgb, ${tile.color} 30%, transparent), transparent 75%)`,
        }}
      />
      {/* Contact shadow on the pedestal */}
      <div aria-hidden="true" className="absolute left-1/2 top-[66%] h-[9%] w-[34%] -translate-x-1/2 rounded-[50%] bg-black/70 blur-md" />
      {/* Floating 3D badge */}
      <div className="absolute left-1/2 top-[40%] -translate-x-1/2 -translate-y-1/2">
        <Badge tile={tile} />
      </div>
      {/* Label */}
      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/30 to-transparent px-4 pb-3 pt-10 sm:px-5 sm:pb-4">
        <p className="text-sm font-medium uppercase leading-tight tracking-wide text-white sm:text-base">{tile.name}</p>
        <p className="text-[10px] font-light uppercase tracking-[0.2em] text-white/55 sm:text-xs">{tile.category}</p>
      </div>
      <div className="pointer-light" aria-hidden="true" />
    </div>
  );
}

export default memo(TechTile);
