
// String Manipulation Functions:
//1. Reverse a String: Write a function that reverses a given string.

function reverseString(str) {
  return str.split("").reverse().join("");
}

console.log(reverseString("Hello")); //return olleH

//2. Count Characters: Create a function that counts the number of characters in a string.
function countCharacter(str) {
  return str.length;
}
console.log(countCharacter("Hello World")); // return 11

//3. Capitalize Words: Implement a function that capitalizes the first letter of each word in a sentence.
function capitalizeEachFirstLetter(str) {
  const words = str.toLowerCase().split(" ");

  const capitalizedWords = words.map((word) => {
    if (word.length === 0) return " ";
    return word.charAt(0).toUpperCase() + word.slice(1);
  });

  return capitalizedWords.join(" ");
}

console.log(capitalizeEachFirstLetter("tHis iS an ExaMpLE sEnTeNcE")); // This Is An Example Sentence

//Array Functions:
//1. Find Maximum and Minimum: Write functions to find the maximum and minimum values in an array of numbers.

const arr = [10, 20, 30, 100, 5];

const minNum = Math.min(...arr);
console.log(minNum); //return 5

const maxmNum = Math.max(...arr);
console.log(maxmNum); //return 100

//2. Sum of Array: Create a function that calculates the sum of all elements in an array.

const sum = arr.reduce(
  (accumulator, currenValue) => accumulator + currenValue,
  0,
);
console.log(sum); // rturn 165

//3. Filter Array: Implement a function that filters out elements from an array based on a given condition.

function manualFilterArrayByCondition(array, predicate) {
  const filteredArray = [];

  for (let i = 0; i < array.length; i++) {
    const element = array[i];
    // If the condition is met, push the element to the new array
    if (predicate(element)) {
      filteredArray.push(element);
    }
  }

  return filteredArray;
}

// Example usage with the manual function:
const scores = [50, 75, 80, 45, 90];

const passingScores = manualFilterArrayByCondition(
  scores,
  (score) => score >= 60,
);

console.log("Passing scores:", passingScores); //passing scores: [75, 80, 90]

//Mathematical Functions:

//1. Factorial: Write a function to calculate the factorial of a given number.
function factorialize(num) {
  if (num < 0) return -1;
  else if (num === 0) return 1;
  else {
    return num * factorialize(num - 1);
  }
}

console.log(factorialize(5)); //return 120

//2. Prime Number Check: Create a function to check if a number is prime or not.
function isPrime(num) {
  if (num < 2) return false;
  if (num === 2) return true;
  if (num % 2 === 0) return false;

  for (let i = 3; i <= Math.sqrt(num); i += 2) {
    if (num % i === 0) return false;
  }
  return true;
}
console.log(isPrime(18)); //return false
console.log(isPrime(17)); //return true

//Fibonacci Sequence: Implement a function to generate the Fibonacci sequence up to a given number of terms. (search on the net )
function fibonacci(num) {
  if (num == 1) return 0;
  if (num == 2) return 1;
  let num1 = 0;
  let num2 = 1;
  let sum;
  let i = 2;
  while (i < num) {
    sum = num1 + num2;
    num1 = num2;
    num2 = sum;
    i += 1;
  }
  return num2;
}

console.log("Fibonacci(5): " + fibonacci(15)); // output Fibonacci(5): 377
console.log("Fibonacci(8): " + fibonacci(18)); // output Fibonacci(8): 1597

//ternary operator
// let score = '50';
//if score >= 90 : A
//75 : B
// 60 : C
//score < 60 : F
const score = '50'
const result = score >= 90 ? "A" : score >= 75 ? "B" : score >= 60 ? "C" : "F";
console.log(result);
