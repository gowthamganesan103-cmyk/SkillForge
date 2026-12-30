import { forwardRef, useId } from 'react'
import './design-system.css'

const buttonVariants = ['primary', 'secondary', 'outline', 'ghost', 'danger']

export function Button({
  variant = 'primary',
  size = 'medium',
  loading = false,
  disabled = false,
  className = '',
  children,
  ...props
}) {
  const safeVariant = buttonVariants.includes(variant) ? variant : 'primary'

  return (
    <button
      className={`ds-button ds-button--${safeVariant} ds-button--${size} ${className}`.trim()}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      {...props}
    >
      {loading && <Spinner size="small" label="Loading" />}
      {children}
    </button>
  )
}

function Field({ id, label, hint, error, className, children }) {
  return (
    <div className={`ds-field ${className || ''}`.trim()}>
      {label && <label className="ds-label" htmlFor={id}>{label}</label>}
      {children}
      {error && <span className="ds-field-message ds-field-message--error" id={`${id}-error`} role="alert">{error}</span>}
      {!error && hint && <span className="ds-field-message" id={`${id}-hint`}>{hint}</span>}
    </div>
  )
}

function useFieldAttributes({ id, hint, error, describedBy }) {
  const generatedId = useId()
  const fieldId = id || generatedId
  const messageId = error ? `${fieldId}-error` : hint ? `${fieldId}-hint` : undefined
  const describedByValue = [describedBy, messageId].filter(Boolean).join(' ') || undefined

  return {
    id: fieldId,
    'aria-invalid': error ? true : undefined,
    'aria-describedby': describedByValue,
  }
}

export const Input = forwardRef(function Input({
  id,
  label,
  hint,
  error,
  className = '',
  wrapperClassName,
  describedBy,
  ...props
}, ref) {
  const fieldAttributes = useFieldAttributes({ id, hint, error, describedBy })

  return (
    <Field id={fieldAttributes.id} label={label} hint={hint} error={error} className={wrapperClassName}>
      <input ref={ref} className={`ds-control ${className}`.trim()} {...props} {...fieldAttributes} />
    </Field>
  )
})

export const Select = forwardRef(function Select({
  id,
  label,
  hint,
  error,
  options = [],
  placeholder,
  className = '',
  wrapperClassName,
  describedBy,
  children,
  ...props
}, ref) {
  const fieldAttributes = useFieldAttributes({ id, hint, error, describedBy })

  return (
    <Field id={fieldAttributes.id} label={label} hint={hint} error={error} className={wrapperClassName}>
      <select ref={ref} className={`ds-control ds-select ${className}`.trim()} {...props} {...fieldAttributes}>
        {placeholder && <option value="" disabled>{placeholder}</option>}
        {children || options.map(({ value, label: optionLabel }) => (
          <option key={value} value={value}>{optionLabel}</option>
        ))}
      </select>
    </Field>
  )
})

export const Textarea = forwardRef(function Textarea({
  id,
  label,
  hint,
  error,
  className = '',
  wrapperClassName,
  describedBy,
  ...props
}, ref) {
  const fieldAttributes = useFieldAttributes({ id, hint, error, describedBy })

  return (
    <Field id={fieldAttributes.id} label={label} hint={hint} error={error} className={wrapperClassName}>
      <textarea ref={ref} className={`ds-control ds-textarea ${className}`.trim()} {...props} {...fieldAttributes} />
    </Field>
  )
})

export function Card({ as: Element = 'div', interactive = false, className = '', children, ...props }) {
  const classNames = ['ds-card', interactive && 'ds-card--interactive', className].filter(Boolean).join(' ')
  return <Element className={classNames} {...props}>{children}</Element>
}

const badgeVariants = ['neutral', 'primary', 'success', 'warning', 'danger']

export function Badge({ variant = 'neutral', className = '', children, ...props }) {
  const safeVariant = badgeVariants.includes(variant) ? variant : 'neutral'
  return <span className={`ds-badge ds-badge--${safeVariant} ${className}`.trim()} {...props}>{children}</span>
}

function getInitials(name) {
  const parts = name.trim().split(/\s+/).filter(Boolean)
  return parts.length > 1
    ? `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase()
    : (parts[0] || '?').slice(0, 2).toUpperCase()
}

export function Avatar({ name, src, size = 'medium', className = '' }) {
  const label = name ? `${name} avatar` : 'User avatar'
  const safeSize = ['small', 'medium', 'large'].includes(size) ? size : 'medium'
  return (
    <span className={`ds-avatar ds-avatar--${safeSize} ${className}`.trim()} role="img" aria-label={label}>
      {src ? <img src={src} alt="" /> : getInitials(name || '')}
    </span>
  )
}

export function Spinner({ size = 'medium', label = 'Loading', className = '' }) {
  const safeSize = ['small', 'medium', 'large'].includes(size) ? size : 'medium'
  return <span className={`ds-spinner ds-spinner--${safeSize} ${className}`.trim()} role="status" aria-label={label} />
}

export function EmptyState({ icon: Icon, title, description, action, className = '' }) {
  const generatedId = useId()
  const descriptionId = `${generatedId}-description`

  return (
    <section className={`ds-empty-state ${className}`.trim()} aria-labelledby={`${generatedId}-title`} aria-describedby={description ? descriptionId : undefined}>
      {Icon && <span className="ds-empty-state__icon" aria-hidden="true"><Icon size={22} /></span>}
      <h2 id={`${generatedId}-title`}>{title}</h2>
      {description && <p id={descriptionId}>{description}</p>}
      {action && <div className="ds-empty-state__action">{action}</div>}
    </section>
  )
}

export { Modal, Tabs, Dropdown } from './overlays.jsx'
export { ToastProvider, useToast, Tooltip, Skeleton, ErrorState } from './feedback.jsx'
