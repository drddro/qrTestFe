export interface PdfBatchResponse {
  createdAt: Date;
  documents: PdfDocumentResponse[];
}

export interface PdfDocumentResponse {
  filename: string;
  content: string; // Base64-encoded PDF content
}