Below is the content formatted for your **javascript.md** file.
Only questions and answers — clean Markdown format.

---

# C.4 Variables (var, let, const)

## Basic Level

---

## 1. What are the different ways to declare variables in JavaScript?

Variables in JavaScript can be declared using:

* `var`
* `let`
* `const`

Example:

```javascript
var a = 10;
let b = 20;
const c = 30;
```

Each has different scope and behavior.

---

## 2. What is the difference between var, let, and const?

### var

* Function-scoped
* Can be redeclared
* Can be reassigned
* Hoisted and initialized with `undefined`

### let

* Block-scoped
* Cannot be redeclared in same scope
* Can be reassigned
* Hoisted but not initialized (Temporal Dead Zone)

### const

* Block-scoped
* Cannot be redeclared
* Cannot be reassigned
* Must be initialized at declaration
* Hoisted but not initialized (Temporal Dead Zone)

---

## 3. Can you reassign a variable declared with const?

No, you cannot reassign a `const` variable.

Example:

```javascript
const x = 10;
x = 20; // Error
```

However, if `const` holds an object or array, its properties can be modified.

```javascript
const obj = { name: "John" };
obj.name = "Jane"; // Allowed
```

---

## 4. What is the scope of var, let, and const?

* `var` → Function scope
* `let` → Block scope
* `const` → Block scope

Example:

```javascript
if (true) {
  var a = 10;
  let b = 20;
}

console.log(a); // Works
console.log(b); // Error
```

---

## 5. What happens if you declare a variable without var, let, or const?

If you assign a value without declaring it, JavaScript creates a global variable (in non-strict mode).

Example:

```javascript
x = 10;
```

This is not recommended because:

* It pollutes the global scope.
* It can cause unexpected bugs.
* In strict mode, it throws an error.

--------------------------------------------------------------------------------

# C.4 Variables (var, let, const)

## Intermediate Level

---

## 6. What is the Temporal Dead Zone (TDZ)?

The Temporal Dead Zone (TDZ) is the time between entering a block scope and the actual declaration of a `let` or `const` variable.

During this period:

* The variable is hoisted.
* But it is not initialized.
* Accessing it results in a ReferenceError.

Example:

```javascript id="js1a2b"
console.log(a); // ReferenceError
let a = 10;
```

The variable `a` is in the TDZ until its declaration line is executed.

---

## 7. Explain block scope vs function scope with examples.

### Function Scope (var)

Variables declared with `var` are accessible throughout the entire function.

```javascript id="js3c4d"
function test() {
  if (true) {
    var x = 10;
  }
  console.log(x); // 10
}
```

`x` is accessible outside the block but inside the function.

---

### Block Scope (let and const)

Variables declared with `let` and `const` are only accessible within the block `{}` where they are defined.

```javascript id="js5e6f"
if (true) {
  let y = 20;
}

console.log(y); // Error
```

`y` is not accessible outside the block.

---

## 8. Why is var not recommended in modern JavaScript?

`var` is not recommended because:

* It is function-scoped, not block-scoped.
* It allows redeclaration.
* It can cause unexpected bugs due to hoisting.
* It does not respect block boundaries.

Modern JavaScript prefers `let` and `const` for safer and predictable behavior.

---

## 9. Can you declare a const variable without initialization?

No, a `const` variable must be initialized at the time of declaration.

Example:

```javascript id="js7g8h"
const x; // Error
```

Correct usage:

```javascript id="js9i10"
const x = 10;
```

---

## 10. What is the difference between let and const in terms of reassignment?

* `let` allows reassignment.
* `const` does not allow reassignment.

Example:

```javascript id="js11j12"
let a = 5;
a = 10; // Allowed

const b = 5;
b = 10; // Error
```

However, if `const` holds an object or array, its properties can still be modified.

-----------------------------------------------------------------------------------


# C.4 Variables (var, let, const)

## Advanced Level

---

## 11. Output-based: What will be the output?

```javascript
var x = 10;
if (true) {
  var x = 20;
  console.log(x);
}
console.log(x);
```

### Output:

```
20
20
```

### Explanation:

`var` is function-scoped, not block-scoped.
Both declarations refer to the same variable.
The value becomes 20 globally.

---

## 12. Output-based: What will be the output?

```javascript
let a = 10;
if (true) {
  let a = 20;
  console.log(a);
}
console.log(a);
```

### Output:

```
20
10
```

### Explanation:

`let` is block-scoped.
The inner `a` is a separate variable from the outer `a`.
So the first console logs 20, the second logs 10.

---

## 13. Output-based: What will be the output?

```javascript
const arr = [1, 2, 3];
arr.push(4);
console.log(arr);
arr = [5, 6, 7];
console.log(arr);
```

### Output:

```
[1, 2, 3, 4]
TypeError
```

### Explanation:

`const` prevents reassignment of the variable reference.
However, the contents of the array can be modified.
Reassigning `arr` causes a TypeError.

---

## 14. Explain variable shadowing with examples.

Variable shadowing occurs when a variable declared in an inner scope has the same name as a variable in an outer scope.

Example:

```javascript
let x = 10;

function test() {
  let x = 20;
  console.log(x);
}

test();
console.log(x);
```

Output:

```
20
10
```

The inner `x` shadows the outer `x` within the function scope.

Shadowing works with `let` and `const`.
Using `var` can sometimes cause confusion due to function scope.

---

## 15. What are the best practices for using var, let, and const in production code?

Best practices:

* Use `const` by default.
* Use `let` only when reassignment is needed.
* Avoid using `var` in modern JavaScript.
* Prefer block scope for safer code.
* Keep variables declared in the smallest necessary scope.
* Avoid global variables.

Modern production code typically uses `const` and `let` only.

---


