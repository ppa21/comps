import { Routes } from '@angular/router';
import { Biography } from './biography/biography';
import { CollectionsHome } from './collections-home/collections-home';
import { Companies } from './companies/companies';
import { Partners } from './partners/partners';

export const COLLECTIONS_ROUTES: Routes = [
  { 
    path: '', 
    component: CollectionsHome, 
    children: [
      { path: '', component: Biography },
      { path: 'companies', component: Companies },
      { path: 'partners', component: Partners },
    ] 
  },
];