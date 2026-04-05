// var variable 
var college: string = "DYP College";

// let variable 
let studentAge: number = 21;

// const variable 
const country: string = "India";



// Data types.........
// Number
let rollNo: number = 30;

// String
let studentName: string = "Shruti";

// Boolean
let isActive: boolean = true;

// Array
let marks: number[] = [85, 90, 95];

// Tuple
let studentInfo: [number, string] = [30, "Shruti"];

// Enum
enum Department {
    IT,
    Computer,
    Mechanical
}

let dept: Department = Department.Computer;

// Any data type
let randomValue: any = "Hello";
randomValue = 50;   // allowed

// Void function
function showMessage(): void {
    console.log("Welcome to TypeScript Program");
}


// CLASS 
class Student {

    rollNo: number;
    name: string;
    active: boolean;

    constructor(rollNo: number, name: string, active: boolean) {
        this.rollNo = rollNo;
        this.name = name;
        this.active = active;
    }

    displayDetails(): void {
        console.log("Roll No: " + this.rollNo);
        console.log("Name: " + this.name);
        console.log("Active: " + this.active);
    }
}


// object of class Student
let student1 = new Student(rollNo, studentName, isActive);


// FUNCTION CALL 
showMessage();
student1.displayDetails();


// DISPLAY VARIABLES 

console.log("College: " + college);
console.log("Country: " + country);
console.log("Age: " + studentAge);
console.log("Marks: " + marks);
console.log("Tuple Data: " + studentInfo);
console.log("Department: " + dept);
console.log("Any Value: " + randomValue);