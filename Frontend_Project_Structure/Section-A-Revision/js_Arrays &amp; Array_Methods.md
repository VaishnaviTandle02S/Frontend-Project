
---

## 1. Explain map(), filter(), and reduce() with examples

### map()

* Creates a new array.
* Transforms each element using a callback function.

Example:

```javascript id="arr1a2b"
const numbers = [1, 2, 3];

const doubled = numbers.map(function(num) {
  return num * 2;
});

console.log(doubled);  // [2, 4, 6]
```

---

### filter()

* Creates a new array.
* Includes elements that satisfy a condition.

Example:

```javascript id="arr3c4d"
const numbers = [1, 2, 3, 4];

const even = numbers.filter(function(num) {
  return num % 2 === 0;
});

console.log(even);  // [2, 4]
```

---

### reduce()

* Reduces the array to a single value.
* Uses an accumulator to combine values.

Example:

```javascript id="arr5e6f"
const numbers = [1, 2, 3, 4];

const sum = numbers.reduce(function(acc, curr) {
  return acc + curr;
}, 0);

console.log(sum);  // 10
```

---

## 2. What is the difference between map() and forEach()?

| map()                          | forEach()                       |
| ------------------------------ | ------------------------------- |
| Returns a new array            | Does not return a new array     |
| Used for transforming data     | Used for executing side effects |
| Chainable                      | Not chainable                   |
| Does not modify original array | Does not modify original array  |

Example:

```javascript id="arr7g8h"
const numbers = [1, 2, 3];

const result = numbers.map(n => n * 2);   // Returns new array
numbers.forEach(n => console.log(n));     // Just executes
```

---

## 3. How to chain map(), filter(), and reduce()?

Since these methods return new arrays (except reduce which returns a value), they can be chained.

Example:

```javascript id="arr9i10"
const numbers = [1, 2, 3, 4, 5];

const result = numbers
  .filter(n => n % 2 === 0)      // [2, 4]
  .map(n => n * 2)               // [4, 8]
  .reduce((acc, curr) => acc + curr, 0);  // 12

console.log(result);  // 12
```

Steps:

1. Filter even numbers.
2. Double them.
3. Add them together.

---

## 4. What does reduce() return and how does accumulator work?

`reduce()` returns a single value after processing all elements in the array.

The accumulator:

* Stores the result of each iteration.
* Carries forward the updated value to the next iteration.
* Starts with an initial value.

Syntax:

```javascript id="arr11j12"
array.reduce((accumulator, currentValue) => {
  return updatedValue;
}, initialValue);
```

Example:

```javascript id="arr13k14"
const numbers = [1, 2, 3];

const total = numbers.reduce((acc, curr) => {
  return acc + curr;
}, 0);

console.log(total);  // 6
```

How it works:

* First iteration → acc = 0, curr = 1 → acc becomes 1
* Second → acc = 1, curr = 2 → acc becomes 3
* Third → acc = 3, curr = 3 → acc becomes 6

Final returned value: 6

---

