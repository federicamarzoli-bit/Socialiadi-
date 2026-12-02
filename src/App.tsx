/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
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
import { AppStateProvider, useAppState } from './context/AppStateContext';

const MainShell: React.FC = () => {
  const { section, setSection } = useAppState();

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

      <footer className="no-print mt-12 border-t-2 border-[#0F172A]/10 bg-white px-4 py-8 sm:px-6">
        <div className="mx-auto flex max-w-[1280px] flex-wrap items-center justify-between gap-6 text-xs text-[#334155]">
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

          <div className="flex flex-wrap gap-4 font-bold text-[#1D4ED8]">
            <button type="button" onClick={() => setSection('evidence_lab')} className="hover:underline">
              Evidence Lab
            </button>
            <button type="button" onClick={() => setSection('trust_center')} className="hover:underline">
              Trust Center
            </button>
            <button type="button" onClick={() => setSection('community_hub')} className="hover:underline">
              Community Hub
            </button>
            <button type="button" onClick={() => setSection('health_hub')} className="hover:underline">
              Health Hub
            </button>
            <button type="button" onClick={() => setSection('impact')} className="hover:underline">
              Valore Comunità
            </button>
          </div>
        </div>
      </footer>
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
