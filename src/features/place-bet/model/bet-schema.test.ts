import { describe, expect, it } from 'vitest';
import { createBetSchema } from './bet-schema';

describe('createBetSchema', () => {
  const schema = createBetSchema({ min: 100000, max: 150000, step: 5000 });

  it('accepts a positive value within min, max and step', () => {
    expect(schema.safeParse({ price: 125000 }).success).toBe(true);
  });

  it('rejects a value that does not match the step', () => {
    const result = schema.safeParse({ price: 127000 });
    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.error.issues[0]?.message).toContain('шаг');
    }
  });

  it('rejects zero and values outside limits', () => {
    expect(schema.safeParse({ price: 0 }).success).toBe(false);
    expect(schema.safeParse({ price: 160000 }).success).toBe(false);
  });
});
