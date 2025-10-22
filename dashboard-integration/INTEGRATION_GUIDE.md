# Quick Integration Guide

Step-by-step guide to integrate AI Article Generator into your Business Automation Dashboard.

## Prerequisites

- Business Automation Dashboard v1.3.0+
- Next.js 14
- Supabase configured
- Access to Make.com webhook
- Access to Airtable base

## Step-by-Step Integration

### Step 1: Copy Files

```bash
# Navigate to your dashboard project
cd /path/to/biz-automation-dashboard

# Copy components
cp /path/to/ai-article-generator/dashboard-integration/components/automation-inputs/* \
   src/components/automation-inputs/

# Copy services and types
cp -r /path/to/ai-article-generator/dashboard-integration/lib/* \
   src/lib/

# Copy API route
cp -r /path/to/ai-article-generator/dashboard-integration/app/api/* \
   src/app/api/
```

### Step 2: Update Automation Type Registry

**File**: `src/lib/constants/automation-types.ts` (create if doesn't exist)

```typescript
export const AUTOMATION_SUBTYPES = {
  content_creation: [
    {
      id: 'article_generator',
      name: 'AI Article Generator',
      description: 'Generate high-quality articles from URLs or ideas using AI',
      icon: 'FileText',
      inputComponent: 'ArticleGeneratorInput',
      features: [
        'Generate from URL',
        'Generate from idea',
        'Automatic processing',
        'History tracking',
      ],
      defaultConfig: {
        webhookUrl: 'https://hook.us1.make.com/hea1epn8k8x5owlag36c7ueo4ghy4jjl',
        airtableEmbedUrl: 'https://airtable.com/embed/appF1ctRriN99bKGF/shrVYD5jQviNnkZfu',
      },
    },
  ],
};
```

### Step 3: Register Input Component

**File**: `src/components/automation-dialog.tsx` or equivalent

Add the import at the top:

```typescript
import ArticleGeneratorInput from '@/components/automation-inputs/ArticleGeneratorInput';
```

Add to your component mapping:

```typescript
const AUTOMATION_INPUT_COMPONENTS: Record<string, React.ComponentType<any>> = {
  article_generator: ArticleGeneratorInput,
  // ... other automation types
};
```

Update your render logic:

```typescript
// Inside your automation dialog/execution component
const getInputComponent = (automationType: string) => {
  return AUTOMATION_INPUT_COMPONENTS[automationType];
};

// In render:
const InputComponent = getInputComponent(automation.type);
if (InputComponent) {
  return (
    <InputComponent
      onSubmit={handleExecuteAutomation}
      onCancel={handleCloseDialog}
      isExecuting={isExecuting}
      defaultInputs={automation.lastInputs}
    />
  );
}
```

### Step 4: Update Automation Creation Dialog

**File**: `src/components/automation-creation-dialog.tsx` or equivalent

When creating a new automation, allow users to select "AI Article Generator":

```typescript
// In your automation type selector
<Select onValueChange={(value) => setAutomationType(value)}>
  <SelectItem value="generic">Generic</SelectItem>
  <SelectItem value="lead_generation">Lead Generation</SelectItem>
  <SelectItem value="social_media">Social Media</SelectItem>
  <SelectItem value="article_generator">AI Article Generator</SelectItem>
  {/* ... other types */}
</Select>
```

### Step 5: Update Database Schema (Optional)

If you want to add automation-specific metadata:

```sql
-- Add to automations table config column
ALTER TABLE automations
ADD COLUMN IF NOT EXISTS config JSONB DEFAULT '{}';

-- Example config for article generator automation
-- {
--   "webhookUrl": "https://hook.us1.make.com/...",
--   "airtableEmbedUrl": "https://airtable.com/embed/..."
-- }
```

### Step 6: Add to Template Library (Optional)

**File**: `src/lib/constants/automation-templates.ts`

```typescript
export const AUTOMATION_TEMPLATES = [
  // ... existing templates
  {
    id: 'article-generator-url',
    name: 'Article Generator (URL)',
    type: 'article_generator',
    description: 'Generate articles from existing web content',
    category: 'content_creation',
    config: {
      defaultInputType: 'url',
    },
    usageCount: 0,
  },
  {
    id: 'article-generator-idea',
    name: 'Article Generator (Idea)',
    type: 'article_generator',
    description: 'Generate articles from your ideas and concepts',
    category: 'content_creation',
    config: {
      defaultInputType: 'idea',
    },
    usageCount: 0,
  },
];
```

### Step 7: Update TypeScript Paths

**File**: `tsconfig.json`

Ensure paths are configured for imports:

```json
{
  "compilerOptions": {
    "baseUrl": ".",
    "paths": {
      "@/*": ["./src/*"]
    }
  }
}
```

### Step 8: Test the Integration

1. **Start development server:**
   ```bash
   npm run dev
   ```

2. **Create a test automation:**
   - Navigate to dashboard
   - Select a business/organization
   - Click "New Automation"
   - Select "AI Article Generator"
   - Fill in details and save

3. **Test execution:**
   - Open the automation card
   - Click "Run" or "Execute"
   - Select URL or Idea mode
   - Enter test content
   - Submit and verify webhook is called

4. **Check history:**
   - View Airtable embed
   - Verify execution is logged
   - Check Supabase execution_runs table

### Step 9: Environment Variables (Optional)

If you want to make webhook URL configurable:

**File**: `.env.local`

```bash
# Article Generator Configuration
NEXT_PUBLIC_ARTICLE_GENERATOR_WEBHOOK_URL=https://hook.us1.make.com/hea1epn8k8x5owlag36c7ueo4ghy4jjl
NEXT_PUBLIC_ARTICLE_GENERATOR_AIRTABLE_URL=https://airtable.com/embed/appF1ctRriN99bKGF/shrVYD5jQviNnkZfu
```

Update service to use env vars:

```typescript
// src/lib/services/articleGeneratorService.ts
const DEFAULT_WEBHOOK_URL =
  process.env.NEXT_PUBLIC_ARTICLE_GENERATOR_WEBHOOK_URL ||
  'https://hook.us1.make.com/hea1epn8k8x5owlag36c7ueo4ghy4jjl';
```

## Verification Checklist

- [ ] Files copied to correct locations
- [ ] ArticleGeneratorInput component renders
- [ ] Input validation works (URL format, minimum length)
- [ ] Toggle between URL and Idea modes works
- [ ] API route responds to POST requests
- [ ] Make.com webhook receives data
- [ ] Airtable records new executions
- [ ] Supabase execution_runs table updated
- [ ] Error handling displays correctly
- [ ] Dark mode styling looks correct
- [ ] Component integrates with dashboard theme

## Common Issues

### Import Errors

**Problem**: `Module not found: Can't resolve '@/components/...'`

**Solution**: Check tsconfig.json paths and ensure baseUrl is set correctly.

### Webhook 403/404 Errors

**Problem**: Make.com webhook returns error

**Solution**:
- Verify webhook URL is correct
- Check Make.com scenario is active
- Verify scenario accepts the payload format

### Component Not Rendering

**Problem**: ArticleGeneratorInput doesn't appear

**Solution**:
- Check component is registered in AUTOMATION_INPUT_COMPONENTS
- Verify automation type matches the key
- Check browser console for errors

### Airtable Not Loading

**Problem**: Iframe shows error or blank

**Solution**:
- Verify embed URL is correct format
- Check Airtable base sharing settings
- Try opening URL directly in browser

## Next Steps

After successful integration:

1. **Create documentation** for end users
2. **Add to onboarding** tutorials if applicable
3. **Create sample automations** for new users
4. **Monitor Make.com** usage and logs
5. **Set up alerts** for failed executions
6. **Gather user feedback** and iterate

## Support Resources

- **Dashboard Docs**: `/docs` directory in dashboard repo
- **Make.com Docs**: https://www.make.com/en/help
- **Airtable Docs**: https://support.airtable.com
- **Supabase Docs**: https://supabase.com/docs

## Rollback Plan

If you need to rollback the integration:

1. Remove API route: `src/app/api/automations/article-generator/`
2. Remove components: `src/components/automation-inputs/ArticleGenerator*`
3. Remove from automation type registry
4. Remove from component mapping
5. Remove from template library
6. Restart dev server

## Version Compatibility

| Component | Minimum Version |
|-----------|----------------|
| Next.js | 14.0.0 |
| React | 18.0.0 |
| TypeScript | 5.0.0 |
| Supabase JS | 2.0.0 |
| Tailwind CSS | 3.0.0 |

## Performance Notes

- Input component is client-side only (`'use client'`)
- Webhook calls are async (non-blocking)
- Airtable embed may take 1-2 seconds to load
- Consider adding loading skeletons for better UX

## Security Considerations

- Webhook URL should be kept in environment variables in production
- Validate all user inputs before sending to webhook
- Use Supabase RLS to protect execution data
- Consider rate limiting for webhook calls
- Sanitize URLs before processing

---

**Integration Complete!** 🎉

Your AI Article Generator is now fully integrated with the Business Automation Dashboard.
