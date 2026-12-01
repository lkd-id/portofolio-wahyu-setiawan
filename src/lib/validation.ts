const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function isValidEmail(value: string): boolean {
  return EMAIL_REGEX.test(value.trim());
}

export function sanitizeExternalUrl(rawUrl: string): string | null {
  const trimmed = rawUrl.trim();
  if (!trimmed) return null;

  const candidate = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
  try {
    const parsed = new URL(candidate);
    if (parsed.protocol === 'http:' || parsed.protocol === 'https:') {
      return parsed.toString();
    }
    return null;
  } catch {
    return null;
  }
}

export function sanitizeImageUrl(rawUrl: string): string | null {
  const trimmed = rawUrl.trim();
  if (!trimmed) return null;

  if (trimmed.startsWith('/src/assets/images/')) {
    return trimmed;
  }

  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
      return parsed.toString();
    }
    return null;
  } catch {
    return null;
  }
}

export function validateContactForm(input: {
  name: string;
  email: string;
  message: string;
}): { name?: string; email?: string; message?: string } {
  const errors: { name?: string; email?: string; message?: string } = {};

  if (input.name.trim().length < 2) {
    errors.name = 'Nama minimal 2 karakter.';
  }
  if (!input.email.trim()) {
    errors.email = 'Email wajib diisi.';
  } else if (!isValidEmail(input.email)) {
    errors.email = 'Format email tidak valid.';
  }
  if (input.message.trim().length < 10) {
    errors.message = 'Pesan minimal 10 karakter.';
  }

  return errors;
}

export function validateImageUpload(file: File): string | null {
  const allowed = ['image/jpeg', 'image/png', 'image/webp'];
  if (!allowed.includes(file.type)) {
    return 'Format gambar harus JPG, PNG, atau WebP.';
  }
  if (file.size > 3 * 1024 * 1024) {
    return 'Ukuran gambar maksimal 3 MB.';
  }
  return null;
}

export function validatePdfUpload(file: File): string | null {
  if (file.type !== 'application/pdf') {
    return 'File CV harus berformat PDF.';
  }
  if (file.size > 5 * 1024 * 1024) {
    return 'Ukuran file PDF maksimal 5 MB.';
  }
  return null;
}
