import { Component } from '@angular/core';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [],
  templateUrl: './header.component.html',
  styleUrl: './header.component.css'
})
export class HeaderComponent {
  public nombres: String = "Sofia";
  public apellidos: String = "Arango";
  public disciplina: String = "Desarrollador fullstack";
  public descripcion: String = "Estudiante sistemas";
}
