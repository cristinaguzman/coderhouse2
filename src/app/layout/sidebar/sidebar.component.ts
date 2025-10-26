import { Component } from '@angular/core';

@Component({
  selector: 'app-sidebar',
  templateUrl: './sidebar.component.html',
  styleUrls: ['./sidebar.component.scss']
})
export class SidebarComponent {
  links = [
    { icon: 'school', label: 'Alumnos', route: '/alumnos' },
    { icon: 'menu_book', label: 'Cursos', route: '/cursos' },
    { icon: 'how_to_reg', label: 'Inscripciones', route: '/inscripciones' }
  ];
}