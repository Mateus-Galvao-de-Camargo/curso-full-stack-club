import defaultExported, { Product } from './product.js';

// defaultExported é a função createProduct

const pc = defaultExported(1, "Pc Gamer", 7000);

const tablet = new Product(2, "iPad", 4000);

console.log(pc.getInfo());
console.log(tablet.getInfo());

import * as welcomingMessages from './welcomings.js';

console.log(welcomingMessages.welcomeUser('Alice'));
console.log(welcomingMessages.warmWelcomeUser('Bob'));