'use client';

/**
 * Article Generator Input Component
 * Type-specific input component for AI Article Generator automation
 * Integrates with Business Automation Dashboard
 */

import { useState } from 'react';
import { Send, Loader2, Link as LinkIcon, Lightbulb } from 'lucide-react';
import { ArticleGeneratorInputs, ArticleInputType } from '../../lib/types/article-generator';

interface ArticleGeneratorInputProps {
  onSubmit: (inputs: ArticleGeneratorInputs) => Promise<void>;
  onCancel?: () => void;
  isExecuting?: boolean;
  defaultInputs?: Partial<ArticleGeneratorInputs>;
}

export default function ArticleGeneratorInput({
  onSubmit,
  onCancel,
  isExecuting = false,
  defaultInputs,
}: ArticleGeneratorInputProps) {
  const [inputType, setInputType] = useState<ArticleInputType>(
    defaultInputs?.inputType || 'url'
  );
  const [content, setContent] = useState(defaultInputs?.content || '');
  const [error, setError] = useState<string>('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    // Validation
    if (!content.trim()) {
      setError('Please enter content');
      return;
    }

    if (inputType === 'url') {
      try {
        new URL(content);
      } catch {
        setError('Please enter a valid URL');
        return;
      }
    }

    if (inputType === 'idea' && content.trim().length < 10) {
      setError('Please provide a more detailed idea (at least 10 characters)');
      return;
    }

    try {
      await onSubmit({ inputType, content });
      // Reset form on success
      setContent('');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to submit');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {/* Input Type Toggle */}
      <div className="flex flex-col gap-2">
        <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
          Input Type
        </label>
        <div className="flex gap-2 p-1 bg-gray-100 dark:bg-gray-800 rounded-lg w-fit">
          <button
            type="button"
            onClick={() => setInputType('url')}
            disabled={isExecuting}
            className={`
              flex items-center gap-2 px-4 py-2 rounded-md transition-all text-sm font-medium
              ${
                inputType === 'url'
                  ? 'bg-white dark:bg-gray-700 shadow-sm text-gray-900 dark:text-white'
                  : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
              }
              disabled:opacity-50 disabled:cursor-not-allowed
            `}
          >
            <LinkIcon className="w-4 h-4" />
            URL
          </button>
          <button
            type="button"
            onClick={() => setInputType('idea')}
            disabled={isExecuting}
            className={`
              flex items-center gap-2 px-4 py-2 rounded-md transition-all text-sm font-medium
              ${
                inputType === 'idea'
                  ? 'bg-white dark:bg-gray-700 shadow-sm text-gray-900 dark:text-white'
                  : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
              }
              disabled:opacity-50 disabled:cursor-not-allowed
            `}
          >
            <Lightbulb className="w-4 h-4" />
            Idea
          </button>
        </div>
      </div>

      {/* Content Input */}
      <div className="flex flex-col gap-2">
        <label htmlFor="content" className="text-sm font-medium text-gray-700 dark:text-gray-300">
          {inputType === 'url' ? 'Article URL' : 'Article Idea'}
        </label>
        <div className="relative">
          <textarea
            id="content"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            disabled={isExecuting}
            placeholder={
              inputType === 'url'
                ? 'Enter the URL of the article to process...'
                : 'Describe your article idea in detail...'
            }
            rows={inputType === 'url' ? 2 : 4}
            className={`
              w-full px-3 py-2 border rounded-lg
              bg-white dark:bg-gray-800
              border-gray-300 dark:border-gray-700
              text-gray-900 dark:text-white
              placeholder-gray-400 dark:placeholder-gray-500
              focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent
              disabled:opacity-50 disabled:cursor-not-allowed
              resize-none
              ${error ? 'border-red-500 dark:border-red-500' : ''}
            `}
          />
        </div>
        {error && (
          <p className="text-sm text-red-600 dark:text-red-400">{error}</p>
        )}
      </div>

      {/* Info Box */}
      <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-3">
        <p className="text-sm text-blue-800 dark:text-blue-300">
          {inputType === 'url' ? (
            <>
              Paste a URL to an existing article or webpage. The AI will analyze the content
              and generate a new article based on it.
            </>
          ) : (
            <>
              Describe your article idea in detail. The AI will generate a complete article
              based on your description, including title, structure, and content.
            </>
          )}
        </p>
      </div>

      {/* Action Buttons */}
      <div className="flex justify-end gap-3 pt-4 border-t border-gray-200 dark:border-gray-700">
        {onCancel && (
          <button
            type="button"
            onClick={onCancel}
            disabled={isExecuting}
            className="
              px-4 py-2 rounded-lg text-sm font-medium
              text-gray-700 dark:text-gray-300
              hover:bg-gray-100 dark:hover:bg-gray-800
              disabled:opacity-50 disabled:cursor-not-allowed
              transition-colors
            "
          >
            Cancel
          </button>
        )}
        <button
          type="submit"
          disabled={isExecuting || !content.trim()}
          className="
            flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium
            bg-blue-600 hover:bg-blue-700
            dark:bg-blue-500 dark:hover:bg-blue-600
            text-white
            disabled:opacity-50 disabled:cursor-not-allowed
            transition-colors
          "
        >
          {isExecuting ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              Generating...
            </>
          ) : (
            <>
              <Send className="w-4 h-4" />
              Generate Article
            </>
          )}
        </button>
      </div>
    </form>
  );
}
