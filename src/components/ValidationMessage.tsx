import { AlertCircle } from 'lucide-react';

interface ValidationMessageProps {
  message: string;
}

export default function ValidationMessage({ message }: ValidationMessageProps) {
  if (!message) return null;
  return (
    <div
      role="alert"
      className="flex items-start gap-2 rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-[13px] leading-relaxed text-red-700"
    >
      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-500" aria-hidden="true" />
      <span>{message}</span>
    </div>
  );
}
