import { useState, useEffect } from 'react';
import { CheckCircle, AlertCircle, Info, XCircle, X } from 'lucide-react';
import styles from './index.module.sass'; // Імпорт модуля

export type ToastType = 'success' | 'error' | 'info' | 'warning';

export interface ToastProps {
  id: string;
  message: string;
  type?: ToastType;
  duration?: number;
  onClose: (id: string) => void;
}

export const Toast = ({ id, message, type = 'info', duration = 3000, onClose }: ToastProps) => {
  const [isExiting, setIsExiting] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => handleClose(), duration);
    return () => clearTimeout(timer);
  }, [duration]);

  const handleClose = () => {
    setIsExiting(true);
    setTimeout(() => onClose(id), 300);
  };

  const icons = {
    success: <CheckCircle size={20} color="var(--success)" />,
    error: <XCircle size={20} color="var(--danger)" />,
    warning: <AlertCircle size={20} color="var(--warning)" />,
    info: <Info size={20} color="var(--info)" />,
  };

  const toastClasses = [
    styles.toast,
    styles[`toast-${type}`],
    isExiting ? styles.exit : ''
  ].join(' ');

  return (
    <div className={toastClasses} role="alert">
      <div className={styles['toast-icon']}>{icons[type]}</div>
      
      <p className={styles['toast-text']}>{message}</p>
      
      <button 
        onClick={handleClose} 
        className={styles['btn-icon']} 
        aria-label="Close notification"
      >
        <X size={16} />
      </button>
    </div>
  );
};

export const ToastContainer = ({ toasts, removeToast }: { toasts: ToastProps[], removeToast: (id: string) => void }) => (
  <div className={styles['toast-container']}>
    {toasts.map((toast) => (
      <Toast key={toast.id} {...toast} onClose={removeToast} />
    ))}
  </div>
);