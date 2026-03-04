

# C.5 Hoisting (20 Questions)

## Basic Level

---

## 1. What is hoisting in JavaScript?

Hoisting is JavaScript’s default behavior of moving declarations to the top of their scope during the compilation phase before code execution.

This means variables and function declarations can be used before they are declared in the code.

Example:

```javascript
console.log(a);
var a = 10;
```

Here, the declaration of `a` is hoisted to the top.

---

## 2. Which declarations are hoisted in JavaScript?

The following are hoisted:

* Variable declarations (`var`, `let`, `const`)
* Function declarations
* Class declarations (hoisted but not initialized)

However, only `var` and function declarations are initialized during hoisting.

---

## 3. Are variables declared with let and const hoisted?

Yes, `let` and `const` are hoisted.

However:

* They are not initialized.
* They remain in the Temporal Dead Zone (TDZ) until their declaration is executed.
* Accessing them before declaration causes a ReferenceError.

---

## 4. What value is assigned to hoisted var variables before initialization?

Variables declared with `var` are hoisted and automatically initialized with:

```text
undefined
```

Example:

```javascript
console.log(x);
var x = 5;
```

Output:

```
undefined
```

---

## 5. What is the difference between hoisting of var and let/const?

### var

* Hoisted
* Initialized with `undefined`
* Can be accessed before declaration (returns undefined)

### let and const

* Hoisted
* Not initialized
* Exist in Temporal Dead Zone
* Accessing before declaration causes ReferenceError

The main difference is initialization behavior during hoisting.

-----------------------------------------------------------------------------


# C.5 Hoisting 

## Intermediate Level

---

## 6. Explain the creation phase and execution phase in JavaScript.

JavaScript code runs in two main phases:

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

## 7. What is the Temporal Dead Zone in context of hoisting?

The Temporal Dead Zone (TDZ) is the time between entering a scope and the actual declaration of a `let` or `const` variable.

Although `let` and `const` are hoisted, they are not initialized.

Accessing them before declaration results in a ReferenceError.

Example:

```javascript id="ho1a2b"
console.log(x); // ReferenceError
let x = 10;
```

`x` is in the TDZ until the declaration line is executed.

---

## 8. How are function declarations hoisted differently from function expressions?

### Function Declaration

* Fully hoisted.
* Can be called before it appears in the code.

Example:

```javascript id="ho3c4d"
greet();

function greet() {
  console.log("Hello");
}
```

This works because the entire function is hoisted.

---

### Function Expression

* Only the variable declaration is hoisted.
* The function assignment is not hoisted.

Example:

```javascript id="ho5e6f"
sayHi(); // TypeError

var sayHi = function() {
  console.log("Hi");
};
```

Here, `sayHi` is hoisted as `undefined`, not as a function.

---

## 9. Are arrow functions hoisted?

Arrow functions are not hoisted like function declarations.

If declared using `var`, `let`, or `const`, only the variable is hoisted, not the function definition.

Example:

```javascript id="ho7g8h"
add(); // Error

const add = () => {
  return 2 + 2;
};
```

The variable `add` is in the TDZ (if declared with const or let) or undefined (if declared with var).

---

## 10. What is the hoisting behavior of class declarations?

Class declarations are hoisted but not initialized.

They behave like `let` and `const` declarations.

Accessing a class before its declaration results in a ReferenceError.

Example:

```javascript id="ho9i10"
const obj = new Person(); // ReferenceError

class Person {
  constructor(name) {
    this.name = name;
  }
}
```

Classes are hoisted but remain in the Temporal Dead Zone until declared.

-------------------------------------------------------------------------------------

# C.5 Hoisting 

## Advanced Level – Output Based

---

## 11. Output-based: What will be the output?

```javascript
console.log(a);
var a = 5;
console.log(a);
```

### Output:

```
undefined
5
```

### Explanation:

`var` is hoisted and initialized with `undefined`.
First log prints `undefined`, then value becomes `5`.

---

## 12. Output-based: What will be the output?

```javascript
console.log(b);
let b = 10;
```

### Output:

```
ReferenceError
```

### Explanation:

`let` is hoisted but not initialized.
It is in the Temporal Dead Zone (TDZ).

---

## 13. Output-based: What will be the output?

```javascript
test();
function test() {
  console.log("Function Declaration");
}
```

### Output:

```
Function Declaration
```

### Explanation:

Function declarations are fully hoisted.

---

## 14. Output-based: What will be the output?

```javascript
test();
var test = function() {
  console.log("Function Expression");
}
```

### Output:

```
TypeError
```

### Explanation:

`var test` is hoisted as `undefined`.
Calling `undefined()` causes TypeError.

---

## 15. Output-based: What will be the output?

```javascript
var x = 10;
function foo() {
  console.log(x);
  var x = 20;
  console.log(x);
}
foo();
```

### Output:

```
undefined
20
```

### Explanation:

Inside `foo`, `var x` is hoisted and initialized as `undefined`.
So first log prints `undefined`, then `x` becomes 20.

---

## 16. Output-based: What will be the output?

```javascript
function test() {
  console.log(a);
  console.log(b);
  var a = 10;
  let b = 20;
}
test();
```

### Output:

```
undefined
ReferenceError
```

### Explanation:

`var a` → hoisted and initialized as undefined.
`let b` → hoisted but in TDZ.

---

## 17. Output-based: What will be the output?

```javascript
var a = 10;
{
  console.log(a);
  let a = 20;
}
```

### Output:

```
ReferenceError
```

### Explanation:

Block-scoped `let a` shadows outer `a`.
It is in TDZ before declaration.

---

## 18. Output-based: What will be the output?

```javascript
console.log(typeof myFunc);
var myFunc = function() {};
console.log(typeof myFunc);
```

### Output:

```
undefined
function
```

### Explanation:

`var myFunc` is hoisted as undefined.
After assignment, it becomes a function.

---

## 19. Output-based: What will be the output?

```javascript
foo();

var foo = function() {
  console.log("First");
}

foo();

function foo() {
  console.log("Second");
}

foo();
```

### Output:

```
Second
First
First
```

### Explanation:

1. Function declaration is hoisted first.
2. `var foo` is hoisted but does not override the function initially.
3. First call → "Second"
4. After assignment → foo becomes function expression.
5. Next calls → "First"

---

## 20. Explain the hoisting behavior in the following code and why it behaves that way:

```javascript
var x = 1;

function outer() {
  console.log(x);
  var x = 2;

  function inner() {
    console.log(x);
    var x = 3;
    console.log(x);
  }

  inner();
  console.log(x);
}

outer();
```

### Output:

```
undefined
undefined
3
2
```

### Explanation:

1. Inside `outer`, `var x` is hoisted → initialized as undefined.
   So first log → undefined.

2. `x` becomes 2.

3. Inside `inner`, `var x` is hoisted → initialized as undefined.
   First log inside inner → undefined.

4. Then `x` becomes 3 → second log prints 3.

5. After `inner` finishes, outer’s `x` is still 2.

This happens because:

* `var` is function-scoped.
* Each function has its own execution context.
* Hoisting happens separately inside each function.

---





