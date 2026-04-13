/**
 * Extract plain text from Strapi Rich Text (Blocks) JSON
 */
function extractTextFromBlocks(blocks: unknown[]): string {
  if (!Array.isArray(blocks)) return '';

  return blocks
    .map((block: any) => {
      if (block.type === 'paragraph' || block.type === 'heading' || block.type === 'quote') {
        return block.children?.map((child: any) => child.text || '').join('') || '';
      }
      if (block.type === 'list') {
        return block.children
          ?.map((item: any) =>
            item.children?.map((child: any) =>
              child.children?.map((c: any) => c.text || '').join('')
            ).join('')
          ).join('') || '';
      }
      if (block.type === 'code') {
        return block.children?.map((child: any) => child.text || '').join('') || '';
      }
      return '';
    })
    .join(' ');
}

/**
 * Calculate reading time in minutes
 * Uses 200 wpm average (suitable for Thai/English mixed content)
 */
export function calculateReadingTime(blocks: unknown[]): number {
  const text = extractTextFromBlocks(blocks);
  const wordCount = text.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(wordCount / 200));
}
