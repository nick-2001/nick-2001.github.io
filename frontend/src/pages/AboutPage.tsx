import { Link } from 'react-router-dom';
import { useEffect } from 'react';
import { Eye, Mail, FlaskConical, Target } from 'lucide-react';
import { useProfile } from '../hooks/useProfile';
import { useResearch } from '../hooks/useResearch';
import { useSocialLinks } from '../hooks/useSocialLinks';
import { useNews } from '../hooks/useNews';
import { useTranslation } from '../i18n/useTranslation';
import { profileImageUrl } from '../api/client';

// GitHub Octocat — official mark
const GithubIcon = () => (
  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0 1 12 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/>
  </svg>
);

// LinkedIn — official mark
const LinkedinIcon = () => (
  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
  </svg>
);

// Google Scholar — graduation cap
const ScholarIcon = () => (
  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 3L1 9l11 6 9-4.91V17h2V9L12 3zM5 13.18v4L12 21l7-3.82v-4L12 17l-7-3.82z"/>
  </svg>
);

// RedNote / 小红书 — compact app mark
const RedNoteIcon = () => (
  <svg className="w-4 h-4" viewBox="0 0 24 24" role="img" aria-label="RedNote">
    <rect width="24" height="24" rx="6" fill="#ff2442" />
    <text
      x="12"
      y="15.5"
      textAnchor="middle"
      fontSize="11"
      fontWeight="800"
      fontFamily="system-ui, -apple-system, BlinkMacSystemFont, 'PingFang SC', 'Microsoft YaHei', sans-serif"
      fill="white"
    >
      书
    </text>
    <circle cx="18" cy="6" r="1.4" fill="white" opacity="0.9" />
  </svg>
);

// Southeast University — simplified academic building
const SEUIcon = () => (
  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 2L2 7v1h1v11H2v2h20v-2h-1V8h1V7L12 2zm0 2.3L19 8H5l7-3.7zM5 9h2v9H5V9zm4 0h2v9H9V9zm4 0h2v9h-2V9zm4 0h2v9h-2V9z"/>
  </svg>
);

const iconMap: Record<string, React.ReactNode> = {
  github: <GithubIcon />,
  mail: <Mail className="w-4 h-4" />,
  linkedin: <LinkedinIcon />,
  scholar: <ScholarIcon />,
  rednote: <RedNoteIcon />,
};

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

  return (
    <div className="mt-4 rounded-xl border border-slate-200 dark:border-slate-800 p-5 bg-white dark:bg-slate-900/50">
      <h2 className="section-eyebrow mb-5">
        {t('about.visits')}
      </h2>
      <div>
        <div>
          <div className="flex items-center gap-1.5 text-xs text-gray-500 dark:text-gray-400 mb-1">
            <Eye className="w-3.5 h-3.5" />
            {t('about.pageViews')}
          </div>
          <div id="busuanzi_value_page_pv" className="text-lg font-semibold text-gray-900 dark:text-gray-100">--</div>
        </div>
      </div>
    </div>
  );
};


