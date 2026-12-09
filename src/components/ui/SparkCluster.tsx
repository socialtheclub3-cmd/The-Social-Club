import React from 'react';

interface SparkClusterProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
}

/**
 * Signature brand spark cluster:
 * Three thick rounded dashes (Pink #FF8FB1 -> Orange #FF8A3D -> Yellow #FFD166),
 * fanning up and to the right, never touching. Max ONE cluster per section.
 */
const SparkCluster: React.FC<SparkClusterProps> = ({ className = '', size = 'md' }) => {
  const dims =
    size === 'sm'
      ? { width: 34, height: 34 }
      : size === 'lg'
      ? { width: 52, height: 52 }
      : { width: 42, height: 42 };

  return (
    <svg
      width={dims.width}
      height={dims.height}
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`inline-block flex-shrink-0 ${className}`}
      aria-hidden="true"
    >
      {/* Spark 1: Pink (#FF8FB1), uppermost */}
      <line
        x1="12"
        y1="22"
        x2="18"
        y2="7"
        stroke="#FF8FB1"
        strokeWidth="5.5"
        strokeLinecap="round"
      />
      {/* Spark 2: Orange (#FF8A3D), diagonal up-right */}
      <line
        x1="21"
        y1="27"
        x2="34"
        y2="14"
        stroke="#FF8A3D"
        strokeWidth="5.5"
        strokeLinecap="round"
      />
      {/* Spark 3: Yellow (#FFD166), rightmost */}
      <line
        x1="25"
        y1="36"
        x2="41"
        y2="30"
        stroke="#FFD166"
        strokeWidth="5.5"
        strokeLinecap="round"
      />
    </svg>
  );
};

export default SparkCluster;
