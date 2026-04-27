import { Component, OnInit } from '@angular/core';
import { PdfService } from '../../services/pdf-service';
import { PdfDocumentResponse } from '../../dtos/responses';

@Component({
  selector: 'app-pdf-component',
  imports: [],
  templateUrl: './pdf-component.html',
  styleUrl: './pdf-component.css',
})
export class PdfComponent implements OnInit {
  protected documents: PdfDocumentResponse[] = [];

  constructor(private pdfService: PdfService) {}

  ngOnInit(): void {
    this.documents = this.pdfService.getAllDocuments();
  }

  protected openDocument(filename: string): void {
    const base64Content = this.pdfService.getPdfContent(filename);
    if (!base64Content) {
      console.error('No PDF content found for filename', filename);
      return;
    }

    const pdfBytes = this.base64ToArrayBuffer(base64Content);
    const pdf = new Blob([pdfBytes], { type: 'application/pdf' });
    const url = URL.createObjectURL(pdf);
    window.open(url, '_blank');
  }

  private base64ToArrayBuffer(base64: string): ArrayBuffer {
    const binary = atob(base64);
    const buffer = new ArrayBuffer(binary.length);
    const bytes = new Uint8Array(buffer);

    for (let index = 0; index < binary.length; index++) {
      bytes[index] = binary.charCodeAt(index);
    }

    return buffer;
  }
}
