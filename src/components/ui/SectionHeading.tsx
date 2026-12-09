import React from 'react';

interface SectionHeadingProps {
  eyebrow?: string;
  title: React.ReactNode;
  subtitle?: string;
  align?: 'left' | 'center';
  titleClassName?: string;
  /** 'charcoal' means the section background is dark #1E1E1E, so text is cream & lavender */
  surface?: 'cream' | 'blush' | 'lavender' | 'charcoal';
}

const SectionHeading: React.FC<SectionHeadingProps> = ({
  eyebrow,
  title,
  subtitle,
  align = 'left',
  titleClassName = '',
  surface = 'cream',
}) => {
  const alignClass = align === 'center' ? 'text-center items-center' : 'text-start items-start';

  const isCharcoal = surface === 'charcoal';
  const isLavender = surface === 'lavender';

  const textColor = isCharcoal
    ? 'text-[#FAF4EC]'
    : isLavender
    ? 'text-[#1E1E1E]'
    : 'text-[#1E1E1E] dark:text-[#FAF4EC]';

  const subtitleColor = isCharcoal
    ? 'text-[#FAF4EC]/90'
    : isLavender
    ? 'text-[#1E1E1E]/90'
    : 'text-[#1E1E1E]/85 dark:text-[#FAF4EC]/85';

  // WCAG AA: Never put small lavender text on cream/blush/lavender. Use charcoal on light, lavender on charcoal.
  const eyebrowColor = isCharcoal
    ? 'text-[#A78BFA]'
    : isLavender
    ? 'text-[#1E1E1E]'
    : 'text-[#1E1E1E] dark:text-[#A78BFA]';

  const dotColor = isLavender ? 'bg-[#1E1E1E]' : 'bg-[#A78BFA]';

  return (
    <div className={`flex flex-col gap-3 ${alignClass}`}>
      {eyebrow && (
        <span className={`inline-flex items-center gap-2 font-label ${eyebrowColor}`}>
          <span className={`w-2 h-2 rounded-full flex-shrink-0 ${dotColor}`} aria-hidden="true" />
          <span>{eyebrow}</span>
        </span>
      )}
      <h2
        className={`font-heading font-bold text-[28px] leading-[32px] md:text-[36px] md:leading-[40px] ${textColor} ${titleClassName}`}
      >
        {title}
      </h2>
      {subtitle && (
        <p className={`text-[16px] leading-[26px] font-normal max-w-2xl ${subtitleColor}`}>
          {subtitle}
        </p>
      )}
    </div>
  );
};

export default SectionHeading;
