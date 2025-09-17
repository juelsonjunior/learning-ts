
interface Aluno {
  nome: string;
  idade: number;
  notas: number[];
}

function mediaNotas(aluno: Aluno): number {
  const media: number =
    aluno.notas.reduce(
      (acumulator, currentValor) => acumulator + currentValor,
      0
    ) / aluno.notas.length;

  return media;
}

const dadosAluno: Aluno = {
 nome: "Juelson",
 idade: 30,
 notas: [10, 20, 30]
}
const aluno1 = mediaNotas(dadosAluno)

console.log(aluno1);

type Aluno2 = {
  nome: string;
  idade: number;
  notas: number[];
};

type Endereco = {
  rua: string;
  cidade: string;
  pais: string;
};

type alunoEndereco = Aluno2 & Endereco;

function enderecoAluno(dadosAluno: alunoEndereco): string {
  return `O Aluno ${dadosAluno.nome} mora em ${dadosAluno.cidade} rua ${dadosAluno.rua}, ${dadosAluno.pais}`;
}

const joao: alunoEndereco = {
  nome: "Joao",
  idade: 30,
  notas: [30, 40, 50],
  cidade: "Luanda",
  pais: "Angola",
  rua: "B",
};

const invoqueJoao = enderecoAluno(joao);

console.log(invoqueJoao);

interface Pessoa {
  nome: string;
  idade: number;
}

interface Funcionarios extends Pessoa {
  cargo: string;
  salario: number;
}

function listarFuncionarios(dadoFuncionario: Funcionarios[]): number[] {
  let maior: number = 0;
  for (const func of dadoFuncionario) {
    if(func.idade >= 18){
      maior++
    }
  }

  let soma: number = 0
  for(const func of dadoFuncionario){
    soma = soma + func.salario 
  }
  

  return [soma, maior];
}


const funcionario1: Funcionarios = {
  nome: "Juelson",
  idade: 30,
  cargo: "Dev",
  salario: 1000
}
const funcionario3: Funcionarios = {
  nome: "Juelson",
  idade: 50,
  cargo: "Dev",
  salario: 500
}
const funcionario2: Funcionarios = {
  nome: "Moises",
  idade: 10,
  cargo: "Professor",
  salario: 500
}

const invoque = listarFuncionarios([funcionario1, funcionario2, funcionario3])

console.log(invoque);

