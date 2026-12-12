import { MentorProfile } from '../components/about/MentorProfile';
import { useLanguage } from '../i18n/LanguageContext';

export const MentorPage = () => {
  const { language } = useLanguage();
  return (
    <main data-page-ready="true" className="page-shell">
      <header className="mb-8">
        <h1 className="text-3xl font-bold text-gray-950 dark:text-gray-50">{language === 'en' ? 'Mentor' : '导师'}</h1>
        <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
          {language === 'en' ? 'My academic mentor' : '我的学术导师'}
        </p>
      </header>
      <MentorProfile />
    </main>
  );
};
