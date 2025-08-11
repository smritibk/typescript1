import { get } from "http";

// one way of defining a function and its return type without using generics
function identity1(arg: number): number {
  return arg;
}

// or simply using the any data type
// this is not type-safe and it is not predictable: one can have different data types
// for example, identity2(5) will return 5, but identity2("5") will return "5"

function identity2(arg: any): any {
  return arg;
}

//using generics
// this is a generic function that can accept any data type and return the same data type
// the main advantage of using generics is that it provides better type safety and code reusability

function identity3<Type>(arg: Type): Type {
  return arg;
}

// another way of defining a generic function is by using the generic keyword

function identity4<T>(arg: T): T {
  return arg;
}

identity4("this");
identity4(5);
identity4(true);

interface Ball {
  type: string;
  radius: number;
}

identity4<Ball>({ type: "soccer", radius: 22 });

function getBallInfo<Ball>(arg: Ball): Ball {
  return arg;
}

const ball = getBallInfo({ type: "soccer", radius: 22 });
console.log(ball.type);

// implementation of array as a type in generic function
function getSearchProduct<T>(product: T[]): T {
  //some data manipulation code
  const id = 1;
  return product[id];
}

//implementing arrow function
const getMoreSearchProduct = <T>(product: T[]): T => {
  //some data manipulation code
  const id = 3;
  return product[id];
};
