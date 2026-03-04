
---

## 1. Compare var, let, and const with examples

`var`, `let`, and `const` are used to declare variables in JavaScript, but they differ in scope, hoisting behavior, and reassignment.

### var

* Function scoped
* Can be redeclared
* Can be reassigned
* Hoisted and initialized with `undefined`

Example:

```javascript
var x = 10;
var x = 20;   // Allowed
x = 30;       // Allowed
```

---

### let

* Block scoped
* Cannot be redeclared in the same scope
* Can be reassigned
* Hoisted but not initialized

Example:

```javascript
let y = 10;
// let y = 20;  // Not allowed (Error)
y = 30;        // Allowed
```

---

### const

* Block scoped
* Cannot be redeclared
* Cannot be reassigned
* Must be initialized at declaration
* Hoisted but not initialized

Example:

```javascript
const z = 10;
// z = 20;   // Error (Cannot reassign)
```

---

### Summary Table

| Feature       | var               | let                   | const                 |
| ------------- | ----------------- | --------------------- | --------------------- |
| Scope         | Function          | Block                 | Block                 |
| Redeclaration | Allowed           | Not Allowed           | Not Allowed           |
| Reassignment  | Allowed           | Allowed               | Not Allowed           |
| Hoisted       | Yes (initialized) | Yes (not initialized) | Yes (not initialized) |

---

## 2. What is Temporal Dead Zone (TDZ)?

The Temporal Dead Zone (TDZ) is the time between entering a block and the actual declaration of a `let` or `const` variable.

During this time:

* The variable exists.
* But it cannot be accessed.
* Accessing it results in a ReferenceError.

Example:

```javascript
console.log(a); // ReferenceError
let a = 5;
```

The variable `a` is in the TDZ from the start of the block until its declaration.

---

## 3. What happens when you try to access a let variable before declaration?

If you try to access a `let` variable before it is declared, JavaScript throws a ReferenceError.

Example:

```javascript
console.log(num); // ReferenceError
let num = 10;
```

Reason:

* The variable is hoisted.
* But it is not initialized.
* It remains in the Temporal Dead Zone until execution reaches the declaration.

---

## 4. Can you reassign a const object's properties?

You cannot reassign a `const` variable, but you can modify the properties of a `const` object.

Example:

```javascript
const person = {
  name: "John"
};

person.name = "David";  // Allowed
person.age = 25;        // Allowed

// person = {};  // Error (Cannot reassign)
```

Explanation:

* `const` prevents reassignment of the variable reference.
* It does not make the object immutable.
* To make an object immutable, `Object.freeze()` can be used.

---
