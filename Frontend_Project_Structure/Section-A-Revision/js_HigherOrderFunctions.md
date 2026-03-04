
---

## 1. What is a higher-order function? Give 3 examples

A higher-order function is a function that:

* Takes one or more functions as arguments, or
* Returns a function as its result, or
* Does both

Since functions are first-class citizens in JavaScript, they can be passed around like values.

### Examples:

### Example 1: `map()`

```javascript
const numbers = [1, 2, 3];
const doubled = numbers.map(function(num) {
  return num * 2;
});
```

---

### Example 2: `filter()`

```javascript
const numbers = [1, 2, 3, 4];
const even = numbers.filter(function(num) {
  return num % 2 === 0;
});
```

---

### Example 3: `setTimeout()`

```javascript
setTimeout(function() {
  console.log("Executed after 2 seconds");
}, 2000);
```

In all these examples, a function is passed as an argument, making them higher-order functions.

---

## 2. How is map() a higher-order function?

`map()` is a higher-order function because it:

* Takes a callback function as an argument.
* Executes that function for each element in the array.
* Returns a new array based on the result.

Example:

```javascript
const numbers = [1, 2, 3];

const squared = numbers.map(function(num) {
  return num * num;
});

console.log(squared);  // [1, 4, 9]
```

Here:

* `map()` receives a function.
* It applies that function to every element.
* It returns a new transformed array.

---

## 3. Create a custom higher-order function that takes a function as argument

Example:

```javascript
function operate(a, b, operation) {
  return operation(a, b);
}

function add(x, y) {
  return x + y;
}

function multiply(x, y) {
  return x * y;
}

console.log(operate(5, 3, add));       // 8
console.log(operate(5, 3, multiply));  // 15
```

Explanation:

* `operate()` takes another function (`operation`) as a parameter.
* It executes that function.
* Therefore, `operate()` is a higher-order function.

---

## 4. Why are higher-order functions important in JavaScript?

Higher-order functions are important because:

* They promote code reusability.
* They reduce code duplication.
* They make code more modular.
* They support functional programming patterns.
* They improve readability and maintainability.

Example:

Instead of writing loops manually, methods like `map()`, `filter()`, and `reduce()` provide cleaner and more expressive solutions.

They allow developers to write more flexible and powerful code by passing behavior (functions) as arguments.

---
