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

## API

### `isValidEgyptId(id: string): boolean`

Returns `true` when the ID parses successfully, `false` otherwise. Never throws — use it for form validation where you only need a yes/no answer.

### `parseEgyptId(id: string): EgyptIdResult`

Parses a 14-digit ID and returns an `EgyptIdResult`. Throws an `EgyptIdError` (see [Errors](#errors)) when the ID is invalid.

Input may use Western digits (`0-9`) or Eastern Arabic digits (`٠١٢٣٤٥٦٧٨٩`); surrounding whitespace is trimmed. The result's `id` field is always normalized to Western digits.

#### Result fields

| Field | Type | Description |
| --- | --- | --- |
| `id` | `string` | The normalized 14-digit ID (Western digits). |
| `birthDate` | `string` | Birth date as `YYYY-MM-DD`. |
| `century` | `1900 \| 2000` | Birth century: digit 1 is `2` for the 1900s, `3` for the 2000s. |
| `governorateCode` | `string` | Two-digit governorate code, e.g. `'01'` for Cairo, `'88'` for born outside Egypt. |
| `governorateAr` | `string` | Governorate name in Arabic, e.g. `'القاهرة'`. |
| `governorateEn` | `string` | Governorate name in English, e.g. `'Cairo'`. |
| `gender` | `'male' \| 'female'` | From digit 13: odd is male, even is female. |
| `age` | `number` | Age in whole years as of today. |

#### Errors

Invalid input throws `EgyptIdError`, which extends `Error` and carries a machine-readable `code` so you can show a specific message instead of a generic one:

```ts
import { EgyptIdError, parseEgyptId } from '@mohmad-dev/egypt-id-js';

try {
  parseEgyptId(input);
} catch (error) {
  if (error instanceof EgyptIdError) {
    console.log(error.code); // e.g. 'invalid_date'
  }
}
```

| `code` | Meaning |
| --- | --- |
| `invalid_length` | Not exactly 14 digits after normalization. |
| `invalid_century` | Digit 1 is not `2` (1900s) or `3` (2000s). |
| `invalid_date` | Digits 2-7 are not a real calendar date (e.g. Feb 30), or the birth date is in the future. |
| `invalid_governorate` | Digits 8-9 are not a known governorate code (01-04, 11-19, 21-29, 31-35, or 88). |

Note: the final check digit is **not** verified — its algorithm is not publicly documented — so a structurally valid ID can still be a fabricated number. Treat a successful parse as "well-formed", not as proof of identity.

### `GOVERNORATES`

The governorate table used by the parser, exported for building dropdowns:

```ts
import { GOVERNORATES } from '@mohmad-dev/egypt-id-js';

GOVERNORATES['01']; // { ar: 'القاهرة', en: 'Cairo' }
```

## Example: validating a form field

```ts
import { EgyptIdError, parseEgyptId } from '@mohmad-dev/egypt-id-js';

const messages: Record<string, string> = {
  invalid_length: 'الرقم القومي يجب أن يكون 14 رقمًا',
  invalid_century: 'الرقم القومي غير صحيح',
  invalid_date: 'تاريخ الميلاد في الرقم القومي غير صحيح',
  invalid_governorate: 'كود المحافظة في الرقم القومي غير صحيح',
};

function validateNationalId(value: string): string | null {
  try {
    const result = parseEgyptId(value);
    // Prefill the form from the ID:
    // result.birthDate, result.governorateAr, result.gender
    return null; // valid
  } catch (error) {
    return error instanceof EgyptIdError
      ? messages[error.code]
      : 'الرقم القومي غير صحيح';
  }
}
```

## Scripts

```bash
npm run typecheck
npm test
npm run build
```

## License

MIT © [mohmad-dev](https://github.com/mohmad-dev)
