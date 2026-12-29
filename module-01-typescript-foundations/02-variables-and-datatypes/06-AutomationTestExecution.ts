// SCENARIO
// A QA engineer is tracking a login test. The test case ID, application URL and browser are fixed 
// during the run; its status and duration change.
// Your program must:
// a. Store test ID TC001, URL https://example.com, browser Chrome, status Pending, duration 0
// and passed false.
// b. Choose suitable keywords and explicit types for each field.
// c. Display the initial test information.
// d. After execution, set status to Passed, duration to 3200 milliseconds and passed to true.
// Display the final test information.
const TestCaseID:string = "TC001"
const ApplicationURL:string = "https://example.com"
const Browser:string = "Chrome"
let Status:string = 'Pending'
let duration:string = "0"
let passed:boolean = false
console.log (TestCaseID, ApplicationURL, Browser, Status, duration, passed)
Status = 'Passed'
duration = "3200 milliseconds"
console.log (TestCaseID, ApplicationURL, Browser, Status, duration, passed)