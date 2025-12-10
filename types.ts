
export interface TreeNode {
  key: number;
  height: number;
  left: TreeNode | null;
  right: TreeNode | null;
}

export interface VisualNode extends TreeNode {
  x: number;
  y: number;
  isHighlighted: boolean;
  isUnbalanced: boolean;
}

export interface Link {
  source: { x: number; y: number };
  target: { x: number; y: number };
}

export interface AnimationStep {
    tree: TreeNode | null;
    message: string;
    highlightedNodeKeys: number[];
    codeStepId: string;
    unbalancedNodeKey?: number;
}