// Greet a user by name
function greet(name) {
  return "Hello, " + name + "!";
}

function isEven(num) {
  return (num % 2) === 0;
}
function isOdd(num) {
  return (num % 2) ==! 0;
}

function generateFullName(firstName, lastName) {
  const username = firstName + " " + lastName;
  
  console.log("Full name: " + username);
  return username;
}

function yearsToDays(age) {
  const days = age * 365;
  console.log(age + " years is close to " + days + " days old.");
  return days;
}

function shoutWords(text) {
  const theShout = text.toUpperCase();
  console.log("Shouting: " + theShout + "!!!");
  return theShout;
}
