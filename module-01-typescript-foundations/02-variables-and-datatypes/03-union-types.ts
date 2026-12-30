// syntax : let variableName: type1 | type2

let loginId: number | string = 1001
console.log(loginId)

loginId = "admin@gmailo.com"  // error
console.log(loginId)

let response: string | number | boolean;
response = "success"
console.log(response)

response = 200
console.log(response)

response = true
console.log(response)

// Scenario: A customer support application allows users to track their complaints using different identification formats.

// Create a TypeScript program with the following variables:
// Variable	        Allowed data types	        Initial value
// ticketId	            number or string	        1001
// customerName	        string	                    "Rahul"
// ticketStatus	        number or string	        0
// isResolved	        boolean	                    false

// Requirements:
// 1. Declare the variables using appropriate data types and keywords.
// 2. Print all the initial ticket details.
// 3. Update the ticket ID to "TKT1001".
// 4. Update the ticket status to "Resolved".
// 5. Update isResolved to true.
// 6. Print the updated details along with their data types using typeof.
// 7. Try assigning true to ticketId and observe the TypeScript error.