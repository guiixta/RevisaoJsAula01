/*
===========================================================
Exercícios Práticos - Objetos
===========================================================
*/

// 1. Crie um objeto com 3 propriedades diferentes e exiba-o.
const livro = {
  titulo: "A Revolução dos Bichos",
  autor: "George Orwell",
  anoPublicacao: 1945
};
console.log(livro);

// 2. Acesse e exiba uma propriedade usando notação de ponto e colchetes.
console.log("Notação de ponto:", livro.titulo);
console.log("Notação de colchetes:", livro['autor']);

// 3. Adicione uma nova propriedade ao objeto depois de criado.
livro.genero = "Sátira Política";
console.log(livro);

// 4. Remova uma propriedade do objeto.
delete livro.anoPublicacao;
console.log(livro);

// 5. Adicione um método que retorne uma string usando propriedades do objeto.
const carro = {
  marca: "Toyota",
  modelo: "Corolla",
  descricao: function() {
    return `Este é um ${this.marca} ${this.modelo}.`;
  }
};
console.log(carro.descricao());

// 6. Crie um objeto aninhado (objeto dentro de objeto) e exiba um valor interno.
const estudante = {
  nome: "Juliana",
  curso: {
    nomeCurso: "Engenharia de Software",
    semestre: 5
  }
};
console.log(estudante.curso.nomeCurso);

// 7. Itere sobre as propriedades do objeto e exiba cada par nome/valor.
const filme = {
  titulo: "O Poderoso Chefão",
  diretor: "Francis Ford Coppola",
  ano: 1972
};
for (const chave in filme) {
  console.log(`${chave}: ${filme[chave]}`);
}

// 8. Clone um objeto usando spread e altere uma propriedade no clone.
const objetoOriginal = { a: 10, b: 20 };
const objetoClone = { ...objetoOriginal };

objetoClone.b = 30; // Alterando apenas o clone

console.log("Objeto Original:", objetoOriginal);
console.log("Objeto Clone:", objetoClone);


// 9. Compare dois objetos com mesmo conteúdo e explique o resultado da comparação.
const obj1 = { nome: "Pedro" };
const obj2 = { nome: "Pedro" };
console.log(obj1 === obj2);
// O resultado é 'false' porque a comparação de objetos (===) verifica se eles são a mesma instância na memória, e não se suas propriedades são iguais. obj1 e obj2 são dois objetos distintos.

// 10. Congele um objeto com Object.freeze e tente alterar uma propriedade.
const configuracao = {
  idioma: "pt-br",
  tema: "escuro"
};

Object.freeze(configuracao);

configuracao.tema = "claro"; // Esta alteração será ignorada

console.log(configuracao); // O objeto permanece inalterado
