import { Component } from '@angular/core';
import { ApiService } from '../../services/api.service';

@Component({
  selector: 'app-motos-component',
  imports: [],
  templateUrl: './motos-component.html',
  styleUrl: './motos-component.css'
})
export class MotosComponents {

  motos:any = [];

  constructor(private apiService: ApiService) {}

  ngOnInit(){
    this.apiService.getAll('motocicletas').subscribe({
      next: data => {
        this.motos = data;
        localStorage.setItem('motocicletas', JSON.stringify(data));
      },
      error: err => console.error('Error al cargar motocicletas', err)
    });
  }
}
