'use client';

import React from 'react';
import { AppModal } from '../ui/AppModal';
import { AppButton } from '../ui/AppButton';

export function ConfirmDialog({
  isOpen,
  title,
  description,
  confirmLabel = 'Confirm',
  cancelLabel = 'Cancel',
  tone = 'danger',
  isLoading = false,
  onConfirm,
  onClose,
}: {
  isOpen: boolean;
  title: string;
  description: string;
  confirmLabel?: string;
  cancelLabel?: string;
  tone?: 'danger' | 'primary' | 'success';
  isLoading?: boolean;
  onConfirm: () => void | Promise<void>;
  onClose: () => void;
}) {
  return (
    <AppModal
      isOpen={isOpen}
      onClose={onClose}
      title={title}
      size="md"
      footer={
        <>
          <AppButton variant="bordered" size="sm" onPress={onClose} isDisabled={isLoading}>
            {cancelLabel}
          </AppButton>
          <AppButton color={tone} size="sm" isLoading={isLoading} onPress={onConfirm}>
            {confirmLabel}
          </AppButton>
        </>
      }
    >
      <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">{description}</p>
    </AppModal>
  );
}
