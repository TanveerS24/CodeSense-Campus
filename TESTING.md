# CodeSense Academy — Testing & Quality Assurance

## Testing Hierarchy

1. **Typecheck**: `pnpm turbo run typecheck`
2. **Linting**: `pnpm turbo run lint`
3. **Unit Tests**: `pnpm turbo run test`
4. **Integration Tests**: `pnpm turbo run test:integration`
5. **Build Verification**: `pnpm turbo run build`

## Automated Test Scenarios

- **Auth Verification**: Token expiration, anonymous access denial on locked lessons.
- **Access Control**: Free enrollment granting valid access token context.
- **Idempotency**: Duplicate domain events discarded with zero duplicate wallet balances or access grants.
- **Service Isolation**: Verifying zero cross-schema database queries.
