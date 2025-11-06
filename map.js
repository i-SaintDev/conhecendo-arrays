const notas = [10, 9.5, 8, 7, 6];

// const notasAtualizadas = notas.map(function (nota) {
//     return nota + 1;
// })

// Utilizar essa sintaxe quando usar funções callback (se for maior ou igual a 10, retorne 10, senão, retorne nota + 1)
const notasAtualizadas = notas.map((nota) => nota + 1 >= 10 ? 10 : nota + 1);

console.log(notasAtualizadas);