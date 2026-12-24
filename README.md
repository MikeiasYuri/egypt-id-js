# @mohmad-dev/egypt-id-js

[![CI](https://img.shields.io/github/actions/workflow/status/mohmad-dev/egypt-id-js/ci.yml?branch=main&label=tests&style=flat-square)](https://github.com/mohmad-dev/egypt-id-js/actions)
[![License](https://img.shields.io/github/license/mohmad-dev/egypt-id-js?style=flat-square)](LICENSE)

Zero-dependency TypeScript parser and validator for **14-digit Egyptian National IDs** (birth date, century, 27 governorates + outside Egypt, gender, age, and Eastern Arabic digit support).

> Companion Laravel package: **[mohmad-dev/laravel-egypt-id](https://github.com/mohmad-dev/laravel-egypt-id)**

## Installation

```bash
npm install @mohmad-dev/egypt-id-js
```

## Usage

```ts
import { isValidEgyptId, parseEgyptId } from '@mohmad-dev/egypt-id-js';

isValidEgyptId('29901150101234'); // true
isValidEgyptId('29902300101234'); // false (Feb 30)

parseEgyptId('29901150101234');
// {
//   id: '29901150101234',
//   birthDate: '1999-01-15',
//   century: 1900,
//   governorateCode: '01',
//   governorateAr: 'القاهرة',
//   governorateEn: 'Cairo',
//   gender: 'male',
//   age: ...
// }
```

## Scripts

```bash
npm run typecheck
npm test
npm run build
```

## License

MIT © [mohmad-dev](https://github.com/mohmad-dev)
