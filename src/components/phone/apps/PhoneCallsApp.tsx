import {
  Delete,
  Phone,
  PhoneCall,
  PhoneIncoming,
  PhoneMissed,
  PhoneOff,
  PhoneOutgoing,
  ShieldCheck,
} from 'lucide-react';
import { useMemo, useState } from 'react';
import { soundEngine } from '../../../audio/soundEngine';
import { derivePhoneContacts } from '../../../engine/phoneContacts';
import { useTranslation } from '../../../i18n';
import { useGameStore } from '../../../store/useGameStore';
import type { CaseDefinition } from '../../../types/game';
import { PixelPortrait } from '../../ui/PixelPortrait';

interface PhoneCallsAppProps {
  caseDef?: CaseDefinition | null;
}

interface CallLogItem {
  id: string;
  contactName: string;
  characterId?: string;
  phoneNumber: string;
  direction: 'incoming' | 'outgoing' | 'missed';
  timeLabel: string;
  note?: string;
  evidenceId?: string;
}

export function PhoneCallsApp({ caseDef }: PhoneCallsAppProps) {
  const { lang, t } = useTranslation();
  const playerProfile = useGameStore((s) => s.playerProfile);
  const triggeredEventIds = useGameStore((s) => s.worldState.triggeredEventIds);
  const reports = useGameStore((s) => s.reports);
  const activeInvestigation = useGameStore((s) => s.activeInvestigation);
  const inspectPhoneContact = useGameStore((s) => s.inspectPhoneContact);

  const [tab, setTab] = useState<'recent' | 'keypad'>('recent');
  const [dialedNumber, setDialedNumber] = useState('');
  const [activeCall, setActiveCall] = useState<{
    name: string;
    number: string;
    note?: string;
  } | null>(null);
  const [sessionLogs, setSessionLogs] = useState<CallLogItem[]>([]);

  const contacts = useMemo(
    () =>
      derivePhoneContacts({
        lang,
        playerProfile,
        triggeredEventIds,
        reports,
        caseDef,
      }),
    [lang, playerProfile, triggeredEventIds, reports, caseDef]
  );

  const baseLogs: CallLogItem[] = useMemo(() => {
    const withNumbers = contacts.filter((c) => Boolean(c.phoneNumber));
    const list: CallLogItem[] = withNumbers.map((c, idx) => ({
      id: `call-${c.id}`,
      contactName: c.name,
      characterId: c.characterId ?? c.id,
      phoneNumber: c.phoneNumber!,
      direction: idx === 0 ? 'missed' : idx % 2 === 0 ? 'outgoing' : 'incoming',
      timeLabel: idx === 0 ? '19:40' : idx === 1 ? '16:12' : '11:05',
      note: c.verificationNote,
      evidenceId: c.evidenceId,
    }));

    if (list.length === 0) {
      list.push({
        id: 'call-natan-default',
        contactName: 'Natan Rocha',
        characterId: 'natan-rocha',
        phoneNumber: '+55 (84) 99812-4019',
        direction: 'incoming',
        timeLabel: '18:55',
        note:
          lang === 'en'
            ? 'Local workstation support contact.'
            : 'Contato local de suporte da bancada.',
      });
    }
    return list;
  }, [contacts, lang]);

  const allLogs = [...sessionLogs, ...baseLogs];
  const isCaseMode = Boolean(caseDef && activeInvestigation);

  const placeCall = (name: string, number: string, note?: string) => {
    const cleaned = number.trim();
    if (!cleaned) return;
    soundEngine.playPhoneDial();
    setActiveCall({ name, number: cleaned, note });
    setSessionLogs((prev) => [
      {
        id: `call-out-${Date.now()}`,
        contactName: name,
        phoneNumber: cleaned,
        direction: 'outgoing',
        timeLabel: lang === 'en' ? 'Now' : 'Agora',
        note,
      },
      ...prev,
    ]);
  };

  const handleDialSubmit = () => {
    if (!dialedNumber.trim()) return;
    const digitsOnly = dialedNumber.replace(/\D/g, '');
    const match = contacts.find(
      (c) => c.phoneNumber && c.phoneNumber.replace(/\D/g, '').includes(digitsOnly)
    );
    placeCall(
      match?.name ?? (lang === 'en' ? 'External Number' : 'Número Discado'),
      dialedNumber,
      match?.verificationNote ??
        (lang === 'en'
          ? 'Sandbox offline line: calls remain simulated inside the local environment.'
          : 'Linha isolada da bancada: chamadas permanecem simuladas no ambiente local.')
    );
  };

  if (activeCall) {
    return (
      <div className="h-full flex flex-col justify-between bg-[#111214] p-5 text-center">
        <div className="pt-4 space-y-2">
          <p className="text-[10.5px] font-mono text-[#4FA373]">
            {t.phone.calls.callingStatus}
          </p>
          <h3 className="font-display text-lg font-bold text-[#F2F2F0]">{activeCall.name}</h3>
          <p className="text-xs font-mono tabular-nums text-[#858A90]">{activeCall.number}</p>
        </div>

        <div className="rounded-xl bg-[#191B1E] border border-[#383D42] p-3.5 text-left space-y-1.5">
          <p className="text-[10.5px] font-mono text-[#B4B7BA]">
            {t.phone.calls.lineNoticeTitle}
          </p>
          <p className="text-xs text-[#B4B7BA] leading-relaxed">
            {activeCall.note ??
              (lang === 'en'
                ? 'Line rings without external carrier access in sandbox mode.'
                : 'A linha chama em modo simulado, sem acesso à operadora externa.')}
          </p>
        </div>

        <div className="pb-3 flex justify-center">
          <button
            type="button"
            onClick={() => {
              soundEngine.playPhoneClose();
              setActiveCall(null);
            }}
            aria-label={t.phone.calls.hangUp}
            className="w-12 h-12 rounded-full bg-[#E05252] hover:bg-[#E05252]/90 text-white flex items-center justify-center shadow-lg cursor-pointer transition-colors"
          >
            <PhoneOff className="w-5 h-5" />
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="h-full flex flex-col bg-[#111214]">
      <div className="shrink-0 p-2 border-b border-[#383D42] bg-[#191B1E] grid grid-cols-2 gap-1.5">
        {(
          [
            { id: 'recent', label: t.phone.calls.recentTab },
            { id: 'keypad', label: t.phone.calls.keypadTab },
          ] as const
        ).map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => {
              soundEngine.playPhoneTap();
              setTab(item.id);
            }}
            className={`py-1.5 rounded-lg text-xs font-medium cursor-pointer transition-colors ${
              tab === item.id
                ? 'bg-[#E9EAEC] text-[#17191C] font-semibold'
                : 'bg-[#222529] text-[#858A90] hover:text-[#F2F2F0]'
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      {tab === 'recent' ? (
        <div className="flex-1 overflow-y-auto divide-y divide-[#383D42]/60">
          {allLogs.map((log) => (
            <div
              key={log.id}
              className="px-3.5 py-2.5 flex items-center justify-between gap-2.5 hover:bg-[#191B1E]/60"
            >
              <div className="flex items-center gap-2.5 min-w-0 flex-1">
                <PixelPortrait
                  characterId={log.characterId ?? log.id}
                  name={log.contactName}
                  size={34}
                  rounded="full"
                />
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-semibold text-[#F2F2F0] truncate">{log.contactName}</p>
                  <div className="flex items-center gap-1.5 text-[10.5px] font-mono text-[#858A90] tabular-nums">
                    {log.direction === 'missed' ? (
                      <PhoneMissed className="w-3 h-3 text-[#E05252] shrink-0" aria-hidden="true" />
                    ) : log.direction === 'outgoing' ? (
                      <PhoneOutgoing className="w-3 h-3 text-[#4FA373] shrink-0" aria-hidden="true" />
                    ) : (
                      <PhoneIncoming className="w-3 h-3 text-[#6B94B8] shrink-0" aria-hidden="true" />
                    )}
                    <span className="truncate">{log.phoneNumber}</span>
                    <span aria-hidden="true">·</span>
                    <span>{log.timeLabel}</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-1 shrink-0">
                {isCaseMode && log.evidenceId && (
                  <button
                    type="button"
                    onClick={() => inspectPhoneContact(log.characterId ?? log.id, log.evidenceId)}
                    title={t.phone.contacts.inspectContact}
                    className="p-1.5 rounded-lg bg-[#292D32] text-[#F2F2F0] hover:bg-[#383D42] border border-[#4A5058] cursor-pointer"
                  >
                    <ShieldCheck className="w-3.5 h-3.5" />
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => placeCall(log.contactName, log.phoneNumber, log.note)}
                  aria-label={`${t.phone.calls.callAction} ${log.contactName}`}
                  className="p-1.5 rounded-lg bg-[#4FA373]/18 text-[#4FA373] hover:bg-[#4FA373]/28 cursor-pointer"
                >
                  <PhoneCall className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="flex-1 flex flex-col justify-between p-4">
          <div className="rounded-xl bg-[#191B1E] border border-[#383D42] px-3 py-3 text-center">
            <p className="font-mono text-xl tracking-wider text-[#F2F2F0] min-h-[28px] tabular-nums">
              {dialedNumber || '—'}
            </p>
          </div>

          <div className="grid grid-cols-3 gap-2 my-2">
            {['1', '2', '3', '4', '5', '6', '7', '8', '9', '*', '0', '#'].map((digit) => (
              <button
                key={digit}
                type="button"
                onClick={() => {
                  soundEngine.playPhoneTap();
                  setDialedNumber((prev) => (prev.length < 16 ? prev + digit : prev));
                }}
                className="py-2.5 rounded-xl bg-[#222529] hover:bg-[#292D32] border border-[#383D42] font-mono text-base font-semibold text-[#F2F2F0] cursor-pointer transition-colors"
              >
                {digit}
              </button>
            ))}
          </div>

          <div className="flex items-center justify-center gap-3">
            <button
              type="button"
              disabled={!dialedNumber}
              onClick={handleDialSubmit}
              aria-label={t.phone.calls.callAction}
              className="flex-1 py-2.5 rounded-xl bg-[#4FA373] hover:bg-[#4FA373]/90 disabled:opacity-35 text-white text-xs font-semibold inline-flex items-center justify-center gap-1.5 cursor-pointer disabled:cursor-not-allowed"
            >
              <Phone className="w-4 h-4" />
              <span>{t.phone.calls.callAction}</span>
            </button>
            <button
              type="button"
              disabled={!dialedNumber}
              onClick={() => {
                soundEngine.playPhoneTap();
                setDialedNumber((prev) => prev.slice(0, -1));
              }}
              aria-label={t.phone.calls.backspace}
              className="p-2.5 rounded-xl bg-[#222529] hover:bg-[#292D32] border border-[#383D42] disabled:opacity-35 text-[#B4B7BA] cursor-pointer disabled:cursor-not-allowed"
            >
              <Delete className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
