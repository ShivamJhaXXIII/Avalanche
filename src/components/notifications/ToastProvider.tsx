import { createContext, useCallback, useContext, useMemo, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { CheckCircle2, Info, TriangleAlert, X } from 'lucide-react'

type ToastType = 'success' | 'info' | 'warning' | 'error'

export interface Toast {
  id: string
  title: string
  description?: string
  type?: ToastType
  duration?: number
}

interface ToastContextValue {
  push: (toast: Omit<Toast, 'id'>) => void
}

const ToastContext = createContext<ToastContextValue | null>(null)
export const useToast = () => {
  const ctx = useContext(ToastContext)
  if (!ctx) throw new Error('useToast must be used within ToastProvider')
  return ctx
}

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([])
  const remove = useCallback((id: string) => setToasts(ts => ts.filter(t => t.id !== id)), [])
  const push = useCallback((toast: Omit<Toast, 'id'>) => {
    const id = crypto.randomUUID()
    const t: Toast = { id, type: 'info', duration: 3500, ...toast }
    setToasts(ts => [t, ...ts])
    if (t.duration) setTimeout(() => remove(id), t.duration)
  }, [remove])

  const value = useMemo(() => ({ push }), [push])

  return (
    <ToastContext.Provider value={value}>
      {children}
      <div className="fixed right-4 bottom-4 z-50 w-96 space-y-2">
        <AnimatePresence>
          {toasts.map(t => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              className="glass p-4 rounded-xl shadow-soft border border-white/10"
            >
              <div className="flex items-start gap-3">
                {t.type === 'success' ? (
                  <CheckCircle2 className="text-emerald-400 w-5 h-5" />
                ) : t.type === 'warning' ? (
                  <TriangleAlert className="text-orange-400 w-5 h-5" />
                ) : (
                  <Info className="text-cyan-400 w-5 h-5" />
                )}
                <div className="flex-1">
                  <div className="font-medium">{t.title}</div>
                  {t.description && (
                    <div className="text-sm text-gray-300 mt-0.5">{t.description}</div>
                  )}
                </div>
                <button aria-label="Close notification" title="Close" onClick={() => remove(t.id)} className="text-gray-400 hover:text-white">
                  <X className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </ToastContext.Provider>
  )
}
