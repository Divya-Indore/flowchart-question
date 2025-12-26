// Write a program to take 3 numbers from the user and output the second max of 3 numbers.
// (First, do it in the normal way then do it by using 3 comparisons)

// Test Case1:
// Input:
// 5
// 4
// 6
// Output:
// 5
let a = 5;
let b = 4;
let c = 6;

if (a > b) {
  if (a < c) {
    console.log(a);
  } else {
    if (b > c) {
      console.log(b);
    } else {
      console.log(c);
    }
  }
} else {
  if (a > c) {
    console.log(a);
  } else {
    if (b < c) {
      console.log(b);
    } else {
      console.log(c);
    }
  }
}
