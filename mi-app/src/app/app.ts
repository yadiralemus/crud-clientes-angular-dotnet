import { Component } from '@angular/core';
import { ClientesComponent } from './clientes.component';

@Component({
  selector: 'app-root',
  imports: [ClientesComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {}