import { NavLink, useLocation } from 'react-router-dom';
import { Menu } from 'lucide-react';
import { DarkModeToggle } from '../ui/DarkModeToggle';
import { LanguageToggle } from '../ui/LanguageToggle';
import { useTranslation } from '../../i18n/useTranslation';

export const Navbar = () => {
  const { t } = useTranslation();
  const isHome = useLocation().pathname === '/';
  const links = [
    ['/', 'nav.about'], ['/mentor/', 'nav.mentor'], ['/publications/', 'nav.publications'],
    ['/blog/', 'nav.blog'], ['/travels/', 'nav.travels'],
  ];
  const navigation = () => links.map(([href, label]) => (
    <NavLink key={href} to={href} end={href === '/'}
      onClick={event => event.currentTarget.closest('details')?.removeAttribute('open')}
      className={({ isActive }) => `rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${isActive
        ? 'bg-blue-50 text-blue-700 dark:bg-blue-500/10 dark:text-blue-300'
        : 'text-slate-600 hover:bg-slate-100 hover:text-slate-950 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white'}`}>
      {t(label)}
    </NavLink>
  ));
  return (
    <header className={`${isHome ? 'academic-header' : ''} sticky top-0 z-50 border-b border-slate-200/70 bg-white/95 backdrop-blur-xl dark:border-slate-800 dark:bg-slate-950/95`}>
      <div className="site-width relative flex h-18 items-center justify-between gap-3">
        <NavLink to="/" end className="flex shrink-0 items-center gap-2.5 font-semibold tracking-tight text-slate-950 dark:text-white">
          <img src={`${import.meta.env.BASE_URL}blackhole.png`} alt="" width={28} height={28} className="h-7 w-7 object-contain dark:invert mix-blend-multiply dark:mix-blend-screen" />
          {t('nav.name')}
        </NavLink>
        <nav aria-label={t('nav.navigation')} className="hidden items-center gap-1 md:flex">{navigation()}</nav>
        <div className="flex items-center gap-1 text-slate-600 dark:text-slate-300">
          <DarkModeToggle />
          <LanguageToggle />
          <details className="md:hidden">
            <summary aria-label={t('nav.menu')} className="flex h-11 w-11 cursor-pointer list-none items-center justify-center rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 [&::-webkit-details-marker]:hidden">
              <Menu className="h-5 w-5" />
            </summary>
            <nav aria-label={t('nav.navigation')} className="absolute inset-x-0 top-full grid grid-cols-2 gap-2 rounded-2xl border border-slate-200 bg-white p-3 shadow-lg dark:border-slate-800 dark:bg-slate-950">
              {navigation()}
            </nav>
          </details>
        </div>
      </div>
    </header>
  );
};
