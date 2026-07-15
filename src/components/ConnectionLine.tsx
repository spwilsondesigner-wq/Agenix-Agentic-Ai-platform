import React from 'react';

interface ConnectionLineProps {
  from: { x: number; y: number };
  to: { x: number; y: number };
  isActive?: boolean;
}

export function ConnectionLine({ from, to, isActive = false }: ConnectionLineProps) {
  // Calculate control points for a smooth curve
  const midX = (from.x + to.x) / 2;
  const dx = to.x - from.x;
  const dy = to.y - from.y;
  
  // Create a smooth bezier curve
  const path = `M ${from.x} ${from.y} C ${from.x + Math.abs(dx) * 0.5} ${from.y}, ${to.x - Math.abs(dx) * 0.5} ${to.y}, ${to.x} ${to.y}`;

  return (
    <g>
      {/* Shadow/glow effect for active connections */}
      {isActive && (
        <path
          d={path}
          stroke="rgba(59, 130, 246, 0.3)"
          strokeWidth="6"
          fill="none"
          className="animate-pulse"
        />
      )}
      
      {/* Main connection line */}
      <path
        d={path}
        stroke={isActive ? "#3b82f6" : "#6b7280"}
        strokeWidth="2"
        fill="none"
        className={isActive ? "animate-pulse" : ""}
        markerEnd="url(#arrowhead)"
      />
      
      {/* Arrow marker definition */}
      <defs>
        <marker
          id="arrowhead"
          markerWidth="10"
          markerHeight="7"
          refX="9"
          refY="3.5"
          orient="auto"
        >
          <polygon
            points="0 0, 10 3.5, 0 7"
            fill={isActive ? "#3b82f6" : "#6b7280"}
          />
        </marker>
      </defs>
      
      {/* Animated dots for active connections */}
      {isActive && (
        <circle r="3" fill="#3b82f6">
          <animateMotion dur="2s" repeatCount="indefinite" path={path} />
        </circle>
      )}
    </g>
  );
}