/**
 * Article Generator API Route
 * Handles article generation execution requests
 * Integrates with Make.com webhook and Supabase for execution tracking
 */

import { NextRequest, NextResponse } from 'next/server';
import { articleGeneratorService } from '@/lib/services/articleGeneratorService';
import { ArticleGeneratorInputs } from '@/lib/types/article-generator';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { inputs, automationId } = body as {
      inputs: ArticleGeneratorInputs;
      automationId: string;
    };

    // Validate inputs
    const validation = articleGeneratorService.validateInputs(inputs);
    if (!validation.valid) {
      return NextResponse.json(
        { error: validation.error },
        { status: 400 }
      );
    }

    // Execute article generation via Make.com webhook
    const startTime = Date.now();
    const result = await articleGeneratorService.generateArticle(inputs);
    const duration = Date.now() - startTime;

    // Return execution result
    // The dashboard will handle storing this in the execution_runs table
    return NextResponse.json({
      success: result.success,
      outputs: result,
      duration,
      status: result.success ? 'completed' : 'failed',
      errorMessage: result.success ? undefined : result.message,
    });
  } catch (error) {
    console.error('Article generation API error:', error);
    return NextResponse.json(
      {
        error: 'Internal server error',
        message: error instanceof Error ? error.message : 'Unknown error',
      },
      { status: 500 }
    );
  }
}

// Optional: GET endpoint to check status or retrieve results
export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const executionId = searchParams.get('executionId');

    if (!executionId) {
      return NextResponse.json(
        { error: 'executionId parameter required' },
        { status: 400 }
      );
    }

    // TODO: Query Supabase execution_runs table to get execution status
    // This would be implemented based on your dashboard's data access patterns

    return NextResponse.json({
      message: 'Status check endpoint - to be implemented with Supabase integration',
      executionId,
    });
  } catch (error) {
    console.error('Article generation status check error:', error);
    return NextResponse.json(
      {
        error: 'Internal server error',
        message: error instanceof Error ? error.message : 'Unknown error',
      },
      { status: 500 }
    );
  }
}
