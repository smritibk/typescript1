"use strict";
function Function1(arg1, arg2) {
    return {
        arg1,
        arg2,
    };
}
Function1(2, {
    connection: "localhost",
    userName: "root",
    password: "password",
});
class Sellable {
    constructor() {
        this.cart = [];
    }
    addToCart(products) {
        this.cart.push(products);
    }
}
