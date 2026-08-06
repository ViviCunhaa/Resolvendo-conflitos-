// Removendo o último elemento do array

let filmes = ['Homem-Aranha', 'Batman', 'Vingadores', 'Mulher-Maravilha', 'Capitão America'];
filmes.pop('Capitão America');
console.log(filmes);

// Adicionar um novo elemento ao final do array utilizando o método push
let filmes2 = ['Homem-Aranha', 'Batman', 'Vingadores', 'Mulher-Maravilha', 'Capitão America'];
filmes2.push('Superman');
console.log(filmes2);

//Crie um novo array contendo apenas parte dos registros utilizando
let filmes3 = ['Homem-Aranha', 'Batman', 'Vingadores', 'Mulher-Maravilha', 'Capitão America'];
let filmesFiltrados = filmes3.filter((filme) => filme !== 'Capitão America');
console.table(filmesFiltrados);

// Inverter a ordem do array utilizando:
let filmes4 = ['Homem-Aranha', 'Batman', 'Vingadores', 'Mulher-Maravilha', 'Capitão America'];
filmes4.reverse();
console.table(filmes4);

