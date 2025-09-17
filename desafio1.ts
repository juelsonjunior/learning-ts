interface Produto {
  nome: string;
  preco: number;
  stock: boolean;
}

const addDesconto = (produto: Produto[], desconto: number = 10): number[] => {
  return produto.map((produto) => {
    let calcDesconto = produto.preco * (desconto / 100)

    return produto.preco - calcDesconto
  });
};

const listProdutosStock = (produto: Produto[]): Produto[] => {
  const prodStock = produto.filter((produto) => produto.stock == true);

  return prodStock;
};

const calcValCarrinho = (produto: Produto[]): number => {
  let soma = produto
    .map((produto) => produto.preco)
    .reduce((acc, crr) => acc + crr, 0);

  return soma;
};

const produtos: Produto[] = [
  { nome: "Mouse", preco: 100, stock: true },
  { nome: "Teclado", preco: 200, stock: false },
  { nome: "Monitor", preco: 800, stock: true }
]

const addDesc = addDesconto(produtos);
const list = listProdutosStock(produtos);
const calcCar = calcValCarrinho(produtos);

console.log("Desonto:", addDesc);
console.log("Listagem:", list);
console.log("Carrinho:", calcCar);


type Operacao = (a: number, b: number) => void

const soma: Operacao = (n1: number, n2:number) => n1 + n2
const multi: Operacao = (n1: number, n2:number) => n1 * n2

console.log(soma(1, 2));
console.log(multi(20, 2));
