/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect } from 'react';
import { CareView } from './components/CareView';
import { CommunityHubView } from './components/CommunityHubView';
import { DemoAndHeader } from './components/DemoAndHeader';
import { EvidenceLabView } from './components/EvidenceLabView';
import { HealthHubView } from './components/HealthHubView';
import { HomeView } from './components/HomeView';
import { ImpactView } from './components/ImpactView';
import { JuryDemoBar } from './components/JuryDemoBar';
import { LifeView } from './components/LifeView';
import { LinkView } from './components/LinkView';
import { TrustCenterView } from './components/TrustCenterView';
import { StatusRouteView } from './components/StatusRouteView';
import { LoginView } from './components/LoginView';
import { MobileBottomNav } from './components/MobileBottomNav';
import { AppStateProvider, useAppState } from './context/AppStateContext';

const MainShell: React.FC = () => {
  const { section, setSection } = useAppState();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [section]);

  return (
    <div className="flex min-h-screen flex-col bg-[#0E4756] text-[#0F172A]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-[#1D4ED8] focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-white"
      >
        Vai al contenuto principale
      </a>

      <DemoAndHeader />
      <JuryDemoBar />

      <div id="main-content" className="flex-1">
        {section === 'home' && <HomeView />}
        {section === 'login' && <LoginView />}
        {section === 'state_green' && <StatusRouteView mode="green" />}
        {section === 'state_yellow' && <StatusRouteView mode="yellow" />}
        {section === 'state_red' && <StatusRouteView mode="red" />}
        {section === 'care' && <CareView />}
        {section === 'life' && <LifeView />}
        {section === 'link' && <LinkView />}
        {section === 'community_hub' && <CommunityHubView />}
        {section === 'health_hub' && <HealthHubView />}
        {section === 'evidence_lab' && <EvidenceLabView />}
        {section === 'trust_center' && <TrustCenterView />}
        {section === 'impact' && <ImpactView />}
      </div>

      <footer className="no-print mt-8 border-t-2 border-[#0F172A]/10 bg-white px-4 pt-6 pb-24 sm:mt-12 sm:px-6 sm:pt-8 lg:pb-8">
        <div className="mx-auto flex max-w-[1280px] flex-wrap items-center justify-between gap-5 text-xs text-[#334155]">
          <div className="space-y-1">
            <p className="font-display text-sm font-bold text-[#0F172A]">
              SOCIALIADI 2056 — La vita si gioca fuori dallo schermo.
            </p>
            <p>
              La tecnologia connette. La comunità previene. · Long Life Hack 2026 – Fondazione MSD
            </p>
            <p>
              Demo con dati sintetici e permessi simulati. Non è un dispositivo medico; per emergenze chiamare il 112.
            </p>
          </div>

          <div className="grid w-full grid-cols-2 gap-2 font-bold text-[#1D4ED8] sm:flex sm:w-auto sm:flex-wrap sm:gap-4">
            <button
              type="button"
              onClick={() => setSection('evidence_lab')}
              className="min-h-[44px] rounded-lg bg-[#EFF6FF] px-3 py-2 text-left hover:underline sm:min-h-0 sm:bg-transparent sm:p-0"
            >
              Evidence Lab
            </button>
            <button
              type="button"
              onClick={() => setSection('trust_center')}
              className="min-h-[44px] rounded-lg bg-[#EFF6FF] px-3 py-2 text-left hover:underline sm:min-h-0 sm:bg-transparent sm:p-0"
            >
              Trust Center
            </button>
            <button
              type="button"
              onClick={() => setSection('community_hub')}
              className="min-h-[44px] rounded-lg bg-[#EFF6FF] px-3 py-2 text-left hover:underline sm:min-h-0 sm:bg-transparent sm:p-0"
            >
              Community Hub
            </button>
            <button
              type="button"
              onClick={() => setSection('health_hub')}
              className="min-h-[44px] rounded-lg bg-[#EFF6FF] px-3 py-2 text-left hover:underline sm:min-h-0 sm:bg-transparent sm:p-0"
            >
              Health Hub
            </button>
            <button
              type="button"
              onClick={() => setSection('impact')}
              className="col-span-2 min-h-[44px] rounded-lg bg-[#EFF6FF] px-3 py-2 text-left hover:underline sm:col-span-1 sm:min-h-0 sm:bg-transparent sm:p-0"
            >
              Valore Comunità
            </button>
          </div>
        </div>
      </footer>

      <MobileBottomNav />
    </div>
  );
};

export default function App() {
  return (
    <AppStateProvider>
      <MainShell />
    </AppStateProvider>
  );
}
