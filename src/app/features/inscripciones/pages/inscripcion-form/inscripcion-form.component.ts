import { Component, Inject } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { InscripcionesService } from '../../services/inscripciones.service';
import { AlumnosService } from '../../../alumnos/services/alumnos.service';
import { CursosService } from '../../../cursos/services/cursos.service';
import { Inscripcion } from '../../models/inscripcion.model';

@Component({
  selector: 'app-inscripcion-form',
  templateUrl: './inscripcion-form.component.html'
})
export class InscripcionFormComponent {
  alumnos$ = this.alumnosSrv.list();
  cursos$ = this.cursosSrv.list();

  form = this.fb.group({
    alumnoId: [null, Validators.required],
    cursoId: [null, Validators.required],
    fecha: [new Date(), Validators.required]
  });

  constructor(
    private fb: FormBuilder,
    private srv: InscripcionesService,
    private alumnosSrv: AlumnosService,
    private cursosSrv: CursosService,
    private ref: MatDialogRef<InscripcionFormComponent>,
    @Inject(MAT_DIALOG_DATA) public data: Inscripcion | null
  ) {
    if (data) this.form.patchValue(data);
  }

  save() {
    const value = this.form.value as Omit<Inscripcion, 'id'>;
    if (this.data) this.srv.update(this.data.id, value);
    else this.srv.create(value);
    this.ref.close(true);
  }
}