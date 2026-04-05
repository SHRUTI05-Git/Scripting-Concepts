// -------- FOR LOOP --------

console.log("Multiplication Table of 5 (For Loop)");

let num: number = 5;

for (let i: number = 1; i <= 10; i++) {
    console.log(num + " x " + i + " = " + (num * i));
}



// -------- WHILE LOOP --------

console.log("\nSum of First 10 Natural Numbers (While Loop)");

let i: number = 1;
let sum: number = 0;

while (i <= 10) {
    sum = sum + i;
    i++;
}

console.log("Sum = " + sum);



// -------- DO WHILE LOOP --------

console.log("\nReverse Numbers (Do While Loop)");

let n: number = 10;

do {
    console.log(n);
    n--;
} while (n >= 1);