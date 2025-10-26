import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { Alumno } from '../models/alumno.model';

@Injectable({ providedIn: 'root' })
export class AlumnosService {
  private seq = 3;
  private _alumnos = new BehaviorSubject<Alumno[]>([
    { id: 1, nombre: 'Ana Pérez', email: 'ana@example.com', telefono: '999-111' },
    { id: 2, nombre: 'Luis Soto', email: 'luis@example.com', telefono: '999-222' },
    { id: 3, nombre: 'María Díaz', email: 'maria@example.com' }
  ]);

  list(): Observable<Alumno[]> { return this._alumnos.asObservable(); }

  create(data: Omit<Alumno, 'id'>): void {
    const alumnos = this._alumnos.value.slice();
    alumnos.push({ id: ++this.seq, ...data });
    this._alumnos.next(alumnos);
  }

  update(id: number, patch: Partial<Alumno>): void {
    const alumnos = this._alumnos.value.map(a => a.id === id ? { ...a, ...patch } : a);
    this._alumnos.next(alumnos);
  }

  delete(id: number): void {
    this._alumnos.next(this._alumnos.value.filter(a => a.id !== id));
  }
}