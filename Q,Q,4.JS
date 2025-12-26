// Write a program to take a number from the user and check whether the last digit of a number (entered by the user) is divisible by 3 or not.

// 	Test Case1:
// 	Input:
// 	453
// 	Output:
// 	YES

// 	Test Case2:
// 	Input:
// 	435
// 	Output:
// 	No

let num = 453;


let lastDigit = num % 10;


if (lastDigit % 3 === 0) {
  console.log("YES");
} else {
  console.log("No");
}