export const AboutPage = () => {
  const { profile, loading: pLoading } = useProfile();
  const { research, loading: rLoading } = useResearch();
  const { socialLinks, loading: sLoading } = useSocialLinks();
  const { news, loading: nLoading } = useNews();
  const { t, language } = useTranslation();

  if (pLoading || rLoading || nLoading || sLoading) {
    return (
      <div className="flex justify-center items-center h-64 text-gray-400">
        {t('common.loading')}
      </div>
    );
  }

  return (
    <main data-page-ready="true" className="page-shell home-page">
      <section className="signal-hero" aria-label={t('about.bio')}>
        <div className="signal-topline"><span><i /> RESEARCHER / BUILDER</span><span>AI × HARDWARE</span></div>
        <div className="signal-grid">
          <div className="signal-copy">
            <p className="signal-index">01 — {language === 'en' ? 'HELLO, WORLD.' : '你好，世界。'}</p>
            <h1>{language === 'en' ? 'Cheng Ni' : '倪城'}<span>{language === 'en' ? '倪城' : 'CHENG NI'}</span></h1>
            <p className="signal-statement">{language === 'en' ? <>Intelligence,<br /><em>meet silicon.</em></> : <>探索智能，<br /><em>创造可能。</em></>}</p>
            <p className="signal-summary">{language === 'en'
              ? 'Building at the intersection of AI and chip design. Founder at MindSparks AI. Researcher at Southeast University.'
              : '在 AI 与芯片设计的交汇处，做研究，也做产品。MindSparks AI 创始人，东南大学硕博连读在读生。'}</p>
            <div className="signal-actions">
              <Link to="/publications/">{language === 'en' ? 'Explore my research' : '探索我的研究'} <span aria-hidden="true">↗</span></Link>
              <a href={`mailto:${profile?.email}`}>{language === 'en' ? 'Let’s connect' : '与我交流'} <span aria-hidden="true">↗</span></a>
            </div>
          </div>
          <figure className="signal-portrait">
            <div className="signal-image-frame">
              <img src={profileImageUrl} alt={profile?.name} width={1129} height={753} loading="eager" decoding="async" fetchPriority="high" />
              <span className="signal-image-label">CHENG NI / IN THE MAKING</span>
            </div>
            <figcaption><span>FOUNDER & RESEARCHER</span><span>MINDSPARKS AI</span></figcaption>
          </figure>
        </div>
        <div className="signal-footer"><span>LLM × VERIFICATION</span><span>GENERATIVE IP</span><span>AGILE HARDWARE</span></div>
      </section>

      <section className="home-intro" aria-label={t('about.bio')}>
        <div><p className="section-eyebrow">02 / {language === 'en' ? 'THE PERSON' : '关于我'}</p>
          <h2>{language === 'en' ? <>Ideas into<br />practice.</> : <>从想法出发，<br />在实践中推进。</>}</h2>
        </div>
        <div>
          <div className="prose-copy" dangerouslySetInnerHTML={{ __html: profile?.bio || '' }} />
          {socialLinks && <div className="home-social">{socialLinks.links.map(link => (
            <a key={link.name} href={link.url} target="_blank" rel="noopener noreferrer">
              {iconMap[link.icon]}{language === 'en' && link.name_en ? link.name_en : link.name}<span aria-hidden="true">↗</span>
            </a>
          ))}</div>}
        </div>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_18rem] gap-8 lg:gap-12 border-t border-slate-200 dark:border-slate-800 pt-10">
        {/* Left: Research + News */}
        <div className="min-w-0 space-y-10">
          {research && (
            <section>
              <h2 className="section-eyebrow mb-5">
                03 / {t('about.research')}
              </h2>
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="flex gap-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/50 p-5">
                  <FlaskConical className="w-4 h-4 mt-0.5 text-blue-500 flex-shrink-0" />
                  <div>
                    <p className="text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">{t('about.interests')}</p>
                    <p className="text-sm leading-7 text-slate-600 dark:text-slate-300">{research.interests}</p>
                  </div>
                </div>
                <div className="flex gap-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/50 p-5">
                  <Target className="w-4 h-4 mt-0.5 text-blue-500 flex-shrink-0" />
                  <div>
                    <p className="text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">{t('about.currentFocus')}</p>
                    <div className="text-sm leading-7 text-slate-600 dark:text-slate-300" dangerouslySetInnerHTML={{ __html: research.current_focus }} />
                  </div>
                </div>
              </div>
            </section>
          )}

          {/* News / Updates */}
          {news && news.items.length > 0 && (
            <section>
              <h2 className="section-eyebrow mb-6">
                04 / {t('about.news')}
              </h2>
              <div className="relative">
                <div className="space-y-6">
                  {news.items.map(item => (
                    <div key={item.id} className="flex gap-3 sm:gap-5 items-start">
                      <div className="w-16 flex-shrink-0 text-right">
                        <span className="text-xs text-gray-400 dark:text-gray-500">{item.date}</span>
                      </div>
                      <div className="relative flex-shrink-0 mt-1.5">
                        <div className="w-2.5 h-2.5 rounded-full bg-blue-500 ring-4 ring-white dark:ring-gray-900 z-10 relative" />
                      </div>
                      <div className="flex-1 min-w-0 pb-1">
                        <div
                          className="text-sm leading-7 text-slate-600 dark:text-slate-300 leading-relaxed"
                          dangerouslySetInnerHTML={{ __html: item.content }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          )}
        </div>

        {/* Right: Contact card */}
        <div>
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 p-5 space-y-4 bg-white dark:bg-slate-900/50">
            <h2 className="section-eyebrow">
              {t('about.contact')}
            </h2>
            {profile?.email && (
              <a
                href={`mailto:${profile.email}`}
                className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
              >
                <Mail className="w-4 h-4" />
                {profile.email}
              </a>
            )}
            {profile?.institution?.url && (
              <a
                href={profile.institution.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
              >
                <SEUIcon />
                {profile.institution.name}
              </a>
            )}
          </div>
          <VisitCounter />
        </div>
      </div>
    </main>
  );
};
