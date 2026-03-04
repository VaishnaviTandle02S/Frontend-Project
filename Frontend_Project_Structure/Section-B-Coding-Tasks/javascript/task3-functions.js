// task3-functions.js

// ===============================
// Task 3.1
// Calculator function using default parameters
// ===============================

function calculator(num1 = 0, num2 = 0, operation = "add") {

  if (operation === "add") {
    return num1 + num2;
  }

  if (operation === "subtract") {
    return num1 - num2;
  }

  if (operation === "multiply") {
    return num1 * num2;
  }

  if (operation === "divide") {
    return num2 !== 0 ? num1 / num2 : "Cannot divide by zero";
  }

  return "Invalid operation";
}

// Example usage:
// calculator(10, 5, "add");       // 15
// calculator(10, 5, "subtract");  // 5
// calculator(10, 5, "multiply");  // 50
// calculator(10, 5, "divide");    // 2



// ===============================
// Task 3.2
// Arrow function with rest parameters
// ===============================

const sumUnlimited = (...numbers) => {
  return numbers.reduce((acc, curr) => acc + curr, 0);
};

// Example usage:
// sumUnlimited(1, 2, 3, 4); // 10
// Explanation:
// Rest parameter (...numbers) collects unlimited arguments into an array.
// reduce() adds them together.



// ===============================
// Task 3.3
// IIFE with private variables
// ===============================

const counterModule = (function () {

  // Private variable
  let count = 0;

  return {
    increment: function () {
      count++;
      return count;
    },
    decrement: function () {
      count--;
      return count;
    },
    getCount: function () {
      return count;
    }
  };

})();

// Example usage:
// counterModule.increment(); // 1
// counterModule.getCount();  // 1
// Explanation:
// 'count' is private.
// It cannot be accessed directly from outside.
// Only accessible through returned methods.



// ===============================
// Task 3.4
// Function declaration vs function expression hoisting
// ===============================

// Function Declaration
hoistedFunction();
// Output: "Function Declaration Executed"
// Explanation:
// Function declarations are fully hoisted.

function hoistedFunction() {
  console.log("Function Declaration Executed");
}



// Function Expression
// nonHoistedFunction();
// TypeError: nonHoistedFunction is not a function
// Explanation:
// Only the variable is hoisted (as undefined).
// The function is not initialized until execution reaches the assignment.

var nonHoistedFunction = function () {
  console.log("Function Expression Executed");
};

// nonHoistedFunction(); // Works if called after assignment

