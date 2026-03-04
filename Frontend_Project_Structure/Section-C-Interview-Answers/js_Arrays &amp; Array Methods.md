

# C.10 Arrays & Array Methods (20 Questions)

## Basic Level

---

## 1. What is an array and how do you create it in JavaScript?

An array is a special type of object used to store multiple values in a single variable.

### Creating an array using array literal:

```javascript id="arr1a2b"
const numbers = [1, 2, 3, 4, 5];
```

---

### Creating using Array constructor:

```javascript id="arr3c4d"
const numbers = new Array(1, 2, 3, 4, 5);
```

Arrays can store different data types, including numbers, strings, objects, and even functions.

---

## 2. What is the difference between map() and forEach()?

### map()

* Returns a new array.
* Transforms each element.
* Does not modify original array.

Example:

```javascript id="arr5e6f"
const numbers = [1, 2, 3];
const doubled = numbers.map(n => n * 2);
```

---

### forEach()

* Does not return a new array.
* Used for iteration.
* Typically used for side effects.

Example:

```javascript id="arr7g8h"
numbers.forEach(n => console.log(n));
```

Main difference: `map()` returns a new array, `forEach()` does not.

---

## 3. What does the filter() method do?

`filter()` creates a new array containing elements that pass a specified condition.

Example:

```javascript id="arr9i10"
const numbers = [1, 2, 3, 4, 5];

const even = numbers.filter(n => n % 2 === 0);
```

Output:

```text id="arrout1"
[2, 4]
```

It does not modify the original array.

---

## 4. What is the reduce() method and how does it work?

`reduce()` executes a callback function on each element and reduces the array to a single value.

Syntax:

```javascript id="arr11j12"
array.reduce((accumulator, currentValue) => {
  return updatedValue;
}, initialValue);
```

Example:

```javascript id="arr13k14"
const numbers = [1, 2, 3, 4];

const sum = numbers.reduce((acc, curr) => acc + curr, 0);
```

Output:

```text id="arrout2"
10
```

It accumulates values into one final result.

---

## 5. What is the difference between push() and pop() methods?

### push()

* Adds one or more elements to the end of an array.
* Returns new length of array.

```javascript id="arr15l16"
const arr = [1, 2];
arr.push(3); // [1, 2, 3]
```

---

### pop()

* Removes the last element from an array.
* Returns removed element.

```javascript id="arr17m18"
arr.pop(); // removes 3
```

`push()` adds elements, `pop()` removes elements from the end.

-------------------------------------------------------------------------------

Below is the content formatted for your **javascript.md** file.
Only questions and answers — clean Markdown format.

---

# C.10 Arrays & Array Methods (20 Questions)

## Intermediate Level

---

## 6. Explain the map() method with an example. Does it modify the original array?

`map()` creates a new array by applying a callback function to each element of the original array.

Example:

```javascript id="arr19a20"
const numbers
```
----------------------------------------------------------------------------------

# C.10 Arrays & Array Methods 

## Advanced Level

---

## 11. Write a polyfill for the map() method.

```javascript id="arr31a32"
Array.prototype.myMap = function(callback) {
  const result = [];

  for (let i = 0; i < this.length; i++) {
    if (i in this) {
      result.push(callback(this[i], i, this));
    }
  }

  return result;
};
```

### Explanation:

* Iterates through the array.
* Applies callback to each element.
* Returns a new array.
* Does not modify original array.

---

## 12. Write a polyfill for the filter() method.

```javascript id="arr33b34"
Array.prototype.myFilter = function(callback) {
  const result = [];

  for (let i = 0; i < this.length; i++) {
    if (i in this && callback(this[i], i, this)) {
      result.push(this[i]);
    }
  }

  return result;
};
```

### Explanation:

* Checks each element using callback.
* Pushes element if condition returns true.
* Returns a new filtered array.

---

## 13. Write a polyfill for the reduce() method.

```javascript id="arr35c36"
Array.prototype.myReduce = function(callback, initialValue) {
  let accumulator = initialValue;
  let startIndex = 0;

  if (accumulator === undefined) {
    accumulator = this[0];
    startIndex = 1;
  }

  for (let i = startIndex; i < this.length; i++) {
    if (i in this) {
      accumulator = callback(accumulator, this[i], i, this);
    }
  }

  return accumulator;
};
```

### Explanation:

* Takes callback and optional initial value.
* Accumulates result step by step.
* Returns single final value.

---

## 14. What is the time complexity of map(), filter(), and reduce()?

All three methods iterate through the array once.

Time Complexity:

```text id="arrtc1"
O(n)
```

Where `n` is the length of the array.

They process each element exactly once.

---

## 15. How do array methods handle empty elements?

Array methods like `map()`, `filter()`, and `reduce()` skip empty slots in sparse arrays.

Example:

```javascript id="arr37d38"
const arr = [1, , 3];

arr.map(x => x * 2); 
```

The empty element is skipped.

These methods only operate on defined indices.

--------------------------------------------------------------------------------


# C.10 Arrays & Array Methods (20 Questions)

## Output Based

---

## 16. Output-based: What will be the output?

```javascript id="arr39a40"
const arr = [1, 2, 3, 4, 5];

const result = arr.map(x => x * 2);

console.log(result);
console.log(arr);
```

### Output:

```text id="arrout3"
[2, 4, 6, 8, 10]
[1, 2, 3, 4, 5]
```

### Explanation:

`map()` returns a new array and does not modify the original array.

---

## 17. Output-based: What will be the output?

```javascript id="arr41b42"
const arr = [1, 2, 3, 4, 5];

const result = arr.filter(x => x % 2 === 0);

console.log(result);
```

### Output:

```text id="arrout4"
[2, 4]
```

### Explanation:

`filter()` returns a new array containing elements that satisfy the condition (even numbers).

---

## 18. Output-based: What will be the output?

```javascript id="arr43c44"
const arr = [1, 2, 3, 4, 5];

const result = arr.reduce((acc, curr) => acc + curr, 0);

console.log(result);
```

### Output:

```text id="arrout5"
15
```

### Explanation:

`reduce()` adds all numbers starting from initial value `0`.

1 + 2 + 3 + 4 + 5 = 15

---

## 19. Output-based: What will be the output?

```javascript id="arr45d46"
const arr = [1, 2, 3, 4, 5];

const result = arr
  .map(x => x * 2)
  .filter(x => x > 5)
  .reduce((acc, curr) => acc + curr, 0);

console.log(result);
```

### Output:

```text id="arrout6"
24
```

### Explanation:

Step 1: `map(x => x * 2)`
[2, 4, 6, 8, 10]

Step 2: `filter(x > 5)`
[6, 8, 10]

Step 3: `reduce(sum)`
6 + 8 + 10 = 24

---

## 20. Output-based: What will be the output?

```javascript id="arr47e48"
const users = [
  { name: "John", age: 25 },
  { name: "Jane", age: 30 },
  { name: "Bob", age: 25 }
];

const result = users.reduce((acc, curr) => {
  acc[curr.age] = (acc[curr.age] || 0) + 1;
  return acc;
}, {});

console.log(result);
```

### Output:

```text id="arrout7"
{ 25: 2, 30: 1 }
```

### Explanation:

`reduce()` groups users by age.

* Age 25 appears twice → count becomes 2
* Age 30 appears once → count becomes 1

The final object stores age as key and count as value.

---
