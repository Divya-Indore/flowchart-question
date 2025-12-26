// Write a program to take a number from the user and check whether a number is a 4-digit number and it should be divisible by 7 and its quotient after dividing by 7 should be even.

// Test Case1: 
// 	Input: 
// 	9999
// 	Output:
// 	No
	
// 	Test Case2:
// 	Input: 
// 	9821
// 	Output: 
// 	No

// 	Test Case3:
// 	Input: 
// 	3514
// 	Output:
// 	Yes 
let num = 9821;

if (num >= 1000) {
    if (num <= 9999) {
        if (num % 7 === 0) {
            let quotient = num / 7;
            if (quotient % 2 === 0) {
                console.log("Yes");
            } else {
                console.log("No");
            }
        } else {
            console.log("No");
        }
    } else {
        console.log("No");
    }
} else {
    console.log("No");
}
