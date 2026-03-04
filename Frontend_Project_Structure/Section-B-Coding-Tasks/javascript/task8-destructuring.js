// task8-destructuring.js

// ===============================
// Task 8.1
// Array and Object Destructuring
// ===============================

const arr = [10, 20, 30, 40, 50];

const person = {
  firstName: "John",
  lastName: "Doe",
  age: 30,
  address: {
    city: "Bangalore",
    state: "Karnataka"
  }
};

// Extract first two elements and rest in another array
const [first, second, ...rest] = arr;

// first = 10
// second = 20
// rest = [30, 40, 50]

// Extract firstName (renamed to fName), age, and city
const {
  firstName: fName,
  age,
  address: { city }
} = person;

// fName = "John"
// age = 30
// city = "Bangalore"



// ===============================
// Task 8.2
// Function using destructuring in parameters
// ===============================

function displayUser({ firstName, age, address: { city } }) {
  return firstName + " is " + age + " years old and lives in " + city;
}

// Example usage:
// displayUser(person);

// Explanation:
// Object is destructured directly in function parameters.
// No need to access properties inside function body.



// ===============================
// Task 8.3
// Swap two variables using array destructuring
// ===============================

let a = 5;
let b = 10;

// Swap values
[a, b] = [b, a];

// After swap:
// a = 10
// b = 5

// Explanation:
// Array destructuring swaps values without temporary variable.

