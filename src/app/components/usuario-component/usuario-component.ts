import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { UsuarioService } from '../../services/usuario-service';

@Component({
  selector: 'app-usuario-component',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './usuario-component.html',
  styleUrls: ['./usuario-component.css'],
})
export class UsuarioComponent {

  usuarios: any = [];

  constructor(private usuarioService: UsuarioService) {}

  ngOnInit(){
    this.usuarioService.getUsuarios().subscribe({
      next: data => {
        this.usuarios = data;
        localStorage.setItem('Usuarios', JSON.stringify(data))},
      error: err => console.error('Error al cargar usuarios', err)
    });
  }
}
