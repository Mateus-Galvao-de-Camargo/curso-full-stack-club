const fs = require('fs');
const path = require('path');

fs.mkdir(path.join(__dirname, 'pasta'), () => {});

fs.writeFile(path.join(__dirname, 'pasta', 'arquivo.txt'), 'Welcome to the Mato! v2.0', () => {});

fs.readFile(path.join(__dirname, 'pasta', 'arquivo.txt'), 'utf-8', (err, data) => {
    if (err) {
        console.error('Erro ao ler o arquivo:', err);
        return;
    }
    console.log('Conteúdo do arquivo:', data);
});