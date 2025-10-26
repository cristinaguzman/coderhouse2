import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { Inscripcion } from '../models/inscripcion.model';

@Injectable({ providedIn: 'root' })
export class InscripcionesService {
  private seq = 1;
  private _ins = new BehaviorSubject<Inscripcion[]>([]);

  list(): Observable<Inscripcion[]> { return this._ins.asObservable(); }

  create(data: Omit<Inscripcion, 'id'>): void {
    const v = this._ins.value.slice();
    v.push({ id: ++this.seq, ...data });
    this._ins.next(v);
  }

  update(id: number, patch: Partial<Inscripcion>): void {
    const v = this._ins.value.map(i => i.id === id ? { ...i, ...patch } : i);
    this._ins.next(v);
  }

  delete(id: number): void {
    this._ins.next(this._ins.value.filter(i => i.id !== id));
  }
}