import { Routes } from '@angular/router';
import { Input } from './page/input/input';
import { Display } from './page/display/display';

export const routes: Routes = [
    {path: '', component: Input},
    {path: 'display', component: Display}
];
