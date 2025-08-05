import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';
import { Paciente } from './components/paciente/paciente';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Paciente, CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('proyecto-pacientes');
  
}
