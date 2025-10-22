/**
 * Article Generator Service
 * Handles communication with Make.com webhook for article generation
 */

import { ArticleGeneratorInputs, ArticleGeneratorOutputs } from '../types/article-generator';

// Default Make.com webhook URL (can be overridden in automation config)
const DEFAULT_WEBHOOK_URL = 'https://hook.us1.make.com/hea1epn8k8x5owlag36c7ueo4ghy4jjl';

export class ArticleGeneratorService {
  private webhookUrl: string;

  constructor(webhookUrl?: string) {
    this.webhookUrl = webhookUrl || DEFAULT_WEBHOOK_URL;
  }

  /**
   * Send article generation request to Make.com webhook
   */
  async generateArticle(inputs: ArticleGeneratorInputs): Promise<ArticleGeneratorOutputs> {
    try {
      const response = await fetch(this.webhookUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          type: inputs.inputType,
          content: inputs.content,
        }),
      });

      if (!response.ok) {
        throw new Error(`Webhook request failed with status: ${response.status}`);
      }

      // Make.com webhook typically returns success immediately
      // The actual processing happens asynchronously
      return {
        success: true,
        message: 'Article generation request sent successfully',
      };
    } catch (error) {
      console.error('Article generation error:', error);
      return {
        success: false,
        message: error instanceof Error ? error.message : 'Failed to send article generation request',
      };
    }
  }

  /**
   * Validate input before sending to webhook
   */
  validateInputs(inputs: ArticleGeneratorInputs): { valid: boolean; error?: string } {
    if (!inputs.content || inputs.content.trim().length === 0) {
      return { valid: false, error: 'Content cannot be empty' };
    }

    if (inputs.inputType === 'url') {
      // Basic URL validation
      try {
        new URL(inputs.content);
      } catch {
        return { valid: false, error: 'Invalid URL format' };
      }
    }

    if (inputs.inputType === 'idea' && inputs.content.trim().length < 10) {
      return { valid: false, error: 'Idea description must be at least 10 characters' };
    }

    return { valid: true };
  }
}

// Export singleton instance
export const articleGeneratorService = new ArticleGeneratorService();
