'use client';

import React from 'react';
import {
  Modal,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalFooter,
  ModalProps,
} from '@heroui/react';

export { ModalContent, ModalHeader, ModalBody, ModalFooter };

export interface AppModalProps extends Omit<ModalProps, 'children'> {
  title?: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
}

export function AppModal({
  title,
  children,
  footer,
  isOpen,
  onClose,
  backdrop = 'blur',
  placement = 'center',
  scrollBehavior = 'inside',
  size = 'xl',
  classNames,
  ...props
}: AppModalProps) {
  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      backdrop={backdrop}
      placement={placement}
      scrollBehavior={scrollBehavior}
      size={size}
      classNames={{
        wrapper: 'p-3 sm:p-4',
        backdrop: 'bg-slate-950/35 dark:bg-black/60 backdrop-blur-sm',
        base: 'app-glass-modal m-0 max-h-[90dvh] w-full rounded-[var(--app-radius-card)]',
        header:
          'border-b border-[var(--glass-hairline)] py-3.5 sm:py-4 px-4 sm:px-6 pr-11 text-slate-900 dark:text-[#F4F7F5] font-bold text-base sm:text-lg tracking-tight break-words',
        body: 'py-4 sm:py-5 px-4 sm:px-6 text-xs text-slate-700 dark:text-[#C5D1CB] overflow-y-auto',
        footer:
          'border-t border-[var(--glass-hairline)] py-3 sm:py-3.5 px-4 sm:px-6 gap-2 flex-wrap justify-end',
        ...classNames,
      }}
      {...props}
    >
      <ModalContent>
        {() => (
          <>
            {title && <ModalHeader>{title}</ModalHeader>}
            <ModalBody>{children}</ModalBody>
            {footer && <ModalFooter>{footer}</ModalFooter>}
          </>
        )}
      </ModalContent>
    </Modal>
  );
}
