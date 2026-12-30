// variablename convention

// dont start with numbers 
// always folloe camelcase or underscore if variable has mulitple words 
//   player of the match --------------> playerOfTheMatch / player_of_the_match

// let-----------> the variable can be reassigned
export {};
let studentName = "John" ; //type inference : typescript have control 
let age = 25
let city = "New York"
console.log(studentName)
console.log(age)
console.log(city)          
age = 30 
console.log(studentName)
console.log(age)
console.log(city)  


//const ---------> the variable cannot be reassigned

const courseName  = "playwright"

console.log(courseName)
// courseName = "Selenium" Error