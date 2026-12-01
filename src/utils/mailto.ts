/** Builds a mailto link. encodeURIComponent keeps spaces and line breaks intact in mail clients. */
export function buildMailto(to: string, subject: string, body: string) {
  const crlf = body.replace(/\r?\n/g, '\r\n');
  return `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(crlf)}`;
}
