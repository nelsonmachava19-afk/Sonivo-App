import { Check } from 'lucide-react';

interface ChecklistItemProps {
  id: string;
  emoji: string;
  label: string;
  isChecked: boolean;
  onChange: (id: string) => void;
}

const ChecklistItem = ({ id, emoji, label, isChecked, onChange }: ChecklistItemProps) => {
  return (
    <button
      onClick={() => onChange(id)}
      className={`
        w-full glass-card p-4 flex items-center gap-3 text-left transition-all duration-200
        hover:bg-card/60 active:scale-[0.98]
      `}
    >
      <div 
        className={`
          w-7 h-7 rounded-lg border-2 flex items-center justify-center transition-all duration-200
          ${isChecked 
            ? 'bg-primary border-primary' 
            : 'border-muted-foreground/50 bg-transparent'
          }
        `}
      >
        {isChecked && <Check className="w-4 h-4 text-primary-foreground" />}
      </div>
      <span className="text-xl">{emoji}</span>
      <span className={`flex-1 ${isChecked ? 'text-muted-foreground line-through' : 'text-foreground'}`}>
        {label}
      </span>
    </button>
  );
};

export default ChecklistItem;
