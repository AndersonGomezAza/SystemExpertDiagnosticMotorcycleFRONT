import { Injectable } from '@angular/core';
import { environment } from '../../env/env';
import { HttpClient, HttpHeaders } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class UsuarioService {

  private url = environment.urlBack + '/usuarios'

  constructor(private http: HttpClient) {}

  getUsuarios() {
    return this.http.get(this.url);
  }

}
