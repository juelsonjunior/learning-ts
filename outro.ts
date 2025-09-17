// const apresentarpessoa = (nome: string, idade?: number): void => {
//   console.log(`Meu ${nome} é João e tenho ${idade ?? "idade nao informada"} anos.`);

// }

// apresentarpessoa("juelson")

// const calcularDesconto = (preco: number, descont: number = 10): number => {
//   const descontocalc = preco * (descont / 100)

//   return preco - descontocalc
// }

// console.log(calcularDesconto(100, 20));

// type Operacao = (a: number, b:number) => number

// const soma: Operacao = (a: number, b: number) => a + b
// const multiplicar: Operacao = (a:number, b:number) => a * b

// console.log("A soma:", soma(10, 3));
// console.log("A multiplicacao:", multiplicar(50, 60));

// const primeiroElemento = <T>(array: T[]): T => {
//   return array[0];
// };

// console.log(primeiroElemento<number>([10, 20, 30]));
// console.log(primeiroElemento<string>(["a", "b", "c"]));


const imprimirDado = (valor: string | number | boolean): void => {
console.log(`O valor e: ${valor}`);

}

imprimirDado("juelson")
imprimirDado(20)
imprimirDado(true)
