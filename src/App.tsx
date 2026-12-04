import React, { useEffect, useRef, useState } from 'react';
import { AlphabetteHeader } from './components/AlphabetteHeader';
import { SiteNavBar } from './components/HistoryDrawer';
import { LauncherGrid, PhaseTwoStubCard } from './components/LauncherGrid';
import { SITES_CATALOG } from './data/sites';
import { GoogleModule } from './modules/GoogleModule';
import { LycosModule } from './modules/LycosModule';
import { CaramailModule } from './modules/CaramailModule';
import { YouTubeModule } from './modules/YouTubeModule';
import { MsnTeamsModule } from './modules/MsnTeamsModule';
import { HotmailOutlookModule } from './modules/HotmailOutlookModule';
import { SkyblogModule } from './modules/SkyblogModule';
import { AltaVistaModule } from './modules/AltaVistaModule';
import { VoilaOrangeModule } from './modules/VoilaOrangeModule';
import { WanadooFibreModule } from './modules/WanadooFibreModule';
import { YahooModule } from './modules/YahooModule';
import { AolModule } from './modules/AolModule';
import { IcqModule } from './modules/IcqModule';
import { MySpaceModule } from './modules/MySpaceModule';
import { CopainsDavantModule } from './modules/CopainsDavantModule';
import { EmuleModule } from './modules/EmuleModule';
import { NapsterModule } from './modules/NapsterModule';
import { WinampModule } from './modules/WinampModule';
import { JvModule } from './modules/JvModule';
import { EbayModule } from './modules/EbayModule';
import { WikipediaModule } from './modules/WikipediaModule';
import { PrizeeHtml5Module } from './modules/PrizeeHtml5Module';
import { LequipeModule } from './modules/LequipeModule';
import { MinitelHubModule } from './modules/MinitelHubModule';
import { stopAllRetroAudio } from './utils/synthEngine';

const THEME_STORAGE_KEY = 'retroweb_theme_v1';
const BIG_STORAGE_KEY = 'retroweb_big_mode_v1';

export default function App() {
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    try {
      const saved = localStorage.getItem(THEME_STORAGE_KEY);
      if (saved === 'dark' || saved === 'light') return saved;
    } catch {
      // Ignore storage access errors
    }
    return 'light';
  });

  const [bigMode, setBigMode] = useState<boolean>(() => {
    try {
      return localStorage.getItem(BIG_STORAGE_KEY) === '1';
    } catch {
      return false;
    }
  });

  const [simpleMode, setSimpleMode] = useState<boolean>(false);
  const [activeSiteId, setActiveSiteId] = useState<string | null>(null);
  const [historyOpen, setHistoryOpen] = useState<boolean>(false);

  const mainRef = useRef<HTMLElement>(null);

  // Synchronise la classe .dark sur <html> et persiste dans localStorage
  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // Ignore
    }
  }, [theme]);

  useEffect(() => {
    try {
      localStorage.setItem(BIG_STORAGE_KEY, bigMode ? '1' : '0');
    } catch {
      // Ignore
    }
  }, [bigMode]);

  const activeSite = activeSiteId
    ? SITES_CATALOG.find((site) => site.id === activeSiteId) || null
    : null;

  const openSite = (siteId: string) => {
    stopAllRetroAudio();
    setActiveSiteId(siteId);
    setHistoryOpen(false);
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  };

  const goHome = () => {
    stopAllRetroAudio();
    setActiveSiteId(null);
    setHistoryOpen(false);
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  };

  const handleToggleSimpleMode = () => {
    setSimpleMode((prev) => {
      const next = !prev;
      if (next) setBigMode(true);
      return next;
    });
  };

  const getSpeechText = () => {
    return mainRef.current?.innerText?.replace(/\s+/g, ' ').trim() || 'RétroWeb+now, les 24 sites cultes des années 90-2000 aujourd’hui.';
  };

  const renderActiveModule = () => {
    if (!activeSite) return null;

    if (!activeSite.implemented) {
      return (
        <PhaseTwoStubCard
          site={activeSite}
          onGoHome={goHome}
          onOpenHistory={() => setHistoryOpen(true)}
        />
      );
    }

    switch (activeSite.id) {
      case 'google':
        return <GoogleModule onOpenSite={openSite} />;
      case 'lycos':
        return <LycosModule onOpenSite={openSite} />;
      case 'caramail':
        return <CaramailModule />;
      case 'youtube':
        return <YouTubeModule />;
      case 'msn':
        return <MsnTeamsModule />;
      case 'hotmail':
        return <HotmailOutlookModule />;
      case 'skyblog':
        return <SkyblogModule />;
      case 'altavista':
        return <AltaVistaModule />;
      case 'voila':
        return <VoilaOrangeModule />;
      case 'wanadoo':
        return <WanadooFibreModule />;
      case 'yahoo':
        return <YahooModule />;
      case 'aol':
        return <AolModule />;
      case 'icq':
        return <IcqModule />;
      case 'myspace':
        return <MySpaceModule />;
      case 'copainsdavant':
        return <CopainsDavantModule />;
      case 'emule':
        return <EmuleModule />;
      case 'napster':
        return <NapsterModule />;
      case 'winamp':
        return <WinampModule />;
      case 'jvcom':
        return <JvModule />;
      case 'ebay':
        return <EbayModule />;
      case 'wikipedia':
        return <WikipediaModule />;
      case 'prizee':
        return <PrizeeHtml5Module />;
      case 'lequipe':
        return <LequipeModule />;
      case 'minitel':
        return <MinitelHubModule />;
      default:
        return (
          <PhaseTwoStubCard
            site={activeSite}
            onGoHome={goHome}
            onOpenHistory={() => setHistoryOpen(true)}
          />
        );
    }
  };

  return (
    <div className="min-h-dvh flex flex-col bg-slate-50 dark:bg-slate-950 text-slate-950 dark:text-slate-50 transition-colors">
      {/* Double barre fixe Alphabette (toujours intacte et isolée du mode BIG) */}
      <AlphabetteHeader
        theme={theme}
        onToggleTheme={() => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))}
        bigMode={bigMode}
        onToggleBigMode={() => setBigMode((b) => !b)}
        simpleMode={simpleMode}
        onToggleSimpleMode={handleToggleSimpleMode}
        onGoHome={goHome}
        getSpeechText={getSpeechText}
      />

      {/* Barre interne sticky + Tiroir Histoire quand un site est ouvert */}
      {activeSite && (
        <SiteNavBar
          site={activeSite}
          historyOpen={historyOpen}
          onToggleHistory={() => setHistoryOpen((o) => !o)}
          onGoHome={goHome}
        />
      )}

      {/* Contenu principal (seule zone agrandie par BIG) */}
      <main
        ref={mainRef}
        className={`flex-1 w-full ${bigMode ? 'retroweb-big-mode' : ''} ${
          simpleMode ? 'retroweb-simple-mode' : ''
        }`}
      >
        {activeSite ? (
          renderActiveModule()
        ) : (
          <LauncherGrid
            sites={SITES_CATALOG}
            theme={theme}
            onSetTheme={setTheme}
            onSelectSite={openSite}
          />
        )}
      </main>
    </div>
  );
}
