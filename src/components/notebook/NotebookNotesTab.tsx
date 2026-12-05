import { FilePlus2, Trash2 } from 'lucide-react';
import { useTranslation } from '../../i18n';
import { useGameStore } from '../../store/useGameStore';
import type { CaseDefinition } from '../../types/game';

interface NotebookNotesTabProps {
  caseDef: CaseDefinition;
}

export function NotebookNotesTab({ caseDef }: NotebookNotesTabProps) {
  const { t } = useTranslation();
  const note = useGameStore((s) => s.caseNotebookNotes[caseDef.id] ?? '');
  const setCaseNotebookNote = useGameStore((s) => s.setCaseNotebookNote);

  const handleInsertTemplate = () => {
    const template = t.notebook.notesSummaryTemplate;
    if (!note.trim()) {
      setCaseNotebookNote(caseDef.id, template);
    } else {
      setCaseNotebookNote(caseDef.id, `${note.trimEnd()}\n\n${template}`);
    }
  };

  return (
    <div className="flex flex-col h-full space-y-3">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div>
          <h3 className="font-mono text-[10.5px] uppercase tracking-[0.12em] font-semibold text-[#292D32]">
            {t.notebook.notesTitle}
          </h3>
          <p className="text-[11.5px] text-[#4A5058]">{t.notebook.notesSubtitle}</p>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={handleInsertTemplate}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md border border-[#C6C9CE] bg-[#F4F5F7] hover:bg-[#E2E5E9] text-[11px] font-medium text-[#17191C] transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <FilePlus2 className="w-3 h-3 text-[#4A5058]" aria-hidden="true" />
            <span>{t.notebook.notesInsertSummaryBtn}</span>
          </button>

          {note.length > 0 && (
            <button
              type="button"
              onClick={() => setCaseNotebookNote(caseDef.id, '')}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md border border-[#D4B8B4] bg-[#FAF3F2] hover:bg-[#F1E2DF] text-[11px] font-medium text-[#7F2D27] transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <Trash2 className="w-3 h-3" aria-hidden="true" />
              <span>{t.notebook.notesClearBtn}</span>
            </button>
          )}
        </div>
      </div>

      {/* Cool Ruled Pad */}
      <textarea
        value={note}
        onChange={(e) => setCaseNotebookNote(caseDef.id, e.target.value)}
        placeholder={t.notebook.notesPlaceholder}
        aria-label={t.notebook.notesTitle}
        rows={11}
        className="archival-ruled w-full flex-1 min-h-[240px] rounded-xl border border-[#C6C9CE] px-4 py-3 text-[13.5px] leading-6 text-[#17191C] placeholder:text-[#858A90] focus:outline-none focus:ring-2 focus:ring-[#383D42]/30 focus:border-[#383D42] resize-y font-sans"
      />

      <div className="flex items-center justify-between text-[11px] text-[#4A5058]">
        <span>{t.notebook.notesSavedLocal}</span>
        <span className="font-mono tabular-nums">
          {note.length} {t.notebook.notesCharCount}
        </span>
      </div>
    </div>
  );
}
