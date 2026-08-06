//Desenvolvimento1
let filmes = ["Homem Aranha", "Batman", "Superman", "Mulher Maravilha", "Pantera Negra",];
filmes.length = 5;
console.log(filmes.length);

//Desenvolvimento2
let filme = filmes.map((filme) => filme.toUpperCase());
console.table(filme);

//Desenvolvimento3
for (let filme of filmes) {
    console.log(filme);
}

//Desenvolvimento4
if (filmes.length >= 5) {
    console.log('O array possui quantidade suficiente de registros.');
} else {
    console.log('O array possui quantidade insuficiente de registros.');
}
//desvolvimento 1
let filmes = ["Homem-Aranha", "Capitão-America", "Homem de Ferro", "Thor", "Hulk"];
filmes.shift("Homem-Aranha");
console.table(filmes);

//desenvolvimento 2
let filmes1 = ["Homem-Aranha", "Capitão-America", "Homem de Ferro", "Thor", "Hulk"];
filmes1.unshift("avatar");
console.table(filmes1);

//desenvolvimento 3
let filmes2 = ["Homem-Aranha", "Capitão-America", "Homem de Ferro", "Thor", "Hulk"];
let filme2 = filmes2.find(filme => filme === "Thor");
console.log(filme2);

//desenvolvimento 4
filmes.sort();
console.table(filmes);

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

