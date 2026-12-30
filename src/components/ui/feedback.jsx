import { createContext, useCallback, useContext, useMemo, useState } from 'react'
import { AlertCircle, CheckCircle2, Info, X } from 'lucide-react'
import './feedback.css'

const ToastContext = createContext(null)

const iconMap = {
  success: CheckCircle2,
  error: AlertCircle,
  info: Info,
}

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([])

  const dismissToast = useCallback((id) => {
    setToasts((prev) => prev.filter((item) => item.id !== id))
  }, [])

  const showToast = useCallback((message, variant = 'info', duration = 4000) => {
    const id = typeof crypto.randomUUID === 'function' ? crypto.randomUUID() : String(Date.now() + Math.random())
    setToasts((prev) => [...prev, { id, message, variant }])
    if (duration > 0) {
      window.setTimeout(() => dismissToast(id), duration)
    }
    return id
  }, [dismissToast])

  const value = useMemo(() => ({ toasts, showToast, dismissToast }), [toasts, showToast, dismissToast])

  return (
    <ToastContext.Provider value={value}>
      {children}
      <div className="ds-toast-region" aria-live="polite" aria-atomic="false">
        {toasts.map(({ id, message, variant }) => {
          const Icon = iconMap[variant] || Info
          return (
            <div key={id} className={`ds-toast ds-toast--${variant}`} role="status">
              <Icon size={17} aria-hidden="true" />
              <span>{message}</span>
              <button
                type="button"
                className="ds-toast__close"
                aria-label="Dismiss notification"
                onClick={() => dismissToast(id)}
              >
                <X size={15} aria-hidden="true" />
              </button>
            </div>
          )
        })}
      </div>
    </ToastContext.Provider>
  )
}

export function useToast() {
  const context = useContext(ToastContext)
  if (!context) {
    return { toasts: [], showToast: () => {}, dismissToast: () => {} }
  }
  return context
}

export function Tooltip({ content, children, className = '' }) {
  return (
    <span className={`ds-tooltip ${className}`.trim()}>
      {children}
      <span className="ds-tooltip__bubble" role="tooltip">{content}</span>
    </span>
  )
}

export function Skeleton({ width = '100%', height = '1rem', rounded = false, className = '' }) {
  return (
    <span
      className={`ds-skeleton${rounded ? ' ds-skeleton--round' : ''} ${className}`.trim()}
      style={{ width, height }}
      aria-hidden="true"
    />
  )
}

export function ErrorState({ title = 'Something went wrong', description, onRetry, retryLabel = 'Try again' }) {
  return (
    <section className="ds-error-state" role="alert">
      <span className="ds-error-state__icon" aria-hidden="true">
        <AlertCircle size={22} />
      </span>
      <h2>{title}</h2>
      {description && <p>{description}</p>}
      {onRetry && (
        <button type="button" className="ds-button ds-button--outline ds-button--small" onClick={onRetry}>
          {retryLabel}
        </button>
      )}
    </section>
  )
}
