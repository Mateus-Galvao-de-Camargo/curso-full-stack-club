class Product {
    constructor(id, name, price) {
        this.name = name;
        this.price = price;
        this.id = id;
    }

    getInfo() {
        return `Nome: ${this.name}. Preço: R$${this.price} ID: ${this.id}`;
    }
}

function createProduct(id, name, price) {
    return new Product(id, name, price);
}

module.exports = {
    createProduct,
    Product,
}