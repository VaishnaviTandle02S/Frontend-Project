// task9-datatypes.js

// ===============================
// Task 9.1
// Type Coercion Examples (at least 5)
// ===============================

// Example 1
console.log("5" + 2);
// Output: "52"
// Explanation: Number 2 is coerced into string and concatenated.

// Example 2
console.log("5" - 2);
// Output: 3
// Explanation: String "5" is coerced into number.

// Example 3
console.log(true + 1);
// Output: 2
// Explanation: true becomes 1.

// Example 4
console.log(false + "10");
// Output: "false10"
// Explanation: false converted to string and concatenated.

// Example 5
console.log(null + 1);
// Output: 1
// Explanation: null is coerced to 0 in numeric operations.

// Example 6
console.log(undefined + 1);
// Output: NaN
// Explanation: undefined becomes NaN in numeric context.



// ===============================
// Task 9.2
// Function to check data type
// ===============================

function checkType(value) {

  if (value === null) {
    return "Type is null (primitive)";
  }

  if (typeof value === "object") {
    if (Array.isArray(value)) {
      return "Type is Array (reference)";
    }
    return "Type is Object (reference)";
  }

  if (typeof value === "function") {
    return "Type is Function (reference)";
  }

  return "Type is " + typeof value + " (primitive)";
}

// Example usage:
// checkType(10);
// checkType("hello");
// checkType([1,2]);
// checkType({});



// ===============================
// Task 9.3
// Difference between == and === (10 examples)
// ===============================

console.log(5 == "5");      // true
console.log(5 === "5");     // false

console.log(null == undefined);   // true
console.log(null === undefined);  // false

console.log(true == 1);     // true
console.log(true === 1);    // false

console.log(false == 0);    // true
console.log(false === 0);   // false

console.log("" == 0);       // true
console.log("" === 0);      // false

// Explanation:
// == performs type coercion.
// === checks both value and type.



// ===============================
// Task 9.4
// Identify truthy and falsy values
// ===============================

function checkTruthyFalsy(arr) {

  const truthy = [];
  const falsy = [];

  for (let i = 0; i < arr.length; i++) {
    if (arr[i]) {
      truthy.push(arr[i]);
    } else {
      falsy.push(arr[i]);
    }
  }

  return { truthy, falsy };
}

// Example usage:
// checkTruthyFalsy([0, 1, "", "hello", null, undefined, true, false, 42]);

// Explanation:
// Values that convert to true go into truthy array.
// Values that convert to false go into falsy array.

