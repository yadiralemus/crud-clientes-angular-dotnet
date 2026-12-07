import { Component, OnInit, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Cliente } from './cliente.model';
import { ClientesService } from './clientes.service';

@Component({
  selector: 'app-clientes',
  imports: [FormsModule],
  template: `
    <div class="contenedor">
      <header>
        <h1>Gestión de clientes</h1>
        <span class="total">{{ clientes().length }} registros</span>
      </header>

      <section class="tarjeta">
        <h2>{{ actual.id ? 'Editar cliente' : 'Nuevo cliente' }}</h2>
        <form #f="ngForm" (ngSubmit)="guardar()" class="formulario">
          <label>
            Nombre
            <input name="nombre" [(ngModel)]="actual.nombre" placeholder="Ej. Ana López" required>
          </label>
          <label>
            Email
            <input name="email" type="email" [(ngModel)]="actual.email" placeholder="ana@correo.com" required>
          </label>
          <label>
            Teléfono
            <input name="telefono" [(ngModel)]="actual.telefono" placeholder="33 1234 5678">
          </label>
          <div class="botones">
            <button type="submit" class="btn primario" [disabled]="f.invalid">
              {{ actual.id ? 'Actualizar' : 'Agregar' }}
            </button>
            @if (actual.id) {
              <button type="button" class="btn secundario" (click)="cancelar()">Cancelar</button>
            }
          </div>
        </form>
      </section>

      <section class="tarjeta">
        <h2>Lista de clientes</h2>
        @if (clientes().length === 0) {
          <p class="vacio">Todavía no hay clientes registrados.</p>
        } @else {
          <div class="tabla-scroll">
            <table>
              <thead>
                <tr>
                  <th>Nombre</th>
                  <th>Email</th>
                  <th>Teléfono</th>
                  <th class="centro">Acciones</th>
                </tr>
              </thead>
              <tbody>
                @for (c of clientes(); track c.id) {
                  <tr>
                    <td>{{ c.nombre }}</td>
                    <td>{{ c.email }}</td>
                    <td>{{ c.telefono }}</td>
                    <td class="centro">
                      <button class="btn editar" (click)="editar(c)">Editar</button>
                      <button class="btn eliminar" (click)="eliminar(c.id)">Eliminar</button>
                    </td>
                  </tr>
                }
              </tbody>
            </table>
          </div>
        }
      </section>
    </div>
  `,
  styles: `
    .contenedor { max-width: 900px; margin: 0 auto; padding: 32px 16px; }

    header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 24px; }
    h1 { margin: 0; font-size: 28px; color: #0f172a; }
    .total { background: #dbeafe; color: #1d4ed8; padding: 4px 12px; border-radius: 999px; font-size: 14px; font-weight: 600; }

    .tarjeta { background: #fff; border-radius: 12px; padding: 24px; margin-bottom: 24px; box-shadow: 0 1px 3px rgba(0,0,0,.1); }
    h2 { margin: 0 0 16px; font-size: 18px; color: #334155; }

    .formulario { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 16px; align-items: end; }
    label { display: flex; flex-direction: column; gap: 6px; font-size: 14px; font-weight: 600; color: #475569; }
    input { padding: 10px 12px; border: 1px solid #cbd5e1; border-radius: 8px; font-size: 15px; outline: none; transition: border-color .2s, box-shadow .2s; }
    input:focus { border-color: #3b82f6; box-shadow: 0 0 0 3px rgba(59,130,246,.2); }

    .botones { display: flex; gap: 8px; }
    .btn { border: none; border-radius: 8px; padding: 10px 16px; font-size: 14px; font-weight: 600; cursor: pointer; transition: background .2s, opacity .2s; }
    .btn:disabled { opacity: .5; cursor: not-allowed; }
    .primario { background: #2563eb; color: #fff; }
    .primario:hover:not(:disabled) { background: #1d4ed8; }
    .secundario { background: #e2e8f0; color: #334155; }
    .secundario:hover { background: #cbd5e1; }
    .editar { background: #fef3c7; color: #92400e; margin-right: 6px; padding: 6px 12px; }
    .editar:hover { background: #fde68a; }
    .eliminar { background: #fee2e2; color: #b91c1c; padding: 6px 12px; }
    .eliminar:hover { background: #fecaca; }

    .tabla-scroll { overflow-x: auto; }
    table { width: 100%; border-collapse: collapse; }
    th { text-align: left; padding: 12px; background: #f8fafc; color: #64748b; font-size: 13px; text-transform: uppercase; letter-spacing: .04em; border-bottom: 2px solid #e2e8f0; }
    td { padding: 12px; border-bottom: 1px solid #f1f5f9; }
    tbody tr:hover { background: #f8fafc; }
    .centro { text-align: center; white-space: nowrap; }

    .vacio { color: #94a3b8; text-align: center; padding: 24px 0; margin: 0; }
  `
})
export class ClientesComponent implements OnInit {
  private api = inject(ClientesService);
  clientes = signal<Cliente[]>([]);
  actual: Cliente = this.vacio();

  ngOnInit() { this.cargar(); }

  cargar() {
    this.api.listar().subscribe(d => this.clientes.set(d));
  }

  guardar() {
    if (this.actual.id) {
      this.api.actualizar(this.actual).subscribe(() => this.terminar());
    } else {
      this.api.crear(this.actual).subscribe(() => this.terminar());
    }
  }

  editar(c: Cliente) { this.actual = { ...c }; }

  eliminar(id: number) {
    if (confirm('¿Eliminar este cliente?')) {
      this.api.eliminar(id).subscribe(() => this.cargar());
    }
  }

  cancelar() { this.actual = this.vacio(); }

  private terminar() { this.cancelar(); this.cargar(); }
  private vacio(): Cliente { return { id: 0, nombre: '', email: '', telefono: '' }; }
}