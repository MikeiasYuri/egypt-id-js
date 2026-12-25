# Contributing

Thanks for helping improve egypt-id-js! Contributions in English or Arabic are welcome.

## Setup

```bash
git clone https://github.com/mohmad-dev/egypt-id-js.git
cd egypt-id-js
npm install
npm test
npm run typecheck
npm run build
```

Node 18+ is required. The library has zero runtime dependencies — please keep it that way.

## Good first contributions

- More test cases for governorate codes, century handling, and invalid IDs.
- Usage examples (form validation, React/Next.js).
- Docs fixes, including Arabic README improvements.

## Pull requests

- Add or update tests for any behavior change, and keep the parser strict: invalid IDs should fail validation, not be silently corrected.
- Never paste a real person's national ID into issues, tests, or PRs — use clearly synthetic numbers.
- Keep the PR focused on one change and explain what you verified.
