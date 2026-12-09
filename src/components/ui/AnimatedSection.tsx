import React from 'react';
import { useScrollAnimation } from '../../hooks/useScrollAnimation';

interface AnimatedSectionProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  direction?: 'up' | 'left' | 'right' | 'none';
}

/**
 * Content is always visible by default (opacity: 1) so nothing is ever invisible
 * on initial load, slow scroll, or SSR/prerender. Animates subtle transform only.
 */
const AnimatedSection: React.FC<AnimatedSectionProps> = ({
  children,
  className = '',
  delay = 0,
  direction = 'up',
}) => {
  const { ref, isVisible } = useScrollAnimation();

  const getTransform = () => {
    if (!isVisible) {
      switch (direction) {
        case 'up':
          return 'translateY(14px)';
        case 'left':
          return 'translateX(-14px)';
        case 'right':
          return 'translateX(14px)';
        default:
          return 'none';
      }
    }
    return 'translate(0, 0)';
  };

  return (
    <div
      ref={ref}
      className={className}
      style={{
        transform: getTransform(),
        transition: `transform 0.55s ease ${delay}ms`,
      }}
    >
      {children}
    </div>
  );
};

export default AnimatedSection;
