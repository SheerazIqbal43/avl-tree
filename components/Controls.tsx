import React from 'react';

interface ControlsProps {
  inputValue: string;
  onInputChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onInsert: () => void;
  onSearch: () => void;
  onDelete: () => void;
  onReset: () => void;
  isBusy: boolean;
  onNext: () => void;
  hasSteps: boolean;
  isAtEnd: boolean;
  error: string | null;
  onInorderTraversal: () => void;
  onPreorderTraversal: () => void;
  isTreeEmpty: boolean;
}

type ButtonVariant = 'green' | 'blue' | 'orange';

interface CustomButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: ButtonVariant;
}

const Button: React.FC<CustomButtonProps> = ({ children, variant = 'green', className = '', ...props }) => {
    const variants = {
        green: 'bg-green-600 hover:bg-green-700 focus:ring-green-500',
        blue: 'bg-blue-600 hover:bg-blue-700 focus:ring-blue-500',
        orange: 'bg-orange-600 hover:bg-orange-700 focus:ring-orange-500',
    };

    return (
        <button
            className={`w-full px-4 py-2 font-semibold text-white rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors ${variants[variant]} ${className}`}
            {...props}
        >
            {children}
        </button>
    );
};

export const Controls: React.FC<ControlsProps> = ({
  inputValue,
  onInputChange,
  onInsert,
  onSearch,
  onDelete,
  onReset,
  isBusy,
  onNext,
  hasSteps,
  isAtEnd,
  error,
  onInorderTraversal,
  onPreorderTraversal,
  isTreeEmpty,
}) => {
  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      onInsert();
    }
  }

  return (
    <div className="bg-white p-4 rounded-lg shadow-lg space-y-4">
      <h2 className="text-xl font-bold text-gray-700">Controls</h2>
      <div>
        <label htmlFor="node-value" className="block text-sm font-medium text-gray-700 mb-1">
          Node Value
        </label>
        <input
          id="node-value"
          type="number"
          value={inputValue}
          onChange={onInputChange}
          onKeyDown={handleKeyDown}
          placeholder="e.g., 42"
          disabled={isBusy}
          className={`w-full px-3 py-2 border rounded-md shadow-sm focus:outline-none disabled:bg-gray-100 ${
            error
              ? 'border-red-500 focus:ring-red-500 focus:border-red-500'
              : 'border-gray-300 focus:ring-green-500 focus:border-green-500'
          }`}
          aria-invalid={!!error}
          aria-describedby="node-value-error"
        />
        {error && (
            <p id="node-value-error" className="mt-1 text-sm text-red-600">{error}</p>
        )}
      </div>
      <div className="grid grid-cols-3 gap-2">
        <Button onClick={onInsert} disabled={isBusy || !inputValue} variant="green">Insert</Button>
        <Button onClick={onDelete} disabled={isBusy || !inputValue || isTreeEmpty} variant="green">Delete</Button>
        <Button onClick={onSearch} disabled={isBusy || !inputValue} variant="green">Search</Button>
      </div>
      <Button onClick={onReset} disabled={isBusy} variant="green">Reset Tree</Button>
      
      <div className="border-t border-gray-200 pt-4 mt-4 space-y-2">
        <h3 className="text-center font-semibold text-gray-600">Traversals</h3>
        <div className="grid grid-cols-2 gap-2">
            <Button onClick={onInorderTraversal} disabled={isBusy || isTreeEmpty} variant="blue">Inorder</Button>
            <Button onClick={onPreorderTraversal} disabled={isBusy || isTreeEmpty} variant="blue">Preorder</Button>
        </div>
      </div>

      {hasSteps && !isAtEnd && (
         <Button onClick={onNext} disabled={isBusy} variant="orange">Next Step →</Button>
      )}
    </div>
  );
};