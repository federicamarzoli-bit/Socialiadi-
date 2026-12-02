import React, { useState } from 'react';
import {
  Eye,
  LogIn,
  Menu,
  PhoneCall,
  RotateCcw,
  ShieldAlert,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { useAppState } from '../context/AppStateContext';
import { AppSection } from '../types';
import { LogoEmblem } from './LogoEmblem';

export const DemoAndHeader: React.FC = () => {
  const {
    activeProfile,
    activeCitizen,
    setActiveCitizenId,
    switchRole,
    section,
    setSection,
    largeText,
    setLargeText,
    voiceEnabled,
    setVoiceEnabled,
    speakText,
    demoStep,
    setDemoStep,
    resetDemo,
  } = useAppState();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isInstitutional = activeProfile.isInstitutional;

  const citizenNav: { id: AppSection; label: string }[] = [
    { id: 'home', label: 'Home' },
    { id: 'care', label: 'CARE e ASCOLTAMI' },
    { id: 'life', label: 'LIFE' },
    { id: 'link', label: 'LINK' },
    { id: 'trust_center', label: 'Trust Center' },
  ];

  const institutionalNav: { id: AppSection; label: string }[] = [
    { id: 'community_hub', label: 'Community Hub' },
    { id: 'health_hub', label: 'Health Hub' },
    { id: 'link', label: 'Rete e Coach' },
    { id: 'evidence_lab', label: 'Evidence Lab' },
    { id: 'impact', label: 'Valore Comunità' },
  ];

  const navItems = isInstitutional ? institutionalNav : citizenNav;

  const handleToggleVoice = () => {
    const next = !voiceEnabled;
    setVoiceEnabled(next);
    if (next) {
      speakText(
        `Sintesi vocale attiva. Socialiadi 2056: la vita si gioca fuori dallo schermo.`
      );
    } else if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
  };

  const currentAccountLabel = isInstitutional
    ? activeProfile.actorName
    : `${activeCitizen.firstName} ${activeCitizen.lastNameInitial}`;

  return (
    <div className="no-print border-b-2 border-[#0F172A]/10 bg-white">
      {/* Persistent High-Contrast Demo Compliance & Accessibility Bar */}
      <div className="bg-[#0F172A] px-4 py-2 text-white">
        <div className="mx-auto flex max-w-[1280px] flex-wrap items-center justify-between gap-3 text-xs sm:text-sm">
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-1.5 font-semibold">
              <ShieldAlert className="h-4 w-4 text-[#FBBF24]" aria-hidden="true" />
              <span>Modalità DEMO — Dati sintetici e permessi simulati. Non utilizzare con dati reali.</span>
            </span>
            <span aria-hidden="true" className="hidden text-white/35 sm:inline">
              |
            </span>
            <span className="inline-flex items-center gap-1 font-bold text-[#FBBF24]">
              <PhoneCall className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Emergenze: 112</span>
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setLargeText(!largeText)}
              aria-pressed={largeText}
              className={`inline-flex min-h-[34px] items-center gap-1.5 rounded-md border px-2.5 py-1 text-xs font-bold transition-colors whitespace-nowrap shrink-0 ${
                largeText
                  ? 'border-[#FBBF24] bg-[#FBBF24] text-[#0F172A]'
                  : 'border-white/35 bg-transparent text-white hover:bg-white/15'
              }`}
            >
              <Eye className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{largeText ? 'Testo grande attivo' : 'Testo grande'}</span>
            </button>

            <button
              type="button"
              onClick={handleToggleVoice}
              aria-pressed={voiceEnabled}
              className={`inline-flex min-h-[34px] items-center gap-1.5 rounded-md border px-2.5 py-1 text-xs font-bold transition-colors whitespace-nowrap shrink-0 ${
                voiceEnabled
                  ? 'border-[#FBBF24] bg-[#FBBF24] text-[#0F172A]'
                  : 'border-white/35 bg-transparent text-white hover:bg-white/15'
              }`}
            >
              {voiceEnabled ? (
                <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
              ) : (
                <VolumeX className="h-3.5 w-3.5" aria-hidden="true" />
              )}
              <span>{voiceEnabled ? 'Voce attiva' : 'Ascolta'}</span>
            </button>

            <button
              type="button"
              onClick={resetDemo}
              className="inline-flex min-h-[34px] items-center gap-1.5 rounded-md border border-white/35 px-2.5 py-1 text-xs font-bold text-white transition-colors hover:border-[#C2310B] hover:bg-[#C2310B] whitespace-nowrap shrink-0"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Reset demo</span>
            </button>
          </div>
        </div>
      </div>

      {/* 3-Zone Top Bar Contract (No profile/person clutter on the main screen) */}
      <header className="mx-auto flex max-w-[1280px] items-center justify-between gap-6 px-4 py-3 sm:px-6">
        <button
          type="button"
          onClick={() => setSection(isInstitutional ? 'community_hub' : 'home')}
          className="flex items-center gap-2.5 text-left whitespace-nowrap shrink-0 focus-visible:rounded-lg"
        >
          <LogoEmblem className="h-10 w-10 shrink-0" />
          <span className="font-display text-xl font-bold tracking-tight text-[#0F172A]">
            SOCIALIADI 2056
          </span>
        </button>

        <nav aria-label="Navigazione principale" className="hidden items-center gap-6 lg:flex">
          {navItems.map((item) => {
            const active = section === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setSection(item.id)}
                aria-current={active ? 'page' : undefined}
                className={`min-h-[40px] border-b-[3px] px-1 py-1.5 text-sm font-bold transition-colors whitespace-nowrap shrink-0 ${
                  active
                    ? 'border-[#C2310B] text-[#C2310B]'
                    : 'border-transparent text-[#334155] hover:border-[#1D4ED8]/40 hover:text-[#1D4ED8]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => setSection('login')}
            className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border-2 px-3.5 py-1.5 text-xs font-extrabold transition-colors whitespace-nowrap shrink-0 ${
              section === 'login'
                ? 'border-[#1D4ED8] bg-[#1D4ED8] text-white'
                : 'border-[#1D4ED8]/35 bg-[#EFF6FF] text-[#1D4ED8] hover:bg-[#DBEAFE]'
            }`}
          >
            <LogIn className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Accedi / Registrati · {currentAccountLabel}</span>
          </button>

          <button
            type="button"
            onClick={() => {
              if (demoStep === null) {
                switchRole('citizen');
                setActiveCitizenId('cit-maria');
                setSection('care');
                setDemoStep(1);
              } else {
                setDemoStep(null);
              }
            }}
            className="hidden min-h-[40px] items-center justify-center rounded-xl bg-[#C2310B] px-4 py-1.5 text-xs font-extrabold text-white shadow-sm transition-colors hover:bg-[#9E2607] sm:inline-flex whitespace-nowrap shrink-0"
          >
            {demoStep !== null ? 'Chiudi percorso giuria' : 'Avvia demo'}
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Chiudi menu' : 'Apri menu'}
            className="inline-flex min-h-[40px] min-w-[40px] items-center justify-center rounded-lg border-2 border-[#0F172A]/20 text-[#0F172A] lg:hidden"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="border-t border-[#0F172A]/10 bg-[#EFF6FF] px-4 py-3 lg:hidden">
          <nav aria-label="Menu mobile" className="flex flex-col gap-1">
            {navItems.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setSection(item.id);
                  setMobileMenuOpen(false);
                }}
                className={`min-h-[44px] rounded-lg px-3 py-2 text-left text-base font-bold ${
                  section === item.id
                    ? 'bg-[#1D4ED8] text-white'
                    : 'text-[#0F172A] hover:bg-white'
                }`}
              >
                {item.label}
              </button>
            ))}
            <button
              type="button"
              onClick={() => {
                setSection('login');
                setMobileMenuOpen(false);
              }}
              className="mt-1 min-h-[44px] rounded-lg border-2 border-[#1D4ED8] bg-white px-4 py-2 text-center text-sm font-bold text-[#1D4ED8]"
            >
              Accedi / Cambia profilo ({currentAccountLabel})
            </button>
            <button
              type="button"
              onClick={() => {
                switchRole('citizen');
                setActiveCitizenId('cit-maria');
                setSection('care');
                setDemoStep(1);
                setMobileMenuOpen(false);
              }}
              className="mt-1 min-h-[44px] rounded-lg bg-[#C2310B] px-4 py-2 text-center text-sm font-bold text-white"
            >
              Avvia demo Long Life Hack
            </button>
          </nav>
        </div>
      )}
    </div>
  );
};
