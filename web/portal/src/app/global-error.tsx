'use client';

import { useEffect } from 'react';
import { AppButton } from '@pgcity/shared';

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error('PGCity Portal global error:', error);
  }, [error]);

  return (
    <html lang="en">
      <body className="min-h-screen bg-[#090a0d] text-slate-100 flex items-center justify-center p-6 font-sans antialiased">
        <div className="max-w-md w-full rounded-2xl border border-white/15 bg-white/[0.06] p-8 text-center space-y-4">
          <div className="inline-flex px-3 py-1 rounded-full bg-rose-500/15 border border-rose-500/30 text-rose-300 text-xs font-bold uppercase tracking-wider">
            HTTP 500 • System Error
          </div>
          <h1 className="text-2xl font-bold">PGCity WebPortal encountered an error</h1>
          <p className="text-xs text-slate-300 leading-relaxed">
            An unexpected layout error occurred. Retry loading or return to the portal home.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-2.5 pt-2">
            <AppButton
              type="button"
              variant="unstyled"
              size="unstyled"
              onClick={reset}
              className="px-4 py-2 rounded-xl bg-sky-600 text-white text-xs font-semibold cursor-pointer"
            >
              Try Again
            </AppButton>
            <AppButton
              type="button"
              variant="unstyled"
              size="unstyled"
              onClick={() => {
                window.location.assign(new URL('/', window.location.origin).href);
              }}
              className="px-4 py-2 rounded-xl border border-white/20 text-slate-200 text-xs font-semibold cursor-pointer"
            >
              Portal Home
            </AppButton>
          </div>
        </div>
      </body>
    </html>
  );
}
