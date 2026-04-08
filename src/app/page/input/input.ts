import { Component } from '@angular/core';
import { ApiService } from '../../services/api';

@Component({
  selector: 'app-input',
  imports: [],
  templateUrl: './input.html',
  styleUrl: './input.css',
})
export class Input {


  constructor(private api: ApiService) {}

public onFileSelected(event: Event) {
  const input = event.target as HTMLInputElement;

  if (!input.files || input.files.length === 0) return;

  const zipFile: File = input.files[0]; // <-- single File
  this.api.postZip(zipFile);
}
}
