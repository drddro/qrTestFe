import { Component } from '@angular/core';
import { ApiService } from '../../services/api';
import { PdfBatchResponse, PdfDocumentResponse } from '../../dtos/responses';
import { PdfService } from '../../services/pdf-service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-password',
  imports: [],
  templateUrl: './password.html',
  styleUrl: './password.css',
})
export class Password {
  protected hasPdfs = false;

  constructor(
    private apiService: ApiService,
    private pdfViewer: PdfService,
    private router: Router
  ) {}

  protected async onSubmit(event: Event): Promise<void> {
    event.preventDefault();

    const id = (document.getElementById('id') as HTMLInputElement)?.value?.trim();
    const rawPasskey = (document.getElementById('passkey') as HTMLInputElement)?.value ?? '';

    if (!id || !rawPasskey) {
      this.hasPdfs = false;
      return;
    }

    this.apiService.getPdfs(id, rawPasskey).subscribe({
      next: (response: any) => {
        console.log('PDF batch received', response);
        this.hasPdfs = !!(response?.documents?.length > 0);
        this.pdfViewer.save(response as PdfBatchResponse);
        this.router.navigate(['/pdf-viewer']);
      },
      error: (err) => {
        this.hasPdfs = false;
        console.error('GetBatchById failed', err);
      },
      complete: () => {}
    });
  }

  protected getDocuments(): PdfDocumentResponse[]{
    return this.pdfViewer.getAllDocuments().sort((a, b) => a.filename.localeCompare(b.filename));
  }
}
