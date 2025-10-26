import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { Curso } from '../models/curso.model';

@Injectable({ providedIn: 'root' })
export class CursosService {
  private seq = 3;
  private _cursos = new BehaviorSubject<Curso[]>([
    { id: 1, nombre: 'Angular Inicial', duracionHoras: 12, cupos: 20 },
    { id: 2, nombre: 'TypeScript', duracionHoras: 8, cupos: 15 },
    { id: 3, nombre: 'RxJS', duracionHoras: 10, cupos: 12 }
  ]);

  list(): Observable<Curso[]> { return this._cursos.asObservable(); }

  create(data: Omit<Curso, 'id'>): void {
    const cursos = this._cursos.value.slice();
    cursos.push({ id: ++this.seq, ...data });
    this._cursos.next(cursos);
  }

  update(id: number, patch: Partial<Curso>): void {
    const cursos = this._cursos.value.map(c => c.id === id ? { ...c, ...patch } : c);
    this._cursos.next(cursos);
  }

  delete(id: number): void {
    this._cursos.next(this._cursos.value.filter(c => c.id !== id));
  }
}