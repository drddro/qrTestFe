import { Injectable } from '@angular/core';
import { PdfBatchResponse, PdfDocumentResponse } from '../dtos/responses';

@Injectable({
  providedIn: 'root',
})
export class PdfService {
  private readonly storageMap = new Map<string, string>();

  public save(batch: PdfBatchResponse): void {
    if (!batch || !batch.documents || batch.documents.length === 0) {
      console.warn('No documents to save');
      return;
    }

    for (const doc of batch.documents) {
      const rawDoc = doc as unknown as Record<string, unknown>;
      const filename = this.extractFilename(rawDoc);
      const content = this.extractContent(rawDoc);

      if (!filename || !content) {
        console.warn('Skipping document with invalid filename/content', rawDoc);
        continue;
      }

      this.storageMap.set(filename, content);
    }
  }

  public getPdfContent(filename: string): string | undefined {
    return (
      this.storageMap.get(filename) ??
      this.storageMap.get(this.tryDecode(filename)) ??
      this.storageMap.get(this.tryEncode(filename))
    );
  }

  public getAllDocuments(): PdfDocumentResponse[] {
    return Array.from(this.storageMap.entries()).map(([filename, content]) => ({
      filename,
      content,
    }));
  }

  private extractFilename(doc: Record<string, unknown>): string | undefined {
    const value = doc['filename'] ?? doc['fileName'] ?? doc['name'];
    return typeof value === 'string' && value.trim().length > 0 ? value.trim() : undefined;
  }

  private extractContent(doc: Record<string, unknown>): string | undefined {
    const value = doc['content'] ?? doc['base64'] ?? doc['pdfBase64'];
    return typeof value === 'string' && value.length > 0 ? value : undefined;
  }

  private tryDecode(value: string): string {
    try {
      return decodeURIComponent(value);
    } catch {
      return value;
    }
  }

  private tryEncode(value: string): string {
    try {
      return encodeURIComponent(value);
    } catch {
      return value;
    }
  }
}
