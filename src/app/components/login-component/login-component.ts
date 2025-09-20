import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthService } from '../../services/auth.service';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-login-component',
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './login-component.html',
  styleUrls: ['./login-component.css']
})
export class LoginComponent {
    loginForm: FormGroup;
    errorMessage: string = '';

    constructor(private fb: FormBuilder, private authService: AuthService, private router: Router) {
      // ✅ definimos el formulario con controles
      this.loginForm = this.fb.group({
        email: ['', [Validators.required, Validators.email]],
        password: ['', [Validators.required, Validators.minLength(6)]],
      });
    }
    
    onSubmit(event: Event): void {
      event.preventDefault(); // ✅ evita que el navegador haga submit normal

      if (this.loginForm.invalid) {
        this.loginForm.markAllAsTouched();
        return;
      }

      const { email, password } = this.loginForm.value;

      this.authService.login(email, password).subscribe({
        next: (res) => {
          console.log('✅ Login exitoso', res);
          this.router.navigate(['../inicio']);
        },
        error: (err) => {
          console.error(err);
          Swal.fire({
            icon: 'error',
            title: 'Credenciales inválidas',
            text: 'El correo o la contraseña son incorrectos.',
            confirmButtonText: 'Aceptar',
            confirmButtonColor: '#4facfe',
            iconColor: '#4facfe',
          });
          this.loginForm.get('password')?.setValue('');
        },
      });
    }
}
