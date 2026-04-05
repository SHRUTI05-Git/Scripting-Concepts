// var variable 
var college = "DYP College";
// let variable 
var studentAge = 21;
// const variable 
var country = "India";
// Data types......................
// Number
var rollNo = 30;
// String
var studentName = "Shruti";
// Boolean
var isActive = true;
// Array
var marks = [85, 90, 95];
// Tuple
var studentInfo = [101, "Shruti"];
// Enum
var Department;
(function (Department) {
    Department[Department["IT"] = 0] = "IT";
    Department[Department["Computer"] = 1] = "Computer";
    Department[Department["Mechanical"] = 2] = "Mechanical";
})(Department || (Department = {}));
var dept = Department.Computer;
// Any data type
var randomValue = "Hello";
randomValue = 50; // allowed
// Void function
function showMessage() {
    console.log("Welcome to TypeScript Program");
}
// CLASS 
var Student = /** @class */ (function () {
    function Student(rollNo, name, active) {
        this.rollNo = rollNo;
        this.name = name;
        this.active = active;
    }
    Student.prototype.displayDetails = function () {
        console.log("Roll No: " + this.rollNo);
        console.log("Name: " + this.name);
        console.log("Active: " + this.active);
    };
    return Student;
}());
// object of class Student
var student1 = new Student(rollNo, studentName, isActive);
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
