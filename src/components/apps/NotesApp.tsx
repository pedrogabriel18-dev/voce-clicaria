import { ArrowLeft, Check, Copy, FilePlus2, NotebookPen, Search, Trash2 } from 'lucide-react';
import { useEffect, useState } from 'react';
import { soundEngine } from '../../audio/soundEngine';
import { useTranslation } from '../../i18n';
import { useGameStore } from '../../store/useGameStore';

export function NotesApp() {
  const notes = useGameStore((s) => s.worldState.notes);
  const saveWorldNote = useGameStore((s) => s.saveWorldNote);
  const createWorldNote = useGameStore((s) => s.createWorldNote);
  const deleteWorldNote = useGameStore((s) => s.deleteWorldNote);
  const { lang, t } = useTranslation();

  const [selectedId, setSelectedId] = useState<string>(notes[0]?.id ?? '');
  const [mobileShowList, setMobileShowList] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [copied, setCopied] = useState(false);

  const q = searchQuery.trim().toLowerCase();
  const filteredNotes = q
    ? notes.filter(
        (n) =>
          n.title.toLowerCase().includes(q) || n.body.toLowerCase().includes(q)
      )
    : notes;

  const activeNote =
    filteredNotes.find((n) => n.id === selectedId) ??
    notes.find((n) => n.id === selectedId) ??
    filteredNotes[0] ??
    notes[0];

  const [draftTitle, setDraftTitle] = useState(activeNote?.title ?? '');
  const [draftBody, setDraftBody] = useState(activeNote?.body ?? '');

  useEffect(() => {
    if (activeNote) {
      setSelectedId(activeNote.id);
      setDraftTitle(activeNote.title);
      setDraftBody(activeNote.body);
      setCopied(false);
    }
  }, [activeNote?.id]);

  const handleCreate = () => {
    const newId = createWorldNote();
    setSelectedId(newId);
    setMobileShowList(false);
  };

  const handleCopy = () => {
    if (!activeNote) return;
    soundEngine.playClick();
    void navigator.clipboard?.writeText(`${draftTitle}\n\n${draftBody}`.trim()).catch(() => {});
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1600);
  };

  const wordCount = draftBody.trim() ? draftBody.trim().split(/\s+/).length : 0;

  return (
    <div className="h-full flex flex-col sm:flex-row bg-[#191B1E] text-[#F2F2F0] overflow-hidden font-product">
      {/* Left Note Index */}
      <aside
        className={`${
          mobileShowList ? 'flex flex-1 sm:flex-none' : 'hidden sm:flex'
        } w-full sm:w-56 shrink-0 bg-[#111214] sm:border-r border-[#383D42] flex-col min-h-0`}
      >
        <div className="p-3 border-b border-[#383D42] flex items-center justify-between">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#F2F2F0] tabular-nums">
            <NotebookPen className="w-3.5 h-3.5 text-[var(--accent)]" aria-hidden="true" />
            <span>
              {t.apps.notes.headerCount} ({notes.length})
            </span>
          </span>
          <button
            type="button"
            onClick={handleCreate}
            aria-label={t.apps.notes.newNoteBtn}
            title={t.apps.notes.newNoteBtn}
            className="p-1.5 rounded-md bg-[var(--accent)] hover:bg-[var(--accent-strong)] text-[var(--accent-ink)] transition-colors cursor-pointer"
          >
            <FilePlus2 className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="p-2 border-b border-[#383D42]">
          <div className="flex items-center gap-1.5 bg-[#191B1E] border border-[#383D42] rounded-md px-2 py-1">
            <Search className="w-3 h-3 text-[#858A90] shrink-0" aria-hidden="true" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={lang === 'en' ? 'Search notes...' : 'Buscar notas...'}
              className="w-full bg-transparent text-xs text-[#F2F2F0] placeholder:text-[#858A90] focus:outline-none"
            />
          </div>
        </div>

        <div className="flex-1 overflow-y-auto divide-y divide-[#383D42]/60 p-1.5 space-y-0.5">
          {filteredNotes.length === 0 ? (
            <p className="p-3 text-xs text-[#858A90] text-center">{t.apps.notes.emptyState}</p>
          ) : (
            filteredNotes.map((n) => {
              const selected = activeNote?.id === n.id;
              return (
                <button
                  key={n.id}
                  type="button"
                  onClick={() => {
                    soundEngine.playClick();
                    setSelectedId(n.id);
                    setMobileShowList(false);
                  }}
                  className={`w-full text-left px-3 py-2.5 rounded-md transition-colors cursor-pointer ${
                    selected
                      ? 'bg-[#292D32] text-[#F2F2F0] ring-1 ring-[var(--accent)]/45'
                      : 'text-[#B4B7BA] hover:bg-[#222529]'
                  }`}
                >
                  <p className="text-xs font-semibold text-[#F2F2F0] truncate">
                    {n.title || t.apps.notes.untitled}
                  </p>
                  <p className="text-[10px] font-mono tabular-nums text-[#858A90] mt-0.5 truncate">
                    {n.updatedAt}
                  </p>
                </button>
              );
            })
          )}
        </div>
      </aside>

      {/* Cool Ruled Notepad Sheet */}
      {activeNote ? (
        <div
          className={`${
            mobileShowList ? 'hidden sm:flex' : 'flex'
          } flex-1 flex-col min-w-0 min-h-0 archival-ruled text-[#17191C]`}
        >
          <div className="px-4 sm:px-6 py-3 bg-[#E2E5E9] border-b border-[#C6C9CE] flex items-center justify-between gap-2 sm:gap-3">
            <button
              type="button"
              onClick={() => setMobileShowList(true)}
              aria-label={t.apps.notes.headerCount}
              className="sm:hidden p-1.5 -ml-1 rounded-md text-[#4A5058] hover:text-[#17191C] hover:bg-black/5 cursor-pointer shrink-0"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <input
              type="text"
              value={draftTitle}
              onChange={(e) => {
                const v = e.target.value;
                setDraftTitle(v);
                saveWorldNote({ id: activeNote.id, title: v, body: draftBody });
              }}
              placeholder={t.apps.notes.titlePlaceholder}
              className="flex-1 bg-transparent font-display text-base font-bold text-[#17191C] placeholder:text-[#858A90] focus:outline-none min-w-0"
            />
            <span className="hidden md:inline text-[11px] font-mono tabular-nums text-[#4A5058] shrink-0">
              {wordCount} {lang === 'en' ? 'words' : 'palavras'} · {activeNote.updatedAt}
            </span>
            <button
              type="button"
              onClick={handleCopy}
              aria-label={lang === 'en' ? 'Copy note text' : 'Copiar texto da nota'}
              title={lang === 'en' ? 'Copy note text' : 'Copiar texto da nota'}
              className="p-1.5 rounded-md text-[#4A5058] hover:text-[#17191C] hover:bg-black/5 transition-colors cursor-pointer"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-[#1F5E3B]" /> : <Copy className="w-3.5 h-3.5" />}
            </button>
            {notes.length > 1 && (
              <button
                type="button"
                onClick={() => deleteWorldNote(activeNote.id)}
                aria-label={t.apps.notes.deleteNoteBtn}
                title={t.apps.notes.deleteNoteBtn}
                className="p-1.5 rounded-md text-[#4A5058] hover:text-[#E05252] hover:bg-[#E05252]/12 transition-colors cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          <div
            className="flex-1 min-h-0 flex"
            style={{
              backgroundImage:
                'linear-gradient(to right, transparent 0, transparent 36px, rgba(185, 74, 72, 0.16) 36px, rgba(185, 74, 72, 0.16) 37px, transparent 37px)',
            }}
          >
            <textarea
              value={draftBody}
              onChange={(e) => {
                const v = e.target.value;
                setDraftBody(v);
                saveWorldNote({ id: activeNote.id, title: draftTitle, body: v });
              }}
              placeholder={t.apps.notes.bodyPlaceholder}
              className="flex-1 w-full bg-transparent pl-12 pr-6 py-4 text-xs sm:text-sm text-[#17191C] placeholder:text-[#858A90] leading-[28px] focus:outline-none resize-none font-sans"
            />
          </div>
        </div>
      ) : (
        <div className="flex-1 flex items-center justify-center text-xs text-[#858A90]">
          {t.apps.notes.emptyState}
        </div>
      )}
    </div>
  );
}
