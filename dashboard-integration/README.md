# AI Article Generator - Dashboard Integration

This directory contains refactored components for integrating the AI Article Generator with the Business Automation Dashboard.

## Overview

The AI Article Generator automation allows users to generate high-quality articles from:
- **URLs**: Extract content from existing articles/webpages
- **Ideas**: Generate articles from text descriptions

## Architecture

### Components

```
dashboard-integration/
├── components/
│   └── automation-inputs/
│       ├── ArticleGeneratorInput.tsx       # Main input component
│       └── ArticleGeneratorHistory.tsx     # Airtable history viewer
├── lib/
│   ├── services/
│   │   └── articleGeneratorService.ts      # Business logic & Make.com integration
│   └── types/
│       └── article-generator.ts            # TypeScript type definitions
└── app/
    └── api/
        └── automations/
            └── article-generator/
                └── route.ts                # Next.js API route
```

### External Dependencies

- **Make.com Webhook**: `https://hook.us1.make.com/hea1epn8k8x5owlag36c7ueo4ghy4jjl`
- **Airtable Base**: `https://airtable.com/embed/appF1ctRriN99bKGF/shrVYD5jQviNnkZfu`

## Integration Steps

### 1. Copy Files to Dashboard

Copy all files from `dashboard-integration/` to your dashboard project:

```bash
# From ai-article-generator directory
cp -r dashboard-integration/components/* /path/to/dashboard/src/components/
cp -r dashboard-integration/lib/* /path/to/dashboard/src/lib/
cp -r dashboard-integration/app/* /path/to/dashboard/src/app/
```

### 2. Update Automation Type Configuration

Add Article Generator to your automation types. In your dashboard's automation configuration:

```typescript
// Example: src/lib/constants/automation-types.ts
export const AUTOMATION_TYPES = {
  // ... existing types
  content_creation: {
    id: 'content_creation',
    name: 'Content Creation',
    icon: 'FileText',
    subtypes: [
      {
        id: 'article_generator',
        name: 'AI Article Generator',
        description: 'Generate articles from URLs or ideas using AI',
        component: 'ArticleGeneratorInput',
        apiEndpoint: '/api/automations/article-generator',
      },
    ],
  },
};
```

### 3. Register Input Component

In your automation dialog or execution component, map the input component:

```typescript
// Example: src/components/automation-dialog.tsx
import ArticleGeneratorInput from '@/components/automation-inputs/ArticleGeneratorInput';

const AUTOMATION_INPUT_COMPONENTS = {
  article_generator: ArticleGeneratorInput,
  // ... other automation types
};

// In your render logic:
const InputComponent = AUTOMATION_INPUT_COMPONENTS[automation.type];
if (InputComponent) {
  return (
    <InputComponent
      onSubmit={handleExecute}
      onCancel={handleCancel}
      isExecuting={isExecuting}
    />
  );
}
```

### 4. Create Automation Card

When creating a new automation in the dashboard, users can now select "AI Article Generator" as a Content Creation automation type:

```typescript
// Example automation record structure
{
  name: "AI Article Generator",
  type: "content_creation",
  subtype: "article_generator",
  config: {
    webhookUrl: "https://hook.us1.make.com/hea1epn8k8x5owlag36c7ueo4ghy4jjl",
    airtableEmbedUrl: "https://airtable.com/embed/appF1ctRriN99bKGF/shrVYD5jQviNnkZfu"
  },
  business_id: "<current_business_id>",
  category_id: "<category_id>",
  is_active: true
}
```

### 5. Execution Flow

When a user runs the automation:

1. User fills out `ArticleGeneratorInput` component
2. Form submits inputs to dashboard's execution handler
3. Dashboard creates execution record in Supabase `execution_runs` table
4. Dashboard calls `/api/automations/article-generator` with inputs
5. API route calls Make.com webhook via `articleGeneratorService`
6. Make.com processes request asynchronously
7. Results stored in Airtable (viewable via `ArticleGeneratorHistory`)
8. Dashboard updates execution status

## Component Usage

### ArticleGeneratorInput

Main input form for article generation:

```tsx
import ArticleGeneratorInput from '@/components/automation-inputs/ArticleGeneratorInput';

<ArticleGeneratorInput
  onSubmit={async (inputs) => {
    // Handle execution
    await executeAutomation(automationId, inputs);
  }}
  onCancel={() => setDialogOpen(false)}
  isExecuting={isExecuting}
  defaultInputs={{ inputType: 'url', content: '' }}
/>
```

**Props:**
- `onSubmit`: Async callback with inputs
- `onCancel`: Optional cancel callback
- `isExecuting`: Boolean loading state
- `defaultInputs`: Optional default values

