console.log("Inicio do código");

setTimeout(() => {
  console.log("Código assíncrono executado após 3 segundos");
}, 3000);

setTimeout(() => {
  console.log("Outro código assíncrono executado após 0 segundo");
}, 0);

console.log("Fim do código");