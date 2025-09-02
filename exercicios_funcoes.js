/*
===========================================================
Exercícios Práticos - Funções
===========================================================
*/

// 1. Crie uma função tradicional que receba dois números e retorne a soma.
function somaNumeros(numero1, numero2){
  return numero1 + numero2;
}

console.log(somaNumeros(5, 5));



// 2. Crie uma função de seta (arrow function) que receba uma string e retorne ela em maiúsculas.
const Uper = (texto) => {
  return texto.toUpperCase();
}

console.log(Uper("sabado"));



// 3. Crie uma função que recebe um parâmetro opcional com valor padrão e retorne uma saudação
function helloWord(nome){
  if(!nome){
     nome = "Junior";
     return `Bem vindo ${nome}`
  }

  return `Bem vindo ${nome}`
}

console.log(helloWord())

// 4. Crie uma função que receba um número indefinido de argumentos e retorne a média deles.
function Media(numero){
  return numero / 2;
}


// 5. Crie uma função que retorna outra função que adiciona um número fixo.
function Modulo2(numero){
  return numero % 2
}

function Soma(numero){
  const soma = numero + 3;

  return Modulo2(soma);
}

console.log(Soma(2));


// 6. Escreva uma IIFE que imprima "Função autoexecutada".
(function(){
  const temp = 10
  const result = 10 + temp

  console.log(result)
})()


// 7. Crie uma função que usa `this` e explique a diferença entre função tradicional e arrow function no contexto do `this`.
function Carro(nome, marca){
  this.marca = marca;
  this.nome = nome;
}

const carroford = new Carro("Fusion", "Ford");
console.log(`Meu carro e um ${carroford.nome} da marca ${carroford.marca}`);

// this e usado para referenciar o objeto aqui no casos fiz para referenciar os parametros e transformar Carro em um objeto


// 8. Crie uma função que recebe um objeto e imprime seus valores usando destructuring.
function exibirOBJ(obj){

  const {nome, marca} = obj;

  console.log(`${nome} e  ${marca}`)
}

const carro = new Carro("KA", "Ford");

exibirOBJ(carro);
// 9. Crie uma função que troca os valores de duas variáveis usando destructuring.
const {nome, marca} = carro;

function trocar(nome, marca){
  let nomeW = nome;
  let marcaW = marca;

  console.log(`${nomeW} e ${marcaW}`);
}

trocar(marca, nome)

// 10. Crie uma função recursiva que calcula o fatorial de um número.
function fatorial(n){
  if(n === 0 || n === 1){
    return 1;
  }else{
    return n * fatorial(n - 1)
  }
}

console.log(fatorial(4));
