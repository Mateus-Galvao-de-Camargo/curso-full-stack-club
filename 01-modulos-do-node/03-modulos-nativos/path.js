const path = require('path');
const fs = require('fs');

console.log(__filename);
console.log(__dirname);

console.log("nome do arquivo: " + path.basename(__filename));

console.log("extensão do arquivo: " + path.extname(__filename));

fs.writeFile(path.join(__dirname, "message.txt"), "Welcome to the mato", () => {})