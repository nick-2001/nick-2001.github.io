import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import { LanguageProvider } from './i18n/LanguageContext';
import { Seo } from './seo/Seo';
import { Navbar } from './components/layout/Navbar';
import { MentorPage } from './pages/MentorPage';
import { AboutPage } from './pages/AboutPage';
import { BlogPage } from './pages/BlogPage';
import { BlogPostPage } from './pages/BlogPostPage';
import { TravelsPage } from './pages/TravelsPage';
import { PublicationsPage } from './pages/PublicationsPage';

const App = () => {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <ThemeProvider>
        <LanguageProvider>
          <div className="min-h-screen bg-[#f8fafc] dark:bg-[#0b1120] text-slate-900 dark:text-slate-100 transition-colors">
            <Seo />
            <Navbar />
            <Routes>
              <Route path="/" element={<AboutPage />} />
              <Route path="/about" element={<Navigate to="/" replace />} />
              <Route path="/mentor" element={<MentorPage />} />
              <Route path="/publications" element={<PublicationsPage />} />
              <Route path="/blog" element={<BlogPage />} />
              <Route path="/blog/:id" element={<BlogPostPage />} />
              <Route path="/travels" element={<TravelsPage />} />
              <Route path="*" element={
                <main data-page-ready="true" className="max-w-5xl mx-auto px-6 py-12">
                  <h1>页面不存在 · Page not found</h1>
                  <a href={import.meta.env.BASE_URL}>返回主页</a>
                </main>
              } />
            </Routes>
          </div>
        </LanguageProvider>
      </ThemeProvider>
    </BrowserRouter>
  );
};

export default App;
