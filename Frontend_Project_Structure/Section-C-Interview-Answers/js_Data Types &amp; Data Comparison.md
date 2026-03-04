
# C.12 Data Types & Data Comparison (10 Questions)

## Basic Level

---

## 1. What are the primitive data types in JavaScript?

Primitive data types are immutable values stored directly in memory.

The primitive data types in JavaScript are:

* `string`
* `number`
* `boolean`
* `undefined`
* `null`
* `bigint`
* `symbol`

Example:

```javascript id="dt1a2b"
let name = "John";     // string
let age = 25;          // number
let isActive = true;   // boolean
let value;             // undefined
let empty = null;      // null
```

---

## 2. What are the reference data types in JavaScript?

Reference data types store references (memory addresses) instead of actual values.

Main reference types:

* Object
* Array
* Function
* Date
* RegExp
* Map
* Set

Example:

```javascript id="dt3c4d"
const obj = { name: "John" };
const arr = [1, 2, 3];
function greet() {}
```

Reference types are stored in the heap memory.

---

## 3. What is the typeof operator and how is it used?

The `typeof` operator returns the data type of a variable.

Example:

```javascript id="dt5e6f"
console.log(typeof "Hello");  // string
console.log(typeof 123);      // number
console.log(typeof true);     // boolean
console.log(typeof undefined); // undefined
console.log(typeof {});       // object
```

Note:

```javascript
console.log(typeof null); // object
```

This is a known JavaScript bug.

---

## 4. What is the difference between null and undefined?

### undefined

* A variable that is declared but not assigned a value.
* Default value of uninitialized variables.

Example:

```javascript id="dt7g8h"
let x;
console.log(x); // undefined
```

---

### null

* An intentional absence of value.
* Assigned manually.

Example:

```javascript id="dt9i10"
let y = null;
```

Difference:

* `undefined` → not assigned
* `null` → intentionally empty

---

## 5. What is NaN and how do you check for it?

`NaN` stands for "Not a Number".
It represents an invalid numeric result.

Example:

```javascript id="dt11j12"
console.log(0 / 0);          // NaN
console.log("abc" / 2);      // NaN
```

To check for NaN:

```javascript id="dt13k14"
console.log(Number.isNaN(NaN)); // true
```

`Number.isNaN()` is preferred over `isNaN()` for accurate checking.

--------------------------------------------------------------------------------

# C.12 Data Types & Data Comparison (10 Questions)

## Intermediate & Advanced Level

---

## 6. What is type coercion in JavaScript? Explain implicit and explicit coercion.

Type coercion is the automatic or manual conversion of one data type into another.

### Implicit Coercion (Automatic)

JavaScript automatically converts types when performing operations.

Example:

```javascript id="dt15a16"
console.log("5" + 2);   // "52"
console.log("5" - 2);   // 3
console.log(true + 1);  // 2
```

Here, JavaScript automatically converts values.

---

### Explicit Coercion (Manual)

The programmer manually converts types.

Example:

```javascript id="dt17b18"
Number("10");      // 10
String(100);       // "100"
Boolean(1);        // true
```

Explicit coercion gives more control over type conversion.

---

## 7. What is the difference between == and ===?

### == (Loose Equality)

* Compares values only.
* Performs type coercion before comparison.

Example:

```javascript id="dt19c20"
console.log(1 == "1");  // true
```

---

### === (Strict Equality)

* Compares both value and type.
* No type coercion.

Example:

```javascript id="dt21d22"
console.log(1 === "1"); // false
```

`===` is recommended for safer comparisons.

---

## 8. What are truthy and falsy values in JavaScript? List all falsy values.

### Truthy Values

Values that evaluate to `true` in a boolean context.

Examples:

* Non-empty strings
* Non-zero numbers
* Objects
* Arrays
* true

---

### Falsy Values

Values that evaluate to `false`.

All falsy values in JavaScript:

```text id="dtfalsy1"
false
0
-0
0n
""
null
undefined
NaN
```

Everything else is truthy.

---

## 9. Output-based: What will be the output?

```javascript id="dt23e24"
console.log(typeof null);
console.log(typeof undefined);
console.log(typeof NaN);
console.log(typeof []);
console.log(typeof {});
```

### Output:

```text id="dtout1"
object
undefined
number
object
object
```

### Explanation:

* `typeof null` → "object" (JavaScript bug)
* `typeof undefined` → "undefined"
* `typeof NaN` → "number"
* Arrays are objects
* Objects return "object"

---

## 10. Output-based: What will be the output?

```javascript id="dt25f26"
console.log(1 == "1");
console.log(1 === "1");
console.log(null == undefined);
console.log(null === undefined);
console.log(0 == false);
console.log(0 === false);
```

### Output:

```text id="dtout2"
true
false
true
false
true
false
```

### Explanation:

* `1 == "1"` → true (type coercion)
* `1 === "1"` → false (different types)
* `null == undefined` → true (special rule)
* `null === undefined` → false
* `0 == false` → true (coercion)
* `0 === false` → false (different types)

---

