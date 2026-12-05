import React from 'react';
import { LandingNavbar } from '@/components/LandingNavbar';
import { LandingShowcase } from '@/components/LandingShowcase';
import { LandingFooter } from '@/components/LandingFooter';

export default function LandingHomePage() {
  return (
    <div className="min-h-screen flex flex-col">
      <LandingNavbar />
      <div className="flex-1">
        <LandingShowcase />
      </div>
      <LandingFooter />
    </div>
  );
}
