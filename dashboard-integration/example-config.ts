/**
 * Example Configuration for AI Article Generator Integration
 *
 * This file shows how to configure the Article Generator automation
 * in your Business Automation Dashboard.
 *
 * Copy relevant sections to your dashboard configuration files.
 */

// ============================================================================
// AUTOMATION TYPE CONFIGURATION
// ============================================================================

/**
 * Add to: src/lib/constants/automation-types.ts
 */
export const ARTICLE_GENERATOR_TYPE = {
  id: 'article_generator',
  name: 'AI Article Generator',
  category: 'content_creation',
  description: 'Generate high-quality articles from URLs or ideas using AI technology',
  icon: 'FileText', // or 'Newspaper', 'BookOpen', etc.
  color: 'blue', // Tailwind color name

  // Features displayed on automation cards
  features: [
    'Generate from URL',
    'Generate from idea',
    'AI-powered content',
    'Automatic processing',
    'History tracking',
  ],

  // Input component mapping
  inputComponent: 'ArticleGeneratorInput',

  // API endpoint for execution
  apiEndpoint: '/api/automations/article-generator',

  // Default configuration
  defaultConfig: {
    webhookUrl: 'https://hook.us1.make.com/hea1epn8k8x5owlag36c7ueo4ghy4jjl',
    airtableEmbedUrl: 'https://airtable.com/embed/appF1ctRriN99bKGF/shrVYD5jQviNnkZfu',
    timeout: 30000, // 30 seconds
    retryAttempts: 3,
  },
};

// ============================================================================
// COMPONENT REGISTRATION
// ============================================================================

/**
 * Add to: src/components/automation-dialog.tsx or similar
 */
import ArticleGeneratorInput from '@/components/automation-inputs/ArticleGeneratorInput';

export const AUTOMATION_INPUT_COMPONENTS = {
  article_generator: ArticleGeneratorInput,
  // ... other automation types
};

// ============================================================================
// AUTOMATION TEMPLATES
// ============================================================================

/**
 * Add to: src/lib/constants/automation-templates.ts
 */
export const ARTICLE_GENERATOR_TEMPLATES = [
  {
    id: 'article-from-url',
    name: 'Article from URL',
    type: 'article_generator',
    description: 'Transform existing web content into new articles',
    category: 'content_creation',
    icon: 'Link',
    defaultInputs: {
      inputType: 'url',
      content: '',
    },
    config: {
      webhookUrl: 'https://hook.us1.make.com/hea1epn8k8x5owlag36c7ueo4ghy4jjl',
      airtableEmbedUrl: 'https://airtable.com/embed/appF1ctRriN99bKGF/shrVYD5jQviNnkZfu',
    },
    tags: ['content', 'ai', 'article', 'url'],
    estimatedTime: '2-5 minutes',
    usageCount: 0,
  },
  {
    id: 'article-from-idea',
    name: 'Article from Idea',
    type: 'article_generator',
    description: 'Generate complete articles from your ideas and concepts',
    category: 'content_creation',
    icon: 'Lightbulb',
    defaultInputs: {
      inputType: 'idea',
      content: '',
    },
    config: {
      webhookUrl: 'https://hook.us1.make.com/hea1epn8k8x5owlag36c7ueo4ghy4jjl',
      airtableEmbedUrl: 'https://airtable.com/embed/appF1ctRriN99bKGF/shrVYD5jQviNnkZfu',
    },
    tags: ['content', 'ai', 'article', 'idea'],
    estimatedTime: '2-5 minutes',
    usageCount: 0,
  },
];

// ============================================================================
// DATABASE SEED DATA
// ============================================================================

/**
 * Example automation record for Supabase
 *
 * Insert this into your automations table for testing:
 */
export const EXAMPLE_AUTOMATION_RECORD = {
  // id: auto-generated UUID
  business_id: 'your-business-id-here',
  category_id: 'your-category-id-here', // e.g., "Content Creation" category
  name: 'AI Article Generator',
  type: 'article_generator',
  description: 'Generate articles from URLs or ideas using AI',
  is_active: true,
  config: {
    webhookUrl: 'https://hook.us1.make.com/hea1epn8k8x5owlag36c7ueo4ghy4jjl',
    airtableEmbedUrl: 'https://airtable.com/embed/appF1ctRriN99bKGF/shrVYD5jQviNnkZfu',
    defaultInputType: 'url', // or 'idea'
    enableNotifications: true,
    autoArchiveAfterDays: 30,
  },
  // metadata: auto-generated
  // created_at: auto-generated
  // updated_at: auto-generated
};

// ============================================================================
// EXAMPLE EXECUTION RECORD
// ============================================================================

/**
 * Example execution_runs record structure
 */
