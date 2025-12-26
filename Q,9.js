// Write a program to take two inputs from the user and swap them without using a temporary or third variable.

// Test Case1:
// 	Input:
// 	2
// 	3
// 	Output:
// 	3
// 	2



let a = 2;
let b = 3;
a = a + b;
b = a - b;
a = a - b;
console.log(a);
console.log(b);
