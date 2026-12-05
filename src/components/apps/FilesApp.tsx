import {
  ArrowUpDown,
  ExternalLink,
  FileText,
  Folder,
  FolderOpen,
  Image as ImageIcon,
  Play,
  Search,
} from 'lucide-react';
import { useMemo, useState } from 'react';
import { soundEngine } from '../../audio/soundEngine';
import { getCaseById } from '../../data/cases';
import { getLocalizedWorldFiles, localizeCase, useTranslation } from '../../i18n';
import { useGameStore } from '../../store/useGameStore';
import type { CaseDefinition, CaseFileItem, WorldFileItem } from '../../types/game';
import { InspectableTrigger } from '../ui/InspectableTrigger';
import { resolveIllustrationId, SimulatedIllustration } from '../ui/SimulatedIllustration';

type FolderFilter = 'all' | WorldFileItem['folder'];

interface FilesAppProps {
  caseDef?: CaseDefinition;
}

export function FilesApp({ caseDef }: FilesAppProps) {
  const screen = useGameStore((s) => s.screen);
  const reports = useGameStore((s) => s.reports);
  const readFileIds = useGameStore((s) => s.worldState.readFileIds);
  const markFileRead = useGameStore((s) => s.markFileRead);
  const navigateBrowser = useGameStore((s) => s.navigateBrowser);
  const viewReport = useGameStore((s) => s.viewReport);
  const startCase = useGameStore((s) => s.startCase);
  const { lang, t } = useTranslation();

  const isFreeRoam = screen === 'FREE_ROAM' || !caseDef;
  const worldFiles = useMemo(() => getLocalizedWorldFiles(lang), [lang]);
  const caseFiles = caseDef?.filesData;
  const files: CaseFileItem[] = useMemo(() => {
    if (!isFreeRoam && caseFiles && caseFiles.length > 0) {
      return caseFiles;
    }
    return worldFiles;
  }, [isFreeRoam, caseFiles, worldFiles]);

  const [selectedFolder, setSelectedFolder] = useState<FolderFilter>('all');
  const [selectedFileId, setSelectedFileId] = useState<string>(files[0]?.id ?? '');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<'default' | 'name'>('default');

  const folderItems: Array<{ key: FolderFilter; label: string }> = [
    { key: 'all', label: t.apps.files.allFolders },
    { key: 'Documentos', label: t.apps.files.folderDocs },
    { key: 'Downloads', label: t.apps.files.folderDownloads },
    { key: 'Imagens', label: lang === 'en' ? 'Images' : 'Imagens' },
    { key: 'Arquivos do Sistema', label: t.apps.files.folderSystem },
    ...(isFreeRoam ? [{ key: 'Casos Salvos' as const, label: t.apps.files.folderSavedCases }] : []),
  ];

  const getFolderLabel = (folder: WorldFileItem['folder']) => {
    return folderItems.find((f) => f.key === folder)?.label ?? folder;
  };

  const completedReports = Object.values(reports);
  const effectiveFolder = !isFreeRoam && selectedFolder === 'Casos Salvos' ? 'all' : selectedFolder;

  const filteredFiles = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = files.filter((f) => {
      if (effectiveFolder !== 'all' && f.folder !== effectiveFolder) return false;
      if (!q) return true;
      return `${f.filename} ${f.preview} ${f.content}`.toLowerCase().includes(q);
    });
    if (sortBy === 'name') {
      return [...list].sort((a, b) => a.filename.localeCompare(b.filename));
    }
    return list;
  }, [files, effectiveFolder, searchQuery, sortBy]);

  const activeFile =
    filteredFiles.find((f) => f.id === selectedFileId) ??
    filteredFiles[0] ??
    files[0];

  const folderPathLabel =
    effectiveFolder === 'all'
      ? lang === 'en'
        ? 'All'
        : 'Todos'
      : getFolderLabel(effectiveFolder);

  const resolvedImgId = activeFile?.imageVisual
    ? resolveIllustrationId(activeFile.imageVisual)
    : null;

  return (
    <div className="h-full flex flex-col sm:flex-row bg-[#191B1E] text-[#F2F2F0] overflow-hidden font-product">
      {/* Left Folders Sidebar */}
      <aside className="w-full sm:w-52 shrink-0 bg-[#111214] border-b sm:border-b-0 sm:border-r border-[#383D42] p-2 sm:p-2.5 flex sm:flex-col gap-1 overflow-x-auto sm:overflow-visible">
        <p className="hidden sm:block px-2 py-1 text-[11px] font-mono text-[#858A90]">
          {t.apps.files.foldersLabel}
        </p>
        {folderItems.map((folder) => {
          const active = effectiveFolder === folder.key;
          return (
            <button
              key={folder.key}
              type="button"
              onClick={() => {
                soundEngine.playClick();
                setSelectedFolder(folder.key);
              }}
              className={`shrink-0 sm:w-full flex items-center gap-2 px-2.5 py-2 rounded-md text-xs transition-colors cursor-pointer text-left whitespace-nowrap ${
                active
                  ? 'bg-[#292D32] text-[#F2F2F0] font-semibold ring-1 ring-[#383D42]'
                  : 'text-[#B4B7BA] hover:text-[#F2F2F0] hover:bg-[#222529]'
              }`}
            >
              {active ? (
                <FolderOpen className="w-3.5 h-3.5 shrink-0 text-[var(--accent)]" aria-hidden="true" />
              ) : (
                <Folder className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              )}
              <span className="truncate">{folder.label}</span>
            </button>
          );
        })}
      </aside>

      {/* Main Explorer Area */}
      <div className="flex-1 flex flex-col min-w-0 min-h-0">
        {/* Path Breadcrumb & Search Toolbar */}
        <div className="shrink-0 px-4 py-2 bg-[#222529] border-b border-[#383D42] flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono">
          <span className="text-[#B4B7BA] truncate">
            <span className="text-[#858A90]">Mesa OS / </span>
            {folderPathLabel}
          </span>

          {effectiveFolder !== 'Casos Salvos' && (
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1.5 bg-[#111214] border border-[#383D42] rounded-md px-2 py-1">
                <Search className="w-3 h-3 text-[#858A90]" aria-hidden="true" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={lang === 'en' ? 'Filter files...' : 'Filtrar arquivos...'}
                  className="w-28 sm:w-36 bg-transparent text-[11px] text-[#F2F2F0] placeholder:text-[#858A90] focus:outline-none"
                />
              </div>

              <button
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  setSortBy((prev) => (prev === 'default' ? 'name' : 'default'));
                }}
                title={lang === 'en' ? 'Sort files' : 'Ordenar arquivos'}
                className="inline-flex items-center gap-1 px-2 py-1 rounded-md bg-[#111214] border border-[#383D42] text-[#B4B7BA] hover:text-[#F2F2F0] cursor-pointer"
              >
                <ArrowUpDown className="w-3 h-3" aria-hidden="true" />
                <span>
                  {sortBy === 'name'
                    ? 'A–Z'
                    : lang === 'en'
                      ? 'Default'
                      : 'Padrão'}
                </span>
              </button>

              <span className="text-[#858A90] tabular-nums shrink-0 hidden sm:inline">
                {filteredFiles.length}{' '}
                {filteredFiles.length === 1
                  ? 'item'
                  : lang === 'en'
                    ? 'items'
                    : 'itens'}
              </span>
            </div>
          )}
        </div>

        {effectiveFolder === 'Casos Salvos' ? (
          <div className="flex-1 overflow-y-auto p-5 space-y-4">
            <div>
              <h2 className="font-display text-sm font-bold text-[#F2F2F0]">{t.apps.files.reportsTitle}</h2>
              <p className="text-xs text-[#858A90] mt-0.5">{t.apps.files.reportsSubtitle}</p>
            </div>

            {completedReports.length === 0 ? (
              <div className="border border-[#383D42] rounded-lg bg-[#222529] p-6 text-xs text-[#858A90] space-y-3">
                <p>{t.apps.files.reportsEmpty}</p>
                <button
                  type="button"
                  onClick={() => startCase('case-01-oferta-imperdivel')}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md bg-[var(--accent)] hover:bg-[var(--accent-strong)] text-[var(--accent-ink)] text-xs font-semibold cursor-pointer transition-colors whitespace-nowrap"
                >
                  <Play className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{t.apps.files.startCase1Btn}</span>
                </button>
              </div>
            ) : (
              <div className="bg-[#222529] border border-[#383D42] rounded-lg divide-y divide-[#383D42] overflow-hidden">
                {completedReports.map((rep) => {
                  const rawCase = getCaseById(rep.caseId);
                  const localized = rawCase ? localizeCase(rawCase, lang) : undefined;
                  return (
                    <div
                      key={rep.caseId}
                      className="px-4 py-3.5 flex items-center justify-between gap-4"
                    >
                      <div className="min-w-0">
                        <p className="text-xs font-semibold text-[#F2F2F0] truncate">
                          {localized?.title ?? rep.caseId}
                        </p>
                        <p className="text-[11px] font-mono tabular-nums text-[#858A90] mt-0.5">
                          {t.apps.files.gradePrefix} {rep.score.grade} ({rep.score.total}/100) ·{' '}
                          {rep.isCorrect
                            ? t.apps.files.verdictRight
                            : t.apps.files.verdictWrong}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => viewReport(rep.caseId)}
                        className="px-3 py-1.5 rounded-md bg-[#292D32] hover:bg-[#383D42] border border-[#383D42] text-xs text-[#F2F2F0] cursor-pointer shrink-0 transition-colors whitespace-nowrap"
                      >
                        {t.apps.files.openReportBtn}
                      </button>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        ) : (
          <div className="flex-1 min-h-0 grid grid-cols-1 md:grid-cols-12">
            {/* File list */}
            <div className="md:col-span-5 border-b md:border-b-0 md:border-r border-[#383D42] overflow-y-auto divide-y divide-[#383D42]/60 p-1.5 space-y-1">
              {filteredFiles.length === 0 ? (
                <p className="p-4 text-xs text-[#858A90] text-center">{t.apps.files.noFileSelected}</p>
              ) : (
                filteredFiles.map((file) => {
                  const isSelected = activeFile?.id === file.id;
                  const isRead = readFileIds.includes(file.id);
                  const ext = file.filename.includes('.')
                    ? file.filename.split('.').pop()?.toUpperCase()
                    : 'TXT';
                  const isImg = file.extension === 'img' || Boolean(file.imageVisual);

                  return (
                    <button
                      key={file.id}
                      type="button"
                      onClick={() => {
                        soundEngine.playClick();
                        setSelectedFileId(file.id);
                        markFileRead(file.id);
                      }}
                      className={`w-full text-left p-3 rounded-lg transition-colors cursor-pointer ${
                        isSelected
                          ? 'bg-[#292D32] ring-1 ring-[var(--accent)]/60'
                          : 'hover:bg-[#222529]'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-2 text-xs font-mono text-[#F2F2F0] min-w-0">
                          {isImg ? (
                            <ImageIcon
                              className={`w-3.5 h-3.5 shrink-0 ${
                                isSelected ? 'text-[var(--accent)]' : 'text-[#858A90]'
                              }`}
                              aria-hidden="true"
                            />
                          ) : (
                            <FileText
                              className={`w-3.5 h-3.5 shrink-0 ${
                                isSelected ? 'text-[var(--accent)]' : 'text-[#858A90]'
                              }`}
                              aria-hidden="true"
                            />
                          )}
                          <span className="truncate">{file.filename}</span>
                        </span>
                        <div className="flex items-center gap-1.5 shrink-0 text-[10px] font-mono">
                          {!isRead && (
                            <span className="text-[var(--accent)]">{t.apps.files.newBadge}</span>
                          )}
                          <span className="text-[#858A90]">{ext}</span>
                        </div>
                      </div>
                      <p className="text-[11px] text-[#B4B7BA] mt-1 line-clamp-2">{file.preview}</p>
                      <p className="text-[10px] font-mono tabular-nums text-[#858A90] mt-1">
                        {getFolderLabel(file.folder)} · {file.sizeLabel}
                      </p>
                    </button>
                  );
                })
              )}
            </div>

            {/* File Content Viewer & Metadata */}
            <div className="md:col-span-7 overflow-y-auto p-5 space-y-4 bg-[#111214]">
              {activeFile ? (
                <>
                  <div className="border-b border-[#383D42] pb-3 flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <p className="font-mono text-xs font-semibold text-[#F2F2F0]">
                        {activeFile.filename}
                      </p>
                      <p className="text-[11px] font-mono text-[#858A90] mt-0.5 tabular-nums">
                        {getFolderLabel(activeFile.folder)} · {activeFile.sizeLabel} ·{' '}
                        {activeFile.modifiedLabel}
                      </p>
                    </div>
                    {activeFile.linkedUrl && (
                      <button
                        type="button"
                        onClick={() => navigateBrowser(activeFile.linkedUrl!)}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-[var(--accent)] hover:bg-[var(--accent-strong)] text-[var(--accent-ink)] text-xs font-semibold cursor-pointer transition-colors whitespace-nowrap"
                      >
                        <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>{t.apps.files.openExternalLink}</span>
                      </button>
                    )}
                  </div>

                  {resolvedImgId && (
                    <div className="rounded-xl overflow-hidden border border-[#383D42] aspect-video bg-[#0B0C0E]">
                      <SimulatedIllustration
                        id={resolvedImgId}
                        alt={activeFile.filename}
                        className="w-full h-full border-0 rounded-none"
                      />
                    </div>
                  )}

                  <InspectableTrigger
                    evidenceId={!isFreeRoam ? activeFile.evidenceId : undefined}
                    label={
                      activeFile.inspectLabel ??
                      (lang === 'en'
                        ? 'Inspect local file details'
                        : 'Examinar detalhes deste arquivo')
                    }
                    variant="dark"
                    className={
                      !isFreeRoam && activeFile.evidenceId
                        ? 'p-4 rounded-lg bg-[#191B1E] border border-[#383D42]'
                        : 'p-4 rounded-lg bg-[#191B1E] border border-[#383D42]/80'
                    }
                  >
                    <pre className="whitespace-pre-wrap font-mono text-xs text-[#B4B7BA] leading-relaxed">
                      {activeFile.content}
                    </pre>
                  </InspectableTrigger>
                </>
              ) : (
                <p className="text-xs text-[#858A90]">{t.apps.files.noFileSelected}</p>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
