# JavaScript Functions Assignment

## Description

This project contains a set of JavaScript functions created as part of a coding assignment.  
The goal of this assignment is to practice **string manipulation**, **array operations**, and **basic mathematical algorithms** using JavaScript.

All required exercises have been completed and implemented in the `index.js` file.

---

## Technologies Used

- JavaScript (ES6)
- Node.js (for running the file locally)

---

## Project Structure

```

.
├── index.js
└── README.md

```

---

## Implemented Features

### 1. String Manipulation Functions

#### Reverse a String

Reverses the characters in a given string.

```js
reverseString("Hello"); // "olleH"
```

#### Count Characters

Counts the total number of characters in a string.

```js
countCharacter("Hello World"); // 11
```

#### Capitalize Words

Capitalizes the first letter of each word in a sentence.

```js
capitalizeEachFirstLetter("tHis iS an ExaMpLE sEnTeNcE");
// "This Is An Example Sentence"
```

---

### 2. Array Functions

#### Find Maximum and Minimum

Finds the smallest and largest numbers in an array.

```js
Math.min(...arr);
Math.max(...arr);
```

#### Sum of Array

Calculates the sum of all elements in an array using `reduce`.

```js
arr.reduce((acc, value) => acc + value, 0);
```

#### Filter Array

Manually filters elements from an array based on a condition (without using `.filter()`).

```js
manualFilterArrayByCondition(scores, (score) => score >= 60);
```

---

### 3. Mathematical Functions

#### Factorial

Calculates the factorial of a given number using recursion.

```js
factorialize(5); // 120
```

#### Prime Number Check

Checks whether a number is prime.

```js
isPrime(17); // true
isPrime(18); // false
```

#### Fibonacci Sequence

Generates the Fibonacci number at a given position.

```js
fibonacci(15); // 377
fibonacci(18); // 1597
```

---

## How to Run the Project

1. Make sure you have Node.js installed
2. Open a terminal in the project folder
3. Run the following command:

```bash
node index.js
```

The output of each function will be displayed in the console.

---

## Author

- **[Esther Pelumi Ola]**

---

## Status

All exercises completed successfully
Ready for submission
