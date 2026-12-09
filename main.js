// =========================================================
// PASSO 1: Cria duas listas com números aleatórios
// =========================================================
let tamanho =100000; // Teste depois com 20000 e 40000
let listaA = [];
let listaB = [];

for (let i = 0; i < tamanho; i++) {
  listaA[i] = Math.floor(Math.random() * 1000);
  listaB[i] = Math.floor(Math.random() * 1000);
}

// =========================================================
// PASSO 2: Conta quantos números aparecem nas duas listas
// =========================================================
console.time("Tempo de execucao");

let repetidos = 0;

for (let i = 0; i < listaA.length; i++) {
  for (let j = 0; j < listaB.length; j++) {
    if (listaA[i] === listaB[j]) {
      repetidos++;
    }
  }
}

console.timeEnd("Tempo de execucao");
console.log("Total de comparacoes iguais:", repetidos);