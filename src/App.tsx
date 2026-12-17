/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useState } from 'react';
import { AllProjectsPage } from './components/AllProjectsPage';
import { HomePage } from './components/HomePage';
import { Navbar } from './components/Navbar';
import {
  HomeSection,
  NavTarget,
  PortfolioPage,
  isNavbarScrolled,
  parseLocationState,
  resolveNavAction,
} from './utils/navigation';

function scrollToSection(sectionId: HomeSection, behavior: ScrollBehavior = 'smooth') {
  if (sectionId === 'home') {
    window.scrollTo({ top: 0, behavior });
    return;
  }
  const el = document.getElementById(sectionId);
  if (el) {
    el.scrollIntoView({ behavior, block: 'start' });
  }
}

export default function App() {
  const initial = parseLocationState(window.location.pathname, window.location.hash);
  const [currentPage, setCurrentPage] = useState<PortfolioPage>(initial.page);
  const [pendingSection, setPendingSection] = useState<HomeSection | null>(initial.section);
  const [isScrolled, setIsScrolled] = useState<boolean>(() =>
    isNavbarScrolled(window.scrollY)
  );

  // Track scroll depth to toggle sticky glass navbar background
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(isNavbarScrolled(window.scrollY));
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Sync browser Back/Forward navigation
  useEffect(() => {
    const handlePopState = () => {
      const next = parseLocationState(window.location.pathname, window.location.hash);
      setCurrentPage(next.page);
      if (next.page === 'projects') {
        window.scrollTo({ top: 0, behavior: 'auto' });
        setPendingSection(null);
      } else if (next.section) {
        setPendingSection(next.section);
      } else {
        window.scrollTo({ top: 0, behavior: 'auto' });
        setPendingSection(null);
      }
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Execute deferred scroll after switching back from All Projects to Home
  useEffect(() => {
    if (currentPage === 'home' && pendingSection) {
      const frame = requestAnimationFrame(() => {
        scrollToSection(pendingSection, 'smooth');
        setPendingSection(null);
      });
      return () => cancelAnimationFrame(frame);
    }
  }, [currentPage, pendingSection]);

  const handleNavigate = useCallback(
    (target: NavTarget) => {
      const action = resolveNavAction(currentPage, target);

      if (window.location.pathname + window.location.hash !== action.nextUrl) {
        window.history.pushState(null, '', action.nextUrl);
      }

      if (action.nextPage !== currentPage) {
        setCurrentPage(action.nextPage);
        if (action.shouldScrollTop) {
          window.scrollTo({ top: 0, behavior: 'auto' });
          setPendingSection(null);
        } else if (action.targetSection) {
          window.scrollTo({ top: 0, behavior: 'auto' });
          setPendingSection(action.targetSection);
        }
        return;
      }

      if (action.shouldScrollTop) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else if (action.targetSection) {
        scrollToSection(action.targetSection, 'smooth');
      }
    },
    [currentPage]
  );

  return (
    <div className="min-h-screen bg-[#252525] text-white">
      <Navbar
        currentPage={currentPage}
        isScrolled={isScrolled}
        onNavigate={handleNavigate}
      />
      {currentPage === 'home' ? (
        <HomePage onNavigate={handleNavigate} />
      ) : (
        <AllProjectsPage />
      )}
    </div>
  );
}
