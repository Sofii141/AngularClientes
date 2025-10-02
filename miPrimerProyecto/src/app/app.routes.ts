import { ClientesComponent } from './clientes/listarClientes/clientes.component';
import { Routes } from '@angular/router';
import { FormComponent } from './clientes/crearClientes/form.component';

export const routes: Routes = [
  { path: '', redirectTo: '/clientes/listarClientes', pathMatch: 'full' },
  { path: 'clientes/listarClientes', component: ClientesComponent },
  { path: 'cliente/crearClientes', component: FormComponent }
];