import React, { useState, useCallback, useMemo, useEffect } from 'react';
import { Controls } from './components/Controls';
import { AVLTreeVisualizer } from './components/AVLTreeVisualizer';
import { InfoPanel } from './components/InfoPanel';
import { AVLTree } from './lib/avlTree';
import type { TreeNode, AnimationStep, VisualNode, Link } from './types';

const NODE_WIDTH = 60;
const NODE_HEIGHT = 80;

export default function App() {
  const [inputValue, setInputValue] = useState('');
  const [isBusy, setIsBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [animationSteps, setAnimationSteps] = useState<AnimationStep[]>([]);
  const [currentStepIndex, setCurrentStepIndex] = useState(0);

  const [visualNodes, setVisualNodes] = useState<VisualNode[]>([]);
  const [links, setLinks] = useState<Link[]>([]);

  const avlTree = useMemo(() => new AVLTree(), []);

  const generateVisuals = useCallback((root: TreeNode | null, highlightedKeys: number[], unbalancedKey: number | null): { nodes: VisualNode[]; links: Link[] } => {
    const nodes: VisualNode[] = [];
    const links: Link[] = [];
    if (!root) return { nodes, links };

    const inorderMap = new Map<number, number>();
    let inorderIndex = 0;
    const buildInorderMap = (node: TreeNode | null) => {
      if (!node) return;
      buildInorderMap(node.left);
      inorderMap.set(node.key, inorderIndex++);
      buildInorderMap(node.right);
    };
    buildInorderMap(root);

    const traverse = (node: TreeNode | null, depth: number, parentPos: { x: number; y: number } | null) => {
      if (!node) return;

      const x = (inorderMap.get(node.key) ?? 0) * NODE_WIDTH;
      const y = depth * NODE_HEIGHT;

      const visualNode: VisualNode = { 
        ...node, 
        x, 
        y, 
        isHighlighted: highlightedKeys.includes(node.key),
        isUnbalanced: node.key === unbalancedKey,
      };
      if (parentPos) {
        links.push({ source: parentPos, target: { x, y } });
      }
      nodes.push(visualNode);

      traverse(node.left, depth + 1, { x, y });
      traverse(node.right, depth + 1, { x, y });
    };

    traverse(root, 0, null);

    const minX = Math.min(...nodes.map(n => n.x), 0);
    const maxX = Math.max(...nodes.map(n => n.x), 0);
    const xOffset = -(minX + (maxX - minX) / 2);

    nodes.forEach(n => n.x += xOffset);
    links.forEach(l => {
      l.source.x += xOffset;
      l.target.x += xOffset;
    });

    return { nodes, links };
  }, []);

  const applyStep = useCallback((index: number, steps: AnimationStep[]) => {
    if (!steps || index < 0 || index >= steps.length) return;
    
    const step = steps[index];
    const { nodes, links } = generateVisuals(step.tree, step.highlightedNodeKeys, step.unbalancedNodeKey ?? null);
    
    setVisualNodes(nodes);
    setLinks(links);
    setCurrentStepIndex(index);
  }, [generateVisuals]);

  const startAnimation = (steps: AnimationStep[]) => {
    if (steps.length === 0) return;
    setAnimationSteps(steps);
    applyStep(0, steps); // Pass steps directly to avoid stale state
  };

  const handleInsert = useCallback(() => {
    const value = parseInt(inputValue, 10);
    if (isNaN(value)) {
      setError('Please enter a valid number.');
      return;
    }
    setError(null);
    setIsBusy(true);
    const steps = avlTree.insert(value);
    startAnimation(steps);
    setInputValue('');
    setIsBusy(false);
  }, [inputValue, avlTree, startAnimation]);

  const handleSearch = useCallback(() => {
    const value = parseInt(inputValue, 10);
    if (isNaN(value)) {
      setError('Please enter a valid number.');
      return;
    }
    setError(null);
    setIsBusy(true);
    const steps = avlTree.search(value);
    startAnimation(steps);
    setInputValue('');
    setIsBusy(false);
  }, [inputValue, avlTree, startAnimation]);

  const handleDelete = useCallback(() => {
    const value = parseInt(inputValue, 10);
    if (isNaN(value)) {
      setError('Please enter a valid number.');
      return;
    }
    setError(null);
    setIsBusy(true);
    const steps = avlTree.delete(value);
    startAnimation(steps);
    setInputValue('');
    setIsBusy(false);
  }, [inputValue, avlTree, startAnimation]);
  
  const handleInorderTraversal = useCallback(() => {
    setIsBusy(true);
    setError(null);
    const steps = avlTree.inorderTraversal();
    startAnimation(steps);
    setIsBusy(false);
  }, [avlTree, startAnimation]);

  const handlePreorderTraversal = useCallback(() => {
    setIsBusy(true);
    setError(null);
    const steps = avlTree.preorderTraversal();
    startAnimation(steps);
    setIsBusy(false);
  }, [avlTree, startAnimation]);

  const handleReset = useCallback(() => {
    avlTree.reset();
    setVisualNodes([]);
    setLinks([]);
    setAnimationSteps([]);
    setCurrentStepIndex(0);
    setIsBusy(false);
    setInputValue('');
    setError(null);
  }, [avlTree]);

  const handleNextStep = useCallback(() => {
      if (animationSteps.length === 0 || currentStepIndex >= animationSteps.length - 1) return;
      applyStep(currentStepIndex + 1, animationSteps);
  }, [animationSteps, currentStepIndex, applyStep]);
  
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInputValue(e.target.value);
    if (error) {
      setError(null);
    }
  }

  useEffect(() => {
    const handleGlobalKeyDown = (e: KeyboardEvent) => {
      // Don't interfere if the user is typing in an input field.
      if (document.activeElement?.tagName.toLowerCase() === 'input') {
        return;
      }

      // Trigger "Next Step" on Enter key press if an animation is active.
      if (e.key === 'Enter' && animationSteps.length > 0 && currentStepIndex < animationSteps.length - 1) {
        handleNextStep();
      }
    };

    window.addEventListener('keydown', handleGlobalKeyDown);
    return () => {
      window.removeEventListener('keydown', handleGlobalKeyDown);
    };
  }, [handleNextStep, animationSteps, currentStepIndex]);


  const currentStep = animationSteps[currentStepIndex];
  const isTreeEmpty = avlTree.isEmpty();

  return (
    <div className="min-h-screen bg-gray-50 text-gray-800 flex flex-col">
      <header className="bg-white shadow-md p-4 flex flex-col items-center justify-center">
        <h1 className="text-3xl font-bold text-green-700 text-center">AVL Tree</h1>
        <p className="text-xs text-gray-500 font-medium mt-1">Created by: Muhammad Sheeraz</p>
      </header>

      <main className="flex-grow flex flex-col lg:flex-row p-4 gap-4">
        <div className="w-full lg:w-1/4 flex-shrink-0">
            <Controls
                inputValue={inputValue}
                onInputChange={handleInputChange}
                onInsert={handleInsert}
                onSearch={handleSearch}
                onDelete={handleDelete}
                onReset={handleReset}
                isBusy={isBusy}
                onNext={handleNextStep}
                hasSteps={animationSteps.length > 0}
                isAtEnd={currentStepIndex === animationSteps.length - 1}
                error={error}
                onInorderTraversal={handleInorderTraversal}
                onPreorderTraversal={handlePreorderTraversal}
                isTreeEmpty={isTreeEmpty}
            />
            {currentStep && (
                 <InfoPanel 
                    message={currentStep.message}
                    tree={currentStep.tree}
                    codeStepId={currentStep.codeStepId}
                />
            )}
        </div>
        <div className="flex-grow bg-white rounded-lg shadow-lg p-4 overflow-hidden">
            <AVLTreeVisualizer nodes={visualNodes} links={links} />
        </div>
      </main>
    </div>
  );
}