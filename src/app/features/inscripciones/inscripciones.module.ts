import { NgModule } from '@angular/core';
import { SharedModule } from '../../shared/shared.module';
import { InscripcionesRoutingModule } from './inscripciones-routing.module';
import { InscripcionesListComponent } from './pages/inscripciones-list/inscripciones-list.component';
import { InscripcionFormComponent } from './pages/inscripcion-form/inscripcion-form.component';

@NgModule({
  declarations: [InscripcionesListComponent, InscripcionFormComponent],
  imports: [SharedModule, InscripcionesRoutingModule]
})
export class InscripcionesModule {}