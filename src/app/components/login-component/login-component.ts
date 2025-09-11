import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthService } from '../../services/auth.service';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login-component',
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './login-component.html',
  styleUrl: './login-component.css'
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
    // Método cuando envías el formulario
    onSubmit(): void {
      if (this.loginForm.valid) { 
        const { email, password } = this.loginForm.value;

        this.authService.login(email, password).subscribe({
          next: (res) => {
            console.log('✅ Login exitoso', res);
            this.router.navigate(['../usuarios']);
          },
          error: (err) => {
            this.errorMessage = '❌ Credenciales inválidas';
            console.error(err);
          },
        });
      }
    }
}
