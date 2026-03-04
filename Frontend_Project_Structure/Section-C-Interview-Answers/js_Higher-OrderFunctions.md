

# C.7 Higher-Order Functions (20 Questions)

## Basic Level

---

## 1. What is a higher-order function in JavaScript?

A higher-order function is a function that:

* Takes one or more functions as arguments, or
* Returns a function as its result, or
* Does both.

Because functions can be treated like values, they can be passed and returned just like any other variable.

Example:

```javascript id="hof1a2b"
function greet(name, callback) {
  console.log("Hello " + name);
  callback();
}
```

Here, `callback` is a function passed as an argument.

---

## 2. What does it mean that functions are first-class citizens in JavaScript?

Functions are first-class citizens means:

* Functions can be assigned to variables.
* Functions can be passed as arguments.
* Functions can be returned from other functions.
* Functions can be stored in arrays or objects.

Example:

```javascript id="hof3c4d"
const sayHello = function() {
  return "Hello";
};
```

Here, a function is assigned to a variable.

---

## 3. How does JavaScript enable higher-order functions?

JavaScript enables higher-order functions because:

* Functions are treated as values.
* They can be passed as parameters.
* They can be returned from other functions.
* They can be stored in data structures.

This flexibility allows functional programming patterns in JavaScript.

---

## 4. Give 3 examples of built-in higher-order functions in JavaScript.

Three common built-in higher-order functions:

### 1. map()

```javascript id="hof5e6f"
[1, 2, 3].map(num => num * 2);
```

---

### 2. filter()

```javascript id="hof7g8h"
[1, 2, 3, 4].filter(num => num % 2 === 0);
```

---

### 3. reduce()

```javascript id="hof9i10"
[1, 2, 3].reduce((acc, curr) => acc + curr, 0);
```

All these functions take another function as an argument.

---

## 5. Can a function return another function? Give an example.

Yes, a function can return another function.

Example:

```javascript id="hof11j12"
function multiplyBy(factor) {
  return function(number) {
    return number * factor;
  };
}

const double = multiplyBy(2);
double(5); // 10
```

Here, `multiplyBy` returns a new function that remembers the `factor`.

-----------------------------------------------------------------------------------

# C.7 Higher-Order Functions (20 Questions)

## Intermediate Level

---

## 6. Explain how map() is a higher-order function.

`map()` is a higher-order function because it takes a callback function as an argument and applies it to each element of an array.

Example:

```javascript id="hof13a14"
const numbers = [1, 2, 3];

const squared = numbers.map(function(num) {
  return num * num;
});
```

Here:

* `map()` takes a function as a parameter.
* It executes that function for every array element.
* It returns a new transformed array.

Since it accepts a function as an argument, it is a higher-order function.

---

## 7. Explain how filter() is a higher-order function.

`filter()` is a higher-order function because it takes a callback function that returns `true` or `false` for each element.

Example:

```javascript id="hof15b16"
const numbers = [1, 2, 3, 4];

const even = numbers.filter(function(num) {
  return num % 2 === 0;
});
```

Here:

* `filter()` receives a function.
* It applies the function to each element.
* It returns a new array containing elements that satisfy the condition.

Because it takes a function as an argument, it is a higher-order function.

---

## 8. Explain how reduce() is a higher-order function.

`reduce()` is a higher-order function because it takes a callback function that processes each element and accumulates a single result.

Example:

```javascript id="hof17c18"
const numbers = [1, 2, 3, 4];

const sum = numbers.reduce(function(acc, curr) {
  return acc + curr;
}, 0);
```

Here:

* `reduce()` takes a function as a parameter.
* The function runs for each element.
* It returns a single accumulated value.

Since it accepts a function argument, it is a higher-order function.

---

## 9. What is the difference between a higher-order function and a regular function?

### Regular Function

* Performs operations on values.
* Does not take or return functions.

Example:

```javascript id="hof19d20"
function add(a, b) {
  return a + b;
}
```

---

### Higher-Order Function

* Takes a function as an argument, or
* Returns a function.

Example:

```javascript id="hof21e22"
function operate(a, b, operation) {
  return operation(a, b);
}
```

Higher-order functions enable functional programming patterns.

---

## 10. Create a higher-order function that takes a function as an argument and executes it twice.

Example:

