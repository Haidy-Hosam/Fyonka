import React, { useEffect } from 'react';
import { XIcon } from 'lucide-react';
type ModalSize = 'sm' | 'md' | 'lg';
export interface ModalProps {
  open: boolean;
  onClose: () => void;
  title?: string;
  description?: string;
  size?: ModalSize;
  showClose?: boolean;
  footer?: React.ReactNode;
  children?: React.ReactNode;
  closeOnBackdrop?: boolean;
}
const sizeClasses: Record<ModalSize, string> = {
  sm: 'max-w-sm',
  md: 'max-w-lg',
  lg: 'max-w-2xl'
};
function Modal({
  open,
  onClose,
  title,
  description,
  size = 'md',
  showClose = true,
  footer,
  children,
  closeOnBackdrop = true
}: ModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [open, onClose]);
  if (!open) return null;
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby={title ? 'modal-title' : undefined}
      className="fixed inset-0 z-50 flex items-center justify-center p-4">
      
      <div
        className="absolute inset-0 bg-foreground/40 backdrop-blur-sm animate-[fadeIn_0.3s_ease-out]"
        onClick={closeOnBackdrop ? onClose : undefined}
        aria-hidden />
      
      <div
        className={`relative w-full ${sizeClasses[size]} bg-background rounded-lg shadow-lg border border-background-subtle/60 animate-[fadeIn_0.3s_ease-out]`}>
        
        {(title || showClose) &&
        <div className="flex items-start justify-between gap-4 px-6 pt-6 pb-4">
            <div className="flex-1 min-w-0">
              {title &&
            <h2
              id="modal-title"
              className="font-heading text-2xl text-foreground leading-snug">
              
                  {title}
                </h2>
            }
              {description &&
            <p className="mt-1 font-body text-sm text-foreground-muted">
                  {description}
                </p>
            }
            </div>
            {showClose &&
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="flex-shrink-0 w-8 h-8 inline-flex items-center justify-center rounded-full text-foreground-muted hover:bg-background-muted hover:text-foreground transition-colors">
            
                <XIcon className="w-4 h-4" />
              </button>
          }
          </div>
        }

        {children &&
        <div className="px-6 pb-6 font-body text-sm text-foreground-muted">
            {children}
          </div>
        }

        {footer &&
        <div className="px-6 py-4 border-t border-background-subtle flex items-center justify-end gap-2 bg-background-muted/40 rounded-b-lg">
            {footer}
          </div>
        }
      </div>

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(4px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>);

}
export default Modal;