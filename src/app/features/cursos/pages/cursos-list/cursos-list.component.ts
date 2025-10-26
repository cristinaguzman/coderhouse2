import { Component, OnInit, ViewChild } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { MatTableDataSource } from '@angular/material/table';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { CursosService } from '../../services/cursos.service';
import { Curso } from '../../models/curso.model';
import { CursoFormComponent } from '../curso-form/curso-form.component';
import { ConfirmDialogComponent } from '../../../../shared/confirm-dialog.component';

@Component({
  selector: 'app-cursos-list',
  templateUrl: './cursos-list.component.html',
  styleUrls: ['./cursos-list.component.scss']
})
export class CursosListComponent implements OnInit {
  displayedColumns = ['id', 'nombre', 'duracionHoras', 'cupos', 'acciones'];
  data = new MatTableDataSource<Curso>([]);

  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  constructor(private srv: CursosService, private dialog: MatDialog) {}

  ngOnInit(): void {
    this.srv.list().subscribe(v => {
      this.data.data = v;
      if (this.paginator) this.data.paginator = this.paginator;
      if (this.sort) this.data.sort = this.sort;
    });
  }

  openForm(row?: Curso) {
    this.dialog.open(CursoFormComponent, { width: '420px', data: row || null });
  }

  delete(row: Curso) {
    this.dialog.open(ConfirmDialogComponent, { data: { message: `¿Eliminar curso ${row.nombre}?` }})
      .afterClosed().subscribe(ok => ok && this.srv.delete(row.id));
  }
}