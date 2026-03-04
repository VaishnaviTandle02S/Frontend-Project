// task4-higher-order.js


// ===============================
// Task 4.1
// repeat(n, action)
// Higher-order function that executes a callback n times
// ===============================

function repeat(n, action) {
  for (let i = 0; i < n; i++) {
    action(i);
  }
}

// Example usage:
// repeat(3, function(index) {
//   console.log("Iteration:", index);
// });

// Explanation:
// 'repeat' takes a number and a callback.
// It calls the callback 'n' times.



// ===============================
// Task 4.2
// filterArray(arr, condition)
// Higher-order function with condition callback
// ===============================

function filterArray(arr, condition) {
  const result = [];

  for (let i = 0; i < arr.length; i++) {
    if (condition(arr[i])) {
      result.push(arr[i]);
    }
  }

  return result;
}

// Example usage:
// filterArray([1,2,3,4], function(num) {
//   return num % 2 === 0;
// });
// Output: [2, 4]

// Explanation:
// 'condition' returns true or false.
// Elements that return true are added to result.



// ===============================
// Task 4.3
// multiplyBy(factor)
// Function returning another function
// ===============================

function multiplyBy(factor) {
  return function(number) {
    return number * factor;
  };
}

// Example usage:
// const double = multiplyBy(2);
// double(5); // 10

// Explanation:
// multiplyBy returns a new function.
// The returned function remembers 'factor' (closure).



// ===============================
// Task 4.4
// operate(a, b, operation)
// Higher-order function for math operations
// ===============================

function operate(a, b, operation) {
  return operation(a, b);
}

// Example usage:
// operate(5, 3, function(x, y) {
//   return x + y;
// }); // 8

// operate(5, 3, function(x, y) {
//   return x * y;
// }); // 15

// Explanation:
// 'operation' is a callback.
// It performs different logic depending on what is passed.



// ===============================
// Task 4.5
// Custom forEach implementation
// ===============================

function customForEach(arr, callback) {
  for (let i = 0; i < arr.length; i++) {
    callback(arr[i], i, arr);
  }
}

// Example usage:
// customForEach([10, 20, 30], function(value, index) {
//   console.log(index, value);
// });

// Explanation:
// customForEach iterates through the array.
// It executes callback for each element.
// Works similar to built-in Array.prototype.forEach().

