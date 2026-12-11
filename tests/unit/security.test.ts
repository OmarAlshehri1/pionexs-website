import { describe, expect, it } from 'vitest';
import { contentSecurityPolicy } from '@/lib/security/headers';
import { organizationStructuredData, serializeStructuredData } from '@/lib/seo/structured-data';
import { safeExternalUrl } from '@/lib/external-url';

describe('security boundaries', () => {
  it('never broadens script execution and rejects malformed nonce injection', () => {
    const nonce = '12345678901234567890123456789012';
    const policy = contentSecurityPolicy(nonce);
    expect(policy).toContain(`'nonce-${nonce}'`);
    expect(policy).not.toMatch(/unsafe-inline|unsafe-eval|https:/);
    expect(policy).toContain("frame-ancestors 'none'");
    expect(() => contentSecurityPolicy("x'; script-src *")).toThrow();
  });
  it('escapes script termination in structured data without changing its decoded value', () => {
    const input = { name: '</script><script>alert(1)</script>\u2028\u2029' };
    const encoded = serializeStructuredData(input);
    expect(encoded).not.toContain('<');
    expect(JSON.parse(encoded)).toEqual(input);
    expect(() => serializeStructuredData(undefined)).toThrow();
  });
  it('does not invent review, registration, hours or location schema', () => {
    const data = organizationStructuredData();
    expect(data.name).toBe('رواد القانون والصحة');
    expect(data).not.toHaveProperty('aggregateRating');
    expect(data).not.toHaveProperty('address');
    expect(data).not.toHaveProperty('openingHours');
  });
  it('rejects executable, insecure and credential-bearing external destinations', () => {
    for (const url of [
      'javascript:alert(1)',
      'data:text/html,x',
      'http://example.com',
      'https://user@example.com',
    ]) {
      expect(() => safeExternalUrl(url)).toThrow();
    }
    expect(safeExternalUrl('https://pionexs.com')).toBe('https://pionexs.com/');
  });
});
