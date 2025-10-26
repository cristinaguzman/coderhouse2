import { Component, Inject } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { CursosService } from '../../services/cursos.service';
import { Curso } from '../../models/curso.model';

@Component({
  selector: 'app-curso-form',
  templateUrl: './curso-form.component.html'
})
export class CursoFormComponent {
  form = this.fb.group({
    nombre: ['', [Validators.required, Validators.minLength(3)]],
    duracionHoras: [8, [Validators.required, Validators.min(1)]],
    cupos: [10, [Validators.required, Validators.min(1)]]
  });

  constructor(
    private fb: FormBuilder,
    private srv: CursosService,
    private ref: MatDialogRef<CursoFormComponent>,
    @Inject(MAT_DIALOG_DATA) public data: Curso | null
  ) {
    if (data) this.form.patchValue(data);
  }

  save() {
    const value = this.form.value as Omit<Curso, 'id'>;
    if (this.data) this.srv.update(this.data.id, value);
    else this.srv.create(value);
    this.ref.close(true);
  }
}