// Write a program to take four numbers from the user and print the greater number of the four numbers. (assume all the numbers are distinct).

// Test Case1:
// Input:
// 98
// 13
// 29
// 58
// Output:
// 98
let a = 98;
let b = 13;
let c = 29;
let d = 58;

if (a > b) {
    if (a > c) {
        if (a > d) {
            console.log(a);
        } else {
            console.log(d);
        }
    } else {
        if (c > d) {
            console.log(c);
        } else {
            console.log(d);
        }
    }
} else {
    if (b > c) {
        if (b > d) {
            console.log(b);
        } else {
            console.log(d);
        }
    } else {
        if (c > d) {
            console.log(c);
        } else {
            console.log(d);
        }
    }
}
