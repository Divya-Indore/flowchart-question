// Write a program to take marks of five subjects Physics, Chemistry, Biology, Mathematics and Computer out of 100. Calculate the percentage and grade according to the following:
// Percentage >= 90% : Grade A
// Percentage >= 80% : Grade B
// Percentage >= 70% : Grade C
// Percentage >= 60% : Grade D
// Percentage >= 40% : Grade E
// Percentage < 40% : Grade F

// Test Case1:
// Input:
// 78
// 54
// 85
// 75
// 88
// Output:
// C

let physics = 78;
let chemistry = 54;
let biology = 85;
let maths = 75;
let computer = 88;

let total = physics + chemistry + biology + maths + computer;
let percentage = total / 5;

if (percentage >= 90) {
  console.log("A");
} else if (percentage >= 80) {
  console.log("B");
} else if (percentage >= 70) {
  console.log("C");
} else if (percentage >= 60) {
  console.log("D");
} else if (percentage >= 40) {
  console.log("E");
} else {
  console.log("F");
}

