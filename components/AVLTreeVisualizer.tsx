import React from 'react';
import type { VisualNode, Link, TreeNode } from '../types';

interface AVLTreeVisualizerProps {
  nodes: VisualNode[];
  links: Link[];
}

const NODE_RADIUS = 20;

// Helper to get height, handles null nodes.
const getHeight = (node: TreeNode | null): number => {
  return node ? node.height : 0;
};

export const AVLTreeVisualizer: React.FC<AVLTreeVisualizerProps> = ({ nodes, links }) => {
  return (
    <div className="w-full h-full">
      <svg width="100%" height="100%" viewBox="-300 -50 600 500">
        <g>
          {links.map((link, i) => (
            <line
              key={i}
              x1={link.source.x}
              y1={link.source.y + NODE_RADIUS}
              x2={link.target.x}
              y2={link.target.y - NODE_RADIUS}
              className="stroke-gray-300 stroke-2 transition-all duration-500 ease-in-out"
            />
          ))}
        </g>
        <g>
          {nodes.map((node) => {
            const balanceFactor = getHeight(node.left) - getHeight(node.right);
            
            return (
            <g
              key={node.key}
              transform={`translate(${node.x}, ${node.y})`}
              className="transition-transform duration-500 ease-in-out group"
            >
              <circle
                r={NODE_RADIUS}
                className={`stroke-2 transition-colors duration-500 ${
                  node.isUnbalanced
                    ? 'fill-red-200 stroke-red-500'
                    : node.isHighlighted
                    ? 'fill-green-500 stroke-green-700'
                    : 'fill-white stroke-green-500'
                }`}
              />
              <text
                textAnchor="middle"
                dy=".3em"
                className={`font-bold transition-colors duration-500 ${
                  node.isHighlighted
                    ? 'fill-white'
                    : node.isUnbalanced
                    ? 'fill-red-800'
                    : 'fill-green-700'
                }`}
              >
                {node.key}
              </text>
              
              <text
                textAnchor="middle"
                y={NODE_RADIUS + 12}
                className="text-xs fill-gray-500 font-semibold"
              >
                h={node.height}
              </text>
              
              {/* Tooltip */}
              <g
                className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                transform={`translate(0, -${NODE_RADIUS + 12})`}
              >
                <rect
                  x="-45"
                  y="-48"
                  width="90"
                  height="60"
                  rx="5"
                  className="fill-gray-800/90 stroke-gray-600"
                />
                <text textAnchor="middle" className="fill-white font-sans text-xs" style={{ userSelect: 'none' }}>
                  <tspan x="0" y="-32">Key: {node.key}</tspan>
                  <tspan x="0" y="-17">Height: {node.height}</tspan>
                  <tspan x="0" y="-2">Balance: {balanceFactor}</tspan>
                </text>
              </g>
            </g>
          )}
          )}
        </g>
      </svg>
    </div>
  );
};