### ArticleGeneratorHistory

Airtable embed viewer for execution history:

```tsx
import ArticleGeneratorHistory from '@/components/automation-inputs/ArticleGeneratorHistory';

<ArticleGeneratorHistory
  airtableEmbedUrl="https://airtable.com/embed/appF1ctRriN99bKGF/shrVYD5jQviNnkZfu"
  height={600}
/>
```

**Props:**
- `airtableEmbedUrl`: Optional custom Airtable embed URL
- `height`: Optional iframe height in pixels (default: 600)

### ArticleGeneratorService

Service class for Make.com integration:

```typescript
import { articleGeneratorService } from '@/lib/services/articleGeneratorService';

// Execute generation
const result = await articleGeneratorService.generateArticle({
  inputType: 'url',
  content: 'https://example.com/article',
});

// Validate inputs
const validation = articleGeneratorService.validateInputs(inputs);
if (!validation.valid) {
  console.error(validation.error);
}
```

## Database Schema

The automation uses the dashboard's existing `execution_runs` table:

```sql
-- Example execution record
{
  id: uuid,
  automation_id: uuid,
  business_id: uuid,
  status: 'completed',
  inputs: {
    inputType: 'url',
    content: 'https://example.com/article'
  },
  outputs: {
    success: true,
    message: 'Article generation request sent successfully'
  },
  started_at: timestamp,
  completed_at: timestamp,
  duration: 1234,
  error_message: null
}
```

## Customization

### Custom Webhook URL

To use a different Make.com webhook per automation:

```typescript
// Store in automation config
const automation = {
  config: {
    webhookUrl: 'https://hook.us1.make.com/your-custom-webhook',
  },
};

// Pass to service
const service = new ArticleGeneratorService(automation.config.webhookUrl);
```

### Custom Airtable View

To use a different Airtable base/view:

```typescript
<ArticleGeneratorHistory
  airtableEmbedUrl="https://airtable.com/embed/YOUR_BASE/YOUR_VIEW"
/>
```

### Styling

Components use Tailwind CSS with dark mode support. Customize by modifying class names or adding custom styles in your dashboard's theme configuration.

## Features

- ✅ URL and Idea input modes
- ✅ Input validation (URL format, minimum length)
- ✅ Loading states during execution
- ✅ Error handling and display
- ✅ Dark mode support
- ✅ Accessible form controls
- ✅ Make.com webhook integration
- ✅ Airtable history tracking
- ✅ TypeScript type safety

## Testing

### Test the Input Component

```typescript
// Test in Storybook or isolated page
import ArticleGeneratorInput from '@/components/automation-inputs/ArticleGeneratorInput';

export default function TestPage() {
  return (
    <div className="p-8 max-w-2xl mx-auto">
      <ArticleGeneratorInput
        onSubmit={async (inputs) => {
          console.log('Inputs:', inputs);
          await new Promise((resolve) => setTimeout(resolve, 2000));
        }}
        isExecuting={false}
      />
    </div>
  );
}
```

### Test the API Route

```bash
curl -X POST http://localhost:3000/api/automations/article-generator \
  -H "Content-Type: application/json" \
  -d '{
    "automationId": "test-123",
    "inputs": {
      "inputType": "url",
      "content": "https://example.com"
    }
  }'
```

## Troubleshooting

### Webhook Fails

- Verify Make.com webhook URL is correct
- Check Make.com scenario is active
- Verify payload format matches expected structure

### Airtable Not Loading

- Check embed URL is correct
- Verify Airtable base sharing settings allow embeds
- Check browser console for iframe errors

### Type Errors

- Ensure all type imports are correct
- Verify TypeScript paths are configured in tsconfig.json
- Run `npm run type-check` to verify

## Migration from Original

The original standalone app has been refactored to:

1. **Remove**: Standalone React app structure (App.tsx, main.tsx)
2. **Remove**: Features and Header components (dashboard provides these)
3. **Remove**: NotificationContext (dashboard has its own toast system)
4. **Keep**: Core input form logic (now ArticleGeneratorInput)
5. **Keep**: Make.com webhook integration
6. **Keep**: Airtable history embed
7. **Add**: Next.js API route for dashboard integration
8. **Add**: TypeScript types for automation system
9. **Add**: Service layer for better separation of concerns

## Next Steps

1. Copy files to dashboard
2. Register automation type
3. Test in development
4. Create sample automation card
5. Document for end users
6. Deploy to production

## Support

For issues or questions:
- Check dashboard documentation
- Review Make.com scenario logs
- Check Airtable automation logs
- Verify Supabase execution_runs table

## License

Private - Proprietary Software (matches dashboard license)

## Version

1.0.0 - Initial refactor for dashboard integration
