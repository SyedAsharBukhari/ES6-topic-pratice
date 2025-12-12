//  Students have to solve 15 to 20 logic questions based on ES6 advanced topics. 
// The topic names are: Arrow Functions, Rest Parameters, Default Parameters, Promises, Async/Await, Higher-Order Functions, Deep Copy & Shallow Copy, Arrays, Objects, and any other topics you know that will help them improve their practice  ...

// const ashar = () => {
//     console.log("my name is ashar here");
// }

// ashar();

// const ashar = () => {
//     console.log("my name is ashar here");
//     return "ashar khalil"
// }

// console.log(ashar());


// const ashar = (a,b) => {
//     return a+b
// }

// console.log(ashar(4,15));


// function names(a,b){
// this.name = a;
// this.age = b;

// }
// const user = new names(5,4)
// const user2 = new names(25,4)

// console.log(user);
// console.log(user2);



// function names(a,b){
// const user = {namees: a,
// age: b,
// }
// return user;
// }
// const user = names(5,4)
// const user2 = names(25,4)

// console.log(user);
// console.log(user2);



// const ashar = (a,b,...c) => {
//     console.log(a)
//     console.log(b)
//     console.log(c)
// return c;
// }

// console.log(ashar(1,2,3,4,5));


// const a = ["ashar", "syed"]
// console.log(...a)


// const ashar = (a,b,...c) => {
//     console.log(a)
//     console.log(b)
//     console.log(c)
// return c;
// }

// console.log(ashar(1,2,3,4,5));


// const ashar = (a = "unknown") => {
//     return a;
// }

// console.log("a for apple", ashar())




// function greet(fn) {
//   fn();
// }

// function sayHello() {
//   console.log("Hello Ashar");
// }

// greet(sayHello);



const obj = {
  name: "Ashar",
  address: { city: "Karachi", zip: 12345 }
};

const deepCopy = JSON.parse(JSON.stringify(obj));
deepCopy.name = "syedsss"
deepCopy.address.city = "Lahore";

console.log(obj);
console.log(deepCopy);

