import React from 'react';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  glassmorphism?: boolean;
}

export function Card({
  children,
  className = '',
  glassmorphism = false,
}: CardProps) {
  const baseStyles = 'rounded-xl p-6 md:p-7 transition-all duration-300';
  
  const glassStyles = glassmorphism
    ? 'bg-card/80 backdrop-blur-sm border border-border shadow-sm'
    : 'bg-card border border-border shadow-sm hover:shadow-md hover:border-border/70';

  return (
    <div className={`${baseStyles} ${glassStyles} ${className}`}>
      {children}
    </div>
  );
}
