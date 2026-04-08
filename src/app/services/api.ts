import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({ providedIn: 'root' })
export class ApiService {
  private readonly baseUrl = 'http://localhost:5210/api/report-batch';

  constructor(private httpClient: HttpClient) {}

  public postZip(zipFile: File) {
  if (!zipFile) return;

  const formData = new FormData();
  formData.append('zippedPdfs', zipFile, zipFile.name); // important: third param sets filename

  this.httpClient.post(this.baseUrl + '/save', formData, { responseType: 'blob' })
    .subscribe({
      next: (response) => {
        console.log('QR code received');
        const url = window.URL.createObjectURL(response);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'qrcode.png';
        a.click();
        window.URL.revokeObjectURL(url);
      },
      error: (err) => console.error('Upload failed', err)
    });
}
}