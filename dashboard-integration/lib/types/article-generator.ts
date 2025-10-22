/**
 * Article Generator Types
 * Types for AI Article Generator automation integration
 */

export type ArticleInputType = 'url' | 'idea';

export interface ArticleGeneratorInputs {
  inputType: ArticleInputType;
  content: string;
}

export interface ArticleGeneratorOutputs {
  success: boolean;
  message: string;
  articleUrl?: string;
  airtableRecordId?: string;
}

export interface ArticleGeneratorConfig {
  name: string;
  description?: string;
  webhookUrl: string;
  airtableEmbedUrl: string;
}

export interface ArticleGeneratorExecution {
  id: string;
  automationId: string;
  inputs: ArticleGeneratorInputs;
  outputs?: ArticleGeneratorOutputs;
  status: 'pending' | 'running' | 'completed' | 'failed';
  startedAt: string;
  completedAt?: string;
  duration?: number;
  errorMessage?: string;
}
