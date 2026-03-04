// task10-combined.js


// ===============================
// Task 10.1
// Bank Account using Closure (Private Balance)
// ===============================

function createBankAccount(accountNumber, accountHolder, initialBalance = 0) {

  // Private variable (not accessible directly)
  let balance = initialBalance;

  return {

    accountNumber,
    accountHolder,

    deposit: function(amount) {
      if (amount <= 0 || typeof amount !== "number") {
        return "Invalid deposit amount";
      }
      balance += amount;
      return "Deposit successful";
    },

    withdraw: function(amount) {
      if (amount <= 0 || typeof amount !== "number") {
        return "Invalid withdrawal amount";
      }
      if (amount > balance) {
        return "Insufficient balance";
      }
      balance -= amount;
      return "Withdrawal successful";
    },

    getBalance: function() {
      return balance;
    },

    getStatement: function() {
      return "Account: " + accountNumber +
             ", Holder: " + accountHolder +
             ", Balance: " + balance;
    }
  };
}

// Example usage:
// const account = createBankAccount("12345", "John", 1000);
// account.deposit(500);
// account.withdraw(200);
// account.getBalance();



// ===============================
// Task 10.2
// Product Array Operations
// ===============================

const products = [
  { id: 1, name: "Laptop", price: 60000, category: "Electronics" },
  { id: 2, name: "Phone", price: 30000, category: "Electronics" },
  { id: 3, name: "Shoes", price: 2000, category: "Fashion" },
  { id: 4, name: "Watch", price: 5000, category: "Fashion" }
];

// Filter by category
function filterByCategory(category) {
  return products.filter(function(product) {
    return product.category === category;
  });
}

// Find products within price range
function filterByPrice(min, max) {
  return products.filter(function(product) {
    return product.price >= min && product.price <= max;
  });
}

// Calculate total value
function totalValue() {
  return products.reduce(function(acc, product) {
    return acc + product.price;
  }, 0);
}

// Get most expensive product
function mostExpensive() {
  return products.reduce(function(prev, curr) {
    return curr.price > prev.price ? curr : prev;
  });
}

// Example usage:
// filterByCategory("Electronics");
// filterByPrice(1000, 40000);
// totalValue();
// mostExpensive();



// ===============================
// Task 10.3
// Student Management System
// ===============================

const students = [
  { id: 1, name: "Alice", marks: [80, 85, 90] },
  { id: 2, name: "Bob", marks: [60, 70, 65] },
  { id: 3, name: "Charlie", marks: [95, 92, 88] }
];

// Calculate average for each student
const studentsWithAverage = students.map(function(student) {

  const total = student.marks.reduce(function(acc, mark) {
    return acc + mark;
  }, 0);

  const average = total / student.marks.length;

  return { ...student, average };
});

// Filter students with average > 75
const highPerformers = studentsWithAverage.filter(function(student) {
  return student.average > 75;
});

// Find topper student
const topper = studentsWithAverage.reduce(function(prev, curr) {
  return curr.average > prev.average ? curr : prev;
});

// Generate report card
function generateReport() {
  return studentsWithAverage.map(function(student) {
    return {
      name: student.name,
      average: student.average,
      status: student.average >= 75 ? "Pass" : "Needs Improvement"
    };
  });
}

// Example usage:
// studentsWithAverage;
// highPerformers;
// topper;
// generateReport();

