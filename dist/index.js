"use strict";
// class User {
//   public email: string;
//   private name: string;
//   constructor(email: string, name: string) {
//     this.email = email;
//     this.name = name;
//   }
// }
// the access of private entity is not allowed
// Alice.name
class User {
    constructor(email, name, city = "Sydney", userId = 1) {
        this.email = email;
        this.name = name;
        this.city = city;
        this.userId = userId;
        this._courseCount = 1;
    }
    get getAppleEmail() {
        return `Apple ${this.email}`;
    }
    get getCourseCount() {
        return this._courseCount;
    }
    set courseCount(count) {
        if (count <= 1) {
            throw new Error("Course count should be greater than 1");
        }
        this._courseCount = count;
    }
    deleteToken() {
        console.log("Token deleted!");
    }
}
class subUser extends User {
    constructor() {
        super(...arguments);
        this.isFamily = true;
    }
    changeCourseCount() {
        this._courseCount = 5;
        // allowed because courseCount is a protected and can be accessed in derived classes
    }
}
// Alice.deleteToken();
// This will throw an error because deleteToken is private
const Alice = new User("alice@gmail.com", "Alice");
console.log(Alice.getAppleEmail);
// we can only access the entity declared as public
Alice.email;
