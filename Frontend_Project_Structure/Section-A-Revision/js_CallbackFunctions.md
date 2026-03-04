
---

## 1. What is a callback function and why is it used?

A callback function is a function that is passed as an argument to another function and is executed after the completion of a task.

Callbacks are mainly used for:

* Handling asynchronous operations
* Executing code after a task finishes
* Customizing the behavior of functions

Example:

```javascript id="cb1a2b"
function greet(name, callback) {
  console.log("Hello " + name);
  callback();
}

function sayBye() {
  console.log("Goodbye!");
}

greet("John", sayBye);
```

Here:

* `sayBye` is the callback function.
* It runs after `greet()` completes its main task.

---

## 2. Difference between synchronous and asynchronous callbacks

### Synchronous Callback

* Executed immediately.
* Blocks further execution until completed.
* Runs in order, line by line.

Example:

```javascript id="cb3c4d"
function processUserInput(callback) {
  const name = "John";
  callback(name);
}

processUserInput(function(name) {
  console.log(name);
});
```

The callback runs instantly.

---

### Asynchronous Callback

* Executed after a delay or task completion.
* Does not block execution.
* Often used with timers, API calls, or file operations.

Example:

```javascript id="cb5e6f"
setTimeout(function() {
  console.log("Executed after 2 seconds");
}, 2000);
```

Here:

* The callback runs after 2 seconds.
* Other code can run meanwhile.

---

### Key Difference

| Synchronous Callback | Asynchronous Callback |
| -------------------- | --------------------- |
| Runs immediately     | Runs later            |
| Blocks execution     | Non-blocking          |
| Simple flow          | Used for async tasks  |

---

## 3. How do you pass arguments to a callback function?

You pass arguments by calling the callback function inside another function and providing values.

Example:

```javascript id="cb7g8h"
function calculate(a, b, callback) {
  const result = a + b;
  callback(result);
}

function display(output) {
  console.log("Result is: " + output);
}

calculate(5, 3, display);
```

Here:

* `display` receives `result` as an argument.
* The argument is passed when the callback is executed.

---

## 4. Give 3 real-world examples of callbacks in JavaScript

### 1. setTimeout (Delay Execution)

```javascript id="cb9i10"
setTimeout(function() {
  console.log("Time's up!");
}, 3000);
```

---

### 2. Event Listeners (User Interaction)

```javascript id="cb11j12"
document.getElementById("btn").addEventListener("click", function() {
  console.log("Button clicked!");
});
```

---

### 3. Array Methods (map, filter, reduce)

```javascript id="cb13k14"
const numbers = [1, 2, 3];

const doubled = numbers.map(function(num) {
  return num * 2;
});
```

In all these cases:

* A function is passed.
* That function runs later when the task is completed.

---

