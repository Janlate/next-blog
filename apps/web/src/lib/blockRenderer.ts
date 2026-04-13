import { createHighlighter, type Highlighter } from 'shiki';

let highlighter: Highlighter | null = null;

async function getShikiHighlighter(): Promise<Highlighter> {
  if (!highlighter) {
    highlighter = await createHighlighter({
      themes: ['github-light', 'github-dark'],
      langs: ['typescript', 'javascript', 'html', 'css', 'json', 'bash', 'python', 'go', 'rust', 'sql', 'yaml', 'markdown', 'text'],
    });
  }
  return highlighter;
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function escapeAttr(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function sanitizeUrl(url: string): string {
  const trimmed = (url || '').trim();
  // Only allow http, https, mailto, tel protocols
  if (/^(https?|mailto|tel):/i.test(trimmed) || trimmed.startsWith('/') || trimmed.startsWith('#')) {
    return escapeAttr(trimmed);
  }
  // Block javascript:, data:, vbscript: etc.
  return '';
}

function renderChildren(children: any[]): string {
  if (!children) return '';
  return children
    .map((child) => {
      if (child.type === 'link') {
        const safeUrl = sanitizeUrl(child.url);
        if (!safeUrl) return renderChildren(child.children); // Strip dangerous links
        return `<a href="${safeUrl}" target="_blank" rel="noopener noreferrer">${renderChildren(child.children)}</a>`;
      }

      let text: string = child.text ?? '';
      text = escapeHtml(text);

      if (child.bold) text = `<strong>${text}</strong>`;
      if (child.italic) text = `<em>${text}</em>`;
      if (child.underline) text = `<u>${text}</u>`;
      if (child.strikethrough) text = `<s>${text}</s>`;
      if (child.code) text = `<code>${text}</code>`;

      return text;
    })
    .join('');
}

function getCodeText(children: any[]): string {
  if (!children) return '';
  return children.map((child) => child.text ?? '').join('');
}

async function renderCodeBlock(block: any): Promise<string> {
  const code = getCodeText(block.children);
  const rawLang = block.language || 'text';
  // Sanitize language — allow only alphanumeric, +, #, -
  const lang = rawLang.replace(/[^a-zA-Z0-9+#\-]/g, '') || 'text';
  const safeLang = escapeHtml(lang);

  try {
    const hl = await getShikiHighlighter();
    const html = hl.codeToHtml(code, {
      lang,
      themes: {
        light: 'github-light',
        dark: 'github-dark',
      },
    });

    return `<div class="code-block-wrapper not-prose">
      <div class="code-block-header">
        <span class="code-block-lang">${safeLang}</span>
        <button class="code-copy-btn" aria-label="คัดลอกโค้ด">
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>
          <span>คัดลอก</span>
        </button>
      </div>
      ${html}
    </div>`;
  } catch {
    return `<div class="code-block-wrapper not-prose">
      <div class="code-block-header">
        <span class="code-block-lang">${safeLang}</span>
        <button class="code-copy-btn" aria-label="คัดลอกโค้ด">
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>
          <span>คัดลอก</span>
        </button>
      </div>
      <pre><code>${escapeHtml(code)}</code></pre>
    </div>`;
  }
}

export async function renderBlocks(blocks: any[]): Promise<string> {
  if (!Array.isArray(blocks)) return '';

  const rendered = await Promise.all(
    blocks.map(async (block) => {
      switch (block.type) {
        case 'paragraph':
          return `<p>${renderChildren(block.children)}</p>`;

        case 'heading': {
          const level = Math.min(Math.max(Number(block.level) || 2, 1), 6);
          const headingText = block.children?.map((c: any) => c.text || '').join('') || '';
          const slug = headingText.toLowerCase().replace(/[^a-zA-Z0-9\u0E00-\u0E7F]+/g, '-').replace(/^-|-$/g, '');
          return `<h${level} id="${slug}">${renderChildren(block.children)}</h${level}>`;
        }

        case 'list': {
          const tag = block.format === 'ordered' ? 'ol' : 'ul';
          return `<${tag}>${block.children
            .map(
              (item: any) => `<li>${renderChildren(item.children)}</li>`
            )
            .join('')}</${tag}>`;
        }

        case 'quote':
          return `<blockquote>${renderChildren(block.children)}</blockquote>`;

        case 'code':
          return await renderCodeBlock(block);

        case 'image': {
          const src = sanitizeUrl(block.image?.url || '');
          const alt = escapeAttr(block.image?.alternativeText || '');
          const w = Number(block.image?.width) || 0;
          const h = Number(block.image?.height) || 0;
          const widthAttr = w ? ` width="${w}"` : '';
          const heightAttr = h ? ` height="${h}"` : '';
          if (!src) return '';
          return `<img src="${src}" alt="${alt}"${widthAttr}${heightAttr} loading="lazy" />`;
        }

        default:
          return '';
      }
    })
  );

  return rendered.join('');
}
