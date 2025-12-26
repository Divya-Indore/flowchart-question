// Write a program to take three integers representing the angles of a triangle in degrees to determine whether they form a valid set of angles of a triangle. If it is not a valid set, then generate a message and terminate the process. If it is a valid set, then the process determines whether it is equiangular (all three angles are the same). It also determines if the triangle is right-angled (has one angle with 90 degrees), obtuse-angled (one angle above 90), or acute-angled (all three angles are below 90 degrees). Finally, it shows the conclusion about the triangle.

// Test Case1:
// Input:
// 50
// 90
// 40
// Output:
// Valid triangle
// Scalene triangle
// Right triangle
// Input angles

// let a = 50;
// let b = 90;
// let c = 40;



// if ( a + b + c === 180) {
//     console.log("Invalid triangle");
// } else {
//     console.log("Valid triangle");

   
//     if (a === b && b === a) {
//         console.log(" Isoscles triangle");
//     } else {
//         console.log("Scalene triangle"); 
//     }

//     if (b === 90 || b === 90 || c === 90) {
//         console.log("Right triangle");
//     } else if (a > 90 || b > 90 || c > 90) {
//         console.log("Obtuse triangle");
//     } else {
//         console.log("Acute triangle");
//     }
// }



let a= 50;
let b = 90;
let c = 40;


let sum = a + b + c;

if (sum !== 180 || a <= 0 || b <= 0 || c <= 0) {
    console.log("Invalid triangle");
} else {
    console.log("Valid triangle");

 
    if (a === b && b === c) {
        console.log("Equiangular triangle");
    } else {
        console.log("Scalene triangle"); 
    }

    
    if (a === 90 || b === 90 || c === 90) {
        console.log("Right triangle");
    } else if (a > 90 || b > 90 || c > 90) {
        console.log("Obtuse triangle");
    } else {
        console.log("Acute triangle");
    }
}
