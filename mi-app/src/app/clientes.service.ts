import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Cliente } from './cliente.model';

@Injectable({ providedIn: 'root' })
export class ClientesService {
  private http = inject(HttpClient);
  private url = 'http://localhost:5085/api/clientes';

  listar() { return this.http.get<Cliente[]>(this.url); }
  crear(c: Cliente) { return this.http.post<Cliente>(this.url, c); }
  actualizar(c: Cliente) { return this.http.put<void>(`${this.url}/${c.id}`, c); }
  eliminar(id: number) { return this.http.delete<void>(`${this.url}/${id}`); }
}