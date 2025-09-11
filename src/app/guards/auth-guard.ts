import { Injectable } from '@angular/core';
import { CanActivate, Router } from '@angular/router';
import { jwtDecode } from 'jwt-decode';

interface JwtPayload {
  exp: number; // tiempo de expiración en segundos
}

@Injectable({
  providedIn: 'root'
})
export class AuthGuard implements CanActivate {
  constructor(private router: Router) {}

  canActivate(): boolean {
    const token = localStorage.getItem('token');

    if (!token) {
      this.router.navigate(['/login']);
      return false;
    }

    try {
      const decoded = jwtDecode<JwtPayload>(token);

      // 👉 Agrega este log para ver cuándo expira el token
      const expDate = new Date(decoded.exp * 1000); // convertir a milisegundos
      console.log('El token expira el:', expDate.toLocaleString());
      
      const isExpired = decoded.exp * 1000 < Date.now();

      if (isExpired) {
        localStorage.removeItem('token');     // limpia token vencido
        this.router.navigate(['/login']);     // redirige al login
        return false;
      }

      return true; // ✅ token válido
    } catch {
      // Token corrupto
      localStorage.removeItem('token');
      this.router.navigate(['/login']);
      return false;
    }
  }
}
