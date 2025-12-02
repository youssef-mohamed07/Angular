import { Routes } from '@angular/router';
import { Main } from './pages/main/main';
import { Upload } from './pages/upload/upload';
import { Images } from './pages/images/images';

export const routes: Routes = [
  { path: '', redirectTo: '/main', pathMatch: 'full' },
  { path: 'main', component: Main },
  { path: 'upload', component: Upload },
  { path: 'images', component: Images },
  { path: 'messages', component: Main }, // Placeholder
  { path: '**', redirectTo: '/main' }
];