```javascript id="hof23f24"
function executeTwice(callback) {
  callback();
  callback();
}

function sayHello() {
  console.log("Hello");
}

executeTwice(sayHello);
```

Output:

```
Hello
Hello
```

Here:

* `executeTwice` takes a function as an argument.
* It calls the function two times.
* Therefore, it is a higher-order function.

------------------------------------------------------------------------------

# C.7 Higher-Order Functions 

## Advanced Level

---

## 11. What is function composition? How do higher-order functions enable it?

Function composition is the process of combining two or more functions to produce a new function.

The output of one function becomes the input of another.

Example:

```javascript id="hof25a26"
const add = x => x + 2;
const multiply = x => x * 3;

const compose = (f, g) => x => f(g(x));

const result = compose(multiply, add);
console.log(result(5)); // 21
```

Explanation:

* `add(5)` → 7
* `multiply(7)` → 21

Higher-order functions enable composition because they can accept functions as arguments and return new functions.

---

## 12. What are the benefits of using higher-order functions?

Benefits include:

* Improved code reusability
* Cleaner and more readable code
* Reduced duplication
* Better abstraction
* Encourages functional programming style
* Makes logic modular and flexible

Using functions like `map()`, `filter()`, and `reduce()` simplifies data processing.

---

## 13. How do higher-order functions improve code reusability?

Higher-order functions separate logic from behavior.

Instead of rewriting similar loops or operations, you can pass different callback functions.

Example:

```javascript id="hof27b28"
function processArray(arr, callback) {
  return arr.map(callback);
}

const double = num => num * 2;
const square = num => num * num;

processArray([1,2,3], double);
processArray([1,2,3], square);
```

The same function works with different behaviors.

---

## 14. What is the relationship between higher-order functions and functional programming?

Higher-order functions are a core concept in functional programming.

Functional programming emphasizes:

* Pure functions
* Immutability
* Function composition
* Passing functions as values

Higher-order functions make it possible to:

* Compose functions
* Build pipelines
* Write declarative code

Array methods like `map()`, `filter()`, and `reduce()` are fundamental to functional programming in JavaScript.

---

## 15. Create a higher-order function that returns a function (closure example).

Example:

```javascript id="hof29c30"
function createCounter() {
  let count = 0;

  return function() {
    count++;
    return count;
  };
}

const counter = createCounter();

console.log(counter()); // 1
console.log(counter()); // 2
```

Explanation:

* `createCounter` returns an inner function.
* The inner function remembers the `count` variable.
* This is a closure.
* It demonstrates a higher-order function returning another function.

---------------------------------------------------------------------------------


# C.7 Higher-Order Functions

## Output Based

---

## 16. Output-based: What will be the output?

```javascript
function higherOrder(fn) {
  fn();
  fn();
}

higherOrder(function() { 
  console.log("Hello"); 
});
```

### Output:

```
Hello
Hello
```

### Explanation:

The function `higherOrder` takes a function as an argument and executes it twice.
So `"Hello"` is printed two times.

---

## 17. Output-based: What will be the output?

```javascript
function multiplier(factor) {
  return function(number) {
    return number * factor;
  };
}

const double = multiplier(2);
console.log(double(5));
```

### Output:

```
10
```

### Explanation:

`multiplier(2)` returns a function that multiplies any number by 2.
`double(5)` → 5 × 2 = 10.

---

## 18. Output-based: What will be the output?

```javascript
const numbers = [1, 2, 3];

const doubled = numbers.map(function(n) { 
  return n * 2; 
});

console.log(doubled);
```

### Output:

```
[2, 4, 6]
```

### Explanation:

`map()` applies the callback function to each element and returns a new array with doubled values.

---

## 19. Output-based: What will be the output?

```javascript
function operate(a, b, operation) {
  return operation(a, b);
}

const result = operate(5, 3, function(x, y) { 
  return x + y; 
});

console.log(result);
```

### Output:

```
8
```

### Explanation:

The callback adds `5 + 3`, so the result is 8.

---

## 20. Output-based: What will be the output?

```javascript
function createCounter() {
  let count = 0;

  return function() {
    count++;
    return count;
  };
}

const counter = createCounter();

console.log(counter());
console.log(counter());
console.log(counter());
```

### Output:

```
1
2
3
```

### Explanation:

This demonstrates closure.
The inner function remembers the `count` variable and increments it each time it is called.

---



