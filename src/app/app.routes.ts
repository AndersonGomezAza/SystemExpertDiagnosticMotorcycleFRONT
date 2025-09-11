import { Routes } from '@angular/router';
import { LoginComponent } from './components/login-component/login-component';
import { AuthGuard } from './guards/auth-guard'
import { MenuComponent } from './components/menu-component/menu-component';
import { UsuarioComponent } from './components/usuario-component/usuario-component';

export const routes: Routes = [
  { path: 'login', component: LoginComponent },
  { path: 'home', component: MenuComponent, canActivate: [AuthGuard] },
  { path: 'usuarios', component: UsuarioComponent, canActivate: [AuthGuard] },
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: '**', redirectTo: 'login' },
];
