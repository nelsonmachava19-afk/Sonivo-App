import { ReactNode } from 'react';

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  onClick?: () => void;
  isPulsing?: boolean;
}

const GlassCard = ({ children, className = '', onClick, isPulsing = false }: GlassCardProps) => {
  return (
    <div 
      className={`
        glass-card p-4 transition-all duration-200
        ${onClick ? 'cursor-pointer hover:bg-card/60 active:scale-[0.98]' : ''}
        ${isPulsing ? 'pulse-glow' : ''}
        ${className}
      `}
      onClick={onClick}
    >
      {children}
    </div>
  );
};

export default GlassCard;
