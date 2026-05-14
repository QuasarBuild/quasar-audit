import type { Report } from '../models/index.js';
import { MarkdownReporter } from './MarkdownReporter.js';

export class HtmlReporter {
  private markdownReporter: MarkdownReporter;

  constructor() {
    this.markdownReporter = new MarkdownReporter();
  }

  public generate(report: Report, redact: boolean = true): string {
    const md = this.markdownReporter.generate(report, redact);
    
    // Very basic MD to HTML conversion for the scope of this project
    const html = md
      .replace(/^# (.*$)/gim, '<h1>$1</h1>')
      .replace(/^## (.*$)/gim, '<h2>$1</h2>')
      .replace(/^### (.*$)/gim, '<h3>$1</h3>')
      .replace(/^\*\*([^]*?)\*\*/gim, '<strong>$1</strong>')
      .replace(/^\*([^]*?)\*/gim, '<em>$1</em>')
      .replace(/^- (.*$)/gim, '<li>$1</li>')
      .replace(/\n\n/gim, '<br/>');

    // Wrap in standard HTML structure
    return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Quasar Operational Risk Report</title>
  <style>
    body { font-family: sans-serif; max-width: 800px; margin: 0 auto; padding: 20px; }
    h1, h2, h3 { color: #333; }
    li { margin-bottom: 5px; }
    .report-container { border: 1px solid #ddd; padding: 20px; border-radius: 8px; }
  </style>
</head>
<body>
  <div class="report-container">
    ${html}
  </div>
</body>
</html>`;
  }
}
