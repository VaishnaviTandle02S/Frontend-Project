

# C.8 Callback Functions (20 Questions)

## Basic Level

---

## 1. What is a callback function in JavaScript?

A callback function is a function that is passed as an argument to another function and is executed later.

Example:

```javascript id="cb1a2b"
function greet(name, callback) {
  console.log("Hello " + name);
  callback();
}

function sayBye() {
  console.log("Goodbye");
}

greet("John", sayBye);
```

Here, `sayBye` is a callback function.

---

## 2. Why are callback functions used?

Callback functions are used to:

* Execute code after another function finishes
* Handle asynchronous operations (API calls, timers, events)
* Make functions flexible and reusable
* Separate logic from behavior

They are especially important in asynchronous programming.

---

## 3. How do you pass a function as a callback?

You pass the function name (without parentheses) as an argument.

Example:

```javascript id="cb3c4d"
function performTask(task) {
  task();
}

function myTask() {
  console.log("Task completed");
}

performTask(myTask);
```

`myTask` is passed as a callback.

---

## 4. What is the difference between a callback function and a regular function?

### Regular Function

* Called directly by name.

Example:

```javascript id="cb5e6f"
function greet() {
  console.log("Hello");
}

greet();
```

---

### Callback Function

* Passed to another function.
* Executed inside that function.

Example:

```javascript id="cb7g8h"
function process(callback) {
  callback();
}

process(function() {
  console.log("Executed");
});
```

A callback depends on another function to be executed.

---

## 5. Give 3 examples of functions that accept callbacks.

### 1. setTimeout()

```javascript id="cb9i10"
setTimeout(function() {
  console.log("Hello after 2 seconds");
}, 2000);
```

---

### 2. map()

```javascript id="cb11j12"
[1, 2, 3].map(function(n) {
  return n * 2;
});
```

---

### 3. addEventListener()

```javascript id="cb13k14"
document.addEventListener("click", function() {
  console.log("Clicked");
});
```

All these functions accept another function as a callback.

----------------------------------------------------------------------------


# C.8 Callback Functions (20 Questions)

## Intermediate Level

---

## 6. What is the difference between synchronous and asynchronous callbacks?

### Synchronous Callbacks

* Executed immediately.
* Block the execution until completed.
* Run in order.

### Asynchronous Callbacks

* Executed after some delay or event.
* Do not block the main thread.
* Run after the current call stack is empty.

---

## 7. How do synchronous callbacks work? Give an example with map().

Synchronous callbacks execute immediately for each element.

Example:

```javascript id="cb15a16"
const numbers = [1, 2, 3];

const doubled = numbers.map(function(num) {
  return num * 2;
});

console.log(doubled);
```

Output:

```text id="op12ab"
[2, 4, 6]
```

`map()` executes the callback instantly for each array element.

---

## 8. How do asynchronous callbacks work? Give an example with setTimeout().

Asynchronous callbacks execute after a delay.

Example:

```javascript id="cb17b18"
console.log("Start");

setTimeout(function() {
  console.log("Executed after 2 seconds");
}, 2000);

console.log("End");
```

Output:

```text id="xy34cd"
Start
End
Executed after 2 seconds
```

The callback runs after 2 seconds without blocking execution.

---

## 9. How do you pass arguments to a callback function?

You can pass arguments inside the parent function when calling the callback.

Example:

```javascript id="cb19c20"
function greet(name, callback) {
  callback(name);
}

function sayHello(user) {
  console.log("Hello " + user);
}

greet("John", sayHello);
```

---

## 10. What is an anonymous callback vs a named callback?

### Anonymous Callback

A function without a name.

```javascript id="cb21d22"
setTimeout(function() {
  console.log("Hello");
}, 1000);
```

---

### Named Callback

A function with a name passed as a reference.

```javascript id="cb23e24"
function sayHi() {
  console.log("Hi");
}

setTimeout(sayHi, 1000);
```

Named callbacks improve readability and reusability.

---

## 11. What are the advantages of using callback functions?

* Enable asynchronous programming
* Improve flexibility
* Increase code reusability
* Allow event-driven programming
* Help separate concerns

---

## 12. How are callbacks used in event handling?

Callbacks are executed when an event occurs.

Example:

```javascript id="cb25f26"
document.addEventListener("click", function() {
  console.log("Button clicked");
});
```

The callback runs when the click event happens.

---

## 13. How are callbacks used in array methods like forEach(), map(), filter()?

Array methods accept callback functions to process elements.

Example:

```javascript id="cb27g28"
[1, 2, 3].forEach(function(num) {
  console.log(num);
});
```

* `forEach()` → Executes for each element
* `map()` → Returns transformed array
* `filter()` → Returns filtered array

---

## 14. What is callback hell and why is it a problem?

Callback hell occurs when multiple nested callbacks make code hard to read and maintain.

Example:

```javascript id="cb29h30"
doTask1(function() {
  doTask2(function() {
    doTask3(function() {
      console.log("Done");
    });
  });
});
```

Problems:

* Poor readability
* Hard debugging
* Difficult error handling

---

## 15. How can you avoid callback hell?

You can avoid callback hell by:

* Using Promises
* Using async/await
* Breaking code into smaller functions
* Using modular design

Example with Promise:

```javascript id="cb31i32"
doTask1()
  .then(doTask2)
  .then(doTask3)
  .catch(console.error);
```

Modern JavaScript prefers Promises and async/await for cleaner asynchronous code.

-------------------------------------------------------------------------------------

# C.8 Callback Functions 

## Advanced Level

---

## 16. How do callbacks enable asynchronous programming in JavaScript?

Callbacks allow functions to execute after a task is completed, especially tasks that take time (like API calls, file reading, or timers).

Instead of waiting (blocking execution), JavaScript continues running other code and executes the callback when the task finishes.

Example:

```javascript id="cb33a34"
console.log("Start");

setTimeout(function() {
  console.log("Data received");
}, 2000);

console.log("End");
```

The callback inside `setTimeout` runs later, enabling non-blocking behavior.

---

## 17. What is the relationship between callbacks and the event loop?

The event loop manages asynchronous callbacks in JavaScript.

How it works:

* Synchronous code runs in the Call Stack.
* Asynchronous operations (like setTimeout, fetch) are handled by Web APIs.
* When completed, their callbacks go into the Callback Queue.
* The event loop pushes callbacks into the Call Stack when it is empty.

Callbacks depend on the event loop to execute at the right time.

---

## 18. How do error-first callbacks work in Node.js?

In Node.js, callbacks follow the error-first pattern.

Structure:

```javascript
function callback(error, result) {
}
```

* First parameter → error (if any)
* Second parameter → result

Example:

```javascript id="cb35b36"
function divide(a, b, callback) {
  if (b === 0) {
    callback("Cannot divide by zero", null);
  } else {
    callback(null, a / b);
  }
}

divide(10, 2, function(err, result) {
  if (err) {
    console.log("Error:", err);
  } else {
    console.log("Result:", result);
  }
});
```

If `err` is null, the operation was successful.

---

## 19. What are the limitations of callbacks compared to Promises?

Limitations of callbacks:

* Callback hell (deep nesting)
* Difficult error handling
* Hard to read and maintain
* No built-in chaining
* Inversion of control (harder debugging)

Promises provide:

* Cleaner chaining with `.then()`
* Better error handling with `.catch()`
* Improved readability
* Easier async flow control

---

## 20. Output-based: What will be the output?

```javascript id="cb37c38"
function processData(data, callback) {
  console.log("Processing:", data);
  callback(data * 2);
}

processData(5, function(result) {
  console.log("Result:", result);
});
```

### Output:

```text id="cbout1"
Processing: 5
Result: 10
```

### Explanation:

* `processData` logs "Processing: 5".
* The callback is called with `5 * 2 = 10`.
* The callback logs "Result: 10".

---





