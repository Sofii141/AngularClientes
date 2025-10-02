import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { Cliente } from '../modelos/cliente';
import { ClienteService } from '../servicios/cliente.service';
import Swal from 'sweetalert2';
import { FormsModule } from "@angular/forms";
import { HttpClientModule } from '@angular/common/http';
import { SweetAlert2Module } from '@sweetalert2/ngx-sweetalert2';

@Component({
  selector: 'app-form',
  standalone: true,
  imports: [FormsModule, SweetAlert2Module, HttpClientModule],
  templateUrl: './form.component.html',
  styleUrl: './form.component.css'
})
export class FormComponent {
  public cliente: Cliente = new Cliente();
  public titulo: string = 'Crear cliente';

  constructor(private clienteService: ClienteService, private router: Router) { }

  public crearCliente(): void {
    console.log("Creando cliente");
    this.clienteService.create(this.cliente).subscribe(
      response => {
        this.router.navigate(['/clientes/listarClientes']);
        Swal.fire('Nuevo cliente', `Cliente ${response.nombre} creado con éxito!`, 'success');
      }
    );
  }
}