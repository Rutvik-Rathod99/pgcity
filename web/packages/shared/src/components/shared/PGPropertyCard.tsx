'use client';

import React from 'react';
import Link from 'next/link';
import {
  BadgeCheck,
  GitCompareArrows,
  Heart,
  MapPin,
  Sparkles,
  Utensils,
  ArrowUpRight,
} from 'lucide-react';
import type { PGModel } from '../../types/pgcity';
import { formatInr, getAvailabilityMeta, getPgTypeLabel } from '../../lib/urls';
import { AppButton } from '../ui/AppButton';
import { AppStatusChip } from '../ui/AppStatusChip';

interface PGPropertyCardProps {
  pg: PGModel;
  href: string;
  external?: boolean;
  isLiked?: boolean;
  isComparing?: boolean;
  onToggleLike?: (pgId: string) => void;
  onToggleCompare?: (pg: PGModel) => void;
  ctaLabel?: string;
}

export function PGPropertyCard({
  pg,
  href,
  external = false,
  isLiked = false,
  isComparing = false,
  onToggleLike,
  onToggleCompare,
  ctaLabel = 'Explore Space',
}: PGPropertyCardProps) {
  const availMeta = getAvailabilityMeta(pg.availability);
  const coverPhoto = pg.photos[0] || 'https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&w=900&q=80';

  const cardInner = (
    <>
      <div className="relative h-48 overflow-hidden rounded-t-[var(--app-radius-card)] bg-slate-200 dark:bg-slate-800">
        <img
          src={coverPhoto}
          alt={pg.name}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-slate-950/15 to-transparent" />

        <div className="absolute top-3 left-3 flex flex-wrap items-center gap-1.5">
          {pg.isVerified && (
            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/90 px-2.5 py-0.5 text-[11px] font-bold text-white shadow-sm backdrop-blur-md">
              <BadgeCheck className="w-3.5 h-3.5" />
              Verified
            </span>
          )}
          <span className="rounded-full bg-black/55 px-2.5 py-0.5 text-[11px] font-semibold text-white backdrop-blur-md">
            {getPgTypeLabel(pg.type)}
          </span>
        </div>

        {(onToggleLike || onToggleCompare) && (
          <div className="absolute top-3 right-3 flex items-center gap-1.5">
            {onToggleCompare && (
              <AppButton
                type="button"
                variant="unstyled"
                size="unstyled"
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  onToggleCompare(pg);
                }}
                aria-label="Compare PG"
                title={isComparing ? 'Remove from Compare' : 'Add to Compare'}
                className={`p-2 rounded-full backdrop-blur-md border transition-colors ${
                  isComparing
                    ? 'bg-[var(--theme-solid-bg)] border-white/40 text-white shadow-md'
                    : 'bg-black/45 border-white/20 text-white hover:bg-black/65'
                }`}
              >
                <GitCompareArrows className="w-3.5 h-3.5" />
              </AppButton>
            )}
            {onToggleLike && (
              <AppButton
                type="button"
                variant="unstyled"
                size="unstyled"
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  onToggleLike(pg.id);
                }}
                aria-label="Save PG"
                title={isLiked ? 'Remove from Saved' : 'Save PG'}
                className={`p-2 rounded-full backdrop-blur-md border transition-colors ${
                  isLiked
                    ? 'bg-rose-500 border-rose-300/60 text-white shadow-md'
                    : 'bg-black/45 border-white/20 text-white hover:bg-black/65'
                }`}
              >
                <Heart className={`w-3.5 h-3.5 ${isLiked ? 'fill-current' : ''}`} />
              </AppButton>
            )}
          </div>
        )}

        <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between gap-2 text-white">
          <div className="min-w-0">
            <p className="text-lg font-extrabold tracking-tight leading-none">
              {formatInr(pg.monthlyRent)}
              <span className="text-xs font-medium text-white/80">/mo</span>
            </p>
            <p className="mt-1 text-[11px] font-medium text-white/80 truncate">{pg.sharingType}</p>
          </div>
          <AppStatusChip label={availMeta.label} color={availMeta.color} size="sm" />
        </div>
      </div>

      <div className="p-4 flex flex-col gap-3 flex-1">
        <div>
          <h3 className="text-base font-bold text-slate-900 dark:text-[#F4F7F5] line-clamp-1 group-hover:text-[var(--theme-text)] transition-colors">
            {pg.name}
          </h3>
          <p className="mt-1 flex items-center gap-1 text-xs text-slate-500 dark:text-[#96A69B] line-clamp-1">
            <MapPin className="w-3.5 h-3.5 shrink-0 text-[var(--theme-text)]" />
            {pg.locality}, {pg.city} • {pg.distanceKm.toFixed(1)} km from hub
          </p>
        </div>

        <p className="text-xs text-slate-600 dark:text-[#B4C2B8] line-clamp-2 leading-relaxed">
          {pg.description}
        </p>

        <div className="flex items-center gap-1.5 max-w-full overflow-x-auto flex-nowrap [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {pg.amenities.slice(0, 4).map((amenity) => (
            <span
              key={amenity}
              className="whitespace-nowrap shrink-0 rounded-full border border-[var(--app-glass-border)] bg-[var(--app-surface-subtle)] px-2.5 py-0.5 text-[11px] font-medium text-slate-700 dark:text-[#D5DDD8]"
            >
              {amenity}
            </span>
          ))}
          {pg.amenities.length > 4 && (
            <span className="whitespace-nowrap shrink-0 rounded-full px-2 py-0.5 text-[11px] font-semibold text-[var(--theme-text)]">
              +{pg.amenities.length - 4} more
            </span>
          )}
        </div>

        <div className="mt-auto pt-2.5 border-t border-[var(--app-glass-border)] flex items-center justify-between gap-2 text-xs">
          <span className="inline-flex items-center gap-1 text-slate-500 dark:text-[#96A69B] truncate">
            <Utensils className="w-3.5 h-3.5 text-[var(--theme-text)] shrink-0" />
            <span className="truncate">{pg.foodOption}</span>
          </span>
          <span className="inline-flex items-center gap-1 font-semibold text-[var(--theme-text)] shrink-0">
            <Sparkles className="w-3 h-3" />
            {ctaLabel}
            <ArrowUpRight className="w-3.5 h-3.5" />
          </span>
        </div>
      </div>
    </>
  );

  const wrapperClass =
    'group app-glass-card rounded-[var(--app-radius-card)] flex flex-col overflow-hidden transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg';

  if (external) {
    return (
      <a href={href} className={wrapperClass}>
        {cardInner}
      </a>
    );
  }

  return (
    <Link href={href} className={wrapperClass}>
      {cardInner}
    </Link>
  );
}
