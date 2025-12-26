
// Write a program  to input electricity unit charges and calculate the total electricity bill according to the given condition:
// For the first 50 units Rs. 0.50/unit
// For the next 100 units Rs. 0.75/unit
// For the next 100 units Rs. 1.20/unit
// For units above 250 Rs. 1.50/unit
// An additional surcharge of 20% is added to the bill

// Test Case1:
// Input:
// 200
// Output:
// 192




let units = 200;
let amount;

if (units <= 50) {
  amount = units * 0.50;
} else if (units <= 150) {
  amount = (50 * 0.50) + (units - 50) * 0.75;
} else if (units <= 250) {
  amount = (50 * 0.50) + (100 * 0.75) + (units - 150) * 1.20;
} else {
  amount = (50 * 0.50) + (100 * 0.75) + (100 * 1.20) + (units - 250) * 1.50;
}

// 20% surcharge
amount = amount + (amount * 0.20);

console.log(amount);
