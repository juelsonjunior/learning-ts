class Produto {
  public nome: string;
  public preco: number;

  constructor(nome: string, preco: number) {
    this.nome = nome;
    this.preco = preco;
  }

  aplicarDesconto(percentual: number): number {
    let calc = this.preco * (percentual / 100);

    return this.preco - calc;
  }
}

const p1 = new Produto("Maboque", 100);

console.log("Produto1:", p1.aplicarDesconto(10));

class Funcionarios {
    public nome: string
    public salario: number

    constructor(nome: string, salario: number){
        this.nome = nome
        this.salario = salario
    }

    aumentarSalario(valor: number) : number {
        return this.salario + valor
    }
}

const func1 = new Funcionarios("juelson", 1000)
console.log(`Aumentar salario ${func1.salario} para ${func1.aumentarSalario(500)}`);

class Veiculo {
  public marca: string;
  public ano: number;

  constructor(marca: string, ano: number) {
    this.marca = marca;
    this.ano = ano;
  }
}

class Carro extends Veiculo {
  public portas: number;

  constructor(marca: string, ano: number, portas: number) {
    super(marca, ano);
    this.portas = portas;
  }
}

class Mota extends Veiculo {
  public cilindrada: number;

  constructor(marca: string, ano: number, cilindrada: number) {
    super(marca, ano);
    this.cilindrada = cilindrada;
  }
}

interface Pagameento {
  pagar(valor: number): number;
}

class Boleto implements Pagameento {
  public saldo: number;
  constructor(saldo: number) {
    this.saldo = saldo;
  }
  pagar(valor: number): number {
    return this.saldo + valor
  }
}


class CartaoCredito implements Pagameento {
  public saldo: number;
  constructor(saldo: number) {
    this.saldo = saldo;
  }
  pagar(valor: number): number {
    return this.saldo + valor
  }
}
