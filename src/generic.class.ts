
interface Database {
  connection: string;
  userName: string;
  password: string;
}

function Function1<T, U extends Database>(arg1: T, arg2: U): object {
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

interface Quiz {
  name: string;
  type: string;
}

interface Course {
  name: string;
  author: string;
  subject: string;
}

class Sellable<T> {
  public cart: T[] = [];

  addToCart(products: T) {
    this.cart.push(products);
  }
}
