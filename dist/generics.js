"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
// one way of defining a function and its return type without using generics
function identity1(arg) {
    return arg;
}
// or simply using the any data type
// this is not type-safe and it is not predictable: one can have different data types
// for example, identity2(5) will return 5, but identity2("5") will return "5"
function identity2(arg) {
    return arg;
}
//using generics
// this is a generic function that can accept any data type and return the same data type
// the main advantage of using generics is that it provides better type safety and code reusability
function identity3(arg) {
    return arg;
}
// another way of defining a generic function is by using the generic keyword
function identity4(arg) {
    return arg;
}
identity4("this");
identity4(5);
identity4(true);
identity4({ type: "soccer", radius: 22 });
function getBallInfo(arg) {
    return arg;
}
const ball = getBallInfo({ type: "soccer", radius: 22 });
console.log(ball.type);
// implementation of array as a type in generic function
function getSearchProduct(product) {
    //some data manipulation code
    const id = 1;
    return product[id];
}
//implementing arrow function
const getMoreSearchProduct = (product) => {
    //some data manipulation code
    const id = 3;
    return product[id];
};
