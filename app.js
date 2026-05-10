// 1. JavaScript statement to reverse a string

let string = "Hello";
let reversed = string.split("").reverse().join("");
console.log(reversed);

// 2. Short notes on data types and 3 methods each a String Data Type

/* A string is used to store text values.
Strings are written inside single quotes (' ') or double quotes (" ").
Example:
let name = "John";
let name = 'John';

//Common String Methods 

toUpperCase()
Converts all characters to uppercase.

let text = "hello";
console.log(text.toUpperCase());

toLowerCase()
Converts all characters to lowercase.

oUpperCase()
Converts all characters to uppercase.

let text = "hello";console.log(text.toUpperCase());

toLowerCase()
Converts all characters to lowercase.

// B. Number Data Type

A number data type is used to store numeric values such as integers and decimals.
Example:
let age = 25;
let price = 19.99;

Common Number Methods

toFixed()
Formats a number to a specified number of decimal places.

let num = 5.6789;console.log(num.toFixed(2));

toString()
Converts a number to a string.

let num = 100;
console.log(num.toString());

valueOf()
Returns the primitive value of a number.

let num = 50;console.log(num.valueOf());
*/

// 3. Write an if statement that checks a variable and
// prints out a remark as follows:

//a. If the variable value is between 70 to 100,the string "Excellent" should be printed.

let score = 75;
if (score >= 70 && score <= 100) {
  console.log("Excellent");
} else if (score >= 60 && score <= 69) {
  console.log("Very good");
} else if (score >= 50 && score <= 59) {
  console.log("Good");
} else if (score >= 40 && score <= 49) {
  console.log("Poor");
} else if (score >= 0 && score <= 39) {
  console.log("Very poor");
} else {
  console.log("Invalid score");
}
