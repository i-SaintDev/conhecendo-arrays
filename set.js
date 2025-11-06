const nomes = ["Ana", "Clara", "Maria", "Maria", "João", "João", "João"];

// Set é uma conjunto que armazena valores únicos, parece um array mas não te acesso aos métodos de array, como push, pop, slice, etc..
//const nomesAtualizados = new Set(nomes);

// Para fazer alterações, temos que transformar em array novamente dessa forma.
// const listaNomesAtualizados = [...nomesAtualizados];

//Dessa forma refatoramos o codigo deixando com menos linhas.
const listaNomesAtualizados = [... new Set(nomes)];

//console.log(nomesAtualizados);
console.log(listaNomesAtualizados);
