import { RotateCcw } from 'lucide-react';

interface ResetButtonProps {
  onClick: () => void;
  disabled?: boolean;
}

export default function ResetButton({ onClick, disabled = false }: ResetButtonProps) {
  return (
    <button type="button" onClick={onClick} disabled={disabled} className="btn-secondary w-full sm:w-auto">
      <RotateCcw className="h-4 w-4" aria-hidden="true" />
      Clear &amp; Start Over
    </button>
  );
}
