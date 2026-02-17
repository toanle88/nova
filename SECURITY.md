# SECURITY.md: Nova Security & Privacy

## Principles
1. **User Ownership**: Resume data belongs to the user and is stored locally in the browser's state.
2. **Minimal Tracking**: No personal data is transmitted to external servers unless explicitly shared.
3. **Data Integrity**: Schemas are validated using `zod` to prevent corruption or malicious injections.

## Audit References
- [x] Local storage isolation.
- [x] Input sanitization in editors.
- [x] Secure PDF generation via browser native print.

## Compliance
- **Data Privacy**: No persistent server-side storage of resume data.
- **GDPR/CCPA**: Users have full control over their data (Export/Delete).
