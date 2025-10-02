import { Component } from '@angular/core';

@Component({
  selector: 'app-cinepolis',
  standalone: false,
  templateUrl: './cinepolis.component.html',
  styleUrl: './cinepolis.component.css'
})
export class CinepolisComponent {
  nombre:string="";
  compradores:string="";
  tarjeta:string="no";
  boletos:string="";
  total:number=0;

  private readonly precio_boleto = 12;

  calcularTotal() {
    let total = parseInt(this.boletos) * this.precio_boleto;
    const maxBoletos = parseInt(this.compradores) * 7;

    //  no mas de 7 boletos por persona
    if (parseInt(this.boletos) > maxBoletos) {
      window.alert(`Solo puedes comprar ${maxBoletos} boletos`);
      this.boletos= maxBoletos.toString();
      total = parseInt(this.boletos) * this.precio_boleto;
    }

    // Descuentos según cantidad
    if (parseInt(this.boletos) > 5) {
      total = total - total *0.15; // 15% 
    } else if (parseInt(this.boletos) >= 3 && parseInt(this.boletos) <= 5) {
      total = total - total *0.10; // 10% 
    }

    // si paga con tarjeta Cinero
    if (this.tarjeta === 'si') {
      total = total - total *0.10;
    }

    this.total = total;
}
procesar(){
  window.alert(`Gracias por tu compra ${this.nombre} tu total es: ${this.total} por ${this.boletos} boletos`)
}

salir(){
  window.alert(`Vuelve pronto`)
  this.nombre= "";
  this.compradores="";
  this.tarjeta="no";
  this.boletos="";
  this.total=0;
}


}
