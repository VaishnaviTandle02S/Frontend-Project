
---

## 1. Difference between function declaration, expression, and arrow function

### Function Declaration

* Declared using the `function` keyword.
* Fully hoisted.
* Can be called before it appears in code.

Example:

```javascript id="f1a2b3"
function greet() {
  return "Hello";
}
```

---

### Function Expression

* Function assigned to a variable.
* Not fully hoisted (only variable is hoisted).
* Cannot be called before definition.

Example:

```javascript id="f4c5d6"
const greet = function() {
  return "Hello";
};
```

---

### Arrow Function

* Shorter syntax.
* Does not have its own `this`.
* Cannot be used as a constructor.
* Not hoisted like function declarations.

Example:

```javascript id="f7e8f9"
const greet = () => {
  return "Hello";
};
```

---

### Summary Table

| Feature            | Declaration | Expression           | Arrow Function |
| ------------------ | ----------- | -------------------- | -------------- |
| Hoisted            | Yes         | No                   | No             |
| Has own `this`     | Yes         | Yes                  | No             |
| Can be constructor | Yes         | Yes                  | No             |
| Syntax             | Traditional | Assigned to variable | Short syntax   |

---

## 2. What are default parameters and rest parameters?

### Default Parameters

Default parameters allow you to assign default values to function parameters if no value is provided.

Example:

```javascript id="f10g11"
function greet(name = "Guest") {
  return "Hello " + name;
}

greet();        // "Hello Guest"
greet("John");  // "Hello John"
```

---

### Rest Parameters

Rest parameters collect multiple arguments into a single array.

Syntax: `...`

Example:

```javascript id="f12h13"
function sum(...numbers) {
  return numbers.reduce((a, b) => a + b, 0);
}

sum(1, 2, 3);  // 6
```

---

## 3. Explain IIFE and its use cases

IIFE stands for Immediately Invoked Function Expression. It is a function that runs immediately after it is defined.

Syntax:

```javascript id="f14i15"
(function() {
  console.log("IIFE executed");
})();
```

Or with arrow function:

```javascript id="f16j17"
(() => {
  console.log("IIFE executed");
})();
```

### Use Cases:

* Avoid polluting the global scope.
* Create private variables.
* Encapsulate code.
* Used in module patterns before ES6 modules.

---

## 4. How do arrow functions differ from regular functions?

### 1. `this` Behavior

* Regular functions have their own `this`.
* Arrow functions inherit `this` from the surrounding scope (lexical `this`).

Example:

```javascript id="f18k19"
const obj = {
  name: "John",
  greet: function() {
    console.log(this.name);
  }
};
```

Arrow functions do not bind their own `this`.

---

### 2. No `arguments` Object

* Regular functions have `arguments`.
* Arrow functions do not have their own `arguments`.

---

### 3. Cannot Be Used as Constructor

```javascript id="f20l21"
const Person = () => {};
// new Person(); // TypeError
```

---

### 4. Shorter Syntax

```javascript id="f22m23"
const add = (a, b) => a + b;
```

---

## 5. What does it mean that functions are first-class citizens in JavaScript?

Functions in JavaScript are first-class citizens, meaning they can be treated like any other value.

This means:

* They can be assigned to variables.
* They can be passed as arguments to other functions.
* They can be returned from functions.
* They can be stored in data structures like arrays and objects.

Example:

```javascript id="f24n25"
function greet() {
  return "Hello";
}

const sayHello = greet;  // Assigned to variable

function execute(fn) {
  return fn();
}

execute(greet);  // Passed as argument
```

Because of this behavior, JavaScript supports higher-order functions and functional programming concepts.

---
