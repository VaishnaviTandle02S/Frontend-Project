
---

## 1. List all primitive and reference data types

### Primitive Data Types

Primitive data types store single values and are immutable.

1. `string`
2. `number`
3. `boolean`
4. `undefined`
5. `null`
6. `bigint`
7. `symbol`

Example:

```javascript id="type1a2b"
let name = "John";     // string
let age = 25;          // number
let isActive = true;   // boolean
let value;             // undefined
let data = null;       // null
let big = 123n;        // bigint
let id = Symbol();     // symbol
```

---

### Reference Data Types

Reference types store collections of data and are stored in heap memory.

1. `Object`
2. `Array`
3. `Function`
4. `Date`
5. `RegExp`
6. `Map`
7. `Set`

Example:

```javascript id="type3c4d"
let person = { name: "John" };  // Object
let numbers = [1, 2, 3];        // Array
function greet() {}             // Function
```

---

## 2. Difference between == and ===

### == (Loose Equality)

* Compares values after type conversion.
* Performs type coercion.

Example:

```javascript id="type5e6f"
console.log(5 == "5");  // true
```

Reason:

* String `"5"` is converted to number `5`.

---

### === (Strict Equality)

* Compares both value and data type.
* Does not perform type coercion.

Example:

```javascript id="type7g8h"
console.log(5 === "5");  // false
```

---

### Summary Table

| ==                          | ===                   |
| --------------------------- | --------------------- |
| Loose comparison            | Strict comparison     |
| Performs type conversion    | No type conversion    |
| Can give unexpected results | Safer and recommended |

---

## 3. What are truthy and falsy values?

In JavaScript, values are converted to `true` or `false` in boolean contexts (like if statements).

### Falsy Values (Only 7)

1. `false`
2. `0`
3. `-0`
4. `""` (empty string)
5. `null`
6. `undefined`
7. `NaN`

Example:

```javascript id="type9i10"
if (0) {
  console.log("This will not run");
}
```

---

### Truthy Values

All other values are considered truthy.

Examples:

```javascript id="type11j12"
if ("hello") {
  console.log("Runs because non-empty string is truthy");
}

if (1) {
  console.log("Runs because 1 is truthy");
}
```

---

## 4. Explain type coercion with examples

Type coercion is the automatic or explicit conversion of one data type to another.

---

### Implicit Type Coercion

JavaScript automatically converts types.

Example:

```javascript id="type13k14"
console.log("5" + 2);   // "52" (number converted to string)
console.log("5" - 2);   // 3    (string converted to number)
console.log(true + 1);  // 2    (true becomes 1)
```

---

### Explicit Type Coercion

Manually converting types.

Example:

```javascript id="type15l16"
Number("10");    // 10
String(20);      // "20"
Boolean(1);      // true
```

---

### Important Note

* `+` operator with a string causes string concatenation.
* Other arithmetic operators convert values to numbers.

Type coercion can sometimes lead to unexpected results, so strict equality (`===`) is generally recommended.

---
