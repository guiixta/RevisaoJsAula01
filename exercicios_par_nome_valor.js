/*
===========================================================
Exercícios Práticos - Par Nome/Valor
===========================================================
*/

// 1. Declare uma variável string e exiba seu valor no console.
const saudacao = "Olá, desenvolvedor!";
console.log(saudacao);

// 2. Crie um objeto com pelo menos 3 pares nome/valor e exiba uma das propriedades.
const carro = {
  marca: "Ford",
  modelo: "Ka",
  ano: 2020
};
console.log(carro.modelo);

// 3. Crie um array com 5 elementos e exiba o terceiro elemento.
const frutas = ["Maçã", "Banana", "Laranja", "Uva", "Manga"];
console.log(frutas[2]); // Laranja

// 4. Crie um objeto e adicione uma nova propriedade dinamicamente.
const pessoa = {
  nome: "Ana"
};
pessoa.idade = 30;
console.log(pessoa);

// 5. Mostre como acessar um valor de um objeto usando colchetes e uma variável.
const produto = {
  id: 1,
  descricao: "Notebook",
  preco: 3500
};
const propriedade = "descricao";
console.log(produto[propriedade]);

// 6. Crie uma função que recebe um objeto e exibe as chaves e valores (usando for...in).
const livro = {
  titulo: "O Guia do Mochileiro das Galáxias",
  autor: "Douglas Adams",
  paginas: 208
};

function exibirObjeto(obj) {
  for (const chave in obj) {
    console.log(`${chave}: ${obj[chave]}`);
  }
}
exibirObjeto(livro);

// 7. Declare um objeto aninhado (objeto dentro de objeto) e exiba um valor profundo.
const cliente = {
  nome: "Carlos",
  endereco: {
    rua: "Rua das Flores",
    numero: 123,
    cidade: "São Paulo"
  }
};
console.log(cliente.endereco.cidade);

// 8. Crie um array e mostre que o índice é o nome e o valor é o conteúdo.
const cores = ["Vermelho", "Verde", "Azul"];
cores.forEach((valor, indice) => {
  console.log(`Nome (índice): ${indice}, Valor: ${valor}`);
});

// 9. Crie uma variável com escopo global e outra local dentro de função e mostre seus valores.
let variavelGlobal = "Eu sou global";

function mostrarEscopos() {
  let variavelLocal = "Eu sou local";
  console.log(variavelGlobal); // Acessível aqui
  console.log(variavelLocal); // Acessível aqui
}

mostrarEscopos();
console.log(variavelGlobal); // Acessível aqui
// console.log(variavelLocal); // Erro: variavelLocal is not defined aqui

// 10. Modifique o valor de uma propriedade de um objeto e exiba antes e depois.
const celular = {
  marca: "Apple",
  modelo: "iPhone 12"
};

console.log("Antes:", celular.modelo);
celular.modelo = "iPhone 13";
console.log("Depois:", celular.modelo);
