// Greet a user by name
function greet(name) {
  return "Hello, " + name + "!";
}

function isEven(num) {
  return num % 2 === 0;
}
function isOdd(num) {
  return num % 2 ==! 0;
}

function generateFullName(firstName, lastName) {
  const username = firstName + " " + lastName;
  
  console.log("Full name: " + username);
  return username;
}
