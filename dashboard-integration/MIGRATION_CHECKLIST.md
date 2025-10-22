# Migration Checklist

Use this checklist to track your integration progress.

## Pre-Integration

- [ ] Review Business Automation Dashboard architecture
- [ ] Understand existing automation system
- [ ] Verify Make.com webhook is active and accessible
- [ ] Verify Airtable base is accessible
- [ ] Backup dashboard code before changes
- [ ] Create feature branch for integration

## File Migration

- [ ] Copy `ArticleGeneratorInput.tsx` to `src/components/automation-inputs/`
- [ ] Copy `ArticleGeneratorHistory.tsx` to `src/components/automation-inputs/`
- [ ] Copy `article-generator.ts` types to `src/lib/types/`
- [ ] Copy `articleGeneratorService.ts` to `src/lib/services/`
- [ ] Copy API `route.ts` to `src/app/api/automations/article-generator/`
- [ ] Verify all files have correct imports
- [ ] Verify all paths use `@/` alias correctly

## Configuration

- [ ] Add Article Generator to automation types registry
- [ ] Register input component in component mapping
- [ ] Add to automation creation dialog
- [ ] Add templates to template library (optional)
- [ ] Configure environment variables (optional)
- [ ] Update TypeScript paths in tsconfig.json
- [ ] Verify Tailwind includes new component paths

## Database

- [ ] Verify `automations` table has `config` JSONB column
- [ ] Verify `execution_runs` table exists
- [ ] Test creating automation record with article_generator type
- [ ] Test creating execution_runs record with article inputs/outputs
- [ ] Verify RLS policies allow reading/writing records

## Component Integration

- [ ] Import ArticleGeneratorInput in automation dialog
- [ ] Add to component mapping/registry
- [ ] Connect onSubmit handler to execution flow
- [ ] Connect onCancel handler to dialog close
- [ ] Pass isExecuting state correctly
- [ ] Handle execution success/error states
- [ ] Display success/error toasts

## Testing - Development

- [ ] Start development server without errors
- [ ] Navigate to dashboard
- [ ] Create new automation with article_generator type
- [ ] Verify automation card displays correctly
- [ ] Open automation execution dialog
- [ ] ArticleGeneratorInput component renders
- [ ] Toggle between URL and Idea modes works
- [ ] Input validation works
  - [ ] Empty content shows error
  - [ ] Invalid URL shows error
  - [ ] Short idea shows error
- [ ] Submit button enables/disables correctly
- [ ] Loading state shows during execution
- [ ] Dark mode styling looks correct

## Testing - API Integration

- [ ] Submit URL input
- [ ] Verify API route is called
- [ ] Verify Make.com webhook receives data
- [ ] Check Airtable for new record
- [ ] Check Supabase execution_runs table
- [ ] Verify execution status updates correctly
- [ ] Submit Idea input
- [ ] Verify same flow works for ideas
- [ ] Test error handling (invalid webhook URL)
- [ ] Test timeout scenarios

## Testing - History View

- [ ] ArticleGeneratorHistory component renders
- [ ] Airtable embed loads correctly
- [ ] "Open in Airtable" link works
- [ ] Data displays in iframe
- [ ] Responsive layout works
- [ ] Dark mode styling correct

## Multi-Business Testing

- [ ] Create automation in Business A
- [ ] Verify scoped to Business A only
- [ ] Switch to Business B
- [ ] Create automation in Business B
- [ ] Verify Business A automation not visible
- [ ] Verify executions scoped correctly

## Edge Cases

- [ ] Test with very long URLs
- [ ] Test with special characters in idea
- [ ] Test with malformed URLs
- [ ] Test rapid-fire submissions
- [ ] Test with slow network
- [ ] Test with Make.com webhook down
- [ ] Test with Airtable unavailable
- [ ] Test concurrent executions

## Documentation

- [ ] Add Article Generator to user documentation
- [ ] Document input requirements
- [ ] Document expected processing time
- [ ] Document how to view results
- [ ] Add troubleshooting guide
- [ ] Update dashboard README
- [ ] Create video tutorial (optional)

## Code Quality

