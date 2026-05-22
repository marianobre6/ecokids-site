import { CheckCircle2, Info, XCircle } from 'lucide-react';

export type FeedbackType = 'success' | 'error' | 'info';

interface FeedbackMessageProps {
  type: FeedbackType;
  message: string;
}

const icons = {
  success: CheckCircle2,
  error: XCircle,
  info: Info
};

export function FeedbackMessage({ type, message }: FeedbackMessageProps) {
  const Icon = icons[type];

  return (
    <div className={`feedback-message feedback-${type}`} role="status" aria-live="polite">
      <Icon aria-hidden="true" size={24} strokeWidth={2.6} />
      <span>{message}</span>
    </div>
  );
}
