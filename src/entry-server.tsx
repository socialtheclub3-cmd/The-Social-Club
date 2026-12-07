import { renderToString } from 'react-dom/server';
import { StaticRouter, Routes, Route } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import type { HelmetServerState } from 'react-helmet-async';
import { AppProvider } from './context/AppContext';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import Home from './pages/Home';
import Blog from './pages/Blog';
import BlogPost from './pages/BlogPost';
import Privacy from './pages/Privacy';
import Terms from './pages/Terms';
import NotFound from './pages/NotFound';
import { blogPosts } from './data/blogData';
import { getLangFromPath } from './utils/i18nRouting';

const baseRoutes: string[] = [
  '/',
  '/blog',
  ...blogPosts.map((p) => `/blog/${p.id}`),
  '/privacy',
  '/terms',
];

export const prerenderRoutes: string[] = [
  ...baseRoutes,
  ...baseRoutes.map((r) => (r === '/' ? '/ar' : `/ar${r}`)),
];

export function render(url: string) {
  const helmetContext: { helmet?: HelmetServerState } = {};
  const lang = getLangFromPath(url);

  const html = renderToString(
    <StaticRouter location={url}>
      <HelmetProvider context={helmetContext}>
        <AppProvider>
          <div className="min-h-screen">
            <Navbar />
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/ar" element={<Home />} />
              <Route path="/blog" element={<Blog />} />
              <Route path="/ar/blog" element={<Blog />} />
              <Route path="/blog/:id" element={<BlogPost />} />
              <Route path="/ar/blog/:id" element={<BlogPost />} />
              <Route path="/privacy" element={<Privacy />} />
              <Route path="/ar/privacy" element={<Privacy />} />
              <Route path="/terms" element={<Terms />} />
              <Route path="/ar/terms" element={<Terms />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
            <Footer />
          </div>
        </AppProvider>
      </HelmetProvider>
    </StaticRouter>
  );

  const { helmet } = helmetContext;
  const head = [
    helmet?.title?.toString() ?? '',
    helmet?.meta?.toString() ?? '',
    helmet?.link?.toString() ?? '',
  ]
    .filter(Boolean)
    .join('\n  ');

  return { html, head, lang };
}
