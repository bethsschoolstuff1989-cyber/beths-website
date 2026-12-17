/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useState } from 'react';
import { AllProjectsPage } from './components/AllProjectsPage';
import { CpfProjectPage } from './components/CpfProjectPage';
import { HomePage } from './components/HomePage';
import { Navbar } from './components/Navbar';
import { NdpProjectPage } from './components/NdpProjectPage';
import { PeakProjectPage } from './components/PeakProjectPage';
import { SaToursProjectPage } from './components/SaToursProjectPage';
import { SengProjectPage } from './components/SengProjectPage';
import { TigerBalmProjectPage } from './components/TigerBalmProjectPage';
import {
  CPF_PROJECT_PATH,
  HomeSection,
  NDP_PROJECT_PATH,
  NavTarget,
  PEAK_PROJECT_PATH,
  PortfolioPage,
  SA_TOURS_PROJECT_PATH,
  SENG_PROJECT_PATH,
  TIGER_BALM_PROJECT_PATH,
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
      if (
        next.page === 'projects' ||
        next.page === 'peak' ||
        next.page === 'tiger-balm' ||
        next.page === 'ndp' ||
        next.page === 'sa-tours' ||
        next.page === 'seng' ||
        next.page === 'cpf'
      ) {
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

  // Execute deferred scroll after switching back from subpages to Home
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

  const handleOpenPeak = useCallback(() => {
    if (window.location.pathname !== PEAK_PROJECT_PATH) {
      window.history.pushState(null, '', PEAK_PROJECT_PATH);
    }
    setPendingSection(null);
    setCurrentPage('peak');
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const handleOpenSaTours = useCallback(() => {
    if (window.location.pathname !== SA_TOURS_PROJECT_PATH) {
      window.history.pushState(null, '', SA_TOURS_PROJECT_PATH);
    }
    setPendingSection(null);
    setCurrentPage('sa-tours');
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const handleOpenSeng = useCallback(() => {
    if (window.location.pathname !== SENG_PROJECT_PATH) {
      window.history.pushState(null, '', SENG_PROJECT_PATH);
    }
    setPendingSection(null);
    setCurrentPage('seng');
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const handleOpenTigerBalm = useCallback(() => {
    if (window.location.pathname !== TIGER_BALM_PROJECT_PATH) {
      window.history.pushState(null, '', TIGER_BALM_PROJECT_PATH);
    }
    setPendingSection(null);
    setCurrentPage('tiger-balm');
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const handleOpenNdp = useCallback(() => {
    if (window.location.pathname !== NDP_PROJECT_PATH) {
      window.history.pushState(null, '', NDP_PROJECT_PATH);
    }
    setPendingSection(null);
    setCurrentPage('ndp');
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const handleOpenCpf = useCallback(() => {
    if (window.location.pathname !== CPF_PROJECT_PATH) {
      window.history.pushState(null, '', CPF_PROJECT_PATH);
    }
    setPendingSection(null);
    setCurrentPage('cpf');
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  return (
    <div className="min-h-screen bg-[#252525] text-white">
      <Navbar
        currentPage={currentPage}
        isScrolled={isScrolled}
        onNavigate={handleNavigate}
      />
      {currentPage === 'home' && (
        <HomePage
          onNavigate={handleNavigate}
          onOpenPeak={handleOpenPeak}
          onOpenNdp={handleOpenNdp}
          onOpenSaTours={handleOpenSaTours}
          onOpenSeng={handleOpenSeng}
        />
      )}
      {currentPage === 'projects' && (
        <AllProjectsPage
          onOpenPeak={handleOpenPeak}
          onOpenTigerBalm={handleOpenTigerBalm}
          onOpenNdp={handleOpenNdp}
          onOpenSaTours={handleOpenSaTours}
          onOpenSeng={handleOpenSeng}
          onOpenCpf={handleOpenCpf}
        />
      )}
      {currentPage === 'peak' && <PeakProjectPage />}
      {currentPage === 'tiger-balm' && <TigerBalmProjectPage />}
      {currentPage === 'ndp' && <NdpProjectPage />}
      {currentPage === 'sa-tours' && <SaToursProjectPage />}
      {currentPage === 'seng' && <SengProjectPage />}
      {currentPage === 'cpf' && <CpfProjectPage />}
    </div>
  );
}
