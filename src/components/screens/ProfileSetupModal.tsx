import { Camera, Check, Trash2, UserCheck, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { useTranslation } from '../../i18n';
import { normalizeAvatarImageFile } from '../../persistence/mediaDb';
import { DEFAULT_PLAYER_PROFILE, sanitizePlayerHandle } from '../../persistence/saveMigration';
import { useGameStore } from '../../store/useGameStore';
import { PixelPortrait } from '../ui/PixelPortrait';

export function ProfileSetupModal() {
  const isOpen = useGameStore((s) => s.isProfileModalOpen);
  const intent = useGameStore((s) => s.profileModalIntent);
  const closeProfileModal = useGameStore((s) => s.closeProfileModal);
  const playerProfile = useGameStore((s) => s.playerProfile);
  const playerAvatarDataUrl = useGameStore((s) => s.playerAvatarDataUrl);
  const savePlayerProfile = useGameStore((s) => s.savePlayerProfile);
  const { lang, t } = useTranslation();

  const [displayName, setDisplayName] = useState(playerProfile.displayName);
  const [handle, setHandle] = useState(playerProfile.handle);
  const [bio, setBio] = useState(playerProfile.bio);
  const [draftAvatarUrl, setDraftAvatarUrl] = useState<string | null>(playerAvatarDataUrl);
  const [removeAvatar, setRemoveAvatar] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [isSaving, setIsSaving] = useState(false);

  const fileInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    setDisplayName(
      playerProfile.isDefaultIdentity && intent !== 'edit' ? '' : playerProfile.displayName
    );
    setHandle(playerProfile.isDefaultIdentity && intent !== 'edit' ? '' : playerProfile.handle);
    setBio(playerProfile.bio);
    setDraftAvatarUrl(playerAvatarDataUrl);
    setRemoveAvatar(false);
    setUploadError(null);
  }, [isOpen, intent, playerProfile, playerAvatarDataUrl]);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        closeProfileModal();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, closeProfileModal]);

  if (!isOpen) return null;

  const previewName = displayName.trim() || DEFAULT_PLAYER_PROFILE.displayName;
  const previewHandle = sanitizePlayerHandle(handle || DEFAULT_PLAYER_PROFILE.handle);
  const activeAvatar = draftAvatarUrl && !removeAvatar ? draftAvatarUrl : null;
  const isDefaultPreview =
    (!handle.trim() && !displayName.trim()) ||
    (playerProfile.isDefaultIdentity && previewHandle === DEFAULT_PLAYER_PROFILE.handle);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadError(null);
    try {
      const processed = await normalizeAvatarImageFile(file);
      setDraftAvatarUrl(processed);
      setRemoveAvatar(false);
    } catch (err) {
      setUploadError(
        err instanceof Error
          ? err.message
          : lang === 'en'
            ? 'Could not process this image.'
            : 'Não foi possível processar esta imagem.'
      );
    } finally {
      e.target.value = '';
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    try {
      await savePlayerProfile({
        displayName: previewName,
        handle: previewHandle,
        bio,
        avatarDataUrl: draftAvatarUrl !== playerAvatarDataUrl ? draftAvatarUrl : undefined,
        removeAvatar,
        useDefault: false,
      });
    } finally {
      setIsSaving(false);
    }
  };

  const handleSkipDefault = async () => {
    setIsSaving(true);
    try {
      await savePlayerProfile({
        displayName: DEFAULT_PLAYER_PROFILE.displayName,
        handle: DEFAULT_PLAYER_PROFILE.handle,
        bio: DEFAULT_PLAYER_PROFILE.bio,
        useDefault: true,
      });
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-xs p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="profile-modal-title"
      onClick={closeProfileModal}
    >
      <div
        className="w-full max-w-lg bg-[#191B1E] border border-[#383D42] rounded-lg shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-4 border-b border-[#383D42] flex items-center justify-between gap-4 bg-[#222529]">
          <div>
            <p className="text-[11px] font-mono uppercase tracking-wider text-[#858A90]">
              {intent === 'edit' ? t.profile.titleEdit : t.profile.titleOnboarding}
            </p>
            <h2 id="profile-modal-title" className="text-xl font-display font-bold text-[#F2F2F0]">
              {t.profile.titleEdit}
            </h2>
          </div>
          <button
            type="button"
            onClick={closeProfileModal}
            aria-label={t.common.close}
            className="p-2 rounded-sm text-[#858A90] hover:text-[#F2F2F0] hover:bg-[#292D32] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-5">
          {/* Avatar preview & upload */}
          <div className="flex items-center gap-4 border-b border-[#383D42] pb-5">
            <PixelPortrait
              characterId={isDefaultPreview ? 'alex-menezes' : previewHandle}
              name={previewName}
              imageUrl={activeAvatar ?? undefined}
              size={64}
              rounded="full"
              animateBlink={!activeAvatar}
            />

            <div className="min-w-0 flex-1 space-y-2">
              <div>
                <p className="text-sm font-semibold text-[#F2F2F0] truncate">{previewName}</p>
                <p className="text-xs font-mono text-[#858A90] truncate">{previewHandle}</p>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/png,image/jpeg,image/webp"
                  onChange={handleFileChange}
                  className="hidden"
                />
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-sm border border-[#383D42] hover:bg-[#222529] text-xs font-medium text-[#F2F2F0] cursor-pointer whitespace-nowrap"
                >
                  <Camera className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{t.profile.uploadAvatarBtn}</span>
                </button>

                {activeAvatar && (
                  <button
                    type="button"
                    onClick={() => {
                      setDraftAvatarUrl(null);
                      setRemoveAvatar(true);
                    }}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-sm bg-[#E05252]/12 hover:bg-[#E05252]/20 border border-[#E05252]/30 text-xs text-rose-300 cursor-pointer whitespace-nowrap"
                  >
                    <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{t.profile.removeAvatarBtn}</span>
                  </button>
                )}
              </div>
            </div>
          </div>

          {uploadError && (
            <p className="text-xs text-rose-300 bg-[#E05252]/10 border border-[#E05252]/25 rounded-sm p-3">
              {uploadError}
            </p>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label htmlFor="profile-display-name" className="text-xs font-medium text-[#B4B7BA] block">
                {t.profile.displayNameLabel}
              </label>
              <input
                id="profile-display-name"
                type="text"
                maxLength={36}
                value={displayName}
                onChange={(e) => setDisplayName(e.target.value)}
                placeholder={DEFAULT_PLAYER_PROFILE.displayName}
                className="w-full bg-[#111214] border border-[#383D42] rounded-sm px-3 py-2 text-sm text-[#F2F2F0] placeholder:text-[#858A90] focus:border-[#E9EAEC] focus:outline-none"
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="profile-handle" className="text-xs font-medium text-[#B4B7BA] block">
                {t.profile.handleLabel}
              </label>
              <input
                id="profile-handle"
                type="text"
                maxLength={25}
                value={handle}
                onChange={(e) => setHandle(e.target.value)}
                placeholder={DEFAULT_PLAYER_PROFILE.handle}
                className="w-full bg-[#111214] border border-[#383D42] rounded-sm px-3 py-2 text-sm font-mono text-[#F2F2F0] placeholder:text-[#858A90] focus:border-[#E9EAEC] focus:outline-none"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label htmlFor="profile-bio" className="text-xs font-medium text-[#B4B7BA] block">
              {t.profile.bioLabel}
            </label>
            <textarea
              id="profile-bio"
              rows={2}
              maxLength={180}
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              className="w-full bg-[#111214] border border-[#383D42] rounded-sm px-3 py-2 text-xs text-[#F2F2F0] placeholder:text-[#858A90] focus:border-[#E9EAEC] focus:outline-none resize-none"
            />
          </div>

          <p className="text-[11px] text-[#858A90] leading-relaxed">{t.profile.subtitle}</p>

          <div className="pt-4 border-t border-[#383D42] flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              disabled={isSaving}
              onClick={() => void handleSkipDefault()}
              className="px-3.5 py-2 rounded-sm text-xs font-medium text-[#B4B7BA] hover:text-[#F2F2F0] border border-[#383D42] hover:bg-[#222529] cursor-pointer whitespace-nowrap"
            >
              {t.profile.useDefaultBtn}
            </button>

            <button
              type="submit"
              disabled={isSaving}
              className="inline-flex items-center gap-2 px-5 py-2 rounded-sm bg-[#E9EAEC] hover:bg-[#F2F2F0] text-[#17191C] text-xs font-semibold cursor-pointer disabled:opacity-50 whitespace-nowrap transition-colors"
            >
              {intent === 'edit' ? (
                <Check className="w-3.5 h-3.5" aria-hidden="true" />
              ) : (
                <UserCheck className="w-3.5 h-3.5" aria-hidden="true" />
              )}
              <span>
                {intent === 'edit' ? t.profile.saveChangesBtn : t.profile.saveContinueBtn}
              </span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
