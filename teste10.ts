type Transacao = {
  descricao: string;
  valor: number;
  data: Date;
  sucesso: boolean;
  motivoFalha?: string;
};

interface Pagamento {
  pagar(valor: number): void;
  getSaldo(): number;
  getNome(): string;
  getHistorico(): Transacao[];
}

class PagBoleto implements Pagamento {
  private saldo: number;
  private historico: Transacao[] = [];

  constructor(saldoInicial: number, historico: Transacao[]) {
    this.saldo = saldoInicial;
    this.historico = historico;
  }

  pagar(valor: number): void {
    this.saldo -= valor;
    this.historico.push({
      descricao: "teste",
      data: new Date(),
      sucesso: true,
      valor,
    });
  }

  getSaldo(): number {
    return this.saldo;
  }

  getNome(): string {
    return "Boleto";
  }

  getHistorico(): Transacao[] {
    return this.historico;
  }
}

class PagCartaoCredito implements Pagamento {
  private limite: number;
  private divida: number = 0;
  private historico: Transacao[] = [];

  constructor(limiteInical: number, historico: Transacao[]) {
    this.limite = limiteInical;
    this.historico = historico
  }

  pagar(valor: number): void {
    this.limite - valor;

    this.historico.push({
      descricao: "teste",
      data: new Date(),
      sucesso: false,
      valor,
      motivoFalha: "Falha na transacao",
    });
  }

  getSaldo(): number {
    return this.limite - this.divida;
  }

  getNome(): string {
    return "Cartao Credito";
  }

  getHistorico(): Transacao[] {
    return this.historico;
  }
}

class Compra {
  public descricao: string;
  public valor: number;
  public metodo: Pagamento;

  constructor(descricao: string, valor: number, metodo: Pagamento) {
    this.descricao = descricao;
    this.valor = valor;
    this.metodo = metodo;
  }

  processar(): void {
    this.metodo.pagar(this.valor);
  }
}

const boleto = new PagBoleto(1000, );
const cartao = new PagCartaoCredito(2000);

const compras: Compra[] = [
  new Compra("Hamburguer", 50, boleto),
  new Compra("Tenis", 200, cartao),
  new Compra("Celular", 800, cartao),
];

compras.forEach((compra) => compra.processar());

compras.forEach((c) => {
  console.log(`${c.descricao} - ${c.valor} - ${c.metodo.getNome()}`);
});

console.log("Saldo boleto:", boleto.getSaldo()); // 950
console.log("Limite disponível cartão:", cartao.getSaldo());