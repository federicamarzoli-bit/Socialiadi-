import React, { useState } from 'react';
import { BookOpen, ExternalLink } from 'lucide-react';
import { EVIDENCE_SOURCES } from '../data/evidence';
import { EvidenceSource } from '../types';

export const EvidenceLabView: React.FC = () => {
  const [filterType, setFilterType] = useState<'Tutte' | EvidenceSource['evidenceType']>('Tutte');

  const filtered = EVIDENCE_SOURCES.filter(
    (e) => filterType === 'Tutte' || e.evidenceType === filterType
  );

  return (
    <main className="mx-auto max-w-[1280px] space-y-6 px-3 py-4 sm:space-y-8 sm:px-6 sm:py-8">
      <div className="flex flex-wrap items-end justify-between gap-4 rounded-3xl bg-white p-4 shadow-sm sm:gap-6 sm:p-7">
        <div className="max-w-2xl space-y-2">
          <p className="text-xs font-bold text-[#C2310B]">
            Evidence Lab · Prevenzione basata sulle evidenze
          </p>
          <h1 className="font-display text-2xl font-bold text-[#047857] sm:text-4xl">
            Fonti scientifiche e istituzionali verificate
          </h1>
          <p className="text-sm text-[#334155] sm:text-base">
            Distinguiamo chiaramente tra linee guida ufficiali, studi pubblicati, norme italiane e
            scelte progettuali di SOCIALIADI.
          </p>
        </div>

        <div className="flex w-full gap-1.5 overflow-x-auto no-scrollbar pb-1 sm:flex-wrap sm:pb-0 lg:w-auto">
          {(
            [
              'Tutte',
              'Raccomandazione ufficiale',
              'Evidenza scientifica',
              'Normativa / Indirizzo',
              'Adattamento progettuale SOCIALIADI',
            ] as const
          ).map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setFilterType(t)}
              className={`min-h-[44px] rounded-xl px-3.5 py-1.5 text-xs font-bold transition-colors whitespace-nowrap shrink-0 ${
                filterType === t
                  ? 'bg-[#047857] text-white'
                  : 'border border-[#047857]/25 bg-white text-[#047857] hover:bg-[#D1FAE5]/40'
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        {filtered.map((source) => (
          <article
            key={source.id}
            className="flex flex-col justify-between rounded-2xl border border-[#047857]/20 bg-white p-6"
          >
            <div className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="font-bold text-[#C2310B]">{source.evidenceType}</span>
                <span className="font-mono-tabular font-semibold text-[#334155]">
                  Anno {source.year}
                </span>
              </div>

              <h2 className="font-display text-xl font-bold text-[#047857]">{source.title}</h2>
              <p className="text-xs font-bold text-[#334155]">{source.authorsOrOrg}</p>
              <p className="text-sm leading-relaxed text-[#0F172A]">{source.summary}</p>
            </div>

            <div className="mt-5 space-y-3 border-t border-[#047857]/12 pt-4">
              <p className="text-xs text-[#0F172A]">
                <strong className="text-[#047857]">In SOCIALIADI:</strong>{' '}
                {source.practicalApplication}
              </p>

              {source.url && (
                <a
                  href={source.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-[#047857] bg-[#EFF6FF] px-3.5 py-1.5 text-xs font-bold text-[#047857] hover:bg-[#047857] hover:text-white"
                >
                  <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Apri fonte ufficiale</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              )}
            </div>
          </article>
        ))}
      </div>
    </main>
  );
};
