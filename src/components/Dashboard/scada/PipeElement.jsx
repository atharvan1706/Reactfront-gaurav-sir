// PipeElement.jsx - Professional pipe rendering with 3D effect and flow animation
import React from 'react';

// Pipe style presets
export const PIPE_STYLES = {
  single: {
    label: 'Single',
    layers: 1,
    innerRatio: 0.6
  },
  double: {
    label: 'Double Wall',
    layers: 2,
    innerRatio: 0.5
  },
  insulated: {
    label: 'Insulated',
    layers: 3,
    innerRatio: 0.4
  }
};

export default function PipeElement({
  id,
  path,
  width = 20,
  color = '#3b82f6',
  style = 'single',
  flowEnabled = false,
  flowSpeed = 1,
  flowDirection = 'forward',
  flowColor = '#60a5fa',
  isSelected = false,
  darkMode = false,
  onClick
}) {
  const pipeStyle = PIPE_STYLES[style] || PIPE_STYLES.single;
  const gradientId = `pipe-gradient-${id}`;
  const flowPatternId = `flow-pattern-${id}`;
  const highlightId = `pipe-highlight-${id}`;

  // Calculate layer widths
  const outerWidth = width;
  const middleWidth = width * 0.75;
  const innerWidth = width * pipeStyle.innerRatio;

  // Flow animation duration based on speed
  const flowDuration = 2 / flowSpeed;

  // Colors for 3D gradient effect
  const darkColor = adjustColor(color, -30);
  const lightColor = adjustColor(color, 30);
  const highlightColor = adjustColor(color, 60);

  return (
    <g onClick={onClick} style={{ cursor: 'pointer' }}>
      {/* SVG Definitions */}
      <defs>
        {/* 3D Gradient for pipe body */}
        <linearGradient id={gradientId} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor={lightColor} />
          <stop offset="30%" stopColor={color} />
          <stop offset="70%" stopColor={color} />
          <stop offset="100%" stopColor={darkColor} />
        </linearGradient>

        {/* Highlight gradient */}
        <linearGradient id={highlightId} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor={highlightColor} stopOpacity="0.5" />
          <stop offset="50%" stopColor={highlightColor} stopOpacity="0" />
        </linearGradient>

        {/* Flow animation pattern */}
        {flowEnabled && (
          <pattern
            id={flowPatternId}
            width="20"
            height={innerWidth}
            patternUnits="userSpaceOnUse"
          >
            <rect width="20" height={innerWidth} fill="transparent" />
            <circle cx="10" cy={innerWidth / 2} r={innerWidth / 4} fill={flowColor} opacity="0.7">
              <animate
                attributeName="cx"
                values={flowDirection === 'reverse' ? '30;-10' : '-10;30'}
                dur={`${flowDuration}s`}
                repeatCount="indefinite"
              />
            </circle>
          </pattern>
        )}
      </defs>

      {/* Shadow layer */}
      <path
        d={path}
        stroke="rgba(0,0,0,0.2)"
        strokeWidth={outerWidth + 4}
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
        transform="translate(2, 2)"
      />

      {/* Outer pipe layer (for double/insulated styles) */}
      {pipeStyle.layers >= 2 && (
        <path
          d={path}
          stroke={darkColor}
          strokeWidth={outerWidth}
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      )}

      {/* Middle layer (for insulated style) */}
      {pipeStyle.layers >= 3 && (
        <path
          d={path}
          stroke={darkMode ? '#374151' : '#d1d5db'}
          strokeWidth={middleWidth}
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      )}

      {/* Main pipe body with gradient */}
      <path
        d={path}
        stroke={`url(#${gradientId})`}
        strokeWidth={pipeStyle.layers >= 2 ? middleWidth : outerWidth}
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Inner pipe (flow channel) */}
      <path
        d={path}
        stroke={darkMode ? '#1e293b' : '#e5e7eb'}
        strokeWidth={innerWidth}
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Flow animation */}
      {flowEnabled && (
        <path
          d={path}
          stroke={`url(#${flowPatternId})`}
          strokeWidth={innerWidth - 2}
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      )}

      {/* Highlight */}
      <path
        d={path}
        stroke={`url(#${highlightId})`}
        strokeWidth={pipeStyle.layers >= 2 ? middleWidth * 0.8 : outerWidth * 0.8}
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity="0.5"
      />

      {/* Selection indicator */}
      {isSelected && (
        <path
          d={path}
          stroke={darkMode ? '#60a5fa' : '#3b82f6'}
          strokeWidth={outerWidth + 8}
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeDasharray="8 4"
          opacity="0.5"
        />
      )}
    </g>
  );
}

// Helper function to adjust color brightness
function adjustColor(color, amount) {
  // Handle hex colors
  if (color.startsWith('#')) {
    const hex = color.slice(1);
    const num = parseInt(hex, 16);
    const r = Math.min(255, Math.max(0, (num >> 16) + amount));
    const g = Math.min(255, Math.max(0, ((num >> 8) & 0x00FF) + amount));
    const b = Math.min(255, Math.max(0, (num & 0x0000FF) + amount));
    return `#${(1 << 24 | r << 16 | g << 8 | b).toString(16).slice(1)}`;
  }
  return color;
}

// Helper to generate pipe path from control points
export function generatePipePath(startX, startY, endX, endY, controlPoints = []) {
  if (controlPoints.length === 0) {
    return `M ${startX} ${startY} L ${endX} ${endY}`;
  }

  if (controlPoints.length === 1) {
    const cp = controlPoints[0];
    return `M ${startX} ${startY} Q ${cp.x} ${cp.y} ${endX} ${endY}`;
  }

  // Multiple control points - use smooth curves
  let path = `M ${startX} ${startY}`;

  // First segment
  const firstCp = controlPoints[0];
  path += ` Q ${(startX + firstCp.x) / 2} ${startY} ${firstCp.x} ${firstCp.y}`;

  // Middle segments
  for (let i = 1; i < controlPoints.length; i++) {
    const cp = controlPoints[i];
    const prevCp = controlPoints[i - 1];
    path += ` Q ${(prevCp.x + cp.x) / 2} ${(prevCp.y + cp.y) / 2} ${cp.x} ${cp.y}`;
  }

  // Last segment
  const lastCp = controlPoints[controlPoints.length - 1];
  path += ` Q ${(lastCp.x + endX) / 2} ${endY} ${endX} ${endY}`;

  return path;
}

// Default pipe configuration
export const DEFAULT_PIPE = {
  width: 20,
  color: '#3b82f6',
  style: 'single',
  flowEnabled: false,
  flowSpeed: 1,
  flowDirection: 'forward',
  flowColor: '#60a5fa'
};
