import QRCode from 'qrcode';
import { PIX_COPIA_E_COLA_PAYLOAD, PIX_RANDOM_KEY } from '../data/developer';

export interface PixValidationResult {
  valid: boolean;
  crcExpected: string;
  crcComputed: string;
  containsExpectedKey: boolean;
  merchantName: string;
  merchantCity: string;
  txid: string;
}

/**
 * Standard EMVCo BR Code CRC-16/CCITT-FALSE (poly 0x1021, init 0xFFFF).
 */
export function computeCrc16Ccitt(input: string): string {
  let crc = 0xffff;
  for (let i = 0; i < input.length; i++) {
    crc ^= input.charCodeAt(i) << 8;
    for (let j = 0; j < 8; j++) {
      if ((crc & 0x8000) !== 0) {
        crc = ((crc << 1) ^ 0x1021) & 0xffff;
      } else {
        crc = (crc << 1) & 0xffff;
      }
    }
  }
  return crc.toString(16).toUpperCase().padStart(4, '0');
}

function parseEmvTlvs(payload: string): Record<string, string> {
  const result: Record<string, string> = {};
  let index = 0;
  while (index + 4 <= payload.length) {
    const id = payload.slice(index, index + 2);
    const lenStr = payload.slice(index + 2, index + 4);
    const len = Number.parseInt(lenStr, 10);
    if (Number.isNaN(len) || len < 0 || index + 4 + len > payload.length) {
      break;
    }
    result[id] = payload.slice(index + 4, index + 4 + len);
    index += 4 + len;
  }
  return result;
}

export function validatePixPayload(
  payload: string = PIX_COPIA_E_COLA_PAYLOAD,
  expectedKey: string = PIX_RANDOM_KEY
): PixValidationResult {
  if (!payload || payload.length < 12 || !payload.includes('6304')) {
    return {
      valid: false,
      crcExpected: '',
      crcComputed: '',
      containsExpectedKey: false,
      merchantName: '',
      merchantCity: '',
      txid: '',
    };
  }

  const crcIndex = payload.lastIndexOf('6304');
  const bodyPlusCrcHeader = payload.slice(0, crcIndex + 4);
  const crcExpected = payload.slice(crcIndex + 4).toUpperCase();
  const crcComputed = computeCrc16Ccitt(bodyPlusCrcHeader);

  const tlvs = parseEmvTlvs(payload);
  const merchantAccount = tlvs['26'] ? parseEmvTlvs(tlvs['26']) : {};
  const additionalData = tlvs['62'] ? parseEmvTlvs(tlvs['62']) : {};
  const keyInPayload = merchantAccount['01'] ?? '';

  const containsExpectedKey = keyInPayload === expectedKey;
  const valid =
    crcExpected.length === 4 &&
    crcExpected === crcComputed &&
    containsExpectedKey &&
    tlvs['00'] === '01' &&
    tlvs['53'] === '986' &&
    tlvs['58'] === 'BR';

  return {
    valid,
    crcExpected,
    crcComputed,
    containsExpectedKey,
    merchantName: tlvs['59'] ?? '',
    merchantCity: tlvs['60'] ?? '',
    txid: additionalData['05'] ?? '',
  };
}

export async function generatePixQrDataUrl(
  payload: string = PIX_COPIA_E_COLA_PAYLOAD,
  width = 320
): Promise<string> {
  return QRCode.toDataURL(payload, {
    errorCorrectionLevel: 'M',
    margin: 4,
    width,
    color: {
      dark: '#000000',
      light: '#FFFFFF',
    },
  });
}

export async function renderPixQrToCanvas(
  canvas: HTMLCanvasElement,
  payload: string = PIX_COPIA_E_COLA_PAYLOAD,
  width = 320
): Promise<void> {
  await QRCode.toCanvas(canvas, payload, {
    errorCorrectionLevel: 'M',
    margin: 4,
    width,
    color: {
      dark: '#000000',
      light: '#FFFFFF',
    },
  });
}
