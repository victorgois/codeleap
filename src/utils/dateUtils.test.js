import { describe, it, expect } from 'vitest';
import { formatDate } from './dateUtils';

describe('dateUtils', () => {
  describe('formatDate', () => {
    it('should format recent date with "ago" suffix', () => {
      const now = new Date();
      const result = formatDate(now.toISOString());
      expect(result).toContain('ago');
    });

    it('should handle date from a few seconds ago', () => {
      const date = new Date(Date.now() - 5000); // 5 seconds ago
      const result = formatDate(date.toISOString());
      expect(result).toMatch(/less than a minute ago|few seconds ago/);
    });

    it('should handle date from a few minutes ago', () => {
      const date = new Date(Date.now() - 5 * 60 * 1000); // 5 minutes ago
      const result = formatDate(date.toISOString());
      expect(result).toContain('5 minutes ago');
    });

    it('should handle date from a few hours ago', () => {
      const date = new Date(Date.now() - 2 * 60 * 60 * 1000); // 2 hours ago
      const result = formatDate(date.toISOString());
      expect(result).toContain('2 hours ago');
    });

    it('should handle invalid date string', () => {
      const result = formatDate('invalid-date');
      expect(result).toBe('Unknown date');
    });

    it('should handle empty string', () => {
      const result = formatDate('');
      expect(result).toBe('Unknown date');
    });

    it('should handle null value', () => {
      const result = formatDate(null);
      expect(result).toBe('Unknown date');
    });
  });
});
