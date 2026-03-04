
# C.13 Bonus Section: Tricky Interview Questions (15 Questions)

---

## 1. Output-based: What will be the output?

```javascript
for (var i = 0; i < 3; i++) {
  setTimeout(() => console.log(i), 1000);
}
```

### Output:

```text
3
3
3
```

### Explanation:

`var` is function-scoped.
All callbacks share the same `i`, which becomes 3 after the loop ends.

---

## 2. Output-based: What will be the output?

```javascript
for (let i = 0; i < 3; i++) {
  setTimeout(() => console.log(i), 1000);
}
```

### Output:

```text
0
1
2
```

### Explanation:

`let` is block-scoped.
Each iteration gets its own `i`.

---

## 3. Output-based: What will be the output?

```javascript
const arr = [1, 2, 3];
arr[10] = 10;

console.log(arr.length);
console.log(arr[5]);
```

### Output:

```text
11
undefined
```

### Explanation:

Array length becomes 11.
Empty slots return `undefined`.

---

## 4. Output-based: What will be the output?

```javascript
console.log([] + []);
console.log([] + {});
console.log({} + []);
console.log({} + {});
```

### Output:

```text
""
"[object Object]"
0
"[object Object][object Object]"
```

### Explanation:

Objects convert to strings during concatenation.
`{} + []` is interpreted differently due to parsing rules.

---

## 5. Output-based: What will be the output?

```javascript
console.log(+"10");
console.log(+"abc");
console.log(!!"");
console.log(!!"hello");
```

### Output:

```text
10
NaN
false
true
```

### Explanation:

Unary `+` converts to number.
`!!` converts to boolean.

---

## 6. Output-based: What will be the output?

```javascript
const obj = {
  a: 1,
  b: 2,
  a: 3
};

console.log(obj);
```

### Output:

```text
{ a: 3, b: 2 }
```

### Explanation:

Duplicate keys overwrite earlier values.

---

## 7. Output-based: What will be the output?

```javascript
let a = [1, 2, 3];
let b = a;

b.push(4);

console.log(a);
console.log(b);
```

### Output:

```text
[1, 2, 3, 4]
[1, 2, 3, 4]
```

### Explanation:

Arrays are reference types.
Both variables reference the same array.

---

## 8. Output-based: What will be the output?

```javascript
function test() {
  console.log(arguments);
}

test(1, 2, 3);
```

### Output:

```text
[Arguments] { '0': 1, '1': 2, '2': 3 }
```

### Explanation:

`arguments` is an array-like object containing passed parameters.

---

## 9. Output-based: What will be the output?

```javascript
const arr = [1, 2, 3];
const [a, b, c, d = 10] = arr;

console.log(d);
```

### Output:

```text
10
```

### Explanation:

`d` is undefined in array, so default value 10 is used.

---

## 10. Output-based: What will be the output?

```javascript
const obj = { x: 1, y: 2 };
const { x: a, y: b } = obj;

console.log(a);
console.log(b);
console.log(x);
```

### Output:

```text
1
2
ReferenceError
```

### Explanation:

`x` was renamed to `a`.
`x` is not defined as a variable.

---

## 11. Output-based: What will be the output?

```javascript
const nums = [1, 2, 3];
nums[10] = 10;

const doubled = nums.map(x => x * 2);
console.log(doubled);
```

### Output:

```text
[2, 4, 6, empty × 7, 20]
```

### Explanation:

`map()` skips empty slots but keeps array length.

---

## 12. Output-based: What will be the output?

```javascript
function outer() {
  let x = 10;
  return function inner() {
    console.log(x);
    let x = 20;
  };
}

outer()();
```

### Output:

```text
ReferenceError
```

### Explanation:

Inner `x` is in Temporal Dead Zone before initialization.

---

## 13. Output-based: What will be the output?

```javascript
console.log(typeof typeof 1);
```

### Output:

```text
string
```

### Explanation:

`typeof 1` → "number"
`typeof "number"` → "string"

---

## 14. Output-based: What will be the output?

```javascript
const arr = [1, 2, 3];
const [a, , c] = arr;

console.log(a, c);
```

### Output:

```text
1 3
```

### Explanation:

Second element is skipped.

---

## 15. Output-based: What will be the output?

```javascript
function test(a, b = a * 2) {
  console.log(a, b);
}

test(5);
test(5, 10);
```

### Output:

```text
5 10
5 10
```

### Explanation:

First call → `b = 5 * 2 = 10`
Second call → explicit value 10 overrides default.

---