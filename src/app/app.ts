import { Component, signal } from '@angular/core';
import { NavigationEnd, Router, RouterOutlet } from '@angular/router';
import { MenuComponent } from "./components/menu-component/menu-component";
import { CommonModule } from '@angular/common';
import { filter } from 'rxjs';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, MenuComponent, CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('frontend-wom');
  
  isAutenticated = false;

  constructor(private router: Router) {}

  ngOnInit() {
    this.checkAuth();

    // 👇 Cada vez que cambia la ruta, volvemos a verificar
    this.router.events
      .pipe(filter(event => event instanceof NavigationEnd))
      .subscribe(() => this.checkAuth());
  }

  private checkAuth() {
    this.isAutenticated = !!localStorage.getItem('token');
  }
}
