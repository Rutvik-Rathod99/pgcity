'use client';

import { toast } from 'sonner';

type NotifyOpts = string | { description?: string };

function normalizeOpts(opts?: NotifyOpts): { description?: string } | undefined {
  if (!opts) return undefined;
  return typeof opts === 'string' ? { description: opts } : opts;
}

export const notify = {
  success: (title: string, opts?: NotifyOpts) => toast.success(title, normalizeOpts(opts)),
  error: (title: string, opts?: NotifyOpts) => toast.error(title, normalizeOpts(opts)),
  info: (title: string, opts?: NotifyOpts) => toast.info(title, normalizeOpts(opts)),
  warning: (title: string, opts?: NotifyOpts) => toast.warning(title, normalizeOpts(opts)),
};
