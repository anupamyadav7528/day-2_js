// ----------Variables
var oldVar = "I am var";
let newVar = "I am let";
const fixedVar = "I cannot change";
console.log(oldVar, newVar, fixedVar);

// ----Data Types
let name = "Anupam";  
let age = 21;         
let isCoder = true;   
let skills = ["HTML", "CSS", "JS"]; 
let person = { name: "Anupam", role: "JS Learner" }; 
console.log(typeof name, typeof age, typeof isCoder, skills, person);

// ---------Operators
let a = 10, b = 5;
console.log("Addition:", a + b);
console.log("Comparison (a > b):", a > b);
console.log("Logical AND:", a > 5 && b < 10);

// ----------String methods
let str = "JavaScript";
console.log(str.toUpperCase());
console.log(str.toLowerCase());
console.log(str.length);
console.log(str.slice(0,4));

//--------- Number methods
let num = 3.14159;
console.log(num.toFixed(2)); 
console.log(Number("123"));