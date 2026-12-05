import { FileSpreadsheet, Receipt, Search } from 'lucide-react';
import { useMemo, useState } from 'react';
import { soundEngine } from '../../audio/soundEngine';
import { getLocalizedWorldRecords, useTranslation } from '../../i18n';
import { useGameStore } from '../../store/useGameStore';
import type { CaseDefinition, SimulatedRecordEntry } from '../../types/game';
import { InspectableTrigger } from '../ui/InspectableTrigger';

interface RecordsAppProps {
  caseDef?: CaseDefinition;
}

type RecordFilter = 'all' | SimulatedRecordEntry['category'];

export function RecordsApp({ caseDef }: RecordsAppProps) {
  const screen = useGameStore((s) => s.screen);
  const { lang, t } = useTranslation();
  const [filter, setFilter] = useState<RecordFilter>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const isFreeRoam = screen === 'FREE_ROAM' || !caseDef;
  const worldRecords = useMemo(() => getLocalizedWorldRecords(lang), [lang]);
  const entries = isFreeRoam ? worldRecords : caseDef?.recordsData ?? [];

  const filteredEntries = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return entries.filter((e) => {
      if (filter !== 'all' && e.category !== filter) return false;
      if (!q) return true;
      return `${e.title} ${e.subtitle} ${e.referenceCode ?? ''} ${e.details}`
        .toLowerCase()
        .includes(q);
    });
  }, [entries, filter, searchQuery]);

  const filterTabs: Array<{ id: RecordFilter; label: string }> = [
    { id: 'all', label: t.apps.records.filterAll },
    { id: 'pedido', label: t.apps.records.filterOrders },
    { id: 'extrato', label: t.apps.records.filterStatements },
    { id: 'politica_oficial', label: t.apps.records.filterPolicies },
  ];

  if (entries.length === 0) {
    return (
      <div className="h-full flex items-center justify-center bg-[#ECEEF1] text-[#4A5058] text-sm">
        {t.apps.records.empty}
      </div>
    );
  }

  return (
    <div className="h-full flex flex-col bg-[#E2E5E9] text-[#17191C] overflow-hidden font-product">
      <header className="px-5 py-3 bg-[#191B1E] text-[#F2F2F0] border-b border-[#383D42] flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <FileSpreadsheet className="w-4 h-4 text-[var(--accent)]" aria-hidden="true" />
          <span className="font-semibold text-sm">{t.appShortNames.records}</span>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5 bg-[#111214] border border-[#383D42] rounded-md px-2.5 py-1">
            <Search className="w-3 h-3 text-[#858A90]" aria-hidden="true" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={lang === 'en' ? 'Search code or entry...' : 'Buscar código ou registro...'}
              className="w-32 sm:w-44 bg-transparent text-xs text-[#F2F2F0] placeholder:text-[#858A90] focus:outline-none"
            />
          </div>
          <span className="hidden sm:inline text-[11px] font-mono text-[#858A90]">
            {t.apps.records.headerTag}
          </span>
        </div>
      </header>

      <div className="px-5 bg-[#DFE2E6] border-b border-[#C6C9CE] flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2 py-2.5 text-xs text-[#4A5058]">
          <Receipt className="w-4 h-4 text-[#4A5058] shrink-0" aria-hidden="true" />
          <span>{isFreeRoam ? t.apps.records.freeRoamLead : t.apps.records.caseLead}</span>
        </div>

        <div className="flex items-center gap-1 overflow-x-auto">
          {filterTabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => {
                soundEngine.playClick();
                setFilter(tab.id);
              }}
              className={`px-3 py-2.5 text-xs font-medium border-b-2 transition-colors cursor-pointer whitespace-nowrap ${
                filter === tab.id
                  ? 'border-[#17191C] text-[#17191C] font-semibold'
                  : 'border-transparent text-[#4A5058] hover:text-[#17191C]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-5 sm:p-6">
        <div className="max-w-3xl mx-auto">
          {filteredEntries.length === 0 ? (
            <div className="archival-paper border border-[#C6C9CE] rounded-lg p-6 text-center text-xs text-[#4A5058]">
              {t.apps.records.empty}
            </div>
          ) : (
            <div className="archival-paper border border-[#C6C9CE] rounded-lg shadow-sm overflow-hidden">
              <div className="px-5 py-2.5 bg-[#E2E5E9] border-b border-[#C6C9CE] flex items-center justify-between text-[11px] font-mono text-[#4A5058]">
                <span>{lang === 'en' ? 'Ledger Entry & Reference' : 'Registro e Referência'}</span>
                <span>{lang === 'en' ? 'Amount · Date' : 'Valor · Data'}</span>
              </div>

              <div className="divide-y divide-[#D5D8DC]">
                {filteredEntries.map((entry) => (
                  <InspectableTrigger
                    key={entry.id}
                    evidenceId={entry.evidenceId}
                    label={t.apps.records.inspectRecord}
                    variant="light"
                    className="p-5 hover:bg-[#E2E5E9]/55 transition-colors"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono text-[#4A5058]">
                          <span className="text-[#1F5E3B] font-bold">{entry.statusLabel}</span>
                          {entry.referenceCode && (
                            <>
                              <span aria-hidden="true">·</span>
                              <span className="tabular-nums">
                                {t.apps.records.referenceLabel}: {entry.referenceCode}
                              </span>
                            </>
                          )}
                        </div>
                        <h3 className="font-display text-base font-bold text-[#17191C] mt-1 tracking-tight">
                          {entry.title}
                        </h3>
                        <p className="text-xs text-[#4A5058] mt-0.5">{entry.subtitle}</p>
                      </div>

                      <div className="text-right font-mono tabular-nums shrink-0">
                        {entry.amount && (
                          <p className="text-base font-bold text-[#17191C]">{entry.amount}</p>
                        )}
                        <p className="text-xs text-[#4A5058] mt-0.5">{entry.date}</p>
                      </div>
                    </div>

                    <p className="mt-3 pt-2.5 border-t border-dashed border-[#C6C9CE] text-sm text-[#292D32] leading-relaxed">
                      {entry.details}
                    </p>
                  </InspectableTrigger>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
