import { useMemo, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useTranslation } from '../i18n/useTranslation';
import { useBlogs } from '../hooks/useBlogs';
import { newestFirst, prepareArticle, readingMinutes } from '../utils/blog';

export const BlogPostPage = () => {
  const { id } = useParams<{ id: string }>();
  const { language, t } = useTranslation();
  const { blogs, loading, error } = useBlogs();
  const posts = newestFirst(blogs?.items || []);
  const index = posts.findIndex(post => post.id === id);
  const post = posts[index];
  const article = useMemo(() => prepareArticle(post?.content || ''), [post?.content]);
  const en = language === 'en';
  useEffect(() => { if (!window.location.hash) window.scrollTo(0, 0); }, [id]);

  if (loading) return <div className="blog-shell" role="status">{t('common.loading')}</div>;
  if (!post || error) return <main data-page-ready="true" className="blog-shell">
    <h1>{en ? 'Article not found' : '文章不存在'}</h1>
    <Link to="/blog/">{en ? '← All articles' : '← 全部文章'}</Link>
  </main>;

  return (
    <main data-page-ready="true" className="blog-shell blog-reader">
      <Link className="blog-back" to="/blog/">{en ? '← All articles' : '← 全部文章'}</Link>
      <article>
        <header className="article-heading">
          <h1>{post.title}</h1>
          <div className="blog-meta"><span>{en ? 'Cheng Ni' : '倪城'}</span><time dateTime={post.date}>{post.date}</time><span>{en ? `${readingMinutes(post.content)} min read` : `约 ${readingMinutes(post.content)} 分钟`}</span></div>
          {!!post.tags?.length && <p className="blog-tags">{post.tags.join(' · ')}</p>}
        </header>
        {article.headings.length > 1 && <details className="article-toc" open>
          <summary>{en ? 'On this page' : '文章目录'}</summary>
          <nav aria-label={en ? 'Table of contents' : '文章目录'}><ol>{article.headings.map(heading => (
            <li key={heading.id} className={heading.level === 3 ? 'toc-nested' : ''}><a href={`#${heading.id}`}>{heading.text}</a></li>
          ))}</ol></nav>
        </details>}
        <div className="article-content" dangerouslySetInnerHTML={{ __html: article.html }} />
      </article>
      <nav className="article-pagination" aria-label={en ? 'More articles' : '更多文章'}>
        {posts[index + 1] && <Link to={`/blog/${encodeURIComponent(posts[index + 1].id)}/`}><span>{en ? '← Older article' : '← 较早文章'}</span>{posts[index + 1].title}</Link>}
        {posts[index - 1] && <Link to={`/blog/${encodeURIComponent(posts[index - 1].id)}/`}><span>{en ? 'Newer article →' : '较新文章 →'}</span>{posts[index - 1].title}</Link>}
      </nav>
      <footer className="article-footer"><Link to="/blog/">{en ? 'Back to all articles' : '返回全部文章'}</Link><a href="mailto:chengni2001@gmail.com">{en ? 'Discuss by email' : '邮件交流'}</a></footer>
    </main>
  );
};
