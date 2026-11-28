import React, { useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { PageRoute, Project } from './types';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { ProjectModal } from './components/ProjectModal';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { ProjectsPage } from './pages/ProjectsPage';
import { ServicesPage } from './pages/ServicesPage';
import { ContactPage } from './pages/ContactPage';

const VALID_PAGES: PageRoute[] = ['home', 'about', 'projects', 'services', 'contact'];

function getRouteFromHash(): PageRoute {
  const hash = window.location.hash.replace('#/', '').replace('#', '').toLowerCase();
  if (VALID_PAGES.includes(hash as PageRoute)) {
    return hash as PageRoute;
  }
  return 'home';
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageRoute>(() => getRouteFromHash());
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [inquiryReference, setInquiryReference] = useState<string | undefined>(undefined);

  useEffect(() => {
    const handleHashChange = () => {
      setCurrentPage(getRouteFromHash());
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const handleNavigate = (page: PageRoute) => {
    if (page === currentPage) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    window.location.hash = page === 'home' ? '#/' : `#/${page}`;
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleInquireFromProject = (projectTitle: string) => {
    setSelectedProject(null);
    setInquiryReference(projectTitle);
    handleNavigate('contact');
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="flex min-h-screen flex-col bg-[#FAF8F4] text-[#1A1918]">
        <Navbar currentPage={currentPage} onNavigate={handleNavigate} />

        <main className="flex-1">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentPage}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            >
              {currentPage === 'home' && (
                <HomePage
                  onNavigate={handleNavigate}
                  onSelectProject={setSelectedProject}
                />
              )}
              {currentPage === 'about' && <AboutPage onNavigate={handleNavigate} />}
              {currentPage === 'projects' && (
                <ProjectsPage onSelectProject={setSelectedProject} />
              )}
              {currentPage === 'services' && <ServicesPage onNavigate={handleNavigate} />}
              {currentPage === 'contact' && (
                <ContactPage preselectedReference={inquiryReference} />
              )}
            </motion.div>
          </AnimatePresence>
        </main>

        <Footer onNavigate={handleNavigate} />

        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
          onInquire={handleInquireFromProject}
        />
      </div>
    </MotionConfig>
  );
}
