// Write a program to take four sides of a quadrilateral ABCD in the order AB, BC, CD, DA and an internal angle I and Write a program to categorize the shape of a quadrilateral as either a square, rhombus, rectangle, parallelogram, or irregular quadrilateral.

// Note: Inputs are given in the order mentioned in the question

// Test Case1:
// Input: 
// 10
// 8
// 10
// 8
// 72
// Output: 
// Parallelogram

// Test Case2:
// Input: 
// 5
// 5
// 5
// 5
// 90
// Output: 
// Square

// Test Case3:
// Input: 
// 10
// 10
// 8
// 8
// 90
// Output: 
// Irregular quadrilateral

let AB = 10;
let BC = 10;
let CD = 8;
let DA = 8;
let I = 90;

if (AB === BC && BC === CD && CD === DA) {
 
    if (I === 90) {
        console.log("Square");
    } else {
        console.log("Rhombus");
    }
} else if (AB === CD && BC === DA) {
    
    if (I === 90) {
        console.log("Rectangle");
    } else {
        console.log("Parallelogram");
    }
} else {
    console.log("Irregular quadrilateral");
}
