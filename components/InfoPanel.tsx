import React, { useMemo } from 'react';
import type { TreeNode } from '../types';
import { CPP_CODE_SNIPPETS } from '../constants';

interface InfoPanelProps {
  message: string;
  tree: TreeNode | null;
  codeStepId: string;
}

const getInorderTraversal = (node: TreeNode | null): number[] => {
    if (!node) return [];
    return [...getInorderTraversal(node.left), node.key, ...getInorderTraversal(node.right)];
}

const getPreorderTraversal = (node: TreeNode | null): number[] => {
    if (!node) return [];
    return [node.key, ...getPreorderTraversal(node.left), ...getPreorderTraversal(node.right)];
}

const getTreeHeight = (node: TreeNode | null): number => {
    if (!node) return 0;
    return node.height;
}

export const InfoPanel: React.FC<InfoPanelProps> = ({ message, tree, codeStepId }) => {
  const snippet = CPP_CODE_SNIPPETS[codeStepId] || CPP_CODE_SNIPPETS['default'];
  const { code, line: lineToHighlight } = snippet;
  
  const inorder = getInorderTraversal(tree);
  const preorder = getPreorderTraversal(tree);
  const height = getTreeHeight(tree);

  const highlightedCodeHtml = useMemo(() => {
    if (typeof window !== 'undefined' && (window as any).hljs) {
      const highlighted = (window as any).hljs.highlight(code, { language: 'cpp' }).value;
      
      if (lineToHighlight && lineToHighlight > 0) {
        const lines = highlighted.split('\n');
        const lineIndex = lineToHighlight - 1;
        if (lineIndex < lines.length) {
          // Wrap the target line with a highlight style. Using block, negative margins, and padding to fill the full width of the <pre> container.
          lines[lineIndex] = `<span class="block bg-green-900/60 -mx-4 px-4 border-l-2 border-green-400">${lines[lineIndex]}</span>`;
        }
        return lines.join('\n');
      }
      
      return highlighted;
    }
    // Fallback for environment without hljs
    return code.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }, [code, lineToHighlight]);

  return (
    <div className="bg-white p-4 rounded-lg shadow-lg space-y-4 mt-4">
      <div>
        <h3 className="text-lg font-bold text-gray-700 mb-2">Current Step</h3>
        <p className="text-sm text-gray-600 bg-green-50 p-3 rounded-md">{message}</p>
      </div>
      <div>
          <h3 className="text-lg font-bold text-gray-700 mb-2">Tree Info</h3>
          <div className="text-sm text-gray-600 space-y-1">
              <p><strong>Height:</strong> {height}</p>
              <p><strong>In-order:</strong> {inorder.length > 0 ? inorder.join(', ') : 'Empty'}</p>
              <p><strong>Pre-order:</strong> {preorder.length > 0 ? preorder.join(', ') : 'Empty'}</p>
          </div>
      </div>
      <div>
        <h3 className="text-lg font-bold text-gray-700 mb-2">Code Explanation</h3>
        <pre className="rounded-md overflow-x-auto text-sm bg-[#282c34] p-4 fira-code text-gray-300">
          <code
            className="language-cpp"
            dangerouslySetInnerHTML={{ __html: highlightedCodeHtml }}
          />
        </pre>
      </div>
    </div>
  );
};
