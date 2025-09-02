/*
===========================================================
Exercícios Práticos - Destructuring
===========================================================
*/

// 1. Usando destructuring, pegue os dois primeiros valores de um array.
const array = ["Liz", "Lux", "Lie"];

const [index1, index2] = array;

console.log(`Item 1 : ${index1}, Item2 : ${index2}`);

// 2. Use destructuring para extrair propriedades nome e idade de um objeto.
const obj = {
  nome: "Marcis",
  idade: 18
}

const {nome: nomeR, idade} = obj

console.log(`Nome = ${nomeR}, Idade = ${idade}`)

// 3. Use destructuring para extrair uma propriedade que não existe e defina um valor padrão.
const objIne = {
  nome: "Lis"
}

const {nome, cor = "Roxo"} = objIne;

console.log(`${nome} e ${cor}`)

// 4. Use destructuring aninhado para extrair propriedades de um objeto dentro de outro.
const objX = {
  nome: "Marcos",
  carro: {
    marca: "Ford",
  }
}

const {nome: nome1, carro: {marca}} = objX;

console.log(`${nome1} tem um carro da marca: ${marca}`)

// 5. Use rest operator para pegar os elementos restantes de um array depois de extrair alguns.

const [index0, indexG, ...resto] = array;

console.log(`${index0} e ${indexG} sobrou: ${resto}`)


// 6. Troque os valores de duas variáveis usando destructuring.
let a = "A";
let b = "B";

[a, b] = [b, a];

console.log(`A agora é ${a} e B agora é ${b}`)

// 7. Destructure os parâmetros de uma função que recebe um objeto com nome e idade.
function Saiuu({nome, idade}){
  console.log(nome, idade)
}

Saiuu(obj)


// 8. Use destructuring para extrair chaves e valores de um objeto dentro de uma função.
const produto = {
    nomeProduto: "Notebook",
    preco: 4500
}

function mostrarProduto({ nomeProduto, preco }) {
    console.log(`O produto ${nomeProduto} custa R$${preco}.`);
}

mostrarProduto(produto);

// 9. Extraia propriedades de um objeto e renomeie as variáveis usando destructuring.
const animal = {
  tipo: "Gato",
  raca: "Siamês"
};

const { tipo: especie, raca: nomeRaca } = animal;

console.log(`A espécie é ${especie} e a raça é ${nomeRaca}.`);

// 10. Use destructuring para extrair elementos de um array retornado por uma função.
function getCores() {
  return ["vermelho", "verde", "azul"];
}

const [cor1, cor2, cor3] = getCores();

console.log(`As cores são: ${cor1}, ${cor2} e ${cor3}.`);
