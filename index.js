// 1. Import the math module
// and use it in the application
// TASK 1:
// Make simple calculator app that asks the user for operation to make
// The application will parse the given operation and call the appropriate function
// from the math module.
// The application will then print the result to the console.
// The application will then ask the user if they want to continue.
// If the user wants to continue, the application will repeat the process.
// If the user does not want to continue, the application will exit.
const readline = require('readline');
const math = require("C:\Users\W.I\Downloads\day5\day5\lib\math.js"); // mathjs library supports math functions like sqrt, sin, cos, etc.

const Rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

function askQuestion(query) {
  return new Promise(resolve => rl.question(query, resolve));
}

async function calculator() {
  console.log("Simple Calculator Using mathjs Library");
  console.log("Supported operations: sqrt, sin, cos, tan, log, exp, factorial");

  while (true) {
    const operation = (await askQuestion("Enter operation: ")).trim().toLowerCase();

    let input, num, result;

    try {
      switch (operation) {
        case 'sqrt':
          input = await askQuestion("Enter number: ");
          num = parseFloat(input);
          result = math.sqrt(num);
          break;
        case 'sin':
          input = await askQuestion("Enter angle in radians: ");
          num = parseFloat(input);
          result = math.sin(num);
          break;
        case 'cos':
          input = await askQuestion("Enter angle in radians: ");
          num = parseFloat(input);
          result = math.cos(num);
          break;
        case 'tan':
          input = await askQuestion("Enter angle in radians: ");
          num = parseFloat(input);
          result = math.tan(num);
          break;
        case 'log':
          input = await askQuestion("Enter number (positive): ");
          num = parseFloat(input);
          if (num <= 0) throw new Error("Number must be positive");
          result = math.log(num);
          break;
        case 'exp':
          input = await askQuestion("Enter exponent: ");
          num = parseFloat(input);
          result = math.exp(num);
          break;
        case 'factorial':
          input = await askQuestion("Enter non-negative integer: ");
          num = parseInt(input);
          if (num < 0 || !Number.isInteger(num)) throw new Error("Input must be a non-negative integer");
          result = math.factorial(num);
          break;
        default:
          console.log("Operation not supported.");
          continue;
      }
    } catch (err) {
      console.log("Invalid input:", err.message);
      continue;
    }

    console.log(`Result: ${result}`);

    const cont = (await askQuestion("Do you want to continue? (yes/no): ")).trim().toLowerCase();
    if (!(cont === 'yes' || cont === 'y')) {
      console.log("Goodbye!");
      break;
    }
  }

  rl.close();
}

calculator();




// TASK 2 (Bouns 50 points):
// Make a guessing game that asks the user to guess a number between 0 and 50.
// The application will generate a random number between 0 and 50 using the randomTo50 function.
// The application will then ask the user to guess the number.
// The user has 5 attempts to guess the number. if the attempt is wrong, the application will print "Try again 🤔" to the console.
// If the user does not guess the number correctly 5 times, the application will print "You lost the game!! try again 🤔" to the console.
// If the user guesses the number correctly, the application will print "You won the game!! congrats 🥳🥳" to the console.
if (isNaN(guess) || guess < 0 || guess > 50) {
  console.log("Please enter a valid number between 0 and 50.");
  i--; 
  contenue;
}

if (guess === number) {
  console.log("You won the game!! congrats 🥳🥳");
  rl.close();
  return;
} else {
  if (i < 5) {
    console.log("Try again 🤔");
  }
}

// TASK 3 (Bouns 50 points):
// Make a function that ask the user the following questions:
// 1. What is your name?
// 2. What is your age? (if age is not a number or is less than 10, the application will print "Invalid age" and end the program)
// 3. What is the Favorite programming language
// Then after the user answers all the questions, the application will print the following.
// console.log("\n--- Summary ---");
// console.log(`Name: ${name || "(no name)"}`);
// console.log(`Age: ${age}`);
// console.log(`Favorite language: ${fav || "(not specified)"}`);
// console.log("----------------\n");
const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

function askQuestion(query) {
  return new Promise(resolve => rl.question(query, resolve));
}

async function askUserDetails() {
  const name = await askQuestion("What is your name? ");
  const ageInput = await askQuestion("What is your age? ");
  const age = parseInt(ageInput);

  if (isNaN(age) || age < 10) {
    console.log("Invalid age");
    rl.close();
    return;
  }

  const fav = await askQuestion("What is your favorite programming language? ");

  console.log("\n--- Summary ---");
  console.log(`Name: ${name || "(no name)"}`);
  console.log(`Age: ${age}`);
  console.log(`Favorite language: ${fav || "(not specified)"}`);
  console.log("----------------\n");

  rl.close();
}

askUserDetails();