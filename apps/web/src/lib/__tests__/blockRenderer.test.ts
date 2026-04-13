import { describe, it, expect } from 'vitest';
import { renderBlocks } from '../blockRenderer';

describe('renderBlocks', () => {
  it('renders paragraph block', () => {
    const blocks = [{ type: 'paragraph', children: [{ text: 'Hello world' }] }];
    expect(renderBlocks(blocks)).toBe('<p>Hello world</p>');
  });

  it('renders heading level 2', () => {
    const blocks = [{ type: 'heading', level: 2, children: [{ text: 'Title' }] }];
    expect(renderBlocks(blocks)).toBe('<h2>Title</h2>');
  });

  it('renders heading level 3', () => {
    const blocks = [{ type: 'heading', level: 3, children: [{ text: 'Subtitle' }] }];
    expect(renderBlocks(blocks)).toBe('<h3>Subtitle</h3>');
  });

  it('defaults heading to level 2 when not specified', () => {
    const blocks = [{ type: 'heading', children: [{ text: 'Title' }] }];
    expect(renderBlocks(blocks)).toBe('<h2>Title</h2>');
  });

  it('renders bold inline formatting', () => {
    const blocks = [{ type: 'paragraph', children: [{ text: 'bold', bold: true }] }];
    expect(renderBlocks(blocks)).toBe('<p><strong>bold</strong></p>');
  });

  it('renders italic inline formatting', () => {
    const blocks = [{ type: 'paragraph', children: [{ text: 'italic', italic: true }] }];
    expect(renderBlocks(blocks)).toBe('<p><em>italic</em></p>');
  });

  it('renders underline inline formatting', () => {
    const blocks = [{ type: 'paragraph', children: [{ text: 'underlined', underline: true }] }];
    expect(renderBlocks(blocks)).toBe('<p><u>underlined</u></p>');
  });

  it('renders link inline', () => {
    const blocks = [
      {
        type: 'paragraph',
        children: [
          {
            type: 'link',
            url: 'https://example.com',
            children: [{ text: 'click' }],
          },
        ],
      },
    ];
    expect(renderBlocks(blocks)).toBe(
      '<p><a href="https://example.com" target="_blank" rel="noopener noreferrer">click</a></p>'
    );
  });

  it('renders unordered list', () => {
    const blocks = [
      {
        type: 'list',
        format: 'unordered',
        children: [
          { children: [{ text: 'item 1' }] },
          { children: [{ text: 'item 2' }] },
        ],
      },
    ];
    expect(renderBlocks(blocks)).toBe('<ul><li>item 1</li><li>item 2</li></ul>');
  });

  it('renders ordered list', () => {
    const blocks = [
      {
        type: 'list',
        format: 'ordered',
        children: [
          { children: [{ text: 'first' }] },
          { children: [{ text: 'second' }] },
        ],
      },
    ];
    expect(renderBlocks(blocks)).toBe('<ol><li>first</li><li>second</li></ol>');
  });

  it('renders quote block', () => {
    const blocks = [{ type: 'quote', children: [{ text: 'wise words' }] }];
    expect(renderBlocks(blocks)).toBe('<blockquote>wise words</blockquote>');
  });

  it('renders code block', () => {
    const blocks = [{ type: 'code', children: [{ text: 'const x = 1;' }] }];
    expect(renderBlocks(blocks)).toBe('<pre><code>const x = 1;</code></pre>');
  });

  it('renders image block with attributes', () => {
    const blocks = [
      {
        type: 'image',
        image: {
          url: 'https://example.com/img.jpg',
          alternativeText: 'A photo',
          width: 800,
          height: 600,
        },
      },
    ];
    expect(renderBlocks(blocks)).toBe(
      '<img src="https://example.com/img.jpg" alt="A photo" width="800" height="600" loading="lazy" />'
    );
  });

  it('returns empty string for unknown block type', () => {
    const blocks = [{ type: 'unknown', children: [{ text: 'nope' }] }];
    expect(renderBlocks(blocks)).toBe('');
  });

  it('returns empty string for non-array input', () => {
    expect(renderBlocks(null as any)).toBe('');
    expect(renderBlocks(undefined as any)).toBe('');
  });

  it('renders mixed blocks correctly', () => {
    const blocks = [
      { type: 'heading', level: 2, children: [{ text: 'Title' }] },
      { type: 'paragraph', children: [{ text: 'Content' }] },
    ];
    expect(renderBlocks(blocks)).toBe('<h2>Title</h2><p>Content</p>');
  });

  it('escapes HTML entities in text', () => {
    const blocks = [{ type: 'paragraph', children: [{ text: '<script>alert("xss")</script>' }] }];
    expect(renderBlocks(blocks)).toBe('<p>&lt;script&gt;alert("xss")&lt;/script&gt;</p>');
  });
});
