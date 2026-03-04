
---

## 1. Difference between array and object destructuring

Destructuring allows you to extract values from arrays or properties from objects into variables.

### Array Destructuring

* Extracts values based on position (index).
* Order matters.

Example:

```javascript id="des1a2b"
const numbers = [10, 20, 30];

const [a, b] = numbers;

console.log(a);  // 10
console.log(b);  // 20
```

---

### Object Destructuring

* Extracts values based on property names.
* Order does not matter.
* Property names must match.

Example:

```javascript id="des3c4d"
const person = {
  name: "John",
  age: 25
};

const { name, age } = person;

console.log(name);  // John
console.log(age);   // 25
```

---

### Key Difference

| Array Destructuring | Object Destructuring   |
| ------------------- | ---------------------- |
| Based on index      | Based on property name |
| Order matters       | Order does not matter  |
| Uses []             | Uses {}                |

---

## 2. How to assign default values in destructuring?

Default values are used when the extracted value is `undefined`.

### Array Example

```javascript id="des5e6f"
const numbers = [10];

const [a, b = 20] = numbers;

console.log(a);  // 10
console.log(b);  // 20
```

---

### Object Example

```javascript id="des7g8h"
const person = {
  name: "John"
};

const { name, age = 30 } = person;

console.log(age);  // 30
```

If the property does not exist, the default value is assigned.

---

## 3. How to rename variables during object destructuring?

You can rename variables using the colon (`:`) syntax.

Syntax:

```javascript id="des9i10"
const { propertyName: newVariableName } = object;
```

Example:

```javascript id="des11j12"
const person = {
  name: "John",
  age: 25
};

const { name: userName, age: userAge } = person;

console.log(userName);  // John
console.log(userAge);   // 25
```

Here:

* `name` is renamed to `userName`.
* `age` is renamed to `userAge`.

---

## 4. Explain nested destructuring

Nested destructuring is used when objects or arrays contain other objects or arrays inside them.

Example:

```javascript id="des13k14"
const user = {
  name: "John",
  address: {
    city: "New York",
    zip: 10001
  }
};

const {
  address: { city, zip }
} = user;

console.log(city);  // New York
console.log(zip);   // 10001
```

In this example:

* The `address` object is nested inside `user`.
* We directly extract `city` and `zip`.

---

### Nested Array Example

```javascript id="des15l16"
const numbers = [1, [2, 3]];

const [a, [b, c]] = numbers;

console.log(a);  // 1
console.log(b);  // 2
console.log(c);  // 3
```

Nested destructuring allows extracting deeply structured data in a clean and readable way.

---

