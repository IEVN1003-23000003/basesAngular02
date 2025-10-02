
export class Banda {
  constructor(
    public nombre: string,
    public valor: number,
    public color: string
  ) {}
}

export class ResistenciaBase {
  //puede ser Banda "o" null
  pb: Banda | null = null;
  sb: Banda | null = null;
  tb: Banda | null = null;
  porc: Banda | null = null;

  calcularValor(): number {
    //si  nullo  igual a 0
    if (!this.pb || !this.sb || !this.tb) return 0;
    const base = this.pb.valor.toString() + this.sb.valor.toString();
    return parseInt(base) * this.tb.valor;
  }

  calcularMax(): number {
    if (!this.porc) return this.calcularValor();
    const val = this.calcularValor();
    return val + val * this.porc.valor;
  }

  calcularMin(): number {
    if (!this.porc) return this.calcularValor();
    const val = this.calcularValor();
    return val - val * this.porc.valor;
  }
}
