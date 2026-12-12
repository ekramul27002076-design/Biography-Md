import type { PortfolioProfile } from '../types/portfolio';

/**
 * Sanitizes external or user-provided URLs to block javascript:, data:, vbscript:, etc.
 * Allows https:, http:, mailto:, tel:, and local /src/assets/ or / paths.
 */
export function sanitizeSafeUrl(rawUrl: string | undefined | null): string {
  if (!rawUrl) return '';
  const trimmed = rawUrl.trim();
  if (!trimmed) return '';

  if (trimmed.startsWith('/')) {
    return trimmed;
  }

  try {
    const parsed = new URL(trimmed);
    if (['https:', 'http:', 'mailto:', 'tel:'].includes(parsed.protocol)) {
      return parsed.toString();
    }
  } catch {
    return '';
  }

  return '';
}

export function sanitizeText(value: string | undefined | null, maxLen: number): string {
  if (!value) return '';
  return value.replace(/\u0000/g, '').trim().slice(0, maxLen);
}

export function isValidHexColor(hex: string): boolean {
  return /^#[0-9A-Fa-f]{6}$/.test(hex.trim());
}

export function generateDocId(prefix: string): string {
  const cleanPrefix = prefix.replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 20) || 'item';
  const rand =
    typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
      ? crypto.randomUUID().replace(/-/g, '').slice(0, 14)
      : `${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`;
  return `${cleanPrefix}_${rand}`;
}

export function validateUploadFile(
  file: File,
  kind: 'image' | 'video' | 'pdf'
): { valid: boolean; error?: string } {
  if (!file) return { valid: false, error: 'No file selected.' };

  if (kind === 'image') {
    const allowed = ['image/jpeg', 'image/png', 'image/webp'];
    if (!allowed.includes(file.type)) {
      return { valid: false, error: 'Only JPEG, PNG, or WebP images are allowed.' };
    }
    if (file.size > 15 * 1024 * 1024) {
      return { valid: false, error: 'Image must be under 15 MB before compression.' };
    }
  } else if (kind === 'video') {
    const allowed = ['video/mp4', 'video/webm'];
    if (!allowed.includes(file.type)) {
      return { valid: false, error: 'Only MP4 or WebM videos are allowed.' };
    }
    if (file.size > 25 * 1024 * 1024) {
      return { valid: false, error: 'Video must be 25 MB or smaller.' };
    }
  } else if (kind === 'pdf') {
    if (file.type !== 'application/pdf') {
      return { valid: false, error: 'Only PDF documents are allowed for CV.' };
    }
    if (file.size > 10 * 1024 * 1024) {
      return { valid: false, error: 'PDF must be 10 MB or smaller.' };
    }
  }

  return { valid: true };
}

function escapeVCardValue(val: string): string {
  return val.replace(/\\/g, '\\\\').replace(/\n/g, '\\n').replace(/;/g, '\\;').replace(/,/g, '\\,');
}

export function downloadVCard(profile: PortfolioProfile, pageUrl: string): void {
  const safePhone = profile.phone.replace(/[^\d+]/g, '');
  const lines = [
    'BEGIN:VCARD',
    'VERSION:3.0',
    `FN:${escapeVCardValue(profile.fullName)}`,
    `N:${escapeVCardValue(profile.fullName)};;;;`,
    `ORG:${escapeVCardValue(profile.brandName)}`,
    `TITLE:${escapeVCardValue(profile.tagline || 'Biology & Life Sciences')}`,
    safePhone ? `TEL;TYPE=CELL:${safePhone}` : '',
    profile.publicEmail ? `EMAIL;TYPE=INTERNET:${escapeVCardValue(profile.publicEmail)}` : '',
    profile.presentAddress ? `ADR;TYPE=HOME:;;${escapeVCardValue(profile.presentAddress)};;;;` : '',
    pageUrl ? `URL:${escapeVCardValue(pageUrl)}` : '',
    `NOTE:${escapeVCardValue(profile.shortBio)}`,
    'END:VCARD',
  ].filter(Boolean);

  const blob = new Blob([lines.join('\r\n')], { type: 'text/vcard;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `${profile.fullName.toLowerCase().replace(/[^a-z0-9]+/g, '_') || 'contact'}.vcf`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
