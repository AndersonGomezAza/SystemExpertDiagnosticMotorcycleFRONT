import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CardComponent } from './card-component/card-component';
import { BaseChartDirective } from 'ng2-charts';
import { ApiService } from '../../services/api.service';

@Component({
  selector: 'app-dashboard-component',
  imports: [
    CommonModule,
    BaseChartDirective,
    CardComponent,
  ],
  templateUrl: './dashboard-component.html',
  styleUrl: './dashboard-component.css'
})
export class DashboardComponent implements OnInit{
  
  diagnosticos:any = [];

  constructor(private apiService: ApiService) { }

  ngOnInit(): void {
    this.apiService.getAll('diagnosticos').subscribe({
      next: data => {
        this.diagnosticos = data;
        localStorage.setItem('diagnosticos', JSON.stringify(data));
        console.log(data)
      },
      error: err => console.error('Error al cargar diagnosticos', err)
    });
  }
}
