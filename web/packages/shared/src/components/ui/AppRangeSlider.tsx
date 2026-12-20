'use client';

import React from 'react';

export interface AppRangeSliderProps {
  id?: string;
  value: number;
  min: number;
  max: number;
  step?: number;
  onChange: (value: number) => void;
  ariaLabel?: string;
  ariaValueText?: string;
  className?: string;
}

export function AppRangeSlider({
  id,
  value,
  min,
  max,
  step = 1,
  onChange,
  ariaLabel,
  ariaValueText,
  className = '',
}: AppRangeSliderProps) {
  return (
    <input
      id={id}
      type="range"
      min={min}
      max={max}
      step={step}
      value={value}
      aria-label={ariaLabel}
      aria-valuetext={ariaValueText}
      onChange={(e) => onChange(Number(e.target.value))}
      className={`app-range-slider focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--theme-solid-bg)] focus-visible:ring-offset-2 ${className}`}
    />
  );
}
