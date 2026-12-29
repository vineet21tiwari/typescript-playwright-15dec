// SCENARIO
// A library maintains a book issue record. The book ID and title remain fixed. The borrower, days
// issued and return status may change.
// Your program must:
// a. Store book ID B105, title Learning TypeScript, borrower Meera, days issued 7 and returned
// false.
// b. Declare fixed details with const and changeable details with let. Use var for a separate
// legacy string field called counterLabel, initially Desk A.
// c. Change counterLabel to Desk B and display it; extend the issue period to 14 days and print
// the updated record.
// d. Temporarily try assigning a text value to daysIssued. Observe the TypeScript error in VS
// Code, then remove the invalid statement.
const BookID:string = "B105"
const title:string = "TypeScript"
let borrower:string = "Meera"
let daysIssued:number = 7
let Returned:boolean = false
var counterLabel:string = "Desk A"
console.log (BookID, title, borrower,daysIssued, Returned, counterLabel)
counterLabel = "Desk B"
daysIssued = 14
console.log (BookID, title, borrower,daysIssued, Returned, counterLabel)