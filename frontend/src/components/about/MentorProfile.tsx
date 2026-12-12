import { ExternalLink } from 'lucide-react';
import mentor from '../../../../backend/app/data/mentor.json';
import { useLanguage } from '../../i18n/LanguageContext';

export const MentorProfile = () => {
  const { language } = useLanguage();
  const content = mentor[language];

  return (
    <section aria-label={language === 'en' ? 'About my mentor' : '导师介绍'} className="rounded-2xl border border-gray-200 dark:border-gray-800 bg-gray-50/60 dark:bg-gray-800/30 p-6 sm:p-8">
      <div className="flex flex-col sm:flex-row gap-6 sm:gap-8 items-start">
        <img
          src={`${import.meta.env.BASE_URL}${mentor.image}`}
          alt={content.name}
          width={144}
          height={180}
          className="w-32 sm:w-36 aspect-[4/5] object-cover rounded-xl border border-gray-200 dark:border-gray-700 flex-shrink-0"
        />
        <div className="flex-1 min-w-0">
          <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 mb-2">
            <h2 className="text-2xl font-semibold text-gray-950 dark:text-gray-50">{content.name}</h2>
            <span className="text-base text-gray-500 dark:text-gray-400">{content.alternateName}</span>
          </div>
          <p className="text-sm font-medium text-blue-600 dark:text-blue-400">{content.role}</p>
          <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">{content.affiliation}</p>
          <div className="mt-5 space-y-3 text-sm sm:text-base leading-7 text-gray-700 dark:text-gray-300">
            <p>{content.intro}</p>
            <p>{content.background}</p>
          </div>
          <ul aria-label={language === 'en' ? 'Research interests' : '研究方向'} className="mt-5 flex flex-wrap gap-2">
            {content.topics.map(topic => (
              <li key={topic} className="rounded-full border border-gray-200 dark:border-gray-700 px-3 py-1 text-xs text-gray-600 dark:text-gray-400">{topic}</li>
            ))}
          </ul>
          <a href={mentor.homepage} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-blue-600 dark:text-blue-400 hover:underline underline-offset-4">
            {content.linkLabel}<ExternalLink aria-hidden="true" className="w-3.5 h-3.5" />
          </a>
          <p className="mt-2 text-xs text-gray-400 dark:text-gray-500">{content.sourceLabel}</p>
        </div>
      </div>
    </section>
  );
};
