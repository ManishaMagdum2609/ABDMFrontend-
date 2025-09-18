import { Routes } from '@angular/router';
import { ABHA } from './Core/Features/Components/abha-component';

export const routes: Routes = [
  { path: 'abha', component:  ABHA  },
  { path: '', redirectTo: 'abha', pathMatch: 'full' }
];
