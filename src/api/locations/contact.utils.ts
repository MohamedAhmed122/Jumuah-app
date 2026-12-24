export function formatIban(iban: string): string {
  return iban.replace(/\s+/g, '').toUpperCase().replace(/(.{4})(?=.)/g, '$1 ');
}

export function whatsappUrl(phone: string): string | null {
  const digits = phone.replace(/\D/g, '');
  return digits ? `https://wa.me/${digits}` : null;
}

export function phoneUrl(phone: string): string {
  return `tel:${phone.replace(/[^\d+]/g, '')}`;
}

export function emailUrl(email: string): string {
  return `mailto:${email.trim()}`;
}

export function isWebUrl(value: string | undefined): value is string {
  return !!value && /^https?:\/\//i.test(value.trim());
}
