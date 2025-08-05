import { Component } from '@angular/core';// importa el decorador Component
import { CommonModule } from '@angular/common';// importa el módulo CommonModule de Angular
import { PacienteModel } from "../../models/paciente.model"; // importa el modelo de paciente
import { OnInit } from '@angular/core'; // importa la interfaz OnInit



@Component({// Decorador que define el componente
  selector: 'app-paciente',
  imports: [CommonModule], // Importaciones necesarias para el componente (puede incluir módulos de Angular Material u otros)
  templateUrl: './paciente.html', // Ruta al archivo de plantilla HTML
  styleUrls: ['./paciente.css'] // Ruta al archivo de estilos CSS
})
export class Paciente implements OnInit { // Clase del componente Paciente
  //displayedColumns: string[] = ['nombre', 'edad', 'diagnostico'];// Columnas que se mostrarán en la tabla

  pacientes: PacienteModel[] = [ 
    new PacienteModel(1, 'Juan', new Date(1993, 5, 15), 69, 175, 'M', 'Ingeniero', 'Gripe'),
    new PacienteModel(1, 'Juan', new Date(1993, 5, 15), 69, 175, 'M', 'Ingeniero', 'Gripe'),
    new PacienteModel(2, 'Ana', new Date(1998, 3, 20), 55, 160, 'F', 'Doctora', 'Covid'),
    new PacienteModel(3, 'Pedro', new Date(1990, 11, 10), 80, 180, 'M', 'Arquitecto', 'Fiebre'),

  ];
  ngOnInit() : void {// Método que se ejecuta al inicializar el componente

  }
}
