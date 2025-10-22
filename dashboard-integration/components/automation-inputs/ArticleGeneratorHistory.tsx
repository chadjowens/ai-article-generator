'use client';

/**
 * Article Generator History Component
 * Displays Airtable embed with article generation history
 */

import { ExternalLink } from 'lucide-react';

interface ArticleGeneratorHistoryProps {
  airtableEmbedUrl?: string;
  height?: number;
}

const DEFAULT_AIRTABLE_EMBED = 'https://airtable.com/embed/appF1ctRriN99bKGF/shrVYD5jQviNnkZfu';

export default function ArticleGeneratorHistory({
  airtableEmbedUrl = DEFAULT_AIRTABLE_EMBED,
  height = 600,
}: ArticleGeneratorHistoryProps) {
  // Extract the full Airtable URL for the "Open in Airtable" link
  const airtableFullUrl = airtableEmbedUrl.replace('/embed/', '/');

  return (
    <div className="space-y-4">
      {/* Header with link to full Airtable */}
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
            Generation History
          </h3>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            View all article generation requests and their status
          </p>
        </div>
        <a
          href={airtableFullUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="
            flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium
            text-blue-600 dark:text-blue-400
            hover:bg-blue-50 dark:hover:bg-blue-900/20
            transition-colors
          "
        >
          <ExternalLink className="w-4 h-4" />
          Open in Airtable
        </a>
      </div>

      {/* Airtable Embed */}
      <div className="border border-gray-200 dark:border-gray-700 rounded-lg overflow-hidden bg-white dark:bg-gray-800">
        <iframe
          className="w-full"
          src={airtableEmbedUrl}
          frameBorder="0"
          style={{ height: `${height}px` }}
          title="Article Generation History"
        />
      </div>

      {/* Info */}
      <div className="bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg p-4">
        <p className="text-sm text-gray-600 dark:text-gray-400">
          This table shows the complete history of article generation requests, including
          input type, content, processing status, and generated article links. Data is
          automatically synced from the Make.com workflow.
        </p>
      </div>
    </div>
  );
}
