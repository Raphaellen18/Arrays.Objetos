/* 1 - Criar e Iterar sobre um Array */
const numeros = [2, 4, 6, 8, 10];

for (let i = 0; i < numeros.length; i++) {
    console.log(numeros[i]);
}


/* 2 - Manipular um Array */
const frutas = ["maçã", "banana", "laranja"];
console.log("Array inicial:", frutas);

frutas.push("uva");
console.log("Após adicionar nova fruta:", frutas);

frutas.shift();
console.log("Após remover a primeira fruta:", frutas);


/* 3 - Filtragem de Array */
const listaNumeros = [1,2,3,4,5,6,7,8,9,10];
console.log("Lista original:", listaNumeros);

const pares = listaNumeros.filter(num => num % 2 === 0);
console.log("Números pares:", pares);


/* 4 - Encontrar o Maior Valor */
const valores = [22, 46, 90, 18, 64, 12];
console.log("Valores:", valores);

const maior = Math.max(...valores);
console.log("Maior valor encontrado:", maior);


/* 5 - Soma dos Elementos */
const lista = [2, 4, 6, 8, 10, 12];
console.log("Números:", lista);

let soma = lista.reduce((acum, valor) => acum + valor, 0);
console.log("Soma de todos os números:", soma);


/* 6 - Criar e Acessar um Objeto */
const artista = {
    nome: "Marlon Wayans",
    idade: 51,
    profissao: "Ator e comediante",
};

console.log(artista.nome);
console.log(artista.idade);
console.log(artista.profissao);
console.log(`${artista.nome} tem ${artista.idade} anos e é ${artista.profissao}.`);


/* 7 - Modificar um Objeto */
const carro = {
    marca: "Chevrolet",
    modelo: "Impala 67",
    ano: 1967,
};

console.log("Carro:", carro);

carro.ano = 2025;
console.log("Carro atualizado:", carro);


/* 8 - Adicionar Propriedade ao Objeto */
const filme = {
    titulo: "Beetlejuice",
    diretor: "Tim Burton",
};

console.log("Antes:", filme);

filme.anoDeLancamento = 1988;
console.log("Depois:", filme);


/* 9 - Iterar sobre as Propriedades de um Objeto */
const produto = {
    nome: "Camiseta Harry Potter",
    preco: 89.90,
    quantidade: 50,
};

for (const chave in produto) {
    console.log(`${chave}: ${produto[chave]}`);
}


/* 10 - Função para Exibir um Objeto */
const estudante = {
    nome: "Raphaellen",
    idade: 20,
    curso: "Front-end",
};

function exibirEstudante(estudante) {
    console.log(`A estudante ${estudante.nome} tem ${estudante.idade} anos e está cursando ${estudante.curso}.`);
}

exibirEstudante(estudante);


/* 11 - Array de Objetos */
const filmes = [
    { titulo: "Edward Mãos de Tesoura", diretor: "Tim Burton", ano: 1990 },
    { titulo: "O Estranho Mundo de Jack", diretor: "Tim Burton", ano: 1993 },
    { titulo: "Alice no País das Maravilhas", diretor: "Tim Burton", ano: 2010 },
];

filmes.forEach(f => console.log("Filme:", f.titulo));


/* 12 - Atualizar Valores de Objetos em um Array */
const carros = [
    { marca: "Chevrolet", modelo: "Impala 67", ano: 1967 },
    { marca: "Dodge", modelo: "Charger", ano: 1970 },
    { marca: "Ford", modelo: "Mustang", ano: 1969 },
];

console.log("Carros antes da atualização:", carros);

carros.forEach(c => c.ano = 2025);

console.log("Carros após a atualização:", carros);


/* 13 - Encontrar um Objeto em um Array */
const artistas = [
    { nome: "Keenen Ivory Wayans", idade: 66, cidade: "Nova York" },
    { nome: "Damon Wayans", idade: 63, cidade: "Nova York" },
    { nome: "Shawn Wayans", idade: 53, cidade: "Nova York" },
    { nome: "Marlon Wayans", idade: 51, cidade: "Nova York" },
];

console.log("Artistas:", artistas);

let encontrado = artistas.find(a => a.idade > 60);

if (encontrado) {
    console.log("Artista com mais de 60 anos:", encontrado.nome);
}
