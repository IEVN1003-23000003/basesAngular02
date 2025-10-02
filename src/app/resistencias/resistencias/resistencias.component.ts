import { Component } from '@angular/core';
import { Banda, ResistenciaBase } from './resistencia.model';

export class Resistencia extends ResistenciaBase {}

@Component({
  selector: 'app-resistencias',
  standalone:false,
  templateUrl: './resistencias.component.html',
  styleUrls: ['./resistencias.component.css']
})
export class ResistenciasComponent {

  

  // Listas de opciones
  bandas: Banda[] = [
    new Banda("0", 0, "#000000"),
    new Banda("1", 1, "#916c06"),
    new Banda("2", 2, "#e71e1e"),
    new Banda("3", 3, "#f7771c"),
    new Banda("4", 4, "#e1f71c"),
    new Banda("5", 5, "#229d17"),
    new Banda("6", 6, "#2e1cf7"),
    new Banda("7", 7, "#cf1cf7"),
    new Banda("8", 8, "#343737"),
    new Banda("9", 9, "#9b9794"),
  ];

  multiplicadores: Banda[] = [
    new Banda("1", 1, "#000000"),
    new Banda("10", 10, "#916c06"),
    new Banda("100", 100, "#e71e1e"),
    new Banda("1000", 1000, "#f7771c"),
    new Banda("100000", 100000, "#e1f71c"),
    new Banda("1000000", 1000000, "#229d17"),
    new Banda("10000000", 10000000, "#2e1cf7"),
    new Banda("100000000", 100000000, "#cf1cf7"),
    new Banda("1000000000", 1000000000, "#343737"),
  ];

  tolerancias: Banda[] = [
    new Banda("Dorado 5%", 0.05, "#706608"),
    new Banda("Plata 10%", 0.10, "#858080"),
  ];

  resistencia: Resistencia = new Resistencia();

  valor: number = 0;
  valorMax: number = 0;
  valorMin: number = 0;


  //seleccion
  seleccionar(tipo: string, banda: Banda) {
    if (tipo === 'pb') this.resistencia.pb = banda;
    if (tipo === 'sb') this.resistencia.sb = banda;
    if (tipo === 'tb') this.resistencia.tb = banda;
    if (tipo === 'porc') this.resistencia.porc = banda;
  }

  calcular() {
    this.valor = this.resistencia.calcularValor();
    this.valorMax = this.resistencia.calcularMax();
    this.valorMin = this.resistencia.calcularMin();
  }
}
