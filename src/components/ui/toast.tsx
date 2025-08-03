import { useState, useEffect, useCallback } from 'react';
import { X, CheckCircle, AlertTriangle, Info, AlertCircle } from 'lucide-react';
import { Button } from './button';
import { cn } from '@/lib/utils';

export interface Toast {
  id: string;
  title?: string;
  description: string;
  type: 'success' | 'error' | 'warning' | 'info';
  duration?: number;
}

interface ToastItemProps {
  toast: Toast;
  onDismiss: (id: string) => void;
}

function ToastItem({ toast, onDismiss }: ToastItemProps) {
  useEffect(() => {
    if (toast.duration !== 0) {
      const timer = setTimeout(() => {
        onDismiss(toast.id);
      }, toast.duration || 5000);

      return () => clearTimeout(timer);
    }
  }, [toast.id, toast.duration, onDismiss]);

  const icons = {
    success: CheckCircle,
    error: AlertCircle,
    warning: AlertTriangle,
    info: Info,
  };

  const Icon = icons[toast.type];

  const typeStyles = {
    success: 'border-green-200 bg-green-50 text-green-800',
    error: 'border-red-200 bg-red-50 text-red-800',
    warning: 'border-yellow-200 bg-yellow-50 text-yellow-800',
    info: 'border-blue-200 bg-blue-50 text-blue-800',
  };

  return (
    <div
      className={cn(
        'mb-4 p-4 rounded-lg border shadow-lg animate-in slide-in-from-right-full',
        typeStyles[toast.type]
      )}
    >
      <div className="flex items-start">
        <Icon className="h-5 w-5 mr-3 mt-0.5 flex-shrink-0" />
        <div className="flex-1">
          {toast.title && (
            <h4 className="font-semibold mb-1">{toast.title}</h4>
          )}
          <p className="text-sm">{toast.description}</p>
        </div>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => onDismiss(toast.id)}
          className="h-6 w-6 p-0 ml-2"
        >
          <X className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}

const toastState = {
  toasts: [] as Toast[],
  listeners: [] as Array<(toasts: Toast[]) => void>,
};

function emitChange() {
  toastState.listeners.forEach(listener => listener(toastState.toasts));
}

export const toast = {
  show: (toast: Omit<Toast, 'id'>) => {
    const id = Math.random().toString(36).substring(2, 15);
    toastState.toasts.push({ ...toast, id });
    emitChange();
    return id;
  },
  dismiss: (id: string) => {
    toastState.toasts = toastState.toasts.filter(t => t.id !== id);
    emitChange();
  },
  success: (description: string, title?: string) =>
    toast.show({ type: 'success', description, title }),
  error: (description: string, title?: string) =>
    toast.show({ type: 'error', description, title }),
  warning: (description: string, title?: string) =>
    toast.show({ type: 'warning', description, title }),
  info: (description: string, title?: string) =>
    toast.show({ type: 'info', description, title }),
};

export function ToastContainer() {
  const [toasts, setToasts] = useState<Toast[]>([]);

  useEffect(() => {
    toastState.listeners.push(setToasts);
    return () => {
      toastState.listeners = toastState.listeners.filter(l => l !== setToasts);
    };
  }, []);

  const dismissToast = useCallback((id: string) => {
    toast.dismiss(id);
  }, []);

  if (toasts.length === 0) return null;

  return (
    <div className="fixed top-4 right-4 z-50 w-full max-w-sm">
      {toasts.map(t => (
        <ToastItem key={t.id} toast={t} onDismiss={dismissToast} />
      ))}
    </div>
  );
}