export function safeExternalUrl(value: string): string {
  const url = new URL(value);
  if (url.protocol !== 'https:' || url.username || url.password) {
    throw new Error('External links must be HTTPS without embedded credentials.');
  }
  return url.href;
}
