import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { InscripcionesListComponent } from './pages/inscripciones-list/inscripciones-list.component';

const routes: Routes = [
  { path: '', component: InscripcionesListComponent }
];

@NgModule({ imports: [RouterModule.forChild(routes)], exports: [RouterModule] })
export class InscripcionesRoutingModule {}