import React, { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { AlertTriangle, CheckCircle2, Info, ShieldAlert, X } from 'lucide-react';
import HardButton from './HardButton';
import Stamp from './Stamp';

const ConfirmContext = createContext(null);

const TONE_CONFIG = {
  danger: {
    bar: 'bg-alert-red',
    iconWrap: 'bg-alert-red/10 text-alert-red border-alert-red/40',
    stampVariant: 'red',
    defaultStamp: 'Confirmar acción',
    buttonVariant: 'danger',
    DefaultIcon: ShieldAlert
  },
  warning: {
    bar: 'bg-amber',
    iconWrap: 'bg-amber/15 text-amber-ink border-amber/50',
    stampVariant: 'amber',
    defaultStamp: 'Atención',
    buttonVariant: 'primary',
    DefaultIcon: AlertTriangle
  },
  teal: {
    bar: 'bg-teal',
    iconWrap: 'bg-teal/10 text-teal border-teal/40',
    stampVariant: 'teal',
    defaultStamp: 'Verificar datos',
    buttonVariant: 'teal',
    DefaultIcon: CheckCircle2
  },
  ink: {
    bar: 'bg-ink',
    iconWrap: 'bg-paper-dim text-ink border-line-gray',
    stampVariant: 'ink',
    defaultStamp: 'Confirmación',
    buttonVariant: 'primary',
    DefaultIcon: Info
  }
};

export function ConfirmProvider({ children }) {
  const [dialog, setDialog] = useState(null);
  const resolverRef = useRef(null);
  const cancelBtnRef = useRef(null);

  const close = useCallback((accepted) => {
    const resolve = resolverRef.current;
    resolverRef.current = null;
    setDialog(null);
    if (resolve) resolve(Boolean(accepted));
  }, []);

  const confirm = useCallback((options = {}) => {
    if (resolverRef.current) {
      resolverRef.current(false);
      resolverRef.current = null;
    }
    return new Promise((resolve) => {
      resolverRef.current = resolve;
      setDialog({
        tone: options.tone || (options.variant === 'danger' ? 'danger' : options.variant === 'teal' ? 'teal' : 'warning'),
        stamp: options.stamp || null,
        title: options.title || '¿Confirmás esta acción?',
        description: options.description || '',
        details: options.details || null,
        confirmLabel: options.confirmLabel || 'Confirmar',
        cancelLabel: options.cancelLabel || 'Cancelar',
        icon: options.icon || null
      });
    });
  }, []);

  useEffect(() => {
    if (!dialog) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        close(false);
      }
    };
    window.addEventListener('keydown', onKey, true);
    const focusTimer = setTimeout(() => cancelBtnRef.current?.focus(), 30);
    return () => {
      clearTimeout(focusTimer);
      window.removeEventListener('keydown', onKey, true);
    };
  }, [dialog, close]);

  const cfg = dialog ? (TONE_CONFIG[dialog.tone] || TONE_CONFIG.warning) : null;
  const IconComp = dialog?.icon || cfg?.DefaultIcon;

  return (
    <ConfirmContext.Provider value={confirm}>
      {children}
      {typeof document !== 'undefined' && createPortal(
        <AnimatePresence>
          {dialog && cfg && (
            <motion.div
              key="latido-confirm-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.16, ease: 'easeOut' }}
              className="fixed inset-0 z-[95] flex items-center justify-center p-4 bg-ink/65 backdrop-blur-[2px]"
              role="alertdialog"
              aria-modal="true"
              aria-labelledby="latido-confirm-title"
              aria-describedby="latido-confirm-desc"
              onClick={() => close(false)}
            >
              <motion.div
                key="latido-confirm-card"
                initial={{ opacity: 0, y: 16, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 10, scale: 0.97 }}
                transition={{ type: 'spring', stiffness: 440, damping: 32 }}
                onClick={(e) => e.stopPropagation()}
                className="relative w-full max-w-[460px] bg-paper text-ink border-2 border-ink shadow-hard overflow-hidden"
              >
                {/* Franja superior de estado */}
                <div className={`h-1.5 w-full ${cfg.bar}`} aria-hidden="true" />

                <div className="p-5 sm:p-6 space-y-4">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-2.5 flex-wrap">
                      <span className={`w-9 h-9 border flex items-center justify-center shrink-0 ${cfg.iconWrap}`}>
                        {IconComp && <IconComp size={18} strokeWidth={2.1} aria-hidden="true" />}
                      </span>
                      <Stamp variant={cfg.stampVariant}>{dialog.stamp || cfg.defaultStamp}</Stamp>
                    </div>
                    <button
                      type="button"
                      onClick={() => close(false)}
                      aria-label="Cerrar diálogo"
                      className="p-1.5 text-muted hover:text-ink border border-transparent hover:border-line-gray transition-colors cursor-pointer"
                    >
                      <X size={16} />
                    </button>
                  </div>

                  <div className="space-y-1.5">
                    <h2 id="latido-confirm-title" className="font-bold text-lg leading-snug tracking-tight break-words">
                      {dialog.title}
                    </h2>
                    {dialog.description && (
                      <p id="latido-confirm-desc" className="text-sm text-muted leading-relaxed break-words">
                        {dialog.description}
                      </p>
                    )}
                  </div>

                  {dialog.details && Array.isArray(dialog.details) && dialog.details.length > 0 && (
                    <dl className="bg-paper-dim border border-line-gray px-3.5 py-2.5 space-y-1.5 font-mono text-xs">
                      {dialog.details.map(({ label, value }) => (
                        <div key={label} className="flex items-baseline justify-between gap-3">
                          <dt className="text-[10.5px] uppercase tracking-wider text-muted shrink-0">{label}</dt>
                          <dd className="font-bold text-ink text-right break-all">{value}</dd>
                        </div>
                      ))}
                    </dl>
                  )}

                  <div className="pt-2 border-t border-dashed border-line-gray flex flex-col-reverse sm:flex-row sm:justify-end gap-2.5">
                    <button
                      ref={cancelBtnRef}
                      type="button"
                      onClick={() => close(false)}
                      className="min-h-[42px] px-4 py-2 font-mono font-bold text-xs uppercase tracking-wider border-[1.5px] border-line-gray bg-paper text-muted hover:border-ink hover:text-ink transition-colors cursor-pointer"
                    >
                      {dialog.cancelLabel}
                    </button>
                    <HardButton
                      size="sm"
                      variant={cfg.buttonVariant}
                      onClick={() => close(true)}
                      className="min-h-[42px]"
                    >
                      {dialog.confirmLabel}
                    </HardButton>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>,
        document.body
      )}
    </ConfirmContext.Provider>
  );
}

export function useConfirm() {
  const ctx = useContext(ConfirmContext);
  if (!ctx) {
    throw new Error('useConfirm debe usarse dentro de <ConfirmProvider>.');
  }
  return ctx;
}
