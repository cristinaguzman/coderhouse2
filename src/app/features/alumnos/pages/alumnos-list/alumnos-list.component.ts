import { Component, OnInit, ViewChild } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { MatTableDataSource } from '@angular/material/table';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { AlumnosService } from '../../services/alumnos.service';
import { Alumno } from '../../models/alumno.model';
import { AlumnoFormComponent } from '../alumno-form/alumno-form.component';
import { ConfirmDialogComponent } from '../../../../shared/confirm-dialog.component';

@Component({
  selector: 'app-alumnos-list',
  templateUrl: './alumnos-list.component.html',
  styleUrls: ['./alumnos-list.component.scss']
})
export class AlumnosListComponent implements OnInit {
  displayedColumns = ['id', 'nombre', 'email', 'telefono', 'acciones'];
  data = new MatTableDataSource<Alumno>([]);

  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  constructor(private srv: AlumnosService, private dialog: MatDialog) {}

  ngOnInit(): void {
    this.srv.list().subscribe(v => {
      this.data.data = v;
      if (this.paginator) this.data.paginator = this.paginator;
      if (this.sort) this.data.sort = this.sort;
    });
  }

  applyFilter(value: string) {
    this.data.filter = value.trim().toLowerCase();
  }

  openForm(row?: Alumno) {
    this.dialog.open(AlumnoFormComponent, { width: '420px', data: row || null });
  }

  delete(row: Alumno) {
    this.dialog.open(ConfirmDialogComponent, { data: { message: `¿Eliminar a ${row.nombre}?` }})
      .afterClosed().subscribe(ok => ok && this.srv.delete(row.id));
  }
}