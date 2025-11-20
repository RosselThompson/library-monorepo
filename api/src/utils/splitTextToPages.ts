
export function splitTextToPages(text: string, chunkSize = 1000): string[] {
  const clean = text.replace(/\r\n/g, "\n").trim();
  const pages: string[] = [];
  for (let i = 0; i < clean.length; i += chunkSize) {
    const part = clean.slice(i, i + chunkSize).trim();
    if (part) pages.push(part);
  }
  return pages;
}
