import { Check, ChevronRight, Sun, PersonStanding, Brain, MonitorOff, Bed, Moon, Clock } from 'lucide-react';
import GlassCard from './GlassCard';

interface DayCardProps {
  day: number;
  title: string;
  emoji: string;
  isCompleted: boolean;
  isRecommended: boolean;
  onClick: () => void;
}

// Map day number to themed white icon
const getDayIcon = (day: number) => {
  const iconClass = "w-6 h-6 text-white";
  switch (day) {
    case 1:
      return <Sun className={iconClass} />;
    case 2:
      return <PersonStanding className={iconClass} />;
    case 3:
      return <Brain className={iconClass} />;
    case 4:
      return <MonitorOff className={iconClass} />;
    case 5:
      return <Bed className={iconClass} />;
    case 6:
      return <Moon className={iconClass} />;
    case 7:
      return <Clock className={iconClass} />;
    default:
      return <Moon className={iconClass} />;
  }
};

const DayCard = ({ day, title, isCompleted, isRecommended, onClick }: DayCardProps) => {
  return (
    <GlassCard 
      onClick={onClick} 
      isPulsing={isRecommended && !isCompleted}
      className="flex items-center gap-4"
    >
      <div 
        className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
        style={{
          background: isCompleted 
            ? 'linear-gradient(135deg, hsl(150 60% 40%) 0%, hsl(150 50% 30%) 100%)'
            : 'linear-gradient(135deg, hsl(270 60% 50%) 0%, hsl(270 50% 30%) 100%)'
        }}
      >
        {isCompleted ? <Check className="w-6 h-6 text-white" /> : getDayIcon(day)}
      </div>
      
      <div className="flex-1 min-w-0">
        <p className="text-xs text-muted-foreground uppercase tracking-wide">Dia {day}</p>
        <h3 className="text-foreground font-medium truncate">{title}</h3>
      </div>

      <ChevronRight className="w-5 h-5 text-muted-foreground flex-shrink-0" />
    </GlassCard>
  );
};

export default DayCard;
