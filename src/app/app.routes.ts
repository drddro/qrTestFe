import { Routes } from '@angular/router';
import { Input } from './page/input/input';
import { PdfComponent } from './page/pdf-component/pdf-component';
import { Password } from './page/password/password';

export const routes: Routes = [
    {path: '', component: Input},
    {path: 'password', component: Password},
    {path: 'pdf-viewer', component: PdfComponent}
];
