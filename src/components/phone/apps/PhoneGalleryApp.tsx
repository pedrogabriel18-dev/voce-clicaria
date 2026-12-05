import { Check, ChevronLeft, FolderOpen, Image as ImageIcon, Search } from 'lucide-react';
import { useMemo, useState } from 'react';
import { soundEngine } from '../../../audio/soundEngine';
import { getLocalizedWorldFiles, localizeCase, useTranslation } from '../../../i18n';
import { useGameStore } from '../../../store/useGameStore';
import type { CaseDefinition } from '../../../types/game';
import {
  resolveIllustrationId,
  SimulatedIllustration,
  type SimulatedIllustrationId,
} from '../../ui/SimulatedIllustration';

interface PhoneGalleryAppProps {
  caseDef?: CaseDefinition | null;
}

interface GalleryItem {
  id: string;
  title: string;
  sourceLabel: string;
  dateLabel: string;
  illustrationId: SimulatedIllustrationId;
  caption: string;
  evidenceId?: string;
}

export function PhoneGalleryApp({ caseDef }: PhoneGalleryAppProps) {
  const { lang, t } = useTranslation();
  const playerProfile = useGameStore((s) => s.playerProfile);
  const activeInvestigation = useGameStore((s) => s.activeInvestigation);
  const inspectEvidence = useGameStore((s) => s.inspectEvidence);
  const openWindow = useGameStore((s) => s.openWindow);
  const setPhoneOpen = useGameStore((s) => s.setPhoneOpen);

  const [selectedId, setSelectedId] = useState<string | null>(null);

  const isCaseMode = Boolean(caseDef && activeInvestigation);
  const discoveredIds = activeInvestigation?.discoveredEvidenceIds ?? [];

  const galleryItems: GalleryItem[] = useMemo(() => {
    const items: GalleryItem[] = [];
    const seen = new Set<string>();

    if (isCaseMode && caseDef) {
      const localized = localizeCase(caseDef, lang, playerProfile.displayName);

      localized.socialData?.forEach((profile) => {
        profile.posts.forEach((post) => {
          const illo = resolveIllustrationId(post.image);
          if (illo && !seen.has(`soc-${post.id}`)) {
            seen.add(`soc-${post.id}`);
            items.push({
              id: `soc-${post.id}`,
              title: profile.displayName,
              sourceLabel: 'ConectaBR',
              dateLabel: post.timestamp,
              illustrationId: illo,
              caption: post.caption,
              evidenceId: post.evidenceId,
            });
          }
        });
      });

      localized.browserData?.pages.forEach((page) => {
        const illo = resolveIllustrationId(page.heroImage);
        if (illo && !seen.has(`web-${page.url}`)) {
          seen.add(`web-${page.url}`);
          items.push({
            id: `web-${page.url}`,
            title: page.siteName,
            sourceLabel: 'NavegaBR',
            dateLabel: page.url.replace(/^https?:\/\//, ''),
            illustrationId: illo,
            caption: page.heroTitle,
            evidenceId: page.heroEvidenceId,
          });
        }
      });
    }

    getLocalizedWorldFiles(lang).forEach((f) => {
      const illo = resolveIllustrationId(f.imageVisual);
      if (illo && !seen.has(f.id)) {
        seen.add(f.id);
        items.push({
          id: f.id,
          title: f.filename,
          sourceLabel: lang === 'en' ? 'Local Images' : 'Imagens Locais',
          dateLabel: f.modifiedLabel,
          illustrationId: illo,
          caption: f.preview,
        });
      }
    });

    if (items.length === 0) {
      items.push({
        id: 'fallback-desk',
        title: lang === 'en' ? 'Desk Snapshot' : 'Captura da Bancada',
        sourceLabel: 'Mesa OS',
        dateLabel: lang === 'en' ? 'Saved' : 'Salva',
        illustrationId: 'office_workspace',
        caption: lang === 'en' ? 'Late-night workstation reference.' : 'Referência da bancada noturna.',
      });
    }

    return items;
  }, [isCaseMode, caseDef, lang, playerProfile.displayName]);

  const selected = selectedId ? galleryItems.find((g) => g.id === selectedId) ?? null : null;

  if (selected) {
    const isInspected = selected.evidenceId ? discoveredIds.includes(selected.evidenceId) : false;
    return (
      <div className="h-full flex flex-col bg-[#111214]">
        <div className="shrink-0 px-3 py-2.5 border-b border-[#383D42] bg-[#191B1E] flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => {
              soundEngine.playPhoneTap();
              setSelectedId(null);
            }}
            className="inline-flex items-center gap-1 text-xs font-medium text-[#B4B7BA] hover:text-[#F2F2F0] cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" aria-hidden="true" />
            <span>{t.phone.backBtn}</span>
          </button>
          <span className="text-[11px] font-mono text-[#858A90] truncate">{selected.title}</span>
          <button
            type="button"
            onClick={() => {
              openWindow('files');
              setPhoneOpen(false);
            }}
            title={t.phone.gallery.openFilesOnPc}
            className="p-1.5 rounded-md bg-[#222529] hover:bg-[#292D32] text-[#B4B7BA] cursor-pointer"
          >
            <FolderOpen className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-3.5 space-y-3">
          <div className="rounded-xl overflow-hidden border border-[#383D42] aspect-[16/10] bg-black">
            <SimulatedIllustration
              id={selected.illustrationId}
              alt={selected.title}
              className="w-full h-full border-0 rounded-none"
            />
          </div>

          <div className="rounded-xl bg-[#191B1E] border border-[#383D42] p-3 space-y-1.5 text-xs">
            <p className="font-semibold text-[#F2F2F0]">{selected.title}</p>
            <p className="text-[11px] font-mono text-[#858A90]">
              {selected.sourceLabel} · {selected.dateLabel}
            </p>
            <p className="text-xs text-[#B4B7BA] leading-relaxed pt-1">{selected.caption}</p>
          </div>

          {isCaseMode && selected.evidenceId && (
            <button
              type="button"
              onClick={() => inspectEvidence(selected.evidenceId!, true)}
              className={`w-full inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl text-xs font-semibold cursor-pointer border ${
                isInspected
                  ? 'bg-[#4FA373]/18 border-[#4FA373]/35 text-[#4FA373]'
                  : 'bg-[#292D32] hover:bg-[#383D42] border-[#4A5058] text-[#F2F2F0]'
              }`}
            >
              {isInspected ? <Check className="w-3.5 h-3.5" /> : <Search className="w-3.5 h-3.5" />}
              <span>
                {isInspected ? t.phone.messages.clueRecorded : t.phone.messages.inspectClue}
              </span>
            </button>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="h-full flex flex-col bg-[#111214]">
      <div className="shrink-0 px-3.5 py-2.5 border-b border-[#383D42] bg-[#191B1E] flex items-center justify-between text-[11px] font-mono text-[#858A90]">
        <span className="inline-flex items-center gap-1.5">
          <ImageIcon className="w-3.5 h-3.5 text-[#B4B7BA]" aria-hidden="true" />
          <span>{t.phone.gallery.title}</span>
        </span>
        <span className="tabular-nums">{galleryItems.length}</span>
      </div>

      <div className="flex-1 overflow-y-auto p-3">
        <div className="grid grid-cols-2 gap-2.5">
          {galleryItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                soundEngine.playPhoneTap();
                setSelectedId(item.id);
              }}
              className="text-left rounded-xl overflow-hidden bg-[#191B1E] border border-[#383D42] hover:border-[#E9EAEC]/60 transition-colors cursor-pointer group"
            >
              <div className="aspect-[4/3] bg-black overflow-hidden">
                <SimulatedIllustration
                  id={item.illustrationId}
                  alt={item.title}
                  className="w-full h-full border-0 rounded-none"
                />
              </div>
              <div className="p-2">
                <p className="text-[11px] font-semibold text-[#F2F2F0] truncate group-hover:text-white">
                  {item.title}
                </p>
                <p className="text-[10px] font-mono text-[#858A90] truncate">{item.sourceLabel}</p>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
