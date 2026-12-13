import { Link } from 'react-router-dom';
import { useEffect } from 'react';
import { useProfile } from '../hooks/useProfile';
import { useResearch } from '../hooks/useResearch';
import { useSocialLinks } from '../hooks/useSocialLinks';
import { useNews } from '../hooks/useNews';
import { usePublications } from '../hooks/usePublications';
import { useTranslation } from '../i18n/useTranslation';
import { profileImageUrl } from '../api/client';
import education from '../../../backend/app/data/education.json';

type BusuanziWindow = Window & {
  bszCaller?: {
    fetch: (url: string, callback: (data: unknown) => void) => void;
  };
  bszTag?: {
    texts: (data: unknown) => void;
    shows: () => void;
  };
};

const VisitCounter = () => {
  const { t } = useTranslation();

  useEffect(() => {
    const win = window as BusuanziWindow;

    if (win.bszCaller && win.bszTag) {
      win.bszCaller.fetch('//busuanzi.ibruce.info/busuanzi?jsonpCallback=BusuanziCallback', data => {
        win.bszTag?.texts(data);
        win.bszTag?.shows();
      });
      return;
    }

    if (document.getElementById('busuanzi-script')) {
      return;
    }

    const script = document.createElement('script');
    script.id = 'busuanzi-script';
    script.async = true;
    script.src = 'https://busuanzi.ibruce.info/busuanzi/2.3/busuanzi.pure.mini.js';
    document.body.appendChild(script);
  }, []);

  return <span>{t('about.pageViews')}: <span id="busuanzi_value_page_pv">--</span></span>;
};

export const AboutPage = () => {
  const { profile, loading: pLoading } = useProfile();
  const { research, loading: rLoading } = useResearch();
  const { socialLinks, loading: sLoading } = useSocialLinks();
  const { news, loading: nLoading } = useNews();
  const { data: publications, loading: publicationsLoading } = usePublications();
  const { t, language } = useTranslation();

  if (pLoading || rLoading || nLoading || sLoading || publicationsLoading) {
    return <div className="py-20 text-center text-gray-500">{t('common.loading')}</div>;
  }

  return (
    <main data-page-ready="true" className="academic-home">
      <section className="academic-intro" aria-label={t('about.bio')}>
        <h1>{language === 'en' ? 'Cheng Ni' : '倪城'} <span>{language === 'en' ? '倪城' : 'Cheng Ni'}</span></h1>
        <div className="academic-bio" dangerouslySetInnerHTML={{ __html: profile?.bio || '' }} />
        <nav aria-label={t('about.social')} className="academic-links">
          {socialLinks?.links.map(link => (
            <a key={link.name} href={link.url} target="_blank" rel="noopener noreferrer">
              {language === 'en' && link.name_en ? link.name_en : link.name}
            </a>
          ))}
        </nav>
        <img className="academic-portrait" src={profileImageUrl} alt={profile?.name}
          width={1129} height={753} loading="eager" decoding="async" fetchPriority="high" />
      </section>

      <section className="academic-section" aria-labelledby="education-title">
        <h2 id="education-title">{language === 'en' ? 'Education' : '教育经历'}</h2>
        <ol className="academic-education">
          {education.map(item => (
            <li key={item.start}>
              <span className="education-period">
                {item.start} — {item.end || (language === 'en' ? 'Present' : '至今')}
              </span>
              <div>
                <h3>{item[language].school}</h3>
                <p>{item[language].degree}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="academic-section" aria-labelledby="research-title">
        <h2 id="research-title">{language === 'en' ? 'Research' : '研究'}</h2>
        {research && <p>{research.interests}{language === 'en' ? '.' : '。'}</p>}
        <div className="academic-publications">
          {publications?.items.map(publication => (
            <article key={publication.id} className="academic-paper">
              {publication.thumbnail && <a href={publication.url} aria-label={publication.title_en} className="academic-paper-image">
                <img src={`${import.meta.env.BASE_URL}${publication.thumbnail.replace(/^\/+/, '')}`} alt="" loading="lazy" width={160} height={140} />
              </a>}
              <div>
                <h3><a href={publication.url}>{language === 'en' ? publication.title_en : publication.title}</a></h3>
                <p className="academic-authors">{publication.authors.split('Cheng Ni').map((part, index, parts) => (
                  <span key={index}>{part}{index < parts.length - 1 && <strong>Cheng Ni</strong>}</span>
                ))}</p>
                <p><em>{publication.venue}</em></p>
                <a href={publication.pdf_url || publication.url}>{language === 'en' ? 'paper' : '论文'}</a>
                <p className="academic-tags">{publication.tags.join(' · ')}</p>
              </div>
            </article>
          ))}
        </div>
        <Link className="academic-more" to="/publications/">{language === 'en' ? 'All publications →' : '全部研究成果 →'}</Link>
      </section>

      {news && news.items.length > 0 && <section className="academic-section" aria-labelledby="news-title">
        <h2 id="news-title">{t('about.news')}</h2>
        <div className="academic-news">{news.items.map(item => (
          <div key={item.id} className="academic-news-item">
            <span className="academic-date">{item.date}</span>
            <div dangerouslySetInnerHTML={{ __html: item.content }} />
          </div>
        ))}</div>
      </section>}

      <footer className="academic-footer">
        <span>{profile?.name_english} · <a href={profile?.institution?.url}>{profile?.institution?.name}</a></span>
        <VisitCounter />
      </footer>
    </main>
  );
};
