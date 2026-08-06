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
