'use client';

import React from 'react';
import { BadgeCheck, MapPin, Navigation } from 'lucide-react';
import type { PGModel } from '../../types/pgcity';
import { formatInr, getPgTypeLabel } from '../../lib/urls';
import { AppButton } from '../ui/AppButton';

interface AhmedabadPGMapProps {
  pgs: PGModel[];
  selectedPgId?: string | null;
  onSelectPg?: (pg: PGModel) => void;
  heightClass?: string;
}

function projectCoord(lat: number, lng: number): { xPct: number; yPct: number } {
  // Bounds spanning Chharodi/Gota (north) to Prahlad Nagar/Vastrapur (south) & SG Highway to Navrangpura
  const minLat = 23.005;
  const maxLat = 23.135;
  const minLng = 72.495;
  const maxLng = 72.575;

  const rawX = ((lng - minLng) / (maxLng - minLng)) * 78 + 11;
  const rawY = (1 - (lat - minLat) / (maxLat - minLat)) * 74 + 13;

  return {
    xPct: Math.min(89, Math.max(11, rawX)),
    yPct: Math.min(86, Math.max(12, rawY)),
  };
}

export function AhmedabadPGMap({
  pgs,
  selectedPgId,
  onSelectPg,
  heightClass = 'h-[400px]',
}: AhmedabadPGMapProps) {
  const activePg = React.useMemo(
    () => pgs.find((p) => p.id === selectedPgId) ?? pgs[0] ?? null,
    [pgs, selectedPgId]
  );

  return (
    <div
      className={`relative w-full ${heightClass} rounded-[var(--app-radius-card)] overflow-hidden border border-[var(--app-glass-border)] app-glass-card select-none`}
    >
      {/* Vector Cityscape & Sabarmati Riverfront Backdrop */}
      <svg
        viewBox="0 0 800 480"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 w-full h-full opacity-90"
        aria-hidden="true"
      >
        <defs>
          <pattern id="pgcity-grid" width="40" height="40" patternUnits="userSpaceOnUse">
            <path
              d="M 40 0 L 0 0 0 40"
              fill="none"
              stroke="rgba(var(--theme-primary-rgb), 0.10)"
              strokeWidth="1"
            />
          </pattern>
          <linearGradient id="river-grad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="rgba(var(--theme-primary-rgb), 0.16)" />
            <stop offset="100%" stopColor="rgba(var(--theme-primary-rgb), 0.06)" />
          </linearGradient>
        </defs>

        <rect width="800" height="480" fill="url(#pgcity-grid)" />

        {/* Radar Rings */}
        <circle
          cx="430"
          cy="255"
          r="95"
          fill="rgba(var(--theme-primary-rgb), 0.04)"
          stroke="rgba(var(--theme-primary-rgb), 0.22)"
          strokeDasharray="6 6"
        />
        <circle
          cx="430"
          cy="255"
          r="190"
          fill="none"
          stroke="rgba(var(--theme-primary-rgb), 0.14)"
          strokeDasharray="4 8"
        />

        {/* Sabarmati Riverfront Curve */}
        <path
          d="M 675 -10 C 640 120, 695 250, 650 490 L 725 490 C 765 250, 710 120, 745 -10 Z"
          fill="url(#river-grad)"
        />

        {/* Major Arterial Roads (SG Highway, CG Road, 132ft Ring Rd) */}
        <path d="M 165 0 L 210 480" stroke="rgba(var(--theme-primary-rgb), 0.30)" strokeWidth="4" fill="none" />
        <path d="M 350 0 L 420 480" stroke="rgba(var(--theme-primary-rgb), 0.20)" strokeWidth="3" fill="none" />
        <path d="M 0 185 L 800 220" stroke="rgba(var(--theme-primary-rgb), 0.18)" strokeWidth="3" fill="none" />
        <path d="M 0 345 L 800 325" stroke="rgba(var(--theme-primary-rgb), 0.22)" strokeWidth="3" fill="none" />
      </svg>

      {/* Locality Zone Labels */}
      <div className="pointer-events-none absolute top-3 left-3 flex flex-wrap gap-1.5 z-10">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--app-glass-elevated-bg)] border border-[var(--app-glass-border)] px-3 py-1 text-[11px] font-bold text-slate-800 dark:text-[#F4F7F5] backdrop-blur-md shadow-sm">
          <Navigation className="w-3 h-3 text-[var(--theme-text)]" />
          Ahmedabad Interactive Transit & Hub Map
        </span>
      </div>

      <span className="pointer-events-none absolute left-[18%] top-[16%] text-[10px] font-bold uppercase tracking-wider text-slate-500/80 dark:text-slate-400/80">
        Chharodi • Nirma Zone
      </span>
      <span className="pointer-events-none absolute left-[52%] top-[43%] text-[10px] font-bold uppercase tracking-wider text-slate-500/80 dark:text-slate-400/80">
        Navrangpura • CEPT
      </span>
      <span className="pointer-events-none absolute left-[22%] top-[74%] text-[10px] font-bold uppercase tracking-wider text-slate-500/80 dark:text-slate-400/80">
        Prahlad Nagar • Bodakdev
      </span>

      {/* Interactive 45-deg Rotated Price Markers matching Flutter CustomPinMarker */}
      {pgs.map((pg) => {
        const pos = projectCoord(pg.latitude, pg.longitude);
        const isSelected = activePg?.id === pg.id;

        return (
          <AppButton
            key={pg.id}
            type="button"
            variant="unstyled"
            size="unstyled"
            onClick={() => onSelectPg?.(pg)}
            style={{ left: `${pos.xPct}%`, top: `${pos.yPct}%` }}
            className={`absolute -translate-x-1/2 -translate-y-1/2 z-20 transition-all duration-200 ${
              isSelected ? 'scale-110 z-30' : 'hover:scale-105'
            }`}
            title={`${pg.name} — ${formatInr(pg.monthlyRent)}/mo`}
          >
            <div className="flex flex-col items-center">
              <div
                className={`px-2.5 py-1 rounded-full border text-[11px] font-extrabold shadow-md backdrop-blur-md transition-colors whitespace-nowrap flex items-center gap-1 ${
                  isSelected
                    ? 'text-white border-white/60'
                    : 'bg-[var(--app-glass-elevated-bg)] text-slate-900 dark:text-[#F4F7F5] border-[var(--app-glass-border)]'
                }`}
                style={
                  isSelected
                    ? {
                        background: 'var(--theme-gradient)',
                        boxShadow: '0 8px 20px -4px rgba(var(--theme-primary-rgb), 0.55)',
                      }
                    : undefined
                }
              >
                {pg.isVerified && <BadgeCheck className="w-3 h-3 shrink-0" />}
                <span>₹{(pg.monthlyRent / 1000).toFixed(1).replace(/\.0$/, '')}k</span>
              </div>
              <div
                className={`w-2.5 h-2.5 -mt-1 rotate-45 border-r border-b ${
                  isSelected
                    ? 'border-white/50'
                    : 'bg-[var(--app-glass-elevated-bg)] border-[var(--app-glass-border)]'
                }`}
                style={isSelected ? { backgroundColor: 'var(--theme-solid-bg)' } : undefined}
              />
            </div>
          </AppButton>
        );
      })}

      {/* Floating Active Pin Telemetry Strip */}
      {activePg && (
        <div className="absolute bottom-3 left-3 right-3 z-20 flex flex-wrap items-center justify-between gap-2 rounded-[var(--app-radius-control)] border border-[var(--app-glass-border)] bg-[var(--app-glass-elevated-bg)] px-3.5 py-2.5 backdrop-blur-xl shadow-md">
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <MapPin className="w-3.5 h-3.5 text-[var(--theme-text)] shrink-0" />
              <span className="text-xs sm:text-sm font-bold text-slate-900 dark:text-[#F4F7F5] truncate">
                {activePg.name}
              </span>
              <span className="hidden sm:inline-flex rounded-full theme-soft-badge border px-2 py-0.5 text-[10px] font-semibold">
                {getPgTypeLabel(activePg.type)}
              </span>
            </div>
            <p className="text-[11px] text-slate-500 dark:text-[#96A69B] truncate mt-0.5">
              {activePg.address} • {activePg.distanceKm.toFixed(1)} km • {activePg.sharingType}
            </p>
          </div>
          <div className="text-right shrink-0">
            <p className="text-sm font-extrabold text-[var(--theme-text)]">
              {formatInr(activePg.monthlyRent)}/mo
            </p>
            <p className="text-[10px] text-slate-500 dark:text-[#96A69B]">
              {activePg.viewsCount} views • {activePg.likesCount} saves
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
