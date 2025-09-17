interface Carro {
    modelo: string,
    cor: string,
    ano: number
}

const dadosCarro = (carro: Carro) => {
    if(carro.cor == ""){
        return `Cor nao informada`
    }

    return `Modelo: ${carro.modelo}, Ano: ${carro.ano}, Cor: ${carro.ano}`
}

console.log(dadosCarro({modelo: "Toyota", cor: "Preto", ano: 2013}));

type ContaBancaria = {
    titular: string,
    saldo: number,
    ativa: boolean,
    depositar: (valor: number) => void
}

const minhaConta: ContaBancaria = {
    titular: "Juelson",
    saldo: 2000,
    ativa: true,
    depositar: function(valor: number): void {
        this.saldo = this.saldo + valor
    }
}

minhaConta.depositar(3000)

console.log(minhaConta);

interface Produto {
  nome: string;
  preco: number;
  emEstoque: boolean;
}

function produtosEmEstoque(produto: Produto[]): string[] {
  const findEstoque = produto
    .filter((prod) => prod.emEstoque == true)
    .map((prod) => prod.nome);

  return findEstoque;
}

const produto1: Produto = {
  nome: "KIabo",
  preco: 3000,
  emEstoque: false,
};
const produto2: Produto = {
  nome: "Maca",
  preco: 3000,
  emEstoque: false,
};
const produto3: Produto = {
  nome: "Banana",
  preco: 3000,
  emEstoque: true,
};
const produto4: Produto = {
  nome: "Pera",
  preco: 3000,
  emEstoque: true,
};

console.log(produtosEmEstoque([produto1, produto2, produto3, produto4]));


type Pessoa = {
  nome: string
  idade: number
}

type Endereco = {
  cidade: string,
  pais: string
}

type PessoaEdereco = Pessoa & Endereco


function cadastro(pessoa: PessoaEdereco): void {
  console.log(`${pessoa.nome} tem ${pessoa.idade} anos e mora em ${pessoa.cidade} - ${pessoa.pais}`);

}

interface Animal {
  nome: string,
  idade: number
}

interface cachorro extends Animal {
  raca: string
}

function apresentar(cachorro: cachorro): string{
  return `Meu cachorro se chama ${cachorro.nome}, tem ${cachorro.idade} anos e é da raça ${cachorro.raca}`
}

console.log(apresentar({nome: "jose", idade: 30, raca: "Pitbull"}));
