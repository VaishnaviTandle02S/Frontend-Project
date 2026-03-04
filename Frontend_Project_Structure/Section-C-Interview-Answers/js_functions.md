
# C.6 Functions (20 Questions)

## Basic Level

---

## 1. What are the different ways to define a function in JavaScript?

Functions in JavaScript can be defined in multiple ways:

### 1. Function Declaration

```javascript id="fn1a2b"
function greet() {
  return "Hello";
}
```

---

### 2. Function Expression

```javascript id="fn3c4d"
const greet = function() {
  return "Hello";
};
```

---

### 3. Arrow Function

```javascript id="fn5e6f"
const greet = () => {
  return "Hello";
};
```

---

### 4. Constructor Function

```javascript id="fn7g8h"
function Person(name) {
  this.name = name;
}
```

---

### 5. Method inside an Object

```javascript id="fn9i10"
const obj = {
  greet: function() {
    return "Hello";
  }
};
```

---

## 2. What is the difference between function declaration and function expression?

### Function Declaration

* Defined using `function` keyword.
* Fully hoisted.
* Can be called before it appears in code.

Example:

```javascript id="fn11j12"
sayHi();

function sayHi() {
  console.log("Hi");
}
```

---

### Function Expression

* Assigned to a variable.
* Only variable is hoisted.
* Cannot be called before definition.

Example:

```javascript id="fn13k14"
const sayHi = function() {
  console.log("Hi");
};
```

---

## 3. What are arrow functions and how are they different from regular functions?

Arrow functions are a shorter syntax for writing functions introduced in ES6.

Example:

```javascript id="fn15l16"
const add = (a, b) => a + b;
```

### Differences:

* Arrow functions do not have their own `this`.
* They do not have their own `arguments` object.
* They cannot be used as constructors.
* They provide shorter syntax.

---

## 4. What is the difference between parameters and arguments?

* **Parameters** are variables listed in the function definition.
* **Arguments** are actual values passed when calling the function.

Example:

```javascript id="fn17m18"
function greet(name) {  // name is parameter
  console.log(name);
}

greet("John"); // "John" is argument
```

---

## 5. What are default parameters in JavaScript functions?

Default parameters allow assigning default values to function parameters if no value is provided.

Example:

```javascript id="fn19n20"
function greet(name = "Guest") {
  return "Hello " + name;
}

greet();        // Hello Guest
greet("John");  // Hello John
```

If no argument is passed, the default value is used.

------------------------------------------------------------------------------


# C.6 Functions (20 Questions)

## Intermediate Level

---

## 6. What are rest parameters and how are they used?

Rest parameters allow a function to accept an unlimited number of arguments and store them in an array.

They are written using three dots `...`.

Example:

```javascript id="fn21a22"
function sum(...numbers) {
  return numbers.reduce((acc, curr) => acc + curr, 0);
}

sum(1, 2, 3, 4); // 10
```

Here, `numbers` becomes an array containing all passed arguments.

---

## 7. What is the spread operator and how does it differ from rest parameters?

The spread operator (`...`) expands elements of an array or object.

Example:

```javascript id="fn23b24"
const arr1 = [1, 2, 3];
const arr2 = [...arr1, 4, 5];
```

### Difference:

* **Rest parameter** collects multiple arguments into an array (used in function parameters).
* **Spread operator** expands elements (used in function calls, arrays, or objects).

Rest → collects
Spread → expands

---

## 8. What is an IIFE (Immediately Invoked Function Expression) and why is it used?

An IIFE is a function that runs immediately after being defined.

Example:

```javascript id="fn25c26"
(function() {
  console.log("IIFE executed");
})();
```

### Why it is used:

* To create a private scope.
* To avoid polluting the global namespace.
* To encapsulate code.

Before ES6 modules, IIFEs were commonly used for module patterns.

---

## 9. What is a callback function?

A callback function is a function passed as an argument to another function and executed later.

Example:

```javascript id="fn27d28"
function greet(name, callback) {
  console.log("Hello " + name);
  callback();
}

function sayBye() {
  console.log("Goodbye");
}

greet("John", sayBye);
```

Callbacks are commonly used in asynchronous operations like API calls and timers.

---

## 10. What is function hoisting and how does it differ from variable hoisting?

### Function Hoisting

Function declarations are fully hoisted.
They can be called before they appear in code.

Example:

```javascript id="fn29e30"
greet();

function greet() {
  console.log("Hello");
}
```

---

### Variable Hoisting

* `var` variables are hoisted and initialized as `undefined`.
* `let` and `const` are hoisted but not initialized (TDZ).

Example:

```javascript id="fn31f32"
console.log(a);
var a = 10;
```

Output:

```text id="smdk23"
undefined
```

### Difference:

* Function declarations are hoisted completely.
* Variables are only partially hoisted (only declaration, not value).

------------------------------------------------------------------------------------

# C.6 Functions 

## Advanced Level

---

## 11. Explain the difference between function declarations, function expressions, and arrow functions in terms of hoisting.

### Function Declaration

* Fully hoisted.
* Can be called before its definition.

Example:

```javascript id="adv1a2b"
greet();

function greet() {
  console.log("Hello");
}
```

Works because the entire function is hoisted.

---

### Function Expression

* Only the variable declaration is hoisted.
* The function assignment is not hoisted.

Example:

```javascript id="adv3c4d"
sayHi(); // TypeError

var sayHi = function() {
  console.log("Hi");
};
```

`sayHi` is hoisted as `undefined`, not as a function.

---

### Arrow Function

* Behaves like function expression.
* Not fully hoisted.
* If declared with `let` or `const`, it remains in TDZ.

Example:

```javascript id="adv5e6f"
add(); // ReferenceError

const add = () => 2 + 2;
```

---

## 12. What are higher-order functions? Give examples.

A higher-order function is a function that:

* Takes another function as an argument, or
* Returns a function.

### Example 1 – Taking a function as argument

```javascript id="adv7g8h"
function operate(a, b, operation) {
  return operation(a, b);
}

operate(5, 3, (x, y) => x + y); // 8
```

---

### Example 2 – Returning a function

```javascript id="adv9i10"
function multiplyBy(factor) {
  return function(num) {
    return num * factor;
  };
}

const double = multiplyBy(2);
double(5); // 10
```

Array methods like `map()`, `filter()`, and `reduce()` are also higher-order functions.

---

## 13. How do arrow functions handle the this keyword differently from regular functions?

### Regular Functions

* Have their own `this`.
* `this` depends on how the function is called.

### Arrow Functions

* Do not have their own `this`.
* They inherit `this` from the surrounding (lexical) scope.

Example:

```javascript id="adv11j12"
const obj = {
  name: "John",
  regular: function() {
    console.log(this.name);
  },
  arrow: () => {
    console.log(this.name);
  }
};

obj.regular(); // "John"
obj.arrow();   // undefined (or global context)
```

Arrow functions use lexical `this`.

---

## 14. What is the arguments object and does it exist in arrow functions?

The `arguments` object is an array-like object available inside regular functions.
It contains all arguments passed to the function.

Example:

```javascript id="adv13k14"
function test() {
  console.log(arguments);
}

test(1, 2, 3);
```

Arrow functions do NOT have their own `arguments` object.

Example:

```javascript id="adv15l16"
const test = () => {
  console.log(arguments); // Error
};
```

Instead, arrow functions use rest parameters (`...args`).

---

## 15. Explain function currying with an example.

Currying is the process of transforming a function with multiple parameters into a sequence of functions each taking one parameter.

Example:

```javascript id="adv17m18"
function add(a) {
  return function(b) {
    return function(c) {
      return a + b + c;
    };
  };
}

add(2)(3)(4); // 9
```

Using arrow functions:

```javascript id="adv19n20"
const add = a => b => c => a + b + c;
```

Currying improves reusability and functional programming patterns.

---------------------------------------------------------------------------------


# C.6 Functions (20 Questions)

## Output Based

---

## 16. Output-based: What will be the output?

```javascript
function sum(a, b = 5) {
  return a + b;
}

console.log(sum(10));
console.log(sum(10, 20));
```

### Output:

```
15
30
```

### Explanation:

If the second argument is not provided, the default value `b = 5` is used.
So:

* `sum(10)` → 10 + 5 = 15
* `sum(10, 20)` → 10 + 20 = 30

---

## 17. Output-based: What will be the output?

```javascript
function test(...args) {
  console.log(args);
  console.log(typeof args);
}

test(1, 2, 3, 4, 5);
```

### Output:

```
[1, 2, 3, 4, 5]
object
```

### Explanation:

Rest parameter collects all arguments into an array.
In JavaScript, arrays are of type `"object"`.

---

## 18. Output-based: What will be the output?

```javascript
(function() {
  var a = 10;
  console.log(a);
})();

console.log(a);
```

### Output:

```
10
ReferenceError
```

### Explanation:

The IIFE creates a private scope.
`a` is not accessible outside the function.
So the second `console.log(a)` throws a ReferenceError.

---

## 19. Output-based: What will be the output?

```javascript
const multiply = (a, b) => a * b;
console.log(multiply(5, 3));
```

### Output:

```
15
```

### Explanation:

Arrow function multiplies 5 and 3 and returns 15.

---

## 20. Output-based: What will be the output?

```javascript
function outer() {
  var x = 10;
  function inner() {
    console.log(x);
  }
  return inner;
}

var func = outer();
func();
```

### Output:

```
10
```

### Explanation:

This demonstrates closure.
The inner function remembers the variable `x` from its outer scope even after `outer()` has finished executing.

---



