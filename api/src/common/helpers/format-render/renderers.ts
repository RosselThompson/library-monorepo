export class HtmlRenderer {
  render(content: string): string {
    const html = content
      .split(/\n{2,}/)
      .map(p => `<p>${p.trim().replace(/\n/g, "<br/>")}</p>`)
      .join("");
    return `<div class="book-page">${html}</div>`;
  }
  contentType(): string {
    return "text/html; charset=utf-8";
  }
}


export class PlainTextRenderer {
  render(content: string): string {
    return content.trim();
  }
  contentType(): string {
    return "text/plain; charset=utf-8";
  }
}