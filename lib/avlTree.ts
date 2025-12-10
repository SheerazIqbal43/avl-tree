import type { TreeNode, AnimationStep } from '../types';

export class AVLTree {
  private root: TreeNode | null = null;
  private animationSteps: AnimationStep[] = [];

  private cloneTree(node: TreeNode | null): TreeNode | null {
    if (!node) return null;
    return {
      key: node.key,
      height: node.height,
      left: this.cloneTree(node.left),
      right: this.cloneTree(node.right),
    };
  }

  private getHeight(node: TreeNode | null): number {
    return node ? node.height : 0;
  }

  private updateHeight(node: TreeNode): void {
    node.height = 1 + Math.max(this.getHeight(node.left), this.getHeight(node.right));
  }

  private getBalanceFactor(node: TreeNode | null): number {
    return node ? this.getHeight(node.left) - this.getHeight(node.right) : 0;
  }

  private rightRotate(y: TreeNode): TreeNode {
    const x = y.left!;
    const T2 = x.right;

    x.right = y;
    y.left = T2;

    this.updateHeight(y);
    this.updateHeight(x);

    return x;
  }

  private leftRotate(x: TreeNode): TreeNode {
    const y = x.right!;
    const T2 = y.left;

    y.left = x;
    x.right = T2;

    this.updateHeight(x);
    this.updateHeight(y);

    return y;
  }

  private _insert(node: TreeNode | null, key: number): TreeNode {
    if (!node) {
      this.animationSteps.push({
        tree: this.cloneTree(this.root),
        message: `Reached a null leaf. Inserting ${key}.`,
        highlightedNodeKeys: [key],
        codeStepId: 'insert.base',
      });
      return { key, height: 1, left: null, right: null };
    }

    this.animationSteps.push({
      tree: this.cloneTree(this.root),
      message: `Comparing ${key} with node ${node.key}.`,
      highlightedNodeKeys: [node.key],
      codeStepId: 'insert.compare',
    });

    if (key < node.key) {
      node.left = this._insert(node.left, key);
    } else if (key > node.key) {
      node.right = this._insert(node.right, key);
    } else {
      return node; // Duplicate keys are not handled
    }

    this.updateHeight(node);
    
    const balance = this.getBalanceFactor(node);
    const isUnbalanced = Math.abs(balance) > 1;

    this.animationSteps.push({
      tree: this.cloneTree(this.root),
      message: `Returning to node ${node.key}. Updating height and checking balance. Balance factor: ${balance}.`,
      highlightedNodeKeys: [node.key],
      codeStepId: 'balance.check',
      ...(isUnbalanced && { unbalancedNodeKey: node.key }),
    });


    // LL Case
    if (balance > 1 && key < node.left!.key) {
      this.animationSteps.push({
        tree: this.cloneTree(this.root),
        message: `Node ${node.key} is unbalanced (Left-Left Case). Performing a single right rotation.`,
        highlightedNodeKeys: [node.key, node.left!.key, node.left!.left!.key],
        codeStepId: 'rotation.ll',
        unbalancedNodeKey: node.key,
      });
      return this.rightRotate(node);
    }

    // RR Case
    if (balance < -1 && key > node.right!.key) {
      this.animationSteps.push({
        tree: this.cloneTree(this.root),
        message: `Node ${node.key} is unbalanced (Right-Right Case). Performing a single left rotation.`,
        highlightedNodeKeys: [node.key, node.right!.key, node.right!.right!.key],
        codeStepId: 'rotation.rr',
        unbalancedNodeKey: node.key,
      });
      return this.leftRotate(node);
    }

    // LR Case
    if (balance > 1 && key > node.left!.key) {
       this.animationSteps.push({
        tree: this.cloneTree(this.root),
        message: `Node ${node.key} is unbalanced (Left-Right Case). Performing a left rotation on ${node.left!.key}.`,
        highlightedNodeKeys: [node.key, node.left!.key, node.left!.right!.key],
        codeStepId: 'rotation.lr1',
        unbalancedNodeKey: node.key,
      });
      node.left = this.leftRotate(node.left!);
      this.animationSteps.push({
        tree: this.cloneTree(this.root),
        message: `Now performing a right rotation on ${node.key}.`,
        highlightedNodeKeys: [node.key, node.left!.key],
        codeStepId: 'rotation.lr2',
        unbalancedNodeKey: node.key,
      });
      return this.rightRotate(node);
    }

    // RL Case
    if (balance < -1 && key < node.right!.key) {
      this.animationSteps.push({
        tree: this.cloneTree(this.root),
        message: `Node ${node.key} is unbalanced (Right-Left Case). Performing a right rotation on ${node.right!.key}.`,
        highlightedNodeKeys: [node.key, node.right!.key, node.right!.left!.key],
        codeStepId: 'rotation.rl1',
        unbalancedNodeKey: node.key,
      });
      node.right = this.rightRotate(node.right!);
      this.animationSteps.push({
        tree: this.cloneTree(this.root),
        message: `Now performing a left rotation on ${node.key}.`,
        highlightedNodeKeys: [node.key, node.right!.key],
        codeStepId: 'rotation.rl2',
        unbalancedNodeKey: node.key,
      });
      return this.leftRotate(node);
    }

    return node;
  }

  insert(key: number): AnimationStep[] {
    this.animationSteps = [];
    if (this.search(key, false).length > 0) {
        this.animationSteps.push({
            tree: this.cloneTree(this.root),
            message: `Key ${key} already exists in the tree. No insertion performed.`,
            highlightedNodeKeys: [key],
            codeStepId: 'final',
        });
        return this.animationSteps;
    }
    this.animationSteps = [];
    this.root = this._insert(this.root, key);
    this.animationSteps.push({
        tree: this.cloneTree(this.root),
        message: `Insertion of ${key} is complete. The tree is now balanced.`,
        highlightedNodeKeys: [key],
        codeStepId: 'final',
    });
    return this.animationSteps;
  }
  
  private minValueNode(node: TreeNode, path: number[]): TreeNode {
    let current = node;
    path.push(current.key);
    this.animationSteps.push({
        tree: this.cloneTree(this.root),
        message: `Finding inorder successor. Checking node ${current.key}.`,
        highlightedNodeKeys: [...path],
        codeStepId: 'delete.findsuccessor',
    });
    while (current.left !== null) {
      current = current.left;
      path.push(current.key);
      this.animationSteps.push({
          tree: this.cloneTree(this.root),
          message: `Successor must be the smallest key. Moving left to ${current.key}.`,
          highlightedNodeKeys: [...path],
          codeStepId: 'delete.findsuccessor',
      });
    }
    this.animationSteps.push({
        tree: this.cloneTree(this.root),
        message: `Inorder successor is ${current.key}.`,
        highlightedNodeKeys: [...path],
        codeStepId: 'delete.findsuccessor',
    });
    return current;
  }

  private _delete(node: TreeNode | null, key: number): TreeNode | null {
    if (!node) {
       this.animationSteps.push({
        tree: this.cloneTree(this.root),
        message: `Key ${key} not found in the tree.`,
        highlightedNodeKeys: [],
        codeStepId: 'search.notfound',
      });
      return node;
    }

    this.animationSteps.push({
      tree: this.cloneTree(this.root),
      message: `Searching for ${key}. Comparing with ${node.key}.`,
      highlightedNodeKeys: [node.key],
      codeStepId: 'search.compare',
    });

    if (key < node.key) {
      node.left = this._delete(node.left, key);
    } else if (key > node.key) {
      node.right = this._delete(node.right, key);
    } else {
      // Node with only one child or no child
      if (!node.left || !node.right) {
        const temp = node.left ? node.left : node.right;
        if (!temp) {
          // No child case
          this.animationSteps.push({
            tree: this.cloneTree(this.root),
            message: `Node ${key} is a leaf. Deleting it.`,
            highlightedNodeKeys: [node.key],
            codeStepId: 'delete.leaf',
          });
          node = null;
        } else {
          // One child case
          this.animationSteps.push({
            tree: this.cloneTree(this.root),
            message: `Node ${key} has one child. Replacing it with its child ${temp.key}.`,
            highlightedNodeKeys: [node.key, temp.key],
            codeStepId: 'delete.onechild',
          });
          node = temp; 
        }
      } else {
        // Node with two children
        const path: number[] = [node.key];
        const temp = this.minValueNode(node.right, path);
        
        this.animationSteps.push({
          tree: this.cloneTree(this.root),
          message: `Node ${key} has two children. Replacing its key with inorder successor ${temp.key}.`,
          highlightedNodeKeys: [node.key, temp.key],
          codeStepId: 'delete.twochildren',
        });
        node.key = temp.key;
        
        this.animationSteps.push({
          tree: this.cloneTree(this.root),
          message: `Now deleting the original inorder successor node ${temp.key}.`,
          highlightedNodeKeys: [temp.key],
          codeStepId: 'delete.deletesuccessor',
        });
        node.right = this._delete(node.right, temp.key);
      }
    }

    if (node === null) return node;

    this.updateHeight(node);
    const balance = this.getBalanceFactor(node);
    const isUnbalanced = Math.abs(balance) > 1;

    this.animationSteps.push({
      tree: this.cloneTree(this.root),
      message: `Returning to ${node.key}. Updating height and checking balance. Factor: ${balance}.`,
      highlightedNodeKeys: [node.key],
      codeStepId: 'balance.check',
      ...(isUnbalanced && { unbalancedNodeKey: node.key }),
    });

    // LL Case
    if (balance > 1 && this.getBalanceFactor(node.left) >= 0) {
      this.animationSteps.push({
        tree: this.cloneTree(this.root),
        message: `Node ${node.key} is unbalanced (Left-Left Case). Performing right rotation.`,
        highlightedNodeKeys: [node.key, node.left!.key],
        codeStepId: 'rotation.ll',
        unbalancedNodeKey: node.key,
      });
      return this.rightRotate(node);
    }
    // LR Case
    if (balance > 1 && this.getBalanceFactor(node.left) < 0) {
      this.animationSteps.push({
        tree: this.cloneTree(this.root),
        message: `Node ${node.key} is unbalanced (Left-Right Case). Performing left rotation on ${node.left!.key}.`,
        highlightedNodeKeys: [node.key, node.left!.key, node.left!.right!.key],
        codeStepId: 'rotation.lr1',
        unbalancedNodeKey: node.key,
      });
      node.left = this.leftRotate(node.left!);
      this.animationSteps.push({
        tree: this.cloneTree(this.root),
        message: `Now performing right rotation on ${node.key}.`,
        highlightedNodeKeys: [node.key, node.left!.key],
        codeStepId: 'rotation.lr2',
        unbalancedNodeKey: node.key,
      });
      return this.rightRotate(node);
    }
    // RR Case
    if (balance < -1 && this.getBalanceFactor(node.right) <= 0) {
      this.animationSteps.push({
        tree: this.cloneTree(this.root),
        message: `Node ${node.key} is unbalanced (Right-Right Case). Performing left rotation.`,
        highlightedNodeKeys: [node.key, node.right!.key],
        codeStepId: 'rotation.rr',
        unbalancedNodeKey: node.key,
      });
      return this.leftRotate(node);
    }
    // RL Case
    if (balance < -1 && this.getBalanceFactor(node.right) > 0) {
       this.animationSteps.push({
        tree: this.cloneTree(this.root),
        message: `Node ${node.key} is unbalanced (Right-Left Case). Performing right rotation on ${node.right!.key}.`,
        highlightedNodeKeys: [node.key, node.right!.key, node.right!.left!.key],
        codeStepId: 'rotation.rl1',
        unbalancedNodeKey: node.key,
      });
      node.right = this.rightRotate(node.right!);
       this.animationSteps.push({
        tree: this.cloneTree(this.root),
        message: `Now performing left rotation on ${node.key}.`,
        highlightedNodeKeys: [node.key, node.right!.key],
        codeStepId: 'rotation.rl2',
        unbalancedNodeKey: node.key,
      });
      return this.leftRotate(node);
    }

    return node;
  }

  delete(key: number): AnimationStep[] {
    this.animationSteps = [];
    this.root = this._delete(this.root, key);
    if(this.animationSteps.length > 0 && !this.animationSteps[this.animationSteps.length -1].message.includes('not found')) {
      this.animationSteps.push({
        tree: this.cloneTree(this.root),
        message: `Deletion of ${key} is complete. The tree is now balanced.`,
        highlightedNodeKeys: [],
        codeStepId: 'final',
      });
    }
    return this.animationSteps;
  }
  
  search(key: number, generateSteps: boolean = true): AnimationStep[] {
    if (generateSteps) this.animationSteps = [];
    let current = this.root;
    const path: number[] = [];

    if (!current) {
      if (generateSteps) {
        this.animationSteps.push({
          tree: this.cloneTree(this.root),
          message: `Tree is empty. Key ${key} not found.`,
          highlightedNodeKeys: [],
          codeStepId: 'search.notfound',
        });
        return this.animationSteps;
      }
      return [];
    }

    while (current) {
      path.push(current.key);
      if(generateSteps) this.animationSteps.push({
        tree: this.cloneTree(this.root),
        message: `Comparing search value ${key} with node ${current.key}.`,
        highlightedNodeKeys: [...path],
        codeStepId: 'search.compare',
      });

      if (key === current.key) {
        if(generateSteps) {
          this.animationSteps.push({
            tree: this.cloneTree(this.root),
            message: `Found key ${key}!`,
            highlightedNodeKeys: [...path],
            codeStepId: 'search.found',
          });
          return this.animationSteps;
        }
        // Return a non-empty array to signify found
        return [{ tree: null, message: '', highlightedNodeKeys: [], codeStepId: '' }];
      } else if (key < current.key) {
        if(generateSteps) this.animationSteps.push({
          tree: this.cloneTree(this.root),
          message: `${key} < ${current.key}. Moving to the left subtree.`,
          highlightedNodeKeys: [...path],
          codeStepId: 'search.goleft',
        });
        current = current.left;
      } else { // key > current.key
        if(generateSteps) this.animationSteps.push({
          tree: this.cloneTree(this.root),
          message: `${key} > ${current.key}. Moving to the right subtree.`,
          highlightedNodeKeys: [...path],
          codeStepId: 'search.goright',
        });
        current = current.right;
      }
    }

    if(generateSteps) {
      this.animationSteps.push({
        tree: this.cloneTree(this.root),
        message: `Reached a null leaf. Key ${key} not found in the tree.`,
        highlightedNodeKeys: path,
        codeStepId: 'search.notfound',
      });
      return this.animationSteps;
    }

    return []; // Return empty if not found, or all steps if generating them
  }

  isEmpty(): boolean {
    return this.root === null;
  }
  
  private _inorderTraversalAnimation(node: TreeNode | null, visited: number[]): void {
    if (!node) {
      this.animationSteps.push({
        tree: this.cloneTree(this.root),
        message: 'Reached a null leaf. Returning.',
        highlightedNodeKeys: [],
        codeStepId: 'traversal.base',
      });
      return;
    }

    this.animationSteps.push({
      tree: this.cloneTree(this.root),
      message: `At node ${node.key}. Traversing to left subtree.`,
      highlightedNodeKeys: [node.key],
      codeStepId: 'inorder.goleft',
    });
    this._inorderTraversalAnimation(node.left, visited);

    visited.push(node.key);
    this.animationSteps.push({
      tree: this.cloneTree(this.root),
      message: `Visiting node ${node.key}. Traversal order: [${visited.join(', ')}]`,
      highlightedNodeKeys: [node.key],
      codeStepId: 'inorder.visit',
    });

    this.animationSteps.push({
      tree: this.cloneTree(this.root),
      message: `At node ${node.key}. Traversing to right subtree.`,
      highlightedNodeKeys: [node.key],
      codeStepId: 'inorder.goright',
    });
    this._inorderTraversalAnimation(node.right, visited);
  }

  inorderTraversal(): AnimationStep[] {
    this.animationSteps = [];
    if (!this.root) return [];
    
    const visited: number[] = [];
    this._inorderTraversalAnimation(this.root, visited);

    this.animationSteps.push({
      tree: this.cloneTree(this.root),
      message: `Inorder traversal complete. Final order: [${visited.join(', ')}]`,
      highlightedNodeKeys: [],
      codeStepId: 'final',
    });
    return this.animationSteps;
  }

  private _preorderTraversalAnimation(node: TreeNode | null, visited: number[]): void {
    if (!node) {
      this.animationSteps.push({
        tree: this.cloneTree(this.root),
        message: 'Reached a null leaf. Returning.',
        highlightedNodeKeys: [],
        codeStepId: 'traversal.base',
      });
      return;
    }

    visited.push(node.key);
    this.animationSteps.push({
      tree: this.cloneTree(this.root),
      message: `Visiting node ${node.key}. Traversal order: [${visited.join(', ')}]`,
      highlightedNodeKeys: [node.key],
      codeStepId: 'preorder.visit',
    });

    this.animationSteps.push({
      tree: this.cloneTree(this.root),
      message: `At node ${node.key}. Traversing to left subtree.`,
      highlightedNodeKeys: [node.key],
      codeStepId: 'preorder.goleft',
    });
    this._preorderTraversalAnimation(node.left, visited);

    this.animationSteps.push({
      tree: this.cloneTree(this.root),
      message: `At node ${node.key}. Traversing to right subtree.`,
      highlightedNodeKeys: [node.key],
      codeStepId: 'preorder.goright',
    });
    this._preorderTraversalAnimation(node.right, visited);
  }

  preorderTraversal(): AnimationStep[] {
    this.animationSteps = [];
    if (!this.root) return [];

    const visited: number[] = [];
    this._preorderTraversalAnimation(this.root, visited);
    
    this.animationSteps.push({
      tree: this.cloneTree(this.root),
      message: `Preorder traversal complete. Final order: [${visited.join(', ')}]`,
      highlightedNodeKeys: [],
      codeStepId: 'final',
    });
    return this.animationSteps;
  }

  reset(): void {
    this.root = null;
    this.animationSteps = [];
  }
}