import React from 'react';
import MagneticButton from './MagneticButton';

interface ButtonProps {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'outline' | 'cream' | 'outline-cream' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  href?: string;
  onClick?: (e: React.MouseEvent) => void;
  className?: string;
  type?: 'button' | 'submit' | 'reset';
  disabled?: boolean;
  id?: string;
}

const Button: React.FC<ButtonProps> = ({
  children,
  variant = 'primary',
  size = 'md',
  href,
  onClick,
  className = '',
  type = 'button',
  disabled = false,
  id,
}) => {
  const baseStyles = `
    inline-flex items-center justify-center gap-2 rounded-full font-label
    transition-all duration-200 ease-in-out cursor-pointer
    focus-visible:outline-2 focus-visible:outline-offset-2
    disabled:opacity-50 disabled:cursor-not-allowed select-none whitespace-nowrap
  `;

  const sizeStyles = {
    sm: 'px-5 py-2.5 text-[12px]',
    md: 'px-6 py-3.5 text-[12px]',
    lg: 'px-8 py-4 text-[12px]',
  };

  const variantStyles: Record<NonNullable<ButtonProps['variant']>, string> = {
    primary: `
      bg-[#1E1E1E] text-[#FAF4EC]
      hover:bg-[#A78BFA] hover:text-[#1E1E1E]
      dark:bg-[#A78BFA] dark:text-[#1E1E1E]
      dark:hover:bg-[#FAF4EC] dark:hover:text-[#1E1E1E]
      active:scale-[0.98]
    `,
    secondary: `
      bg-[#A78BFA] text-[#1E1E1E]
      hover:bg-[#FAF4EC] hover:text-[#1E1E1E]
      active:scale-[0.98]
    `,
    cream: `
      bg-[#FAF4EC] text-[#1E1E1E]
      hover:bg-[#A78BFA] hover:text-[#1E1E1E]
      active:scale-[0.98]
    `,
    outline: `
      bg-transparent text-[#1E1E1E] border-[1.5px] border-[#1E1E1E]
      hover:bg-[#1E1E1E] hover:text-[#FAF4EC]
      dark:text-[#FAF4EC] dark:border-[#FAF4EC]
      dark:hover:bg-[#FAF4EC] dark:hover:text-[#1E1E1E]
      active:scale-[0.98]
    `,
    'outline-cream': `
      bg-transparent text-[#FAF4EC] border-[1.5px] border-[#FAF4EC]
      hover:bg-[#FAF4EC] hover:text-[#1E1E1E]
      active:scale-[0.98]
    `,
    ghost: `
      bg-transparent text-[#1E1E1E] border-[1.5px] border-[#1E1E1E]
      hover:bg-[#1E1E1E] hover:text-[#FAF4EC]
      dark:text-[#FAF4EC] dark:border-[#FAF4EC]
      dark:hover:bg-[#FAF4EC] dark:hover:text-[#1E1E1E]
      active:scale-[0.98]
    `,
  };

  const combinedStyles = `${baseStyles} ${sizeStyles[size]} ${variantStyles[variant]} ${className}`;

  if (href) {
    return (
      <MagneticButton>
        <a href={href} onClick={onClick} className={combinedStyles} id={id}>
          {children}
        </a>
      </MagneticButton>
    );
  }

  return (
    <MagneticButton>
      <button
        type={type}
        onClick={onClick}
        className={combinedStyles}
        disabled={disabled}
        id={id}
      >
        {children}
      </button>
    </MagneticButton>
  );
};

export default Button;
