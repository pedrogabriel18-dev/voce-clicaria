const DB_NAME = 'voce-clicaria-media-v1';
const STORE_NAME = 'avatars';
const PLAYER_AVATAR_KEY = 'player-avatar';
const MAX_AVATAR_BYTES = 2 * 1024 * 1024; // 2 MB
const ALLOWED_MIME_TYPES = ['image/png', 'image/jpeg', 'image/webp'] as const;

export interface AvatarValidationResult {
  ok: boolean;
  error?: string;
}

export function validateAvatarFile(file: Pick<File, 'type' | 'size' | 'name'>): AvatarValidationResult {
  const mime = file.type.toLowerCase();
  if (!ALLOWED_MIME_TYPES.includes(mime as (typeof ALLOWED_MIME_TYPES)[number])) {
    return {
      ok: false,
      error: 'Formato não suportado. Envie uma imagem PNG, JPEG ou WebP.',
    };
  }

  if (file.size <= 0) {
    return {
      ok: false,
      error: 'O arquivo selecionado está vazio.',
    };
  }

  if (file.size > MAX_AVATAR_BYTES) {
    return {
      ok: false,
      error: 'Imagem muito grande. Escolha um arquivo de até 2 MB.',
    };
  }

  return { ok: true };
}

function openMediaDb(): Promise<IDBDatabase | null> {
  if (typeof window === 'undefined' || !('indexedDB' in window)) {
    return Promise.resolve(null);
  }
  return new Promise((resolve) => {
    try {
      const request = window.indexedDB.open(DB_NAME, 1);
      request.onupgradeneeded = () => {
        const db = request.result;
        if (!db.objectStoreNames.contains(STORE_NAME)) {
          db.createObjectStore(STORE_NAME);
        }
      };
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => resolve(null);
    } catch {
      resolve(null);
    }
  });
}

/**
 * Safely crops/resizes an uploaded PNG/JPEG/WebP image into a 256x256 square data URL
 * so rendering never suffers from distortion or memory bloat.
 */
export async function normalizeAvatarImageFile(file: File): Promise<string> {
  const validation = validateAvatarFile(file);
  if (!validation.ok) {
    throw new Error(validation.error);
  }

  const rawDataUrl = await new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        resolve(reader.result);
      } else {
        reject(new Error('Falha ao ler o arquivo de imagem.'));
      }
    };
    reader.onerror = () => reject(new Error('Não foi possível abrir o arquivo selecionado.'));
    reader.readAsDataURL(file);
  });

  if (typeof document === 'undefined') {
    return rawDataUrl;
  }

  return new Promise<string>((resolve, reject) => {
    const img = new Image();
    img.onload = () => {
      const targetSize = 256;
      const canvas = document.createElement('canvas');
      canvas.width = targetSize;
      canvas.height = targetSize;
      const ctx = canvas.getContext('2d');
      if (!ctx) {
        resolve(rawDataUrl);
        return;
      }

      const side = Math.min(img.naturalWidth || img.width, img.naturalHeight || img.height);
      const sx = Math.max(0, ((img.naturalWidth || img.width) - side) / 2);
      const sy = Math.max(0, ((img.naturalHeight || img.height) - side) / 2);

      ctx.drawImage(img, sx, sy, side, side, 0, 0, targetSize, targetSize);
      const outputMime = file.type === 'image/png' ? 'image/png' : 'image/jpeg';
      resolve(canvas.toDataURL(outputMime, 0.88));
    };
    img.onerror = () => reject(new Error('O arquivo selecionado não parece ser uma imagem válida.'));
    img.src = rawDataUrl;
  });
}

export async function savePlayerAvatarDataUrl(dataUrl: string): Promise<string> {
  const db = await openMediaDb();
  if (!db) {
    // Graceful fallback if IndexedDB is unavailable in restricted browser contexts
    try {
      window.sessionStorage.setItem(PLAYER_AVATAR_KEY, dataUrl);
    } catch {
      // Ignore storage failures
    }
    return PLAYER_AVATAR_KEY;
  }

  await new Promise<void>((resolve) => {
    const tx = db.transaction(STORE_NAME, 'readwrite');
    const store = tx.objectStore(STORE_NAME);
    store.put(dataUrl, PLAYER_AVATAR_KEY);
    tx.oncomplete = () => {
      db.close();
      resolve();
    };
    tx.onerror = () => {
      db.close();
      resolve();
    };
  });

  return PLAYER_AVATAR_KEY;
}

export async function loadPlayerAvatarDataUrl(
  mediaId: string | null = PLAYER_AVATAR_KEY
): Promise<string | null> {
  if (!mediaId) return null;
  const db = await openMediaDb();
  if (!db) {
    try {
      return window.sessionStorage.getItem(mediaId);
    } catch {
      return null;
    }
  }

  return new Promise((resolve) => {
    const tx = db.transaction(STORE_NAME, 'readonly');
    const store = tx.objectStore(STORE_NAME);
    const req = store.get(mediaId);
    req.onsuccess = () => {
      db.close();
      resolve(typeof req.result === 'string' ? req.result : null);
    };
    req.onerror = () => {
      db.close();
      resolve(null);
    };
  });
}

export async function removePlayerAvatarDataUrl(mediaId: string | null = PLAYER_AVATAR_KEY): Promise<void> {
  if (!mediaId) return;
  const db = await openMediaDb();
  if (!db) {
    try {
      window.sessionStorage.removeItem(mediaId);
    } catch {
      // Ignore
    }
    return;
  }

  await new Promise<void>((resolve) => {
    const tx = db.transaction(STORE_NAME, 'readwrite');
    const store = tx.objectStore(STORE_NAME);
    store.delete(mediaId);
    tx.oncomplete = () => {
      db.close();
      resolve();
    };
    tx.onerror = () => {
      db.close();
      resolve();
    };
  });
}

const CUSTOM_WALLPAPER_KEY = 'custom-wallpaper';
const MAX_WALLPAPER_BYTES = 5 * 1024 * 1024; // 5 MB

export function validateWallpaperFile(file: Pick<File, 'type' | 'size' | 'name'>): AvatarValidationResult {
  const mime = file.type.toLowerCase();
  if (!ALLOWED_MIME_TYPES.includes(mime as (typeof ALLOWED_MIME_TYPES)[number])) {
    return {
      ok: false,
      error: 'Formato não suportado. Envie PNG, JPEG ou WebP.',
    };
  }

  if (file.size <= 0) {
    return {
      ok: false,
      error: 'O arquivo selecionado está vazio.',
    };
  }

  if (file.size > MAX_WALLPAPER_BYTES) {
    return {
      ok: false,
      error: 'Imagem muito grande. Escolha um arquivo de até 5 MB.',
    };
  }

  return { ok: true };
}

export async function normalizeWallpaperImageFile(file: File): Promise<string> {
  const validation = validateWallpaperFile(file);
  if (!validation.ok) {
    throw new Error(validation.error);
  }

  const rawDataUrl = await new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        resolve(reader.result);
      } else {
        reject(new Error('Falha ao ler o arquivo de papel de parede.'));
      }
    };
    reader.onerror = () => reject(new Error('Não foi possível abrir o arquivo selecionado.'));
    reader.readAsDataURL(file);
  });

  if (typeof document === 'undefined') {
    return rawDataUrl;
  }

  return new Promise<string>((resolve, reject) => {
    const img = new Image();
    img.onload = () => {
      const origW = img.naturalWidth || img.width || 1280;
      const origH = img.naturalHeight || img.height || 720;
      const maxW = 1920;
      const maxH = 1080;
      const scale = Math.min(1, maxW / origW, maxH / origH);
      const targetW = Math.max(1, Math.round(origW * scale));
      const targetH = Math.max(1, Math.round(origH * scale));

      const canvas = document.createElement('canvas');
      canvas.width = targetW;
      canvas.height = targetH;
      const ctx = canvas.getContext('2d');
      if (!ctx) {
        resolve(rawDataUrl);
        return;
      }

      ctx.drawImage(img, 0, 0, targetW, targetH);
      const outputMime = file.type === 'image/png' ? 'image/png' : 'image/jpeg';
      resolve(canvas.toDataURL(outputMime, 0.88));
    };
    img.onerror = () => reject(new Error('O arquivo selecionado não parece ser uma imagem válida.'));
    img.src = rawDataUrl;
  });
}

export async function saveCustomWallpaperDataUrl(dataUrl: string): Promise<string> {
  const db = await openMediaDb();
  if (!db) {
    try {
      window.sessionStorage.setItem(CUSTOM_WALLPAPER_KEY, dataUrl);
    } catch {
      // Ignore storage failures
    }
    return CUSTOM_WALLPAPER_KEY;
  }

  await new Promise<void>((resolve) => {
    const tx = db.transaction(STORE_NAME, 'readwrite');
    const store = tx.objectStore(STORE_NAME);
    store.put(dataUrl, CUSTOM_WALLPAPER_KEY);
    tx.oncomplete = () => {
      db.close();
      resolve();
    };
    tx.onerror = () => {
      db.close();
      resolve();
    };
  });

  return CUSTOM_WALLPAPER_KEY;
}

export async function loadCustomWallpaperDataUrl(
  mediaId: string | null = CUSTOM_WALLPAPER_KEY
): Promise<string | null> {
  if (!mediaId) return null;
  const db = await openMediaDb();
  if (!db) {
    try {
      return window.sessionStorage.getItem(mediaId);
    } catch {
      return null;
    }
  }

  return new Promise((resolve) => {
    const tx = db.transaction(STORE_NAME, 'readonly');
    const store = tx.objectStore(STORE_NAME);
    const req = store.get(mediaId);
    req.onsuccess = () => {
      db.close();
      resolve(typeof req.result === 'string' ? req.result : null);
    };
    req.onerror = () => {
      db.close();
      resolve(null);
    };
  });
}

export async function removeCustomWallpaperDataUrl(
  mediaId: string | null = CUSTOM_WALLPAPER_KEY
): Promise<void> {
  if (!mediaId) return;
  const db = await openMediaDb();
  if (!db) {
    try {
      window.sessionStorage.removeItem(mediaId);
    } catch {
      // Ignore
    }
    return;
  }

  await new Promise<void>((resolve) => {
    const tx = db.transaction(STORE_NAME, 'readwrite');
    const store = tx.objectStore(STORE_NAME);
    store.delete(mediaId);
    tx.oncomplete = () => {
      db.close();
      resolve();
    };
    tx.onerror = () => {
      db.close();
      resolve();
    };
  });
}
