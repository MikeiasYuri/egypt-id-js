import { describe, expect, it } from 'vitest';
import { isValidEgyptId, parseEgyptId } from '../src/index.js';

describe('@mohmad-dev/egypt-id-js', () => {
  const ref = new Date(Date.UTC(2026, 11, 24));

  it('parses valid 1900s and 2000s IDs with accurate age, governorate, and gender', () => {
    const male = parseEgyptId('29901150101234', ref);
    expect(male).toEqual({
      id: '29901150101234',
      birthDate: '1999-01-15',
      century: 1900,
      governorateCode: '01',
      governorateAr: 'القاهرة',
      governorateEn: 'Cairo',
      gender: 'male',
      age: 27,
    });

    const female = parseEgyptId('30508200201241', ref);
    expect(female.birthDate).toBe('2005-08-20');
    expect(female.century).toBe(2000);
    expect(female.governorateAr).toBe('الإسكندرية');
    expect(female.gender).toBe('female');
    expect(female.age).toBe(21);
  });

  it('accepts Eastern Arabic digits', () => {
    expect(parseEgyptId('٢٩٩٠١١٥٠١٠١٢٣٤', ref).id).toBe('29901150101234');
  });

  it('rejects invalid length, century, calendar date (Feb 30), or unknown governorate', () => {
    expect(isValidEgyptId('2990115010123', ref)).toBe(false);
    expect(isValidEgyptId('49901150101234', ref)).toBe(false);
    expect(isValidEgyptId('29902300101234', ref)).toBe(false);
    expect(isValidEgyptId('29901159901234', ref)).toBe(false);
    expect(() => parseEgyptId('29902300101234', ref)).toThrow();
  });
});
