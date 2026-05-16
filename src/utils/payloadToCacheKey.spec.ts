import payloadToCacheKey from './payloadToCacheKey';

describe('payloadToCacheKey', () => {
  it('should generate cache key with prefix and sorted payload', () => {
    const payload = { b: 2, a: 1, c: 3 };
    const prefix = 'test';
    const result = payloadToCacheKey(payload, prefix);

    expect(result).toBe('test-{"a":1,"b":2,"c":3}');
  });

  it('should handle empty payload', () => {
    const payload = {};
    const prefix = 'empty';
    const result = payloadToCacheKey(payload, prefix);

    expect(result).toBe('empty-{}');
  });

  it('should sort keys alphabetically', () => {
    const payload = { zebra: 1, apple: 2, banana: 3 };
    const prefix = 'sorted';
    const result = payloadToCacheKey(payload, prefix);

    expect(result).toBe('sorted-{"apple":2,"banana":3,"zebra":1}');
  });

  it('should handle different data types in payload', () => {
    const payload = {
      string: 'value',
      number: 42,
      boolean: true,
      null: null,
      array: [1, 2, 3],
      object: { nested: 'data' },
    };
    const prefix = 'mixed';
    const result = payloadToCacheKey(payload, prefix);

    const expected =
      'mixed-{"array":[1,2,3],"boolean":true,"null":null,"number":42,"object":{"nested":"data"},"string":"value"}';
    expect(result).toBe(expected);
  });

  it('should handle special characters in values', () => {
    const payload = {
      special: 'hello@world!',
      unicode: 'café',
      quotes: '"quoted"',
      backslash: 'path\\to\\file',
    };
    const prefix = 'special';
    const result = payloadToCacheKey(payload, prefix);

    expect(result).toContain('special-');
    expect(result).toContain('"special":"hello@world!"');
    expect(result).toContain('"unicode":"café"');
    expect(result).toContain('"quotes":"\\"quoted\\""');
  });

  it('should handle numeric keys as strings', () => {
    const payload = { '3': 'three', '1': 'one', '2': 'two' };
    const prefix = 'numeric';
    const result = payloadToCacheKey(payload, prefix);

    expect(result).toBe('numeric-{"1":"one","2":"two","3":"three"}');
  });

  it('should handle nested objects', () => {
    const payload = {
      level1: {
        level2: {
          level3: 'deep',
        },
        array: [{ id: 1 }, { id: 2 }],
      },
    };
    const prefix = 'nested';
    const result = payloadToCacheKey(payload, prefix);

    expect(result).toContain('nested-');
    expect(result).toContain('level3');
    expect(result).toContain('deep');
  });

  it('should produce consistent results for same input', () => {
    const payload = { b: 2, a: 1, c: 3 };
    const prefix = 'consistent';

    const result1 = payloadToCacheKey(payload, prefix);
    const result2 = payloadToCacheKey(payload, prefix);

    expect(result1).toBe(result2);
  });

  it('should produce different results for different payloads', () => {
    const payload1 = { a: 1, b: 2 };
    const payload2 = { a: 1, b: 3 };
    const prefix = 'diff';

    const result1 = payloadToCacheKey(payload1, prefix);
    const result2 = payloadToCacheKey(payload2, prefix);

    expect(result1).not.toBe(result2);
  });

  it('should produce different results for different prefixes', () => {
    const payload = { a: 1, b: 2 };

    const result1 = payloadToCacheKey(payload, 'prefix1');
    const result2 = payloadToCacheKey(payload, 'prefix2');

    expect(result1).not.toBe(result2);
    expect(result1).toContain('prefix1-');
    expect(result2).toContain('prefix2-');
  });

  it('should handle empty string prefix', () => {
    const payload = { a: 1 };
    const prefix = '';
    const result = payloadToCacheKey(payload, prefix);

    expect(result).toBe('-{"a":1}');
  });

  it('should handle undefined values in payload', () => {
    const payload = { a: 1, b: undefined, c: 3 };
    const prefix = 'undefined';
    const result = payloadToCacheKey(payload, prefix);

    expect(result).toBe('undefined-{"a":1,"c":3}');
  });

  it('should handle array values correctly', () => {
    const payload = {
      numbers: [3, 1, 2],
      strings: ['c', 'a', 'b'],
      mixed: [1, 'a', true, null],
    };
    const prefix = 'arrays';
    const result = payloadToCacheKey(payload, prefix);

    expect(result).toContain('"numbers":[3,1,2]');
    expect(result).toContain('"strings":["c","a","b"]');
    expect(result).toContain('"mixed":[1,"a",true,null]');
  });

  it('should handle date objects', () => {
    const date = new Date('2023-12-25T10:30:00.000Z');
    const payload = { timestamp: date };
    const prefix = 'date';
    const result = payloadToCacheKey(payload, prefix);

    expect(result).toContain('2023-12-25T10:30:00.000Z');
  });

  it('should maintain key order consistency regardless of input order', () => {
    const payload1 = { z: 1, a: 2, m: 3 };
    const payload2 = { a: 2, m: 3, z: 1 };
    const payload3 = { m: 3, z: 1, a: 2 };
    const prefix = 'order';

    const result1 = payloadToCacheKey(payload1, prefix);
    const result2 = payloadToCacheKey(payload2, prefix);
    const result3 = payloadToCacheKey(payload3, prefix);

    expect(result1).toBe(result2);
    expect(result2).toBe(result3);
    expect(result1).toBe('order-{"a":2,"m":3,"z":1}');
  });

  it('should handle large payloads', () => {
    const largePayload: Record<string, any> = {};
    for (let i = 0; i < 100; i++) {
      largePayload[`key${i}`] = `value${i}`;
    }

    const prefix = 'large';
    const result = payloadToCacheKey(largePayload, prefix);

    expect(result.startsWith('large-{')).toBe(true);
    expect(result.endsWith('}')).toBe(true);
    expect(result.length).toBeGreaterThan(1000);
  });

  it('should handle special prefix characters', () => {
    const payload = { a: 1 };
    const specialPrefixes = ['prefix-with-dash', 'prefix_with_underscore', 'prefix.with.dots', 'prefix@with@symbols'];

    specialPrefixes.forEach((prefix) => {
      const result = payloadToCacheKey(payload, prefix);
      expect(result.startsWith(`${prefix}-`)).toBe(true);
    });
  });
});
