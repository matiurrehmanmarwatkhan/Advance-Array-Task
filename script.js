// First
let maparray = [1 , 2 , 3 , 4 ,5];

let multiply = maparray.map((num) => num * 3);
console.log("First");
console.log(multiply);

// Second
let filterarry = [12, 5, 8, 130, 44];

let answer = filterarry.filter((ans) => ans >= 10);
console.log("Second");
console.log(answer);


// third 
let fruit = ["apple", "banana", "mango"];

fruit.forEach((fruits) =>{
    console.log("Third");
    console.log(fruits);
});


// fourth 

const users = [
 { name: "Ali", age: 17 },
 { name: "Sara", age: 18 },
 { name: "Ahmed", age: 25 },
];

const names = users.map((names) => names.name);
console.log("fourth");
console.log(names);


// filter 

const ages = users.filter((user) => user.age >= 18);
console.log("filter");
console.log("Five");

console.log(ages);


// find
const products = [
 { id: 1, name: "Laptop" },
 { id: 2, name: "Phone" },
 { id: 3, name: "Tablet" }
];


let productresult = products.find((product) => product.id === 2)

console.log("Six");
console.log(productresult);


// Every
const scores = [70, 85, 90, 60];
let scoresresult = scores.every((n) => n >= 50);
console.log("Seven");
console.log(scoresresult);


// Some
const emails = ["test@gmail.com", "hello@yahoo.com", "admin@gmail.com"];

const hasGmail = emails.some(email => email.includes("@gmail.com"));
console.log("Eight");
console.log(hasGmail);
