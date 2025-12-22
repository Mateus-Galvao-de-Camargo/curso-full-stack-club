const {createProduct, Product} = require("./product");

const pc = createProduct(1, "Pc Gamer", 7000);

console.log(pc.getInfo());