# AI Article Generator

An intelligent article generation system that creates high-quality content from URLs or ideas using AI technology.

## Overview

The AI Article Generator is a flexible automation tool that can:
- **Generate from URL**: Transform existing web content into new articles
- **Generate from Idea**: Create complete articles from text descriptions

The system is now refactored and ready to integrate with the **Business Automation Dashboard** as a multi-tenant SaaS automation.

## Repository Structure

```
ai-article-generator/
├── src/                          # Original standalone React app
│   ├── components/               # React components (standalone version)
│   ├── context/                  # Notification context
│   └── App.tsx                   # Original app entry point
│
├── dashboard-integration/        # NEW: Dashboard integration files
│   ├── components/
│   │   └── automation-inputs/
│   │       ├── ArticleGeneratorInput.tsx       # Type-specific input component
│   │       └── ArticleGeneratorHistory.tsx     # Airtable history viewer
│   ├── lib/
│   │   ├── services/
│   │   │   └── articleGeneratorService.ts      # Make.com integration
│   │   └── types/
│   │       └── article-generator.ts            # TypeScript types
│   ├── app/
│   │   └── api/
│   │       └── automations/
│   │           └── article-generator/
│   │               └── route.ts                # Next.js API route
│   ├── README.md                 # Integration documentation
│   ├── INTEGRATION_GUIDE.md      # Step-by-step integration
│   ├── MIGRATION_CHECKLIST.md    # Integration checklist
│   └── example-config.ts         # Configuration examples
│
├── package.json                  # Original dependencies
└── README.md                     # This file
```

## Two Versions

### 1. Standalone Version (Original)
Located in `/src` - A complete React + Vite SPA with:
- Dark themed UI with red accents
- URL/Idea toggle
- Make.com webhook integration
- Airtable history embed
- Toast notifications

**Quick Start (Standalone)**:
```bash
npm install
npm run dev
```

### 2. Dashboard Integration (Refactored)
Located in `/dashboard-integration` - Modular components for Business Automation Dashboard:
- Next.js 14 compatible components
- Multi-tenant support
- Supabase integration ready
- Dashboard UI consistency
- Automation card system

**Quick Start (Integration)**:
See [`dashboard-integration/INTEGRATION_GUIDE.md`](./dashboard-integration/INTEGRATION_GUIDE.md)

## Features

### Core Functionality
- ✅ Dual input modes (URL/Idea)
- ✅ Input validation
- ✅ Asynchronous processing via Make.com
- ✅ History tracking via Airtable
- ✅ Error handling
- ✅ Loading states
- ✅ Dark mode support

### Dashboard Integration Features
- ✅ Type-specific input component
- ✅ Next.js API route
- ✅ Service layer architecture
- ✅ TypeScript type safety
- ✅ Multi-business support ready
- ✅ Execution tracking ready
- ✅ Dashboard UI consistency

## Technology Stack

### Original
- React 18
- TypeScript 5
- Vite 5
- Tailwind CSS 3
- Lucide Icons

### Dashboard Integration
- Next.js 14 compatible
- TypeScript 5
- Tailwind CSS 3
- Supabase ready
- Lucide Icons

## External Dependencies

- **Make.com Webhook**: `https://hook.us1.make.com/hea1epn8k8x5owlag36c7ueo4ghy4jjl`
  - Receives article generation requests
  - Processes content asynchronously
  - Stores results in Airtable

- **Airtable Base**: `https://airtable.com/embed/appF1ctRriN99bKGF/shrVYD5jQviNnkZfu`
  - Stores generation history
  - Tracks request status
  - Contains generated article links

## Integration with Business Automation Dashboard

The refactored components are designed to integrate seamlessly with the Business Automation Dashboard:

### Integration Benefits
1. **Multi-Tenant**: Works with multiple businesses/organizations
2. **Automation Card**: Appears as a card users can add to any business
3. **Execution Tracking**: Integrates with Supabase execution_runs table
4. **Consistent UI**: Matches dashboard design system
5. **Type-Safe**: Full TypeScript support
6. **Service Layer**: Clean separation of concerns

### Quick Integration
```bash
# Copy integration files to your dashboard
cp -r dashboard-integration/components/* /path/to/dashboard/src/components/
cp -r dashboard-integration/lib/* /path/to/dashboard/src/lib/
cp -r dashboard-integration/app/* /path/to/dashboard/src/app/
```

See [`dashboard-integration/INTEGRATION_GUIDE.md`](./dashboard-integration/INTEGRATION_GUIDE.md) for detailed steps.

## Documentation

- **[Integration Guide](./dashboard-integration/INTEGRATION_GUIDE.md)** - Step-by-step integration instructions
- **[Integration README](./dashboard-integration/README.md)** - Architecture and component documentation
- **[Migration Checklist](./dashboard-integration/MIGRATION_CHECKLIST.md)** - Track your integration progress
- **[Example Config](./dashboard-integration/example-config.ts)** - Configuration examples and references

## Development

### Standalone Development
```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Lint
npm run lint
```

### Dashboard Integration Development
After copying files to dashboard:
```bash
cd /path/to/dashboard
npm run dev
```

## Usage Examples

### As Standalone App
Visit `http://localhost:5173` after running `npm run dev`

### In Dashboard
```typescript
import ArticleGeneratorInput from '@/components/automation-inputs/ArticleGeneratorInput';

<ArticleGeneratorInput
  onSubmit={async (inputs) => {
    await executeAutomation(automationId, inputs);
  }}
  isExecuting={isExecuting}
/>
```

## API Reference

### ArticleGeneratorInput Component

```typescript
interface ArticleGeneratorInputProps {
  onSubmit: (inputs: ArticleGeneratorInputs) => Promise<void>;
  onCancel?: () => void;
  isExecuting?: boolean;
  defaultInputs?: Partial<ArticleGeneratorInputs>;
}
```

### ArticleGeneratorService

```typescript
class ArticleGeneratorService {
  async generateArticle(inputs: ArticleGeneratorInputs): Promise<ArticleGeneratorOutputs>;
  validateInputs(inputs: ArticleGeneratorInputs): { valid: boolean; error?: string };
}
```

### API Route

```bash
POST /api/automations/article-generator
Content-Type: application/json

{
  "automationId": "uuid",
  "inputs": {
    "inputType": "url" | "idea",
    "content": "string"
  }
}
```

## Configuration

### Environment Variables (Optional)

```bash
# Dashboard integration
NEXT_PUBLIC_ARTICLE_GENERATOR_WEBHOOK_URL=https://hook.us1.make.com/...
NEXT_PUBLIC_ARTICLE_GENERATOR_AIRTABLE_URL=https://airtable.com/embed/...
```

### Automation Config

```typescript
{
  name: "AI Article Generator",
  type: "article_generator",
  config: {
    webhookUrl: "https://hook.us1.make.com/...",
    airtableEmbedUrl: "https://airtable.com/embed/...",
    timeout: 30000,
    retryAttempts: 3
  }
}
```

## Troubleshooting

### Webhook Fails
- Verify Make.com scenario is active
- Check webhook URL is correct
- Verify payload format matches expected structure

### Airtable Not Loading
- Check embed URL format
- Verify Airtable sharing settings
- Test URL directly in browser

### Integration Issues
- Verify all files copied correctly
- Check TypeScript path aliases
- Ensure component is registered
- Check browser console for errors

## Testing

### Test Input Validation
```typescript
// URL validation
articleGeneratorService.validateInputs({
  inputType: 'url',
  content: 'https://example.com'
}); // { valid: true }

// Idea validation
articleGeneratorService.validateInputs({
  inputType: 'idea',
  content: 'Too short'
}); // { valid: false, error: '...' }
```

### Test API Route
```bash
curl -X POST http://localhost:3000/api/automations/article-generator \
  -H "Content-Type: application/json" \
  -d '{
    "automationId": "test",
    "inputs": {
      "inputType": "url",
      "content": "https://example.com"
    }
  }'
```

## Roadmap

### Completed
- [x] Standalone React application
- [x] Make.com webhook integration
- [x] Airtable history tracking
- [x] Refactored for dashboard integration
- [x] TypeScript type definitions
- [x] Service layer architecture
- [x] Next.js API route
- [x] Comprehensive documentation

### Planned
- [ ] Direct Supabase integration (alternative to Airtable)
- [ ] Real-time status updates
- [ ] Article preview in dashboard
- [ ] Batch processing support
- [ ] Custom AI model selection
- [ ] Enhanced error recovery
- [ ] Analytics and reporting

## Support

For integration support:
1. Review [Integration Guide](./dashboard-integration/INTEGRATION_GUIDE.md)
2. Check [Migration Checklist](./dashboard-integration/MIGRATION_CHECKLIST.md)
3. Review Make.com scenario logs
4. Check Airtable automation logs
5. Verify Supabase configuration

## Contributing

This is a private project integrated with the Business Automation Dashboard.

## License

Private - Proprietary Software

## Version History

### v2.0.0 - Dashboard Integration (2025-10-22)
- Refactored for Business Automation Dashboard
- Created modular Next.js components
- Added service layer architecture
- Added TypeScript type definitions
- Added API route for execution
- Added comprehensive documentation
- Maintained Make.com and Airtable integrations

### v1.0.0 - Original Standalone (2024)
- Initial React + Vite application
- Make.com webhook integration
- Airtable history embed
- Dark theme UI with red accents

## Links

- **Original Standalone**: `/src`
- **Dashboard Integration**: `/dashboard-integration`
- **Integration Guide**: [INTEGRATION_GUIDE.md](./dashboard-integration/INTEGRATION_GUIDE.md)
- **Make.com**: https://www.make.com
- **Airtable**: https://airtable.com

---

**Status**: ✅ Ready for Dashboard Integration

**Last Updated**: 2025-10-22

**Maintained By**: Business Automation Dashboard Team
