import { describe, it, expect } from 'vitest';
import { calculateReadingTime } from '../readingTime';

describe('calculateReadingTime', () => {
  it('returns 1 for empty blocks array', () => {
    expect(calculateReadingTime([])).toBe(1);
  });

  it('returns 1 for ~200 words (1 minute)', () => {
    const words = Array(200).fill('word').join(' ');
    const blocks = [
      { type: 'paragraph', children: [{ text: words }] },
    ];
    expect(calculateReadingTime(blocks)).toBe(1);
  });

  it('returns 2 for ~400 words', () => {
    const words = Array(400).fill('word').join(' ');
    const blocks = [
      { type: 'paragraph', children: [{ text: words }] },
    ];
    expect(calculateReadingTime(blocks)).toBe(2);
  });

  it('counts words from mixed blocks (paragraph + heading + list)', () => {
    const blocks = [
      { type: 'paragraph', children: [{ text: Array(100).fill('word').join(' ') }] },
      { type: 'heading', children: [{ text: Array(100).fill('word').join(' ') }] },
      {
        type: 'list',
        children: [
          { children: [{ children: [{ text: Array(100).fill('word').join(' ') }] }] },
        ],
      },
    ];
    // 300 words / 200 wpm = 1.5 -> ceil = 2
    expect(calculateReadingTime(blocks)).toBe(2);
  });

  it('extracts text from nested list items', () => {
    const blocks = [
      {
        type: 'list',
        children: [
          { children: [{ children: [{ text: 'item one' }] }] },
          { children: [{ children: [{ text: 'item two' }] }] },
        ],
      },
    ];
    // 4 words / 200 = 0.02 -> ceil = 1, max(1,1) = 1
    expect(calculateReadingTime(blocks)).toBe(1);
  });

  it('counts words in code blocks', () => {
    const code = Array(250).fill('token').join(' ');
    const blocks = [
      { type: 'code', children: [{ text: code }] },
    ];
    // 250 / 200 = 1.25 -> ceil = 2
    expect(calculateReadingTime(blocks)).toBe(2);
  });

  it('returns 1 gracefully for non-array input', () => {
    expect(calculateReadingTime(null as any)).toBe(1);
    expect(calculateReadingTime(undefined as any)).toBe(1);
    expect(calculateReadingTime('string' as any)).toBe(1);
  });
});
