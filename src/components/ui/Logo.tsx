import React from 'react';
import { useApp } from '../../context/AppContext';

interface LogoProps {
  variant?: 'dark' | 'light' | 'color';
  className?: string;
  showTagline?: boolean;
}

const Logo: React.FC<LogoProps> = ({ variant, className = '' }) => {
  const { theme } = useApp();
  const isLight = variant ? variant === 'light' : theme === 'dark';

  return (
    <div className={`inline-flex items-center select-none ${className}`}>
      <img
        src={isLight ? '/logo-light.png' : '/logo.png'}
        alt="The Social Club"
        className="h-12 sm:h-14 w-auto object-contain transition-transform duration-300 hover:scale-105"
      />
    </div>
  );
};

export default Logo;
