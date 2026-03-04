

# C.9 Objects (15 Questions)

## Basic Level

---

## 1. What are objects in JavaScript and how do you create them?

Objects in JavaScript are collections of key-value pairs used to store related data and functionality.

Each key is called a property, and values can be data or functions (methods).

### Creating an object using object literal:

```javascript id="obj1a2b"
const person = {
  name: "John",
  age: 25
};
```

---

### Creating using constructor:

```javascript id="obj3c4d"
const person = new Object();
person.name = "John";
person.age = 25;
```

---

### Creating using constructor function:

```javascript id="obj5e6f"
function Person(name, age) {
  this.name = name;
  this.age = age;
}

const p1 = new Person("John", 25);
```

---

## 2. What is the difference between dot notation and bracket notation for accessing object properties?

### Dot Notation

```javascript id="obj7g8h"
person.name;
```

* Simple and readable
* Used when property name is known and valid identifier

---

### Bracket Notation

```javascript id="obj9i10"
person["name"];
```

* Used when property name is dynamic
* Required if property name contains spaces or special characters

Example:

```javascript id="obj11j12"
const obj = { "first name": "John" };
console.log(obj["first name"]);
```

---

## 3. How do you add, modify, and delete properties from an object?

### Add Property

```javascript id="obj13k14"
person.city = "Delhi";
```

---

### Modify Property

```javascript id="obj15l16"
person.age = 30;
```

---

### Delete Property

```javascript id="obj17m18"
delete person.city;
```

Objects are dynamic, so properties can be added or removed at runtime.

---

## 4. What is the delete operator and how does it work?

The `delete` operator removes a property from an object.

Example:

```javascript id="obj19n20"
const user = {
  name: "John",
  age: 25
};

delete user.age;

console.log(user);
```

Output:

```text id="objout1"
{ name: "John" }
```

It removes the property but does not affect other properties.

---

## 5. What is the this keyword in object methods?

The `this` keyword refers to the object that is calling the method.

Example:

```javascript id="obj21o22"
const person = {
  name: "John",
  greet: function() {
    console.log("Hello " + this.name);
  }
};

person.greet();
```

Here, `this.name` refers to `"John"` because the method is called on the `person` object.

`this` depends on how a function is called.

---------------------------------------------------------------------------------


# C.9 Objects (15 Questions)

## Intermediate Level

---

## 6. What are the different ways to create objects in JavaScript (literal, constructor, Object.create)?

### 1. Object Literal

```javascript id="obj23a24"
const person = {
  name: "John",
  age: 25
};
```

Simple and most commonly used method.

---

### 2. Constructor Function

```javascript id="obj25b26"
function Person(name, age) {
  this.name = name;
  this.age = age;
}

const p1 = new Person("John", 25);
```

Used when creating multiple objects with similar structure.

---

### 3. Object.create()

```javascript id="obj27c28"
const prototype = {
  greet() {
    console.log("Hello");
  }
};

const obj = Object.create(prototype);
obj.name = "John";
```

Creates a new object with the specified prototype.

---

## 7. What is object destructuring and how does it work?

Object destructuring allows extracting properties from an object into variables.

Example:

```javascript id="obj29d30"
const person = {
  name: "John",
  age: 25
};

const { name, age } = person;

console.log(name);
console.log(age);
```

It simplifies accessing multiple properties.

You can also rename variables:

```javascript id="obj31e32"
const { name: userName } = person;
```

---

## 8. Explain the difference between shallow copy and deep copy.

### Shallow Copy

* Copies only the top-level properties.
* Nested objects are still referenced.

Example:

```javascript id="obj33f34"
const original = { name: "John", address: { city: "Delhi" } };
const copy = { ...original };

copy.address.city = "Mumbai";
console.log(original.address.city); // Mumbai
```

Nested object is shared.

---

### Deep Copy

* Creates a completely independent copy.
* Nested objects are also copied.

Example:

```javascript id="obj35g36"
const original = { name: "John", address: { city: "Delhi" } };
const deepCopy = JSON.parse(JSON.stringify(original));

deepCopy.address.city = "Mumbai";
console.log(original.address.city); // Delhi
```

Deep copy avoids reference sharing.

---

## 9. What are Object.keys(), Object.values(), and Object.entries()?

These methods return arrays of object data.

Example:

```javascript id="obj37h38"
const user = {
  name: "John",
  age: 25
};

console.log(Object.keys(user));     // ["name", "age"]
console.log(Object.values(user));   // ["John", 25]
console.log(Object.entries(user));  // [["name", "John"], ["age", 25]]
```

They are useful for iterating over objects.

---

## 10. How do you check if a property exists in an object?

### Using `in` operator

```javascript id="obj39i40"
"name" in user;
```

---

### Using `hasOwnProperty()`

```javascript id="obj41j42"
user.hasOwnProperty("name");
```

---

### Comparing with undefined (not recommended for strict checking)

```javascript id="obj43k44"
user.name !== undefined;
```

The `in` operator and `hasOwnProperty()` are preferred methods.

------------------------------------------------------------------------------------


# C.9 Objects (15 Questions)

## Advanced Level – Output Based

---

## 11. Output-based: What will be the output?

```javascript id="obj45a46"
const obj = {
  name: "John",
  age: 30
};

delete obj.age;
console.log(obj);
```

### Output:

```text id="objout2"
{ name: "John" }
```

### Explanation:

The `delete` operator removes the `age` property from the object.
Only `name` remains.

---

## 12. Output-based: What will be the output?

```javascript id="obj47b48"
const a = {};
const b = { key: "b" };
const c = { key: "c" };

a[b] = 123;
a[c] = 456;

console.log(a[b]);
```

### Output:

```text id="objout3"
456
```

### Explanation:

When objects are used as keys, they are converted to strings (`"[object Object]"`).

Both `b` and `c` become the same string key.
So the second assignment overwrites the first one.
Therefore, the value becomes `456`.

---

## 13. Output-based: What will be the output?

```javascript id="obj49c50"
const obj = { a: 1, b: 2, c: 3 };

const { a, ...rest } = obj;

console.log(a);
console.log(rest);
```

### Output:

```text id="objout4"
1
{ b: 2, c: 3 }
```

### Explanation:

* `a` extracts property `a`.
* `...rest` collects remaining properties into a new object.

---

## 14. Output-based: What will be the output?

```javascript id="obj51d52"
const person = {
  name: "Alice",
  greet: function() {
    console.log(this.name);
  }
};

const greet = person.greet;
greet();
```

### Output:

```text id="objout5"
undefined
```

### Explanation:

When `greet` is assigned to a variable and called independently,
`this` no longer refers to `person`.

It refers to the global object (or undefined in strict mode).
Therefore, `this.name` is undefined.

---

## 15. Output-based: What will be the output?

```javascript id="obj53e54"
const obj1 = { a: 1, b: { c: 2 } };
const obj2 = { ...obj1 };

obj2.b.c = 3;

console.log(obj1.b.c);
console.log(obj2.b.c);
```

### Output:

```text id="objout6"
3
3
```

### Explanation:

The spread operator creates a shallow copy.
The nested object `b` is still shared between `obj1` and `obj2`.

So modifying `obj2.b.c` also affects `obj1.b.c`.

---