export const EXAMPLE_EXECUTION_RECORD = {
  // id: auto-generated UUID
  automation_id: 'automation-uuid-here',
  business_id: 'business-uuid-here',
  user_id: 'user-uuid-here',
  status: 'completed', // 'pending' | 'running' | 'completed' | 'failed'
  inputs: {
    inputType: 'url',
    content: 'https://example.com/article-to-process',
  },
  outputs: {
    success: true,
    message: 'Article generation request sent successfully',
    articleUrl: 'https://example.com/generated-article', // if available from Make.com
    airtableRecordId: 'recXXXXXXXXXXXXX', // if available from webhook response
  },
  started_at: '2025-10-22T10:30:00Z',
  completed_at: '2025-10-22T10:30:02Z',
  duration: 2000, // milliseconds
  error_message: null,
  // created_at: auto-generated
  // updated_at: auto-generated
};

// ============================================================================
// ENVIRONMENT VARIABLES
// ============================================================================

/**
 * Add to: .env.local
 */
export const ENV_VARIABLES = `
# AI Article Generator Configuration
NEXT_PUBLIC_ARTICLE_GENERATOR_WEBHOOK_URL=https://hook.us1.make.com/hea1epn8k8x5owlag36c7ueo4ghy4jjl
NEXT_PUBLIC_ARTICLE_GENERATOR_AIRTABLE_URL=https://airtable.com/embed/appF1ctRriN99bKGF/shrVYD5jQviNnkZfu

# Optional: Webhook timeout (milliseconds)
ARTICLE_GENERATOR_WEBHOOK_TIMEOUT=30000

# Optional: Enable debug logging
ARTICLE_GENERATOR_DEBUG=false
`;

// ============================================================================
// USAGE EXAMPLE
// ============================================================================

/**
 * Example of using the Article Generator in your dashboard
 */
export const UsageExample = `
// 1. Import the component
import ArticleGeneratorInput from '@/components/automation-inputs/ArticleGeneratorInput';

// 2. Use in your automation dialog
function AutomationDialog({ automation }) {
  const [isExecuting, setIsExecuting] = useState(false);

  const handleExecute = async (inputs) => {
    setIsExecuting(true);
    try {
      // Create execution record in Supabase
      const { data: execution } = await supabase
        .from('execution_runs')
        .insert({
          automation_id: automation.id,
          business_id: currentBusiness.id,
          user_id: user.id,
          status: 'running',
          inputs,
          started_at: new Date().toISOString(),
        })
        .select()
        .single();

      // Call API endpoint
      const response = await fetch('/api/automations/article-generator', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          automationId: automation.id,
          inputs,
        }),
      });

      const result = await response.json();

      // Update execution record
      await supabase
        .from('execution_runs')
        .update({
          status: result.success ? 'completed' : 'failed',
          outputs: result.outputs,
          completed_at: new Date().toISOString(),
          duration: result.duration,
          error_message: result.errorMessage,
        })
        .eq('id', execution.id);

      // Show notification
      toast.success('Article generation started!');
    } catch (error) {
      toast.error('Failed to execute automation');
    } finally {
      setIsExecuting(false);
    }
  };

  return (
    <Dialog>
      <DialogContent>
        <ArticleGeneratorInput
          onSubmit={handleExecute}
          isExecuting={isExecuting}
        />
      </DialogContent>
    </Dialog>
  );
}
`;

// ============================================================================
// MAKE.COM WEBHOOK PAYLOAD STRUCTURE
// ============================================================================

/**
 * Expected payload sent to Make.com webhook
 */
export interface MakeWebhookPayload {
  type: 'url' | 'idea';
  content: string;
  // Optional metadata you might want to add:
  businessId?: string;
  userId?: string;
  automationId?: string;
  timestamp?: string;
}

/**
 * Example Make.com webhook payload
 */
export const EXAMPLE_WEBHOOK_PAYLOAD: MakeWebhookPayload = {
  type: 'url',
  content: 'https://example.com/article',
  businessId: 'business-123',
  userId: 'user-456',
  automationId: 'automation-789',
  timestamp: '2025-10-22T10:30:00Z',
};

// ============================================================================
// MAKE.COM SCENARIO STRUCTURE (Reference)
// ============================================================================

/**
 * Your Make.com scenario should have this general structure:
 *
 * 1. Webhook (Receive data)
 *    - Receives: type, content
 *
 * 2. Router (Split by type)
 *    - Route 1: type === 'url'
 *      - HTTP: Fetch URL content
 *      - OpenAI: Process content
 *      - Generate article
 *
 *    - Route 2: type === 'idea'
 *      - OpenAI: Generate article from idea
 *
 * 3. Airtable: Create record
 *    - Store: type, content, generated_article, status
 *
 * 4. Webhook Response (Optional)
 *    - Return: success, article_url, record_id
 */

export default {
  ARTICLE_GENERATOR_TYPE,
  AUTOMATION_INPUT_COMPONENTS,
  ARTICLE_GENERATOR_TEMPLATES,
  EXAMPLE_AUTOMATION_RECORD,
  EXAMPLE_EXECUTION_RECORD,
  ENV_VARIABLES,
  UsageExample,
  EXAMPLE_WEBHOOK_PAYLOAD,
};
