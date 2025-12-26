

// Write a program to take 4 numbers from the user and output the second max of 4 numbers.

// Test Case1:
// Input:
// 5
// 4
// 6
// 7
// Output:
// 6


let a = 5;
let b = 4;
let c = 6;
let d = 7;

let max, secondMax;

// Step 1: Find maximum
if (a > b) {
    if (a > c) {
        if (a > d) {
            max = a;
        } else {
            max = d;
        }
    } else {
        if (c > d) {
            max = c;
        } else {
            max = d;
        }
    }
} else {
    if (b > c) {
        if (b > d) {
            max = b;
        } else {
            max = d;
        }
    } else {
        if (c > d) {
            max = c;
        } else {
            max = d;
        }
    }
}

// Step 2: Find second maximum
if (max === a) {
    if (b > c) {
        if (b > d) {
            secondMax = b;
        } else {
            secondMax = d;
        }
    } else {
        if (c > d) {
            secondMax = c;
        } else {
            secondMax = d;
        }
    }
} else if (max === b) {
    if (a > c) {
        if (a > d) {
            secondMax = a;
        } else {
            secondMax = d;
        }
    } else {
        if (c > d) {
            secondMax = c;
        } else {
            secondMax = d;
        }
    }
} else if (max === c) {
    if (a > b) {
        if (a > d) {
            secondMax = a;
        } else {
            secondMax = d;
        }
    } else {
        if (b > d) {
            secondMax = b;
        } else {
            secondMax = d;
        }
    }
} else {
    if (a > b) {
        if (a > c) {
            secondMax = a;
        } else {
            secondMax = c;
        }
    } else {
        if (b > c) {
            secondMax = b;
        } else {
            secondMax = c;
        }
    }
}

console.log(secondMax);
