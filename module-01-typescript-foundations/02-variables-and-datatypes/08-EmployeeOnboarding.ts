// SCENARIO
// A company maintains an onboarding record. 
// Employee ID and joining year cannot change, but the department, monthly salary and training status may change.
// Your program must:
// a. Store employee ID EMP501, joining year 2026, name Kiran, department QA, salary 45000
// and training completed false.
// b. Choose suitable keywords and types. Treat the employee name as fixed for this record.
// c. Print all initial details. Change department to Automation, salary to 50000 and training
// completed to true; print the final details.
// d. In comments, explain why employee ID uses const and salary uses let. Temporarily attempt
// to reassign employee ID, observe the error and remove the invalid statement.
const EmployeeID:string = 'EMP501'
const JoiningYear:number = 2026
let Name:string = "Kiran"
let department:string = "QA"
let salary:number = 45000
let TrainingCompleted:boolean = false
console.log (EmployeeID, JoiningYear, Name, department, salary, TrainingCompleted)
department = "Automation"
salary = 50000
TrainingCompleted = true
//EmployeeID = "EMP502" -- cannot assign as it is a constant
console.log (EmployeeID, JoiningYear, Name, department, salary, TrainingCompleted)
// all Fixed or constant unchanged variables are declared as const 
// where as variables that can be changed can be declared using let