import { ReactNode } from 'react';

interface IconBoxProps {
  children: ReactNode;
  size?: 'sm' | 'md' | 'lg';
}

const IconBox = ({ children, size = 'md' }: IconBoxProps) => {
  const sizeClasses = {
    sm: 'w-10 h-10 text-lg',
    md: 'w-14 h-14 text-2xl',
    lg: 'w-16 h-16 text-3xl'
  };

  return (
    <div 
      className={`${sizeClasses[size]} rounded-xl flex items-center justify-center flex-shrink-0`}
      style={{
        background: 'linear-gradient(135deg, hsl(270 60% 55%) 0%, hsl(270 50% 35%) 100%)'
      }}
    >
      {children}
    </div>
  );
};

export default IconBox;
