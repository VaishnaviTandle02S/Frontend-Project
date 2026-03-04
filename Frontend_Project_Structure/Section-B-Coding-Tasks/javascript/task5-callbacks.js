// task5-callbacks.js

// ===============================
// Task 5.1
// processArray(arr, callback)
// Processes each element using callback
// ===============================

function processArray(arr, callback) {
  const result = [];

  for (let i = 0; i < arr.length; i++) {
    result.push(callback(arr[i], i, arr));
  }

  return result;
}

// Example usage:
// processArray([1,2,3], function(num) {
//   return num * 2;
// });
// Output: [2, 4, 6]

// Explanation:
// 'callback' is executed for each element.
// The returned values are stored in a new array.



// ===============================
// Task 5.2
// calculator(a, b, operationCallback)
// Operations passed as callbacks
// ===============================

function calculator(a, b, operationCallback) {
  return operationCallback(a, b);
}

// Operation callbacks
function add(x, y) {
  return x + y;
}

function subtract(x, y) {
  return x - y;
}

function multiply(x, y) {
  return x * y;
}

function divide(x, y) {
  return y !== 0 ? x / y : "Cannot divide by zero";
}

// Example usage:
// calculator(10, 5, add);       // 15
// calculator(10, 5, subtract);  // 5
// calculator(10, 5, multiply);  // 50
// calculator(10, 5, divide);    // 2

// Explanation:
// Different operations are passed as callbacks.
// calculator executes whichever function is provided.



// ===============================
// Task 5.3
// Simulating asynchronous behavior
// fetchData(callback)
// ===============================

function fetchData(callback) {

  setTimeout(function () {
    const data = { id: 1, name: "Sample Data" };
    callback(data);
  }, 2000);

}

// Example usage:
// fetchData(function(data) {
//   console.log("Received:", data);
// });

// Explanation:
// setTimeout simulates API delay.
// After 2 seconds, callback executes with data.



// ===============================
// Task 5.4
// downloadFile(filename, onSuccess, onError)
// Random success or failure
// ===============================

function downloadFile(filename, onSuccess, onError) {

  setTimeout(function () {

    const success = Math.random() > 0.5;

    if (success) {
      onSuccess("File '" + filename + "' downloaded successfully.");
    } else {
      onError("Failed to download '" + filename + "'.");
    }

  }, 1000);

}

// Example usage:
// downloadFile(
//   "file.txt",
//   function(message) {
//     console.log(message);
//   },
//   function(error) {
//     console.error(error);
//   }
// );

// Explanation:
// Randomly decides success or failure.
// Calls appropriate callback.



// ===============================
// Task 5.5
// Custom sort function with comparison callback
// ===============================

function customSort(arr, compareCallback) {

  const result = [...arr];

  for (let i = 0; i < result.length; i++) {
    for (let j = 0; j < result.length - 1; j++) {

      if (compareCallback(result[j], result[j + 1]) > 0) {
        let temp = result[j];
        result[j] = result[j + 1];
        result[j + 1] = temp;
      }

    }
  }

  return result;
}

// Example usage:
// customSort([5, 2, 8, 1], function(a, b) {
//   return a - b; // ascending
// });
// Output: [1, 2, 5, 8]

// Explanation:
// compareCallback defines sorting logic.
// Similar to built-in Array.prototype.sort().

