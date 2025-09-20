import { Routes } from '@angular/router';
import { LoginComponent } from './components/login-component/login-component';
import { AuthGuard } from './guards/auth-guard'
import { UsuarioComponent } from './components/usuario-component/usuario-component';
import { MotosComponents } from './components/motos-components/motos-component';
import { DashboardComponent } from './components/dashboard-component/dashboard-component';

export const routes: Routes = [
  { path: 'login', component: LoginComponent },
  { path: 'inicio', component: DashboardComponent, canActivate: [AuthGuard]},
  { path: 'motos', component: MotosComponents, canActivate: [AuthGuard] },
  { path: 'usuarios', component: UsuarioComponent, canActivate: [AuthGuard] },
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: '**', redirectTo: 'login' },
];
