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
      <div className="bg-[#0F172A] px-3 py-1.5 text-white sm:px-4 sm:py-2">
        <div className="mx-auto flex max-w-[1280px] flex-wrap items-center justify-between gap-2 text-[11px] sm:gap-3 sm:text-sm">
          <div className="flex flex-wrap items-center gap-2 sm:gap-3">
            <span className="inline-flex items-center gap-1.5 font-semibold">
              <ShieldAlert className="h-3.5 w-3.5 shrink-0 text-[#FBBF24] sm:h-4 sm:w-4" aria-hidden="true" />
              <span className="sm:hidden">DEMO · Dati simulati</span>
              <span className="hidden sm:inline">
                Modalità DEMO — Dati sintetici e permessi simulati. Non utilizzare con dati reali.
              </span>
            </span>
            <span aria-hidden="true" className="text-white/35">
              |
            </span>
            <span className="inline-flex items-center gap-1 font-bold text-[#FBBF24]">
              <PhoneCall className="h-3.5 w-3.5" aria-hidden="true" />
              <span>112</span>
              <span className="hidden sm:inline">Emergenze</span>
            </span>
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2">
            <button
              type="button"
              onClick={() => setLargeText(!largeText)}
              aria-pressed={largeText}
              aria-label={largeText ? 'Disattiva testo grande' : 'Attiva testo grande'}
              className={`inline-flex min-h-[36px] items-center gap-1 rounded-md border px-2 py-1 text-[11px] font-bold transition-colors whitespace-nowrap shrink-0 sm:min-h-[36px] sm:px-2.5 sm:text-xs ${
                largeText
                  ? 'border-[#FBBF24] bg-[#FBBF24] text-[#0F172A]'
                  : 'border-white/35 bg-transparent text-white hover:bg-white/15'
              }`}
            >
              <Eye className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="sm:hidden">{largeText ? 'A+' : 'Testo'}</span>
              <span className="hidden sm:inline">{largeText ? 'Testo grande attivo' : 'Testo grande'}</span>
            </button>

            <button
              type="button"
              onClick={handleToggleVoice}
              aria-pressed={voiceEnabled}
              aria-label={voiceEnabled ? 'Disattiva voce' : 'Attiva voce'}
              className={`inline-flex min-h-[36px] items-center gap-1 rounded-md border px-2 py-1 text-[11px] font-bold transition-colors whitespace-nowrap shrink-0 sm:px-2.5 sm:text-xs ${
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
              <span className="sm:hidden">Voce</span>
              <span className="hidden sm:inline">{voiceEnabled ? 'Voce attiva' : 'Ascolta'}</span>
            </button>

            <button
              type="button"
              onClick={resetDemo}
              aria-label="Reset demo"
              className="hidden min-h-[36px] items-center gap-1.5 rounded-md border border-white/35 px-2.5 py-1 text-xs font-bold text-white transition-colors hover:border-[#C2310B] hover:bg-[#C2310B] whitespace-nowrap shrink-0 sm:inline-flex"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Reset demo</span>
            </button>
          </div>
        </div>
      </div>

      {/* Compact Mobile & 3-Zone Desktop Top Bar */}
      <header className="mx-auto flex max-w-[1280px] items-center justify-between gap-2 px-3 py-2.5 sm:gap-6 sm:px-6 sm:py-3">
        <button
          type="button"
          onClick={() => setSection(isInstitutional ? 'community_hub' : 'home')}
          className="flex min-h-[44px] items-center gap-2 text-left whitespace-nowrap shrink-0 focus-visible:rounded-lg"
        >
          <LogoEmblem className="h-9 w-9 shrink-0 sm:h-10 sm:w-10" />
          <span className="font-display text-lg font-bold tracking-tight text-[#0F172A] sm:text-xl">
            SOCIALIADI
            <span className="hidden sm:inline"> 2056</span>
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
                className={`min-h-[44px] border-b-[3px] px-1 py-1.5 text-sm font-bold transition-colors whitespace-nowrap shrink-0 ${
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

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setSection('login')}
            className={`inline-flex min-h-[44px] max-w-[165px] items-center gap-1.5 rounded-xl border-2 px-3 py-1.5 text-xs font-extrabold transition-colors sm:max-w-none sm:px-3.5 ${
              section === 'login'
                ? 'border-[#1D4ED8] bg-[#1D4ED8] text-white'
                : 'border-[#1D4ED8]/35 bg-[#EFF6FF] text-[#1D4ED8] hover:bg-[#DBEAFE]'
            }`}
          >
            <LogIn className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span className="truncate sm:hidden">{currentAccountLabel}</span>
            <span className="hidden whitespace-nowrap sm:inline">
              Accedi / Registrati · {currentAccountLabel}
            </span>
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
            className="hidden min-h-[44px] items-center justify-center rounded-xl bg-[#C2310B] px-4 py-1.5 text-xs font-extrabold text-white shadow-sm transition-colors hover:bg-[#9E2607] sm:inline-flex whitespace-nowrap shrink-0"
          >
            {demoStep !== null ? 'Chiudi percorso giuria' : 'Avvia demo'}
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Chiudi menu' : 'Apri menu'}
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl border-2 border-[#0F172A]/20 text-[#0F172A] lg:hidden"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="border-t border-[#0F172A]/10 bg-[#EFF6FF] px-4 py-3 lg:hidden">
          <nav aria-label="Menu mobile" className="grid grid-cols-1 gap-1.5">
            {navItems.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setSection(item.id);
                  setMobileMenuOpen(false);
                }}
                className={`min-h-[46px] rounded-xl px-3.5 py-2 text-left text-sm font-bold ${
                  section === item.id
                    ? 'bg-[#1D4ED8] text-white'
                    : 'bg-white/80 text-[#0F172A] hover:bg-white'
                }`}
              >
                {item.label}
              </button>
            ))}

            <div className="grid grid-cols-2 gap-1.5 pt-1">
              <button
                type="button"
                onClick={() => {
                  setSection('community_hub');
                  setMobileMenuOpen(false);
                }}
                className="min-h-[44px] rounded-xl bg-white px-3 py-2 text-left text-xs font-bold text-[#0F172A]"
              >
                Community Hub
              </button>
              <button
                type="button"
                onClick={() => {
                  setSection('health_hub');
                  setMobileMenuOpen(false);
                }}
                className="min-h-[44px] rounded-xl bg-white px-3 py-2 text-left text-xs font-bold text-[#0F172A]"
              >
                Health Hub
              </button>
              <button
                type="button"
                onClick={() => {
                  setSection('evidence_lab');
                  setMobileMenuOpen(false);
                }}
                className="min-h-[44px] rounded-xl bg-white px-3 py-2 text-left text-xs font-bold text-[#0F172A]"
              >
                Evidence Lab
              </button>
              <button
                type="button"
                onClick={() => {
                  setSection('impact');
                  setMobileMenuOpen(false);
                }}
                className="min-h-[44px] rounded-xl bg-white px-3 py-2 text-left text-xs font-bold text-[#0F172A]"
              >
                Valore Comunità
              </button>
            </div>

            <button
              type="button"
              onClick={() => {
                setSection('login');
                setMobileMenuOpen(false);
              }}
              className="mt-1 min-h-[46px] rounded-xl border-2 border-[#1D4ED8] bg-white px-4 py-2 text-center text-sm font-bold text-[#1D4ED8]"
            >
              Accedi / Inserisci i tuoi dati ({currentAccountLabel})
            </button>

            <div className="mt-1 grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => {
                  switchRole('citizen');
                  setActiveCitizenId('cit-maria');
                  setSection('care');
                  setDemoStep(1);
                  setMobileMenuOpen(false);
                }}
                className="min-h-[46px] rounded-xl bg-[#C2310B] px-3 py-2 text-center text-xs font-extrabold text-white"
              >
                Avvia demo giuria
              </button>
              <button
                type="button"
                onClick={() => {
                  resetDemo();
                  setMobileMenuOpen(false);
                }}
                className="inline-flex min-h-[46px] items-center justify-center gap-1.5 rounded-xl border-2 border-[#0F172A]/20 bg-white px-3 py-2 text-xs font-extrabold text-[#0F172A]"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Reset demo</span>
              </button>
            </div>
          </nav>
        </div>
      )}
    </div>
  );
};
