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