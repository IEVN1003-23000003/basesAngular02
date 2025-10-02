import { Component } from '@angular/core';

@Component({
  selector: 'app-operas-bas',
  standalone: false,
  templateUrl: './operas-bas.component.html',
  styleUrl: './operas-bas.component.css'
})
export class OperasBasComponent {
  num1:string='';
  num2:string='';
  operacion:string=''; //el que mandamos 
  resultado:number=0;

  calcular():void{
     if (this.operacion == 'Sumar') {
    this.resultado =  parseInt(this.num1)+ parseInt(this.num2);
  } 
  else if (this.operacion == 'Restar') {
    this.resultado =  parseInt(this.num1)- parseInt(this.num2);
  } 
  else if (this.operacion == 'Multiplicar') {
    this.resultado = parseInt(this.num1)* parseInt(this.num2);
  } 
  else if (this.operacion == 'Dividir') {
    this.resultado =  parseInt(this.num1)/parseInt(this.num2);
  }
}
}

//ngIf="operacion.value=sumar"(this.resultado=parseInt(this.num1)* parseInt(this.num2));
 // }
 // multi():void{
 //   this.resultado=parseInt(this.num1)* parseInt(this.num2);
//  }
 // divi():void{
 //   this.resultado=parseInt(this.num1)/ parseInt(this.num2);
//  }
//  rest():void{
//    this.resultado=parseInt(this.num1)- parseInt(this.num2);
 // }