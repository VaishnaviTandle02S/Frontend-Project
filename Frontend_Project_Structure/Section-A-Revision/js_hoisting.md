
---

## 1. Explain hoisting with var, let, and const

Hoisting is JavaScript’s behavior of moving declarations to the top of their scope during the creation phase before code execution.

### var

* Hoisted and initialized with `undefined`.

Example:

```javascript id="h1a2b3"
console.log(a);  // undefined
var a = 10;
```

Internally treated as:

```javascript id="h4c5d6"
var a;
console.log(a);
a = 10;
```

---

### let

* Hoisted but not initialized.
* Exists in the Temporal Dead Zone (TDZ) until declared.

Example:

```javascript id="h7e8f9"
console.log(b);  // ReferenceError
let b = 20;
```

---

### const

* Hoisted but not initialized.
* Also stays in the Temporal Dead Zone.
* Must be initialized at declaration.

Example:

```javascript id="h10g11"
console.log(c);  // ReferenceError
const c = 30;
```

---

## 2. What is the difference between function declaration and function expression hoisting?

### Function Declaration

* Fully hoisted.
* Can be called before it appears in code.

Example:

```javascript id="h12i13"
greet();

function greet() {
  console.log("Hello");
}
```

Output:

```
Hello
```

---

### Function Expression

* Only the variable declaration is hoisted.
* The function itself is not hoisted.

Example:

```javascript id="h14j15"
sayHi();  // TypeError

var sayHi = function() {
  console.log("Hi");
};
```

Reason:

* `var sayHi` is hoisted as `undefined`.
* Calling `undefined()` causes a TypeError.

---

## 3. Predict the output of hoisting scenarios

### Scenario 1

```javascript id="h16k17"
console.log(x);
var x = 5;
```

Output:

```
undefined
```

---

### Scenario 2

```javascript id="h18l19"
console.log(y);
let y = 10;
```

Output:

```
ReferenceError
```

---

### Scenario 3

```javascript id="h20m21"
foo();

function foo() {
  console.log("Function called");
}
```

Output:

```
Function called
```

---

### Scenario 4

```javascript id="h22n23"
bar();

var bar = function() {
  console.log("Function expression");
};
```

Output:

```
TypeError
```

---

## 4. What is the creation phase and execution phase in JavaScript?

JavaScript code runs in two phases:

---

### Creation Phase

During this phase:

* Memory is allocated for variables and functions.
* `var` variables are initialized with `undefined`.
* `let` and `const` are hoisted but not initialized (TDZ).
* Function declarations are fully stored in memory.

No code is executed in this phase.

---

### Execution Phase

During this phase:

* Code runs line by line.
* Variables are assigned actual values.
* Functions are executed when called.
* Expressions are evaluated.

---

### Summary

| Creation Phase    | Execution Phase        |
| ----------------- | ---------------------- |
| Memory allocation | Code execution         |
| Hoisting happens  | Values assigned        |
| No code runs      | Code runs line by line |

---
