import { Component, Inject } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { AlumnosService } from '../../services/alumnos.service';
import { Alumno } from '../../models/alumno.model';

@Component({
  selector: 'app-alumno-form',
  templateUrl: './alumno-form.component.html'
})
export class AlumnoFormComponent {
  form = this.fb.group({
    nombre: ['', [Validators.required, Validators.minLength(3)]],
    email: ['', [Validators.required, Validators.email]],
    telefono: ['']
  });

  constructor(
    private fb: FormBuilder,
    private srv: AlumnosService,
    private ref: MatDialogRef<AlumnoFormComponent>,
    @Inject(MAT_DIALOG_DATA) public data: Alumno | null
  ) {
    if (data) {
      this.form.patchValue(data);
    }
  }

  save() {
    const value = this.form.value as Omit<Alumno, 'id'>;
    if (this.data) this.srv.update(this.data.id, value);
    else this.srv.create(value);
    this.ref.close(true);
  }
}