import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AlumnosListComponent } from './pages/alumnos-list/alumnos-list.component';

const routes: Routes = [
  { path: '', component: AlumnosListComponent }
];

@NgModule({ imports: [RouterModule.forChild(routes)], exports: [RouterModule] })
export class AlumnosRoutingModule {}