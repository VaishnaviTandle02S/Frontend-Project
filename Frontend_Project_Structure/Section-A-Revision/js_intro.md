# Javascript Notes

---

## 1. Explain the V8 engine architecture and how it executes JavaScript code

V8 is Google’s open-source JavaScript engine used in Chrome and Node.js. It converts JavaScript code into machine code so it can run efficiently on a computer.

### V8 Architecture Components:

* **Parser** – Converts JavaScript code into an Abstract Syntax Tree (AST).
* **Ignition (Interpreter)** – Converts AST into bytecode and executes it.
* **TurboFan (Compiler)** – Optimizes frequently executed code into machine code.
* **Memory Heap** – Stores objects and data.
* **Call Stack** – Keeps track of function execution.
* **Garbage Collector** – Automatically frees unused memory.

### Execution Flow:

1. JavaScript code is parsed into an AST.
2. Ignition converts AST into bytecode.
3. Bytecode is executed.
4. Frequently used code (hot code) is sent to TurboFan.
5. TurboFan compiles it into optimized machine code.
6. Garbage collector cleans unused memory.

This architecture allows JavaScript to run very fast in modern browsers and Node.js.

---

## 2. What is the role of Ignition and TurboFan in V8?

### Ignition

* It is V8’s interpreter.
* Converts JavaScript code into bytecode.
* Executes code quickly during initial execution.
* Helps in faster startup time.

### TurboFan

* It is V8’s optimizing compiler.
* Takes frequently executed (hot) bytecode.
* Converts it into highly optimized machine code.
* Improves performance for heavy or repeated operations.

In short:

* Ignition → Starts execution quickly.
* TurboFan → Optimizes performance for long-running code.

---

## 3. How does JIT compilation improve performance?

JIT (Just-In-Time) compilation converts JavaScript code into machine code at runtime instead of interpreting it every time.

Benefits of JIT:

* Frequently executed code is optimized.
* Machine code runs faster than interpreted code.
* Reduces repeated interpretation overhead.
* Improves execution speed in loops and large applications.

Process:

1. Code is interpreted first.
2. Frequently executed parts are identified.
3. Those parts are compiled into optimized machine code.
4. The optimized code replaces slower interpreted code.

This results in faster execution while still allowing dynamic features of JavaScript.

---

## 4. What is the difference between Call Stack and Memory Heap?

### Call Stack

* Stores function calls.
* Works in LIFO (Last In, First Out) order.
* Keeps track of execution context.
* Used for primitive values and function execution.

Example:
When a function is called, it is pushed onto the stack.
When it finishes execution, it is popped off.

---

### Memory Heap

* Stores objects and reference data.
* Used for dynamic memory allocation.
* Managed by the garbage collector.
* Does not follow a strict order like stack.

Example:
Objects, arrays, and functions are stored in heap memory.

---

### Key Difference:

| Call Stack            | Memory Heap                  |
| --------------------- | ---------------------------- |
| Stores function calls | Stores objects and data      |
| Structured (LIFO)     | Unstructured memory          |
| Faster access         | Slower than stack            |
| Automatically managed | Managed by garbage collector |

---

