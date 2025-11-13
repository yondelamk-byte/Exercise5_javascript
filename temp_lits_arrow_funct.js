// TODO: Create a multiline string using template literals
const welcomeMessage = `
Welcome to the Modern JavaScript Exercise!
Here you'll learn about:
- Template Literals
- Arrow Functions
- Cleaner, more readable code
`;
console.log(welcomeMessage);
// ---------------------------------------------
// TODO: Create a function that uses template literals for HTML generation
function createUserCard(name, age, occupation) {
  return `
    <div class="user-card">
      <h2>${name}</h2>
      <p>Age: ${age}</p>
      <p>Occupation: ${occupation}</p>
    </div>
  `;
}
console.log(createUserCard("Yondela", 24, "Javascript Developer"));
// ---------------------------------------------
// TODO: Convert regular functions to arrow functions
// Regular function:
function greet(name) {
  return "Hello, " + name + "!";
}
// Converted to arrow function:
const greetArrow = (name) => `Hello, ${name}!`;
console.log(greetArrow("JavaScript Learner"));
// ---------------------------------------------
// TODO: Use arrow functions with array methods
const numbers = [1, 2, 3, 4, 5];
// Using arrow function with map()
const squares = numbers.map(num => num * num);
console.log("Squares:", squares);
// Using arrow function with filter()
const evenNumbers = numbers.filter(num => num % 2 === 0);
console.log("Even Numbers:", evenNumbers);
// Using arrow function with reduce()
const total = numbers.reduce((sum, num) => sum + num, 0);
console.log("Total Sum:", total)








