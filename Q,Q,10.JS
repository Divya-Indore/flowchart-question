// Write a program to take a year from the user and output whether a given year is a leap year or not.
// (Hint. A year is said to be a leap year if it is either divisible by 4 but not by 100 or divisible by 400.)

// Test Case1:
// Input:
// 1900
// Output:
// No

// Test Case2:
// Input:
// 2000
// Output:
// Yes

// Test Case3:
// Input:
// 2024
// Output:
// Yes

let year = 2024;

if (year % 400 === 0) {
    console.log("Yes");
} else if (year % 4 === 0) {
    if (year % 100 !== 0) {
        console.log("Yes");
    } else {
        console.log("No");
    }
} else {
    console.log("No");
}
