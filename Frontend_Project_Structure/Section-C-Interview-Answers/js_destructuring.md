Below is the content formatted for your **javascript.md** file.
Only questions and answers — clean Markdown format.

---

# C.11 Destructuring (10 Questions)

## Basic Level

---

## 1. What is destructuring in JavaScript?

Destructuring is a JavaScript feature that allows extracting values from arrays or properties from objects into separate variables.

It provides a cleaner and shorter syntax for accessing data.

---

## 2. What is array destructuring and how does it work?

Array destructuring extracts values based on position (index).

Example:

```javascript id="des1a2b"
const arr = [10, 20, 30];

const [a, b, c] = arr;

console.log(a); // 10
console.log(b); // 20
```

Values are assigned according to their order in the array.

---

## 3. What is object destructuring and how does it work?

Object destructuring extracts values based on property names.

Example:

```javascript id="des3c4d"
const person = {
  name: "John",
  age: 25
};

const { name, age } = person;

console.log(name); // John
console.log(age);  // 25
```

Variables must match property names unless renamed.

---

## 4. How do you assign default values in destructuring?

You can assign default values if the property or array element is undefined.

### Array Example:

```javascript id="des5e6f"
const arr = [10];

const [a, b = 20] = arr;

console.log(a); // 10
console.log(b); // 20
```

---

### Object Example:

```javascript id="des7g8h"
const user = { name: "John" };

const { name, age = 30 } = user;

console.log(age); // 30
```

Default values are used only if the value is undefined.

---

## 5. What is the rest operator in destructuring?

The rest operator (`...`) collects remaining elements into a new array or object.

### Array Example:

```javascript id="des9i10"
const arr = [1, 2, 3, 4];

const [first, ...rest] = arr;

console.log(first); // 1
console.log(rest);  // [2, 3, 4]
```

---

### Object Example:

```javascript id="des11j12"
const obj = { a: 1, b: 2, c: 3 };

const { a, ...others } = obj;

console.log(others); // { b: 2, c: 3 }
```

It gathers remaining properties into a new structure.

---------------------------------------------------------------------------------


# C.11 Destructuring (10 Questions)

## Intermediate & Advanced Level

---

## 6. How do you rename variables during object destructuring?

You can rename variables using the `propertyName: newVariableName` syntax.

Example:

```javascript id="des13a14"
const person = {
  firstName: "John",
  age: 25
};

const { firstName: fName, age } = person;

console.log(fName); // John
console.log(age);   // 25
```

Here, `firstName` is renamed to `fName`.

---

## 7. What is nested destructuring? Provide an example.

Nested destructuring is used when extracting values from nested objects or arrays.

Example:

```javascript id="des15b16"
const user = {
  name: "John",
  address: {
    city: "Bangalore",
    state: "Karnataka"
  }
};

const { address: { city } } = user;

console.log(city); // Bangalore
```

It allows direct access to deeply nested properties.

---

## 8. How do you swap two variables using destructuring?

You can swap values without a temporary variable.

Example:

```javascript id="des17c18"
let a = 5;
let b = 10;

[a, b] = [b, a];

console.log(a); // 10
console.log(b); // 5
```

Destructuring swaps the values in a single line.

---

## 9. How do you use destructuring in function parameters?

You can destructure objects or arrays directly in function parameters.

Example:

```javascript id="des19d20"
function greet({ name, age }) {
  console.log(name + " is " + age + " years old.");
}

const person = { name: "John", age: 25 };

greet(person);
```

This avoids accessing properties inside the function body.

---

## 10. Output-based: What will be the output?

```javascript id="des21e22"
const [a, b, ...rest] = [1, 2, 3, 4, 5];

console.log(a);
console.log(b);
console.log(rest);
```

### Output:

```text id="desout1"
1
2
[3, 4, 5]
```

### Explanation:

* `a` gets first value → 1
* `b` gets second value → 2
* `...rest` collects remaining elements into an array → [3, 4, 5]

---
