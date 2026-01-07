import { describe, it, expect } from 'vitest';
import { extractMentions, parseMentions } from './mentions';

describe('mentions utility', () => {
  describe('extractMentions', () => {
    it('should extract single mention from text', () => {
      const text = 'Hello @john how are you?';
      const mentions = extractMentions(text);
      expect(mentions).toEqual(['john']);
    });

    it('should extract multiple mentions from text', () => {
      const text = 'Hey @john and @jane, meet @bob!';
      const mentions = extractMentions(text);
      expect(mentions).toEqual(['john', 'jane', 'bob']);
    });

    it('should return empty array when no mentions', () => {
      const text = 'Hello world!';
      const mentions = extractMentions(text);
      expect(mentions).toEqual([]);
    });

    it('should handle mentions with underscores and numbers', () => {
      const text = '@user_123 and @test99';
      const mentions = extractMentions(text);
      expect(mentions).toEqual(['user_123', 'test99']);
    });

    it('should handle consecutive mentions', () => {
      const text = '@john@jane@bob';
      const mentions = extractMentions(text);
      expect(mentions).toEqual(['john', 'jane', 'bob']);
    });
  });

  describe('parseMentions', () => {
    it('should parse text with single mention', () => {
      const text = 'Hello @john!';
      const parts = parseMentions(text);
      expect(parts).toEqual([
        { type: 'text', content: 'Hello ' },
        { type: 'mention', content: '@john', username: 'john' },
        { type: 'text', content: '!' },
      ]);
    });

    it('should parse text with multiple mentions', () => {
      const text = '@john meets @jane';
      const parts = parseMentions(text);
      expect(parts).toEqual([
        { type: 'mention', content: '@john', username: 'john' },
        { type: 'text', content: ' meets ' },
        { type: 'mention', content: '@jane', username: 'jane' },
      ]);
    });

    it('should handle text without mentions', () => {
      const text = 'Hello world!';
      const parts = parseMentions(text);
      expect(parts).toEqual([
        { type: 'text', content: 'Hello world!' },
      ]);
    });

    it('should handle empty text', () => {
      const text = '';
      const parts = parseMentions(text);
      expect(parts).toEqual([]);
    });

    it('should handle null text', () => {
      const parts = parseMentions(null);
      expect(parts).toEqual([]);
    });

    it('should handle text starting with mention', () => {
      const text = '@john hello';
      const parts = parseMentions(text);
      expect(parts).toEqual([
        { type: 'mention', content: '@john', username: 'john' },
        { type: 'text', content: ' hello' },
      ]);
    });

    it('should handle text ending with mention', () => {
      const text = 'Hello @john';
      const parts = parseMentions(text);
      expect(parts).toEqual([
        { type: 'text', content: 'Hello ' },
        { type: 'mention', content: '@john', username: 'john' },
      ]);
    });
  });
});
