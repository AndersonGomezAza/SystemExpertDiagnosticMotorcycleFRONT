import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CardComponent } from './card-component/card-component';
import { BaseChartDirective } from 'ng2-charts';
import { ApiService } from '../../services/api.service';
import { ArcElement, BarController, BarElement, CategoryScale, Chart, ChartData, ChartOptions, DoughnutController, Legend, LinearScale, PieController, Title, Tooltip } from 'chart.js';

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
  usuarios:any = [];
  motos:any = [];
  totalDiagnostics:any;
  pendingVehicles:any;
  confirmedVehicles:any;
  registeredClients:any;
  registeredMotorcicle:any;
  lastDiagnostics:any;
  cilindrajeModa:any;

  horizontalBarChartData!: ChartData<'bar'>;
  horizontalBarChartOptions: ChartOptions<'bar'> = {
    responsive: true,
    aspectRatio: 1,
    indexAxis: 'y',
    plugins: {
      legend: { display: false },
    }
  };

  doughnutChartData!: ChartData<'doughnut'>;
  doughnutChartOptions: ChartOptions<'doughnut'> = {
    responsive: true,
    plugins: {
      legend: { position: 'bottom' },
    }
  };

  pieChartData!: ChartData<'pie'>;
  pieChartOptions: ChartOptions<'pie'> = { responsive: true };

  barChartData!: ChartData<'bar'>;
  barChartOptions: ChartOptions<'bar'> = {
    responsive: true,
    aspectRatio: 1,
    scales: {
      x: { ticks: { color: '#333' } },
      y: { beginAtZero: true }
    }
  };

  constructor(private apiService: ApiService) { 
    Chart.register(
      BarController,
      BarElement,
      CategoryScale,
      LinearScale,
      Title,
      Tooltip,
      Legend,
      DoughnutController,
      ArcElement,
      PieController
    );
  }

  ngOnInit(): void {
    this.obtenerDataDiagnosticos();
    this.obtenerDataUsuarios();
    this.obtenerDataMotos();
  }

  obtenerDataDiagnosticos(){
    this.apiService.getAll('diagnosticos').subscribe({
      next: data => { 
        this.diagnosticos = data;
        localStorage.setItem('Diagnosticos', JSON.stringify(data));
        this.lastDiagnostics = data
          .filter((d: any) => d.estado === 'solucionado')  
          .sort((a:any, b:any) => new Date(b.fecha).getTime() - new Date(a.fecha).getTime()) 
          .slice(0, 10);
        this.totalDiagnostics = this.diagnosticos.filter(d => d.estado === 'solucionado').length;
        this.pendingVehicles = this.diagnosticos.filter(d => d.estado === 'pendiente').length;
        this.confirmedVehicles = this.diagnosticos.filter(d => d.estado === 'confirmado').length;
        this.cargarFallas();    
        this.cargarChartsDiagnosticos();
      },
      error: err => console.error('Error al cargar diagnosticos', err)
    });
  }

  obtenerDataUsuarios(){
    this.apiService.getAll('usuarios').subscribe({
      next: data => { 
        this.usuarios = data;
        localStorage.setItem('Usuarios', JSON.stringify(data));
        this.registeredClients = this.usuarios.filter(u =>
          u.rol && u.rol.some(r => r.nombre === 'Cliente')
          ).length;
      },
      error: err => console.error('Error al cargar usuarios', err)
    });
  }

  obtenerDataMotos(){
    this.apiService.getAll('motocicletas').subscribe({
      next: data => { 
        this.motos = data;
        localStorage.setItem('Motos', JSON.stringify(data));
        this.registeredMotorcicle = this.motos.length;

        const cilindros: number[] = this.motos.map(m =>
          parseInt(String(m.cilindraje).replace(/\D/g, ''), 10)
        );

        const freq: Record<number, number> = {};
        cilindros.forEach(c => freq[c] = (freq[c] || 0) + 1);

        // la clave [0][0] es string ⇒ convertimos a número
        this.cilindrajeModa = Number(
          Object.entries(freq)
            .sort((a, b) => b[1] - a[1])[0][0]
        );
      },
      error: err => console.error('Error al cargar Motos', err)
    });
  }

  cargarFallas(){
    const fallaCount: Record<string, number> = {};
    const causaCount: Record<string, number> = {};

    this.diagnosticos.forEach(d => {
      d.fallas.forEach((f: any) => {
        fallaCount[f.nombre] = (fallaCount[f.nombre] || 0) + 1;
      });
      d.causas.forEach((c: any) => {
        causaCount[c.descripcion] = (causaCount[c.descripcion] || 0) + 1;
      });
    });

    const fallaLabels = Object.keys(fallaCount);
    const fallaValues = Object.values(fallaCount);

    const causaLabels = Object.keys(causaCount);
    const causaValues = Object.values(causaCount);
    

    // 3. Cargar datos a los charts
    this.horizontalBarChartData = {
      labels: fallaLabels,
      datasets: [{ label: 'Frecuencia', data: fallaValues, backgroundColor: '#4facfe' }]
    };

    this.doughnutChartData = {
      labels: causaLabels,
      datasets: [{ data: causaValues, backgroundColor: this.getColors(causaLabels.length) }]
    };
  }

  private cargarChartsDiagnosticos(): void {
    // --- Pie: Estado de diagnósticos ---
    const estados = ['pendiente', 'confirmado', 'solucionado'];
    const counts = estados.map(e =>
      this.diagnosticos.filter(d => d.estado === e).length
    );
    this.pieChartData = {
      labels: ['Pendiente', 'Confirmado', 'Solucionado'],
      datasets: [{
        data: counts,
        backgroundColor: ['#f6ad55', '#63b3ed', '#68d391']
      }]
    };

    // --- Bar: Top 5 marcas más diagnosticadas ---
    const marcaCount: Record<string, number> = {};
    this.diagnosticos.forEach(d => {
      const marca = d.motocicleta.marca;
      marcaCount[marca] = (marcaCount[marca] || 0) + 1;
    });
    const top5 = Object.entries(marcaCount)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5);

    this.barChartData = {
      labels: top5.map(([marca]) => marca),
      datasets: [{
        label: 'Diagnósticos',
        data: top5.map(([_, count]) => count),
        backgroundColor: '#3182ce'
      }]
    };
  }

  private getColors(count: number): string[] {
    const palette = ['#4facfe', '#00f2fe', '#36a2eb', '#ff6384', '#ffcd56', '#4bc0c0', '#9966ff'];
    return Array.from({ length: count }, (_, i) => palette[i % palette.length]);
  }
}
