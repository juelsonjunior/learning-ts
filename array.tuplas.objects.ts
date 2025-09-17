// const idades: number[] = [10, 50, 40, 38]

// idades.push(60)

// console.log("idades", idades);
// console.log("Terceira idade", idades[2]);

// const endereco: [string, number, string] = ["Sscrinor", 40, "Luanda"]

// console.log(`Moro na rua ${endereco[0]}, número ${endereco[1]}, em ${endereco[2]}.`);

// type aluno = {
//   nome: string
 //   idade: number,
//   aprovado: boolean
// }

// const aluno1: aluno = {
//   nome: "Mateus",
//   idade: 30,
//   aprovado: false
// }

// console.log(`O aluno ${aluno1.nome} tem ${aluno1.idade} anos e está aprovado? ${aluno1.aprovado}
// `);

// type livro = {
//   titulo: string;
//   autor: string;
//   ano: number;
// };

// const livros: livro[] = [
//   { titulo: "moleque doido", autor: "mingo", ano: 2020 },
//   { titulo: "outros loucos", autor: "mooises", ano: 2012 },
//   { titulo: "typescript", autor: "jueson junior", ano: 2010 },
// ];

// console.log(livros);

interface Produto {
  nome: string;
  preco: number;
}
const calcularTotal = (produto: Produto[]): number => {
  return produto.reduce((acc, crr) => acc + crr.preco, 0);
};

console.log(
  calcularTotal([
    { nome: "Mouse", preco: 50 },
    { nome: "Teclado", preco: 150 },
  ])
);
