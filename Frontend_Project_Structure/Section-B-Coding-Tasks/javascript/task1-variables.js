// task1-functions.js

// ===============================
// Task 2.1
// Predict and explain the output
// ===============================

console.log(a);
// Output: undefined
// Explanation:
// 'var a' is hoisted during the creation phase.
// It is initialized with undefined.
// So accessing it before assignment prints undefined.

var a = 10;

console.log(a);
// Output: 10
// Explanation:
// Now 'a' has been assigned the value 10.

console.log(b);
// Output: ReferenceError
// Explanation:
// 'let b' is hoisted but NOT initialized.
// It is in the Temporal Dead Zone (TDZ).
// Accessing it before declaration throws ReferenceError.

let b = 20;

console.log(b);
// This line will not execute because
// execution stops at the ReferenceError above.



// ===============================
// Task 2.2
// Difference between var, let, const in loops
// ===============================

function loopDifference() {

  // Using var
  for (var i = 0; i < 3; i++) {
    setTimeout(function () {
      console.log("var:", i);
    }, 1000);
  }
  // Output after 1 second:
  // var: 3
  // var: 3
  // var: 3
  // Explanation:
  // 'var' is function-scoped.
  // Only one shared variable 'i' exists.
  // After loop ends, i becomes 3.
  // All callbacks print 3.


  // Using let
  for (let j = 0; j < 3; j++) {
    setTimeout(function () {
      console.log("let:", j);
    }, 1000);
  }
  // Output after 1 second:
  // let: 0
  // let: 1
  // let: 2
  // Explanation:
  // 'let' is block-scoped.
  // Each iteration creates a new binding.
  // Each callback prints its own value.


  // Using const
  for (const k of [0, 1, 2]) {
    console.log("const:", k);
  }
  // Output:
  // const: 0
  // const: 1
  // const: 2
  // Explanation:
  // 'const' cannot be reassigned.
  // In for-of loop, a new binding is created each iteration.
}

loopDifference();



// ===============================
// Task 2.3
// Temporal Dead Zone (TDZ)
// ===============================

function tdzDemo() {

  // TDZ with let
  // console.log(x);
  // ReferenceError
  // Explanation:
  // 'let x' is hoisted but not initialized.
  // It remains in TDZ until declaration.

  let x = 10;


  // TDZ with const
  // console.log(y);
  // ReferenceError
  // Explanation:
  // 'const y' is also hoisted but not initialized.
  // It must be initialized at declaration.

  const y = 20;
}

tdzDemo();

