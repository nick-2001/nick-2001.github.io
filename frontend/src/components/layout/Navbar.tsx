import { NavLink } from 'react-router-dom';
import { DarkModeToggle } from '../ui/DarkModeToggle';
import { LanguageToggle } from '../ui/LanguageToggle';
import { useTranslation } from '../../i18n/useTranslation';

export const Navbar = () => {
  const { t } = useTranslation();

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `px-1 py-0.5 text-sm font-medium border-b-2 transition-colors ${
      isActive
        ? 'border-blue-500 text-blue-600 dark:text-blue-400'
        : 'border-transparent text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100'
    }`;

  return (
    <header className="sticky top-0 z-50 bg-white/90 dark:bg-gray-900/90 backdrop-blur border-b border-gray-200 dark:border-gray-800">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-3 sm:py-0 sm:min-h-14 flex flex-wrap items-center justify-between gap-y-3">
        <NavLink to="/" end className="flex items-center gap-2 text-base font-semibold text-gray-900 dark:text-gray-100 tracking-tight">
          <img 
            src={`${import.meta.env.BASE_URL}blackhole.png`} 
            alt="Logo" 
            className="w-6 h-6 object-contain dark:invert mix-blend-multiply dark:mix-blend-screen"
          />
          {t('nav.name')}
        </NavLink>
        <nav aria-label={t('nav.navigation')} className="order-3 sm:order-none w-full sm:w-auto flex items-center justify-between sm:justify-start gap-3 sm:gap-5">
          <NavLink to="/" end className={navLinkClass}>{t('nav.about')}</NavLink>
          <NavLink to="/mentor/" className={navLinkClass}>Mentor</NavLink>
          <NavLink to="/publications/" className={navLinkClass}>{t('nav.publications')}</NavLink>
          <NavLink to="/blog/" className={navLinkClass}>{t('nav.blog')}</NavLink>
          <NavLink to="/travels/" className={navLinkClass}>{t('nav.travels')}</NavLink>
        </nav>
        <div className="flex items-center gap-1">
          <DarkModeToggle />
          <LanguageToggle />
        </div>
      </div>
    </header>
  );
};
