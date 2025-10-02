import { Component } from '@angular/core';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [],
  templateUrl: './footer.component.html',
  styleUrls: ['./footer.component.css']
})
export class FooterComponent {
  public proyecto: any = {
    anio: '2024', 
    nombreProyecto: 'Proyecto de Clase'
  };

  public tecnologia: any = {
    leyenda: 'WebApp desarrollada con ',
    tec1: 'Angular', 
    tec2: 'Spring Boot'
  };

  public autor: string = 'Desarrollado por Sofia Arango';
}
