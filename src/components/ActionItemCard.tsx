import { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

interface ActionItemCardProps {
  emoji: string;
  title: string;
  details: string[];
}

const ActionItemCard = ({ emoji, title, details }: ActionItemCardProps) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div 
      className="glass-card overflow-hidden transition-all duration-200"
    >
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-full p-4 flex items-center gap-3 text-left hover:bg-card/60 transition-colors"
      >
        <span className="text-2xl">{emoji}</span>
        <span className="flex-1 text-foreground font-medium">{title}</span>
        {isOpen ? (
          <ChevronUp className="w-5 h-5 text-muted-foreground" />
        ) : (
          <ChevronDown className="w-5 h-5 text-muted-foreground" />
        )}
      </button>
      
      {isOpen && (
        <div className="px-4 pb-4 fade-in">
          <div className="pl-10 space-y-2">
            {details.map((detail, index) => (
              <p key={index} className="text-muted-foreground text-sm leading-relaxed">
                • {detail}
              </p>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default ActionItemCard;
