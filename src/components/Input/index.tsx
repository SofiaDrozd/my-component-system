import React, { useState, useId } from 'react'
import { Eye, EyeOff, X } from 'lucide-react'
import styles from './index.module.sass'

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string
  error?: string
  clearable?: boolean
  onClear?: () => void
  startIcon?: React.ReactNode
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  (
    {
      className = '',
      type = 'text',
      label,
      error,
      clearable,
      onClear,
      startIcon,
      value,
      onChange,
      id,
      ...props
    },
    ref
  ) => {
    const [showPassword, setShowPassword] = useState(false)

    const generatedId = useId()
    const inputId = id || generatedId

    const isPassword = type === 'password'
    const inputType = isPassword ? (showPassword ? 'text' : 'password') : type

    const handleClear = () => {
      if (onClear) onClear()
      // Створюємо синтетичну подію для очищення
      const event = {
        target: { value: '' },
        currentTarget: { value: '' }
      } as React.ChangeEvent<HTMLInputElement>
      if (onChange) onChange(event)
    }

    // Формуємо список класів для інпута
    const inputClasses = [
      styles['input-field'],
      startIcon ? styles['has-icon-start'] : '',
      (clearable && value) || isPassword ? styles['has-icon-end'] : '',
      error ? styles['is-error'] : ''
    ]
      .filter(Boolean)
      .join(' ')

    return (
      <div className={`${styles['input-group']} ${className}`}>
        {label && (
          <label htmlFor={inputId} className={styles['input-label']}>
            {label}
          </label>
        )}

        <div className={styles['input-wrapper']}>
          {startIcon && (
            <span className={styles['input-icon-start']}>{startIcon}</span>
          )}

          <input
            id={inputId}
            ref={ref}
            type={inputType}
            value={value}
            onChange={onChange}
            className={inputClasses}
            {...props}
          />

          <div className={styles['input-actions']}>
            {clearable && value && !props.disabled && (
              <button
                type='button'
                onClick={handleClear}
                className={styles['btn-icon']}
                aria-label='Clear input'
              >
                <X size={16} />
              </button>
            )}
            {isPassword && !props.disabled && (
              <button
                type='button'
                onClick={() => setShowPassword(!showPassword)}
                className={styles['btn-icon']}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            )}
          </div>
        </div>
        {error && <p className={styles['input-error-msg']}>{error}</p>}
      </div>
    )
  }
)

Input.displayName = 'Input'
