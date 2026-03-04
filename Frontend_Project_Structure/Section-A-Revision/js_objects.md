
---

## 1. Different ways to create objects in JavaScript

There are multiple ways to create objects in JavaScript:

### 1. Object Literal

```javascript id="obj1a2b"
const person = {
  name: "John",
  age: 25
};
```

---

### 2. Using `new Object()`

```javascript id="obj3c4d"
const person = new Object();
person.name = "John";
person.age = 25;
```

---

### 3. Constructor Function

```javascript id="obj5e6f"
function Person(name, age) {
  this.name = name;
  this.age = age;
}

const user = new Person("John", 25);
```

---

### 4. ES6 Class

```javascript id="obj7g8h"
class Person {
  constructor(name, age) {
    this.name = name;
    this.age = age;
  }
}

const user = new Person("John", 25);
```

---

### 5. Object.create()

```javascript id="obj9i10"
const personProto = {
  greet() {
    console.log("Hello");
  }
};

const person = Object.create(personProto);
person.name = "John";
```

---

## 2. How does the delete operator work with objects?

The `delete` operator removes a property from an object.

Example:

```javascript id="obj11j12"
const person = {
  name: "John",
  age: 25
};

delete person.age;

console.log(person);  // { name: "John" }
```

Key Points:

* It removes the property from the object.
* It returns `true` if deletion is successful.
* It does not delete variables declared with `var`, `let`, or `const`.
* It only removes object properties.

---

## 3. Explain this keyword in object methods

The `this` keyword refers to the object that is calling the method.

Example:

```javascript id="obj13k14"
const person = {
  name: "John",
  greet: function() {
    console.log("Hello, " + this.name);
  }
};

person.greet();  // Hello, John
```

Explanation:

* `this.name` refers to the `name` property of the `person` object.
* The value of `this` depends on how the function is called.
* In object methods, `this` refers to the object before the dot.

---

## 4. What is the difference between shallow and deep copy?

### Shallow Copy

* Copies only the top-level properties.
* Nested objects are still referenced.
* Changes in nested objects affect both copies.

Example:

```javascript id="obj15l16"
const original = {
  name: "John",
  address: { city: "NY" }
};

const copy = { ...original };

copy.address.city = "LA";

console.log(original.address.city);  // LA
```

---

### Deep Copy

* Copies all levels of the object.
* Nested objects are fully duplicated.
* Changes do not affect the original.

Example:

```javascript id="obj17m18"
const original = {
  name: "John",
  address: { city: "NY" }
};

const copy = JSON.parse(JSON.stringify(original));

copy.address.city = "LA";

console.log(original.address.city);  // NY
```

---

### Summary Table

| Shallow Copy             | Deep Copy                  |
| ------------------------ | -------------------------- |
| Copies top level only    | Copies all levels          |
| Shares nested references | Creates new nested objects |
| Faster                   | Slightly slower            |
| May cause side effects   | Safer for nested data      |

---
