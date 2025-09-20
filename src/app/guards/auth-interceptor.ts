import { HttpInterceptorFn } from '@angular/common/http';
import { catchError, tap } from 'rxjs/operators';
import { throwError } from 'rxjs';
import { inject } from '@angular/core';
import { Router } from '@angular/router';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const router = inject(Router);
  const token = localStorage.getItem('token');

  const authReq = token
    ? req.clone({
        setHeaders: { Authorization: `Bearer ${token}` }
      })
    : req;

  return next(authReq).pipe(
    // ✅ Guarda el token renovado que llegue en la respuesta
    tap(event => {
      // El HttpEvent puede ser varias cosas; filtramos cuando es respuesta
      if ((event as any)?.type === 4) { // 4 = HttpResponse
        const newToken = (event as any).headers.get('Authorization');
        if (newToken) {
          localStorage.setItem('token', newToken.replace('Bearer ', ''));
        }
      }
    }),
    catchError(err => {
      if (err.status === 401) {
        console.warn('Token expirado o no válido. Cerrando sesión...');
        localStorage.removeItem('token');
        router.navigate(['/login']);
      }
      return throwError(() => err);
    })
  );
};
