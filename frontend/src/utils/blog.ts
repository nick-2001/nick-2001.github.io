import type { BlogPost } from '../types/blogs';

export const plainText = (html: string) => html.replace(/<[^>]*>/g, ' ').replace(/&(?:nbsp|amp|lt|gt|quot|#\d+);/g, ' ').replace(/\s+/g, ' ').trim();
export const readingMinutes = (html: string) => {
  const text = plainText(html);
  const chinese = (text.match(/[\u3400-\u9fff]/g) || []).length;
  const words = (text.replace(/[\u3400-\u9fff]/g, ' ').match(/[\p{L}\p{N}]+/gu) || []).length;
  return Math.max(1, Math.ceil(chinese / 400 + words / 200));
};
export const newestFirst = (posts: BlogPost[]) => [...posts].sort((a, b) => b.date.localeCompare(a.date));
export const matchesQuery = (post: BlogPost, query: string) => {
  const text = `${post.title} ${post.summary} ${plainText(post.content)} ${(post.tags || []).join(' ')}`.toLocaleLowerCase();
  return query.trim().toLocaleLowerCase().split(/\s+/).every(term => text.includes(term));
};
export const prepareArticle = (content: string) => {
  const document = new DOMParser().parseFromString(content, 'text/html');
  const headings = Array.from(document.querySelectorAll('h2, h3')).map((heading, index) => {
    heading.id = `article-section-${index + 1}`;
    return { id: heading.id, text: heading.textContent || '', level: Number(heading.tagName[1]) };
  });
  // Current content is authored in repository JSON, not submitted by visitors.
  return { html: document.body.innerHTML, headings };
};
