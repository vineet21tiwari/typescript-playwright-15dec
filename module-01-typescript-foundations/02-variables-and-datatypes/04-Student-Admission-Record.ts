// SCENARIO
// A training institute needs to maintain a student's admission details. 
// The registration ID and student name are fixed; the course and payment status can change.
// Your program must:
// a. Store registration ID TS101, student name Aditi, course TypeScript, fee 12000 and payment status false using explicit types.
// b. Choose let or const based on whether each value needs to change; use const for the fee.
// c. Display the initial details with meaningful labels.
// d. Change the course to TypeScript + Playwright and payment status to true. Print the updated details.
export {};
const RegistrationID:string = "TS101"
const StudentName:string = "Aditi"
let Course:string = "TypeScript"
const Fee:number = 12000
let PaymentStatus:boolean = false
console.log (RegistrationID, StudentName, Course, Fee, PaymentStatus)
Course = "TypeScript + Playwright"
PaymentStatus = true
console.log (RegistrationID, StudentName, Course, Fee, PaymentStatus)