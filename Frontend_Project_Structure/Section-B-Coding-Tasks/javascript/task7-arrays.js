// task7-arrays.js

// ===============================
// Task 7.1
// Array [1–10] operations
// ===============================

const numbers = [1,2,3,4,5,6,7,8,9,10];

// map() → square each number
const squared = numbers.map(function(num) {
  return num * num;
});
// Output: [1,4,9,16,25,36,49,64,81,100]

// filter() → even numbers
const evenNumbers = numbers.filter(function(num) {
  return num % 2 === 0;
});
// Output: [2,4,6,8,10]

// reduce() → sum of all numbers
const sum = numbers.reduce(function(acc, curr) {
  return acc + curr;
}, 0);
// Output: 55

// Chain map + filter + reduce
const sumOfEvenSquares = numbers
  .filter(function(num) {
    return num % 2 === 0;
  })
  .map(function(num) {
    return num * num;
  })
  .reduce(function(acc, curr) {
    return acc + curr;
  }, 0);
// Output: 220



// ===============================
// Task 7.2
// Array of users
// ===============================

const users = [
  { name: "John", age: 25, salary: 50000 },
  { name: "Jane", age: 30, salary: 60000 },
  { name: "Bob", age: 35, salary: 55000 },
  { name: "Alice", age: 28, salary: 65000 }
];

// map() → array of names
const names = users.map(function(user) {
  return user.name;
});
// Output: ["John","Jane","Bob","Alice"]

// filter() → age > 28
const ageAbove28 = users.filter(function(user) {
  return user.age > 28;
});
// Output: Jane and Bob

// reduce() → total salary
const totalSalary = users.reduce(function(acc, user) {
  return acc + user.salary;
}, 0);
// Output: 230000

// reduce() → group users by age
const groupedByAge = users.reduce(function(acc, user) {
  if (!acc[user.age]) {
    acc[user.age] = [];
  }
  acc[user.age].push(user);
  return acc;
}, {});
// Output: object grouped by age



// ===============================
// Task 7.3
// Polyfills for map, filter, reduce
// ===============================

// map polyfill
Array.prototype.myMap = function(callback) {
  const result = [];
  for (let i = 0; i < this.length; i++) {
    result.push(callback(this[i], i, this));
  }
  return result;
};

// filter polyfill
Array.prototype.myFilter = function(callback) {
  const result = [];
  for (let i = 0; i < this.length; i++) {
    if (callback(this[i], i, this)) {
      result.push(this[i]);
    }
  }
  return result;
};

// reduce polyfill
Array.prototype.myReduce = function(callback, initialValue) {
  let accumulator = initialValue;
  let startIndex = 0;

  if (accumulator === undefined) {
    accumulator = this[0];
    startIndex = 1;
  }

  for (let i = startIndex; i < this.length; i++) {
    accumulator = callback(accumulator, this[i], i, this);
  }

  return accumulator;
};

// Explanation:
// These custom methods replicate built-in functionality.



// ===============================
// Task 7.4
// Students marks chaining
// ===============================

const students = [
  { name: "A", marks: 50 },
  { name: "B", marks: 75 },
  { name: "C", marks: 40 },
  { name: "D", marks: 90 }
];

const totalMarks = students
  .map(function(student) {
    if (student.marks < 60) {
      return { ...student, marks: student.marks + 20 };
    }
    return student;
  })
  .filter(function(student) {
    return student.marks > 60;
  })
  .reduce(function(acc, student) {
    return acc + student.marks;
  }, 0);

// Explanation:
// Step 1 → Add 20 grace marks if marks < 60
// Step 2 → Filter students with marks > 60
// Step 3 → Calculate total marks

