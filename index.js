// Global variable for age (Change to any number you like)
let userAge = 16;

// 1. Variable storing user's name (Optional initial value - not needed if we hardcode it)
// We will just use a hardcoded name for simplicity, or get it from an HTML input if you add one.
const userName = "Alex";

// 2. Loop counting from 1 to 5
function countNumbers() {
  let numbers = "";
  for (let i = 1; i <= 5; i++) {
    // Appends the number and a space
    numbers += i + " ";
  }
  return numbers.trim(); // Returns the sequence "1 2 3 4 5"
}

// 3. Greeting function (Called by the button)
function greetUser() {
  // 4. A function that displays a greeting message (on the HTML page)
  let message = `Hello ${userName}!\n`; // The Greeting message

  // Condition that checks if the user is above 18 or not
  if (userAge >= 18) {
    message += "You are **above 18 years old**.\n";
  } else {
    message += "You are **below 18 years old**.\n";
  }

  // Append the loop output
  message += "\nCounting 1 to 5: " + countNumbers();

  // Display the final combined message in the output area
  document.getElementById("output").textContent = message;
}
