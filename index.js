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

