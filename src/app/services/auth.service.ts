import { Injectable } from '@angular/core'
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private apiUrl = 'http://localhost:8080/auth'; // tu backend

  constructor(private http: HttpClient) {}

  // 🔹 Login
  login(email: string, password: string): Observable<any> {
    return this.http.post(`${this.apiUrl}/login`, { email, password }).pipe(
      tap((response: any) => {
        if (response.token) {
          localStorage.setItem('token', response.token);
          localStorage.setItem('usuario', JSON.stringify(response.usuario));
        }
      })
    );
  }

  // 🔹 Obtener usuario actual
  getUsuario() {
    const usuario = localStorage.getItem('usuario');
    return usuario ? JSON.parse(usuario) : null;
  }

  // 🔹 Verificar si hay sesión activa
  isLoggedIn(): boolean {
    return !!localStorage.getItem('token');
  }

  // 🔹 Logout
  logout() {
    localStorage.removeItem('token');
    localStorage.removeItem('usuario');
  }
}
