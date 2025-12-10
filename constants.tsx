interface CodeSnippet {
    code: string;
    line?: number; // Line number to highlight (1-indexed)
}

const INSERT_RECURSIVE_CALLS = `// Traverse the tree to find the insertion point
if (key < node->key)
    node->left  = insert(node->left, key);
else if (key > node->key)
    node->right = insert(node->right, key);
else // Equal keys are not allowed in BST
    return node;`;

const BALANCE_CHECK_CODE = `// 2. Update height of this ancestor node
node->height = 1 + max(height(node->left),
                       height(node->right));

// 3. Get the balance factor of this ancestor
//    node to check whether this node became
//    unbalanced
int balance = getBalance(node);`;

const ROTATION_LL = `// If this node becomes unbalanced, then there are 4 cases
// Left Left Case
if (balance > 1 && getBalance(node->left) >= 0)
    return rightRotate(node);`;

const ROTATION_RR = `// Right Right Case
if (balance < -1 && getBalance(node->right) <= 0)
    return leftRotate(node);`;

const ROTATION_LR = `// Left Right Case
if (balance > 1 && getBalance(node->left) < 0) {
    node->left =  leftRotate(node->left);
    return rightRotate(node);
}`;

const ROTATION_RL = `// Right Left Case
if (balance < -1 && getBalance(node->right) > 0) {
    node->right = rightRotate(node->right);
    return leftRotate(node);
}`;

const SEARCH_CODE = `Node* search(Node* current, int key) {
    // Base Cases: root is null or key is present at root
    if (current == NULL || current->key == key)
       return current;
    
    // Key is greater than root's key
    if (current->key < key)
       return search(current->right, key);
 
    // Key is smaller than root's key
    return search(current->left, key);
}`;

const DELETE_LEAF_CODE = `// Node with no children (leaf)
if( (node->left == NULL) && (node->right == NULL) ) {
    delete node;
    node = NULL;
}`;

const DELETE_ONE_CHILD_CODE = `// Node with one child
if( node->left == NULL ) {
    struct Node *temp = node->right;
    *node = *temp;
    delete temp;
}
else if( node->right == NULL ) {
    struct Node *temp = node->left;
    *node = *temp;
    delete temp;
}`;

const DELETE_TWO_CHILDREN_CODE = `// Node with two children: Get the inorder
// successor (smallest in the right subtree)
struct Node* temp = minValueNode(node->right);
 
// Copy the inorder successor's data to this node
node->key = temp->key;
 
// Delete the inorder successor
node->right = deleteNode(node->right, temp->key);`;

const FIND_SUCCESSOR_CODE = `struct Node* minValueNode(struct Node* node) {
    struct Node* current = node;
 
    /* loop down to find the leftmost leaf */
    while (current->left != NULL)
        current = current->left;
 
    return current;
}`;

const INORDER_TRAVERSAL_CODE = `void printInorder(Node* node) {
    if (node == NULL)
        return;
 
    // First recur on left child
    printInorder(node->left);
 
    // Then print the data of node
    cout << node->key << " ";
 
    // Now recur on right child
    printInorder(node->right);
}`;

const PREORDER_TRAVERSAL_CODE = `void printPreorder(Node* node) {
    if (node == NULL)
        return;
 
    // First print data of node
    cout << node->key << " ";
 
    // Then recur on left subtree
    printPreorder(node->left);
 
    // Now recur on right subtree
    printPreorder(node->right);
}`;


export const CPP_CODE_SNIPPETS: { [key: string]: CodeSnippet } = {
  default: {
    code: `// C++ AVL Tree Operations
Node* insert(Node* node, int key) {
    // ...
}`
  },
  'insert.base': {
    code: `// 1. Perform standard BST insertion
if (node == NULL)
    return(newNode(key));`,
    line: 2
  },
  'insert.compare': {
    code: INSERT_RECURSIVE_CALLS,
    line: 2
  },
  'balance.check': {
    code: BALANCE_CHECK_CODE,
    line: 8
  },
  'rotation.ll': {
    code: ROTATION_LL,
    line: 3
  },
  'rotation.rr': {
    code: ROTATION_RR,
    line: 3
  },
  'rotation.lr1': {
    code: ROTATION_LR,
    line: 3
  },
  'rotation.lr2': {
    code: ROTATION_LR,
    line: 4
  },
  'rotation.rl1': {
    code: ROTATION_RL,
    line: 3
  },
  'rotation.rl2': {
    code: ROTATION_RL,
    line: 4
  },
  'delete.leaf': {
    code: DELETE_LEAF_CODE,
    line: 3
  },
  'delete.onechild': {
    code: DELETE_ONE_CHILD_CODE,
    line: 3
  },
  'delete.twochildren': {
    code: DELETE_TWO_CHILDREN_CODE,
    line: 6
  },
  'delete.findsuccessor': {
    code: FIND_SUCCESSOR_CODE,
    line: 5
  },
  'delete.deletesuccessor': {
    code: DELETE_TWO_CHILDREN_CODE,
    line: 9
  },
  'final': {
    code: `// The operation is complete, and the tree is balanced.
// The function returns the new root of the (sub)tree.`
  },
  'search.compare': {
    code: SEARCH_CODE,
    line: 3
  },
  'search.goleft': {
    code: SEARCH_CODE,
    line: 11
  },
  'search.goright': {
    code: SEARCH_CODE,
    line: 7
  },
  'search.found': {
    code: `// Key found! The search is successful.
return current;`,
    line: 2
  },
  'search.notfound': {
    code: `// Reached a null leaf, key not found in the tree.
return NULL;`,
    line: 2
  },
  'traversal.base': {
    code: `if (node == NULL)
    return;`,
    line: 1
  },
  'inorder.goleft': {
    code: INORDER_TRAVERSAL_CODE,
    line: 5
  },
  'inorder.visit': {
    code: INORDER_TRAVERSAL_CODE,
    line: 8
  },
  'inorder.goright': {
    code: INORDER_TRAVERSAL_CODE,
    line: 11
  },
  'preorder.visit': {
    code: PREORDER_TRAVERSAL_CODE,
    line: 5
  },
  'preorder.goleft': {
    code: PREORDER_TRAVERSAL_CODE,
    line: 8
  },
  'preorder.goright': {
    code: PREORDER_TRAVERSAL_CODE,
    line: 11
  },
};