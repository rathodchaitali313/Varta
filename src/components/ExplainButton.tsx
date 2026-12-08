import { Sparkles } from 'lucide-react';

interface ExplainButtonProps {
  onClick: () => void;
  disabled?: boolean;
}

export default function ExplainButton({ onClick, disabled = false }: ExplainButtonProps) {
  return (
    <button type="button" onClick={onClick} disabled={disabled} className="btn-primary w-full sm:w-auto sm:min-w-[11rem]">
      <Sparkles className="h-4 w-4" aria-hidden="true" />
      Explain notice
    </button>
  );
}
