import { Routes } from '@angular/router';
import { NotFound } from './not-found/not-found';

export const routes: Routes = [
	{ 
        path: 'elements', loadChildren: () => import('./elements/elements.routes').then(m => m.ELEMENTS_ROUTES)
    },
    {
        path: 'collections', loadChildren: () => import('./collections/collections.routes').then(m => m.COLLECTIONS_ROUTES)
    },
    {
        path: 'views', loadChildren: () => import('./views/views.routes').then(m => m.VIEWS_ROUTES)
    },
    {
        path: 'mods', loadChildren: () => import('./mods/mods.routes').then(m => m.MODS_ROUTES)
    },
    {
        path: '**', component: NotFound
    }
];
