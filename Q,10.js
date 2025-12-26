// Write a program to take two numbers, A and B from the user. Your task is to find the largest number that is less than A and can be divided evenly by B. Can you figure out that number?

// 	Test Case1:
// 	Input:
// 15
// 4
// Output:
// 12

// Test Case2:
// Input:
// 27
// 5
// Output:
// 25





let A = 15;
let B = 4;


let result = A - 1 - ((A - 1) % B);


console.log(result);

