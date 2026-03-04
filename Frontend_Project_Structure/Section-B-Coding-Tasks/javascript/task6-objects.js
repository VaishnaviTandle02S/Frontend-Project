// task6-objects.js

// ===============================
// Task 6.1
// Create student object with method
// ===============================

const student = {
  name: "John",
  age: 21,
  course: "Computer Science",
  getDetails: function () {
    return "Name: " + this.name + ", Age: " + this.age + ", Course: " + this.course;
  }
};

// Example usage:
// student.getDetails();

// Explanation:
// 'this' refers to the student object.
// Method returns formatted student information.



// ===============================
// Task 6.2
// Deep clone function (handles nested objects)
// ===============================

function deepClone(obj) {

  if (obj === null || typeof obj !== "object") {
    return obj; // Return primitive values directly
  }

  const clone = Array.isArray(obj) ? [] : {};

  for (let key in obj) {
    if (obj.hasOwnProperty(key)) {
      clone[key] = deepClone(obj[key]);
    }
  }

  return clone;
}

// Example usage:
// const original = { a: 1, b: { c: 2 } };
// const copied = deepClone(original);

// Explanation:
// Recursively copies nested objects.
// Creates completely independent copy.



// ===============================
// Task 6.3
// Object with computed property names
// ===============================

const keyName = "score";

const dynamicObject = {
  name: "Alice",
  [keyName]: 95
};

// Example usage:
// dynamicObject.score; // 95

// Explanation:
// Property name is computed using square brackets.
// Allows dynamic property creation.



// ===============================
// Task 6.4
// Shallow copy vs Deep copy demonstration
// ===============================

const originalObj = {
  name: "David",
  address: {
    city: "New York"
  }
};

// Shallow copy
const shallowCopy = { ...originalObj };

// Deep copy
const deepCopyObj = deepClone(originalObj);

// Modify nested property
shallowCopy.address.city = "Los Angeles";

// Explanation:
// shallowCopy shares same nested object reference.
// So originalObj.address.city also becomes "Los Angeles".

// deepCopyObj has separate nested object.
// Changing it does NOT affect original.


// ===============================
// Task 6.5
// Using Object.keys(), Object.values(), Object.entries()
// ===============================

const person = {
  name: "Emma",
  age: 25,
  city: "London"
};

// Using Object.keys()
Object.keys(person).forEach(function (key) {
  console.log("Key:", key);
});

// Using Object.values()
Object.values(person).forEach(function (value) {
  console.log("Value:", value);
});

// Using Object.entries()
Object.entries(person).forEach(function ([key, value]) {
  console.log(key + ":", value);
});

// Explanation:
// Object.keys() returns array of property names.
// Object.values() returns array of property values.
// Object.entries() returns array of [key, value] pairs.

