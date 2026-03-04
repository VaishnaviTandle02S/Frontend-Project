
---

# C.3 JavaScript Introduction & V8 Engine

## Basic Level

---

## 1. What is JavaScript and what are its key features?

JavaScript is a high-level, dynamic, interpreted programming language used to create interactive and dynamic web applications.

### Key Features:

* Lightweight and interpreted
* Dynamically typed
* Object-oriented and prototype-based
* First-class functions
* Event-driven and asynchronous
* Cross-platform (runs in browser and server via Node.js)

JavaScript is mainly used for frontend development but can also be used for backend development.

---

## 2. Explain the difference between interpreted and compiled languages. Where does JavaScript fit?

### Compiled Languages

* Entire code is converted into machine code before execution.
* Example: C, C++
* Faster execution after compilation.

### Interpreted Languages

* Code is executed line by line at runtime.
* No separate compilation step.
* Example: Python (traditionally)

### Where JavaScript Fits

JavaScript uses **Just-In-Time (JIT) compilation**.
It is neither purely interpreted nor purely compiled.
Modern engines like V8 compile JavaScript into optimized machine code at runtime.

---

## 3. What is the V8 engine and which browsers/platforms use it?

V8 is Google’s open-source JavaScript engine written in C++.

It converts JavaScript into machine code for fast execution.

### Platforms that use V8:

* Google Chrome
* Microsoft Edge (Chromium-based)
* Node.js
* Deno

V8 improves performance through optimization and JIT compilation.

---

## 4. What is Just-In-Time (JIT) compilation?

JIT (Just-In-Time) compilation compiles JavaScript into machine code during runtime instead of before execution.

### How it works:

1. Code is initially interpreted.
2. Frequently executed code (hot code) is identified.
3. That code is compiled into optimized machine code.
4. Performance improves during execution.

JIT provides both flexibility and speed.

---

## 5. Explain the role of the Call Stack in JavaScript execution.

The Call Stack is a data structure that keeps track of function execution in JavaScript.

It works on the **Last In, First Out (LIFO)** principle.

### How it works:

* When a function is called, it is pushed onto the stack.
* When the function finishes execution, it is popped off the stack.
* The stack always executes the most recently added function first.

If too many functions are pushed without being removed, it causes a **stack overflow error**.

---------------------------------------------------------------------------------

---

# C.3 JavaScript Introduction & V8 Engine

## Intermediate Level

---

## 6. Describe the V8 engine architecture in detail (Parser, AST, Ignition, TurboFan).

The V8 engine converts JavaScript code into optimized machine code using multiple components.

### 1. Parser

The parser reads JavaScript source code and checks for syntax errors.
It converts the code into an **Abstract Syntax Tree (AST)**.

### 2. Abstract Syntax Tree (AST)

AST is a structured tree representation of the code.
It represents the logical structure of the program.

### 3. Ignition (Interpreter)

Ignition converts the AST into **bytecode** and executes it.
It ensures fast startup performance.

### 4. TurboFan (Optimizing Compiler)

TurboFan takes frequently executed (hot) bytecode and compiles it into highly optimized machine code.
This improves long-term performance.

### Flow:

Source Code → Parser → AST → Ignition (Bytecode) → TurboFan (Optimized Machine Code)

---

## 7. What is the difference between the Memory Heap and Call Stack?

### Call Stack

* Stores function calls.
* Executes in LIFO (Last In, First Out) order.
* Manages execution contexts.
* Used for primitive values and function execution.

### Memory Heap

* Stores objects and reference types.
* Used for dynamic memory allocation.
* Managed by the garbage collector.

The stack handles execution, while the heap stores data.

---

## 8. How does the V8 engine optimize JavaScript code for better performance?

V8 optimizes JavaScript using:

* **Just-In-Time (JIT) compilation**
* Converting hot code into optimized machine code
* Inline caching
* Hidden classes for object optimization
* Efficient garbage collection

It first runs code using the interpreter and then optimizes frequently used parts for speed.

---

## 9. Explain the compilation phases in V8: Parse, Compile, Execute.

### 1. Parse Phase

* JavaScript code is parsed.
* Syntax errors are detected.
* AST is generated.

### 2. Compile Phase

* AST is converted to bytecode by Ignition.
* Frequently executed code is optimized by TurboFan.

### 3. Execute Phase

* Bytecode or optimized machine code runs.
* Call stack manages function execution.
* Memory heap stores objects.

These phases ensure both fast startup and high performance.

---

## 10. What is the role of Hidden Classes in V8 optimization?

Hidden Classes are internal structures used by V8 to optimize object property access.

JavaScript objects are dynamic, but V8 creates hidden classes to:

* Track object structure.
* Optimize property access.
* Improve execution speed.

When objects share the same structure, V8 can access properties faster.

Hidden classes help V8 treat dynamic JavaScript objects more like statically structured objects for performance optimization.

---


