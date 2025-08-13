import { Routes } from '@angular/router';
import {PersonOverviewComponent} from './features/person-overview/person-overview.component';
import {PersonDetailsComponent} from './features/person-details/person-details.component';
import {PersonEditComponent} from './features/person-edit/person-edit.component';

export const routes: Routes = [
  {
    title: 'Personen Übersicht',
    path: 'person-overview',
    component: PersonOverviewComponent
  },
  {
    title: 'Personen Details',
    path: 'person-details',
    component: PersonDetailsComponent,
  },
  {
    title: 'Person Bearbeiten',
    path: 'person-edit',
    component: PersonEditComponent
  },
  {
    path: '',
    redirectTo: 'person-overview',
    pathMatch: 'full'
  },
  {
    path: '**',
    redirectTo: 'person-overview',
    pathMatch: 'full'
  },
];
