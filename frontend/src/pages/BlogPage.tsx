import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from '../i18n/useTranslation';
import { useBlogs } from '../hooks/useBlogs';
import { matchesQuery, newestFirst, readingMinutes } from '../utils/blog';

export const BlogPage = () => {
  const { language, t } = useTranslation();
  const { blogs, loading, error } = useBlogs();
  const [query, setQuery] = useState('');
  const [selectedTag, setSelectedTag] = useState('');
  const en = language === 'en';
  const posts = newestFirst(blogs?.items || []);
  const tags = [...new Set(posts.flatMap(post => post.tags || []))];
  // A tag selected in the other language should not hide every article.
  const activeTag = tags.includes(selectedTag) ? selectedTag : '';
  const filtered = posts.filter(post => matchesQuery(post, query) && (!activeTag || post.tags?.includes(activeTag)));
  const years = [...new Set(filtered.map(post => post.date.slice(0, 4)))];

  return (
    <main data-page-ready={!loading} className="blog-shell">
      <header className="blog-heading">
        <h1>{t('blog.title')}</h1>
        <p>{en ? 'Notes on AI, chip design, and building a company.' : '记录 AI、芯片设计与创业中的学习和思考。'}</p>
      </header>
      <div className="blog-search">
        <label htmlFor="blog-search">{en ? 'Search articles' : '搜索文章'}</label>
        <input id="blog-search" type="search" value={query} onChange={event => setQuery(event.target.value)}
          placeholder={en ? 'Title, topic, or keyword…' : '标题、主题或关键词…'} />
      </div>
      {tags.length > 1 && <div className="blog-filters" aria-label={en ? 'Filter by topic' : '按主题筛选'}>
        <button type="button" aria-pressed={!activeTag} onClick={() => setSelectedTag('')}>{en ? 'All' : '全部'}</button>
        {tags.map(tag => <button key={tag} type="button" aria-pressed={activeTag === tag} onClick={() => setSelectedTag(tag)}>{tag}</button>)}
      </div>}
      {loading ? <p role="status">{t('common.loading')}</p> : error ? <p role="alert">{t('common.error')}</p> : <>
        <p className="blog-count" role="status">{en ? `${filtered.length} ${filtered.length === 1 ? 'article' : 'articles'}` : `${filtered.length} 篇文章`}</p>
        {years.map(year => <section key={year} className="blog-year" aria-labelledby={`year-${year}`}>
          <h2 id={`year-${year}`}>{year}</h2>
          <div>{filtered.filter(post => post.date.startsWith(year)).map(post => <article key={post.id} className="blog-list-item">
            <div className="blog-meta"><time dateTime={post.date}>{post.date}</time><span>{en ? `${readingMinutes(post.content)} min read` : `约 ${readingMinutes(post.content)} 分钟`}</span></div>
            <h3><Link to={`/blog/${encodeURIComponent(post.id)}/`}>{post.title}</Link></h3>
            {post.summary && <p>{post.summary}</p>}
            {!!post.tags?.length && <div className="blog-tags">{post.tags.join(' · ')}</div>}
          </article>)}</div>
        </section>)}
        {!filtered.length && <div className="blog-empty">
          <p>{posts.length ? (en ? 'No matching articles.' : '没有找到匹配的文章。') : (en ? 'No articles yet.' : '还没有发布文章。')}</p>
          {!!posts.length && <button type="button" onClick={() => { setQuery(''); setSelectedTag(''); }}>{en ? 'Show all articles' : '查看全部文章'}</button>}
        </div>}
      </>}
    </main>
  );
};
