import axios from 'axios';
import { OCR_URL, authHeaders, clearToken } from './client';
import { normalizeReceiptResponse } from '../lib/receiptEdit';

export const EXTRACT_MAX_IMAGES = 5;
export const MAX_IMAGE_BYTES = 5 * 1024 * 1024; // 5 MiB
const ALLOWED_MIME = new Set([
  'image/jpeg',
  'image/jpg',
  'image/png',
  'image/heic',
  'image/heif',
  'image/heic-sequence',
  'image/heif-sequence',
]);

const EXT_MIME = {
  jpg: 'image/jpeg',
  jpeg: 'image/jpeg',
  png: 'image/png',
  heic: 'image/heic',
  heif: 'image/heif',
};

function mimeOf(type) {
  return String(type || '').toLowerCase().split(';')[0].trim();
}

function blobExtension(blob) {
  const type = mimeOf(blob?.type);
  if (type === 'image/png') return 'png';
  if (type === 'image/heif' || type === 'image/heif-sequence') return 'heif';
  if (type === 'image/heic' || type === 'image/heic-sequence') return 'heic';
  return 'jpg';
}

export function isAllowedImageType(type) {
  return ALLOWED_MIME.has(mimeOf(type));
}

export function normalizeReceiptFile(file) {
  const type = mimeOf(file?.type);
  if (ALLOWED_MIME.has(type)) return file;
  const ext = String(file?.name || '').split('.').pop()?.toLowerCase();
  const mime = EXT_MIME[ext];
  if (!mime) return file;
  return new File([file], file.name, { type: mime, lastModified: file.lastModified });
}

export function isAllowedReceiptFile(file) {
  return isAllowedImageType(normalizeReceiptFile(file)?.type);
}

export function validateReceiptImages(images) {
  if (!images?.length) {
    return { ok: false, code: 'required' };
  }
  if (images.length > EXTRACT_MAX_IMAGES) {
    return { ok: false, code: 'tooMany' };
  }
  for (let i = 0; i < images.length; i += 1) {
    const img = images[i];
    const type = img?.type || '';
    if (type && !isAllowedImageType(type)) {
      return { ok: false, code: 'badType', index: i };
    }
    if (typeof img?.size === 'number' && img.size > MAX_IMAGE_BYTES) {
      return { ok: false, code: 'tooLarge', index: i };
    }
  }
  return { ok: true };
}

/**
 * Upload 1–N receipt photos (top → bottom order).
 * Always sends multipart field `images` (works for single and multi).
 * @param {Blob[]} images
 */
export async function uploadReceiptImage(images) {
  const list = Array.isArray(images) ? images : [images];
  const formData = new FormData();
  list.forEach((blob, i) => {
    const ext = blobExtension(blob);
    formData.append('images', blob, `receipt-${i + 1}.${ext}`);
  });

  const response = await axios.post(OCR_URL, formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
      ...authHeaders(),
    },
  });

  return normalizeReceiptResponse(response.data);
}

function mapBackendUploadMessage(raw) {
  const msg = String(raw || '').toLowerCase();
  if (!msg) return null;
  if (msg.includes('image file is required')) {
    return 'Gambar resi wajib diunggah.';
  }
  if (msg.includes('too many images')) {
    return `Terlalu banyak foto. Maksimal ${EXTRACT_MAX_IMAGES} foto per unggahan.`;
  }
  if (msg.includes('payload too large')) {
    return 'Ukuran unggahan terlalu besar. Maksimal 5 MB per foto.';
  }
  if (msg.includes('image must be jpg') || msg.includes('jpeg, or png')) {
    return 'Format gambar harus JPG, JPEG, PNG, atau HEIC.';
  }
  return null;
}

export function getUploadErrorMessage(error) {
  const status = error.response?.status;
  const body = error.response?.data;
  const rawMsg = body?.status || body?.message || body?.data || '';
  const mapped = mapBackendUploadMessage(rawMsg);

  if (status === 401) {
    clearToken();
    return 'Sesi login berakhir. Silakan login Google lagi.';
  }
  if (status === 402) {
    return (
      body?.data ||
      'Kuota OCR habis. Free limit bulanan sudah terpakai.'
    );
  }
  if (status === 429) {
    return 'Terlalu banyak permintaan. Coba lagi sebentar.';
  }
  if (status === 413 || mapped) {
    return mapped || 'Ukuran unggahan terlalu besar. Maksimal 5 MB per foto.';
  }
  if (error.response) {
    const msg = rawMsg || error.response.statusText;
    return `Error: ${status} - ${msg}`;
  }
  if (error.request) {
    return 'Tidak ada respons dari server. Periksa koneksi internet Anda.';
  }
  return error.message
    ? `Terjadi kesalahan: ${error.message}`
    : 'Gagal mengunggah resi. Silakan coba lagi.';
}
