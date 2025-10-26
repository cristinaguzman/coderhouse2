import { Component, OnInit, ViewChild } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { MatTableDataSource } from '@angular/material/table';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { InscripcionesService } from '../../services/inscripciones.service';
import { CursosService } from '../../../cursos/services/cursos.service';
import { AlumnosService } from '../../../alumnos/services/alumnos.service';
import { Inscripcion } from '../../models/inscripcion.model';
import { InscripcionFormComponent } from '../inscripcion-form/inscripcion-form.component';
import { ConfirmDialogComponent } from '../../../../shared/confirm-dialog.component';

@Component({
  selector: 'app-inscripciones-list',
  templateUrl: './inscripciones-list.component.html',
  styleUrls: ['./inscripciones-list.component.scss']
})
export class InscripcionesListComponent implements OnInit {
  displayedColumns = ['id', 'alumno', 'curso', 'fecha', 'acciones'];
  data = new MatTableDataSource<any>([]);
  alumnosIndex = new Map<number, string>();
  cursosIndex = new Map<number, string>();

  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  constructor(
    private srv: InscripcionesService,
    private alumnosSrv: AlumnosService,
    private cursosSrv: CursosService,
    private dialog: MatDialog
  ) {}

  ngOnInit(): void {
    this.alumnosSrv.list().subscribe(a => a.forEach(x => this.alumnosIndex.set(x.id, x.nombre)));
    this.cursosSrv.list().subscribe(c => c.forEach(x => this.cursosIndex.set(x.id, x.nombre)));
    this.srv.list().subscribe(v => {
      const rows = v.map(i => ({
        ...i,
        alumnoNombre: this.alumnosIndex.get(i.alumnoId) || i.alumnoId,
        cursoNombre: this.cursosIndex.get(i.cursoId) || i.cursoId
      }));
      this.data.data = rows as any;
      if (this.paginator) this.data.paginator = this.paginator;
      if (this.sort) this.data.sort = this.sort;
    });
  }

  openForm(row?: Inscripcion) {
    this.dialog.open(InscripcionFormComponent, { width: '480px', data: row || null });
  }

  delete(row: Inscripcion) {
    this.dialog.open(ConfirmDialogComponent, { data: { message: `¿Eliminar la inscripción #${row.id}?` }})
      .afterClosed().subscribe(ok => ok && this.srv.delete(row.id));
  }
}