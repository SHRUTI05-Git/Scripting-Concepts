// -------- FOR LOOP --------
// Problem: Print table of number 5
console.log("Multiplication Table of 5 (For Loop)");
var num = 5;
for (var i_1 = 1; i_1 <= 10; i_1++) {
    console.log(num + " x " + i_1 + " = " + (num * i_1));
}
// -------- WHILE LOOP --------
// Problem: Find sum of first 10 natural numbers
console.log("\nSum of First 10 Natural Numbers (While Loop)");
var i = 1;
var sum = 0;
while (i <= 10) {
    sum = sum + i;
    i++;
}
console.log("Sum = " + sum);
// -------- DO WHILE LOOP --------
// Problem: Print numbers from 10 to 1 (Reverse Order)
console.log("\nReverse Numbers (Do While Loop)");
var n = 10;
do {
    console.log(n);
    n--;
} while (n >= 1);