- [ ] Run TypeScript type check (`npm run type-check`)
- [ ] Run linter (`npm run lint`)
- [ ] Fix any TypeScript errors
- [ ] Fix any linting errors
- [ ] Add JSDoc comments to public functions
- [ ] Verify no console.logs in production code
- [ ] Check for TODO comments and resolve

## Performance

- [ ] Verify component re-renders are minimal
- [ ] Check bundle size impact
- [ ] Verify no memory leaks
- [ ] Test with 10+ automations in list
- [ ] Test with 100+ execution records
- [ ] Optimize if necessary

## Security

- [ ] Validate all user inputs
- [ ] Sanitize URLs before processing
- [ ] Verify RLS policies protect data
- [ ] Check for XSS vulnerabilities
- [ ] Verify webhook URL not exposed in client code
- [ ] Review error messages (no sensitive data)
- [ ] Test unauthorized access scenarios

## Accessibility

- [ ] Form inputs have labels
- [ ] Buttons have aria-labels if needed
- [ ] Error messages are announced
- [ ] Keyboard navigation works
- [ ] Focus states visible
- [ ] Color contrast meets WCAG standards
- [ ] Screen reader friendly

## Browser Testing

- [ ] Chrome (latest)
- [ ] Firefox (latest)
- [ ] Safari (latest)
- [ ] Edge (latest)
- [ ] Mobile Safari (iOS)
- [ ] Chrome Mobile (Android)

## Pre-Deployment

- [ ] Merge to main/development branch
- [ ] Verify CI/CD pipeline passes
- [ ] Review all changed files
- [ ] Get code review approval
- [ ] Update CHANGELOG.md
- [ ] Tag release version
- [ ] Create deployment plan

## Deployment

- [ ] Deploy to staging environment
- [ ] Run smoke tests in staging
- [ ] Test with real Make.com webhook
- [ ] Test with real Airtable data
- [ ] Verify environment variables set
- [ ] Deploy to production
- [ ] Monitor error logs
- [ ] Monitor webhook success rate

## Post-Deployment

- [ ] Create sample automation for testing
- [ ] Test end-to-end flow in production
- [ ] Monitor Make.com scenario runs
- [ ] Monitor Airtable records
- [ ] Monitor Supabase execution_runs
- [ ] Check application performance metrics
- [ ] Gather initial user feedback

## User Onboarding

- [ ] Add to new user onboarding flow
- [ ] Create tutorial/walkthrough
- [ ] Add to feature announcement
- [ ] Update help documentation
- [ ] Create support articles
- [ ] Train support team (if applicable)

## Monitoring & Maintenance

- [ ] Set up error alerting
- [ ] Monitor webhook success rate
- [ ] Monitor execution durations
- [ ] Track usage analytics
- [ ] Review error logs weekly
- [ ] Plan regular maintenance

## Rollback Plan (If Needed)

- [ ] Document rollback procedure
- [ ] Test rollback in staging
- [ ] Identify rollback triggers
- [ ] Assign rollback responsibility
- [ ] Keep previous version available

## Success Criteria

- [ ] Integration deployed to production
- [ ] Zero critical bugs
- [ ] 95%+ webhook success rate
- [ ] Execution time < 5 seconds average
- [ ] User satisfaction positive
- [ ] Documentation complete
- [ ] Team trained

---

## Notes

Use this section for notes, issues, or observations during integration:

```
Date: _____________
Issue: ___________________________________________________________
Resolution: _______________________________________________________

Date: _____________
Issue: ___________________________________________________________
Resolution: _______________________________________________________

Date: _____________
Issue: ___________________________________________________________
Resolution: _______________________________________________________
```

---

## Sign-Off

- [ ] Developer: _________________ Date: _________
- [ ] Code Reviewer: _____________ Date: _________
- [ ] QA Tester: _________________ Date: _________
- [ ] Product Owner: _____________ Date: _________
- [ ] Deployment Lead: ___________ Date: _________

---

**Integration Status**: [ ] Not Started | [ ] In Progress | [ ] Complete

**Deployment Date**: ______________

**Version**: 1.0.0
