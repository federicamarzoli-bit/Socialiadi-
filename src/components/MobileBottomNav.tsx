import React from 'react';
import {
  Activity,
  BarChart3,
  BookOpen,
  Building2,
  CircleDot,
  HeartHandshake,
  Home,
  Link2,
  Stethoscope,
  Users,
} from 'lucide-react';
import { useAppState } from '../context/AppStateContext';
import { AppSection } from '../types';

interface BottomNavItem {
  id: AppSection;
  label: string;
  icon: React.ComponentType<{ className?: string; 'aria-hidden'?: boolean }>;
  matchSections?: AppSection[];
}

export const MobileBottomNav: React.FC = () => {
  const { activeProfile, section, setSection, selectedSemaforo } = useAppState();

  const isInstitutional = activeProfile.isInstitutional;

  const semaforoSection: AppSection =
    selectedSemaforo === 'yellow'
      ? 'state_yellow'
      : selectedSemaforo === 'red'
      ? 'state_red'
      : 'state_green';

  const citizenItems: BottomNavItem[] = [
    { id: 'home', label: 'Home', icon: Home },
    {
      id: semaforoSection,
      label: 'Semaforo',
      icon: CircleDot,
      matchSections: ['state_green', 'state_yellow', 'state_red'],
    },
    { id: 'care', label: 'Ascoltami', icon: HeartHandshake },
    { id: 'life', label: 'Attività', icon: Activity },
    { id: 'link', label: 'Rete', icon: Users },
  ];

  const institutionalItems: BottomNavItem[] = [
    { id: 'community_hub', label: 'Comunità', icon: Building2 },
    { id: 'health_hub', label: 'Salute', icon: Stethoscope },
    { id: 'link', label: 'Rete', icon: Link2 },
    { id: 'evidence_lab', label: 'Fonti', icon: BookOpen },
    { id: 'impact', label: 'Impatto', icon: BarChart3 },
  ];

  const items = isInstitutional ? institutionalItems : citizenItems;

  return (
    <nav
      aria-label="Navigazione rapida mobile"
      className="no-print fixed bottom-0 left-0 right-0 z-40 border-t border-[#0F172A]/15 bg-white/95 backdrop-blur-md pb-safe lg:hidden"
    >
      <div className="mx-auto grid h-16 max-w-lg grid-cols-5 items-center px-1">
        {items.map((item) => {
          const Icon = item.icon;
          const isActive = item.matchSections
            ? item.matchSections.includes(section)
            : section === item.id;

          return (
            <button
              key={item.label}
              type="button"
              onClick={() => setSection(item.id)}
              aria-current={isActive ? 'page' : undefined}
              className={`relative flex min-h-[48px] flex-col items-center justify-center gap-0.5 rounded-xl px-1 transition-colors ${
                isActive ? 'text-[#C2310B]' : 'text-[#475569] active:bg-[#F1F5F9]'
              }`}
            >
              {isActive && (
                <span
                  aria-hidden="true"
                  className="absolute top-1 h-1 w-6 rounded-full bg-[#C2310B]"
                />
              )}
              <Icon className="h-[22px] w-[22px]" aria-hidden={true} />
              <span className="max-w-full truncate text-[11px] font-extrabold tracking-tight">
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};
