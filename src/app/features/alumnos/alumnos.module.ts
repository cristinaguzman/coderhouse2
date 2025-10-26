import { NgModule } from '@angular/core';
import { SharedModule } from '../../shared/shared.module';
import { AlumnosRoutingModule } from './alumnos-routing.module';
import { AlumnosListComponent } from './pages/alumnos-list/alumnos-list.component';
import { AlumnoFormComponent } from './pages/alumno-form/alumno-form.component';

@NgModule({
  declarations: [AlumnosListComponent, AlumnoFormComponent],
  imports: [SharedModule, AlumnosRoutingModule]
})
export class AlumnosModule {}