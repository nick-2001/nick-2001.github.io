import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import pages from './pages.json';
import blogsZh from '../../../backend/app/data/blogs_zh.json';
import blogsEn from '../../../backend/app/data/blogs_en.json';
import { useLanguage } from '../i18n/LanguageContext';

const site = 'https://nick-2001.github.io';

export const Seo = () => {
  const { pathname } = useLocation();
  const { language } = useLanguage();

  useEffect(() => {
    const path = pathname === '/' || /^\/about\/?$/.test(pathname)
      ? '/' : `${pathname.replace(/\/$/, '')}/`;
    const post = (language === 'en' ? blogsEn : blogsZh).items
      .find(item => path === `/blog/${item.id}/`);
    const page = pages.find(item => item.path === path);
    const title = post ? `${post.title}｜倪城 Cheng Ni` : page?.title ?? '页面不存在｜倪城 Cheng Ni';
    const description = post?.summary ?? page?.description ?? '该页面不存在，请返回倪城的个人主页。';
    const url = `${site}${path}`;
    document.title = title;
    document.documentElement.lang = language === 'en' ? 'en' : 'zh-CN';

    const meta = (key: string, content: string, property = false) => {
      const attribute = property ? 'property' : 'name';
      let element = document.head.querySelector<HTMLMetaElement>(`meta[${attribute}="${key}"]`);
      if (!element) {
        element = document.createElement('meta');
        element.setAttribute(attribute, key);
        document.head.appendChild(element);
      }
      element.content = content;
    };
    meta('description', description);
    meta('keywords', '倪城,Cheng Ni,Ni Cheng,个人主页,MindSparks AI,上智涌现,东南大学,AI for Chip,LLM,硬件验证,ZK-Tracer');
    meta('robots', page || post ? 'index, follow' : 'noindex, follow');
    for (const [key, value] of Object.entries({ title, description, url, type: post ? 'article' : path === '/' ? 'profile' : 'website', image: `${site}/profile.jpg?v=dc26ea3e` })) {
      meta(`og:${key}`, value, true);
    }
    meta('twitter:title', title);
    meta('twitter:description', description);
    meta('twitter:image', `${site}/profile.jpg?v=dc26ea3e`);
    let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = url;

    const person = {
      '@type': 'Person', '@id': `${site}/#person`, name: '倪城',
      alternateName: ['Cheng Ni', 'Ni Cheng'], url: `${site}/`,
      image: `${site}/profile.jpg?v=dc26ea3e`, sameAs: ['https://github.com/nick-2001'],
      jobTitle: 'Founder & CEO',
      affiliation: [{ '@type': 'Organization', name: 'MindSparks AI' }, { '@type': 'CollegeOrUniversity', name: 'Southeast University' }],
      knowsAbout: ['AI for Chip', 'LLM', 'Hardware verification', 'EDA', 'Zero-Knowledge VM'],
    };
    const data = {
      '@context': 'https://schema.org',
      '@graph': [person, {
        '@type': 'WebSite', '@id': `${site}/#website`, url: `${site}/`,
        name: '倪城 Cheng Ni · 个人主页', publisher: { '@id': person['@id'] },
      }, {
        '@type': post ? 'BlogPosting' : page?.type ?? 'WebPage',
        '@id': url, url, name: title, description,
        isPartOf: { '@id': `${site}/#website` },
        ...(path === '/' ? { mainEntity: { '@id': person['@id'] } } : {}),
        ...(post ? { headline: post.title, datePublished: post.date, author: { '@id': person['@id'] } } : {}),
      }],
    };
    const schema = document.getElementById('seo-structured-data');
    if (schema) schema.textContent = JSON.stringify(data).replace(/</g, '\\u003c');
  }, [pathname, language]);

  return null;
};
