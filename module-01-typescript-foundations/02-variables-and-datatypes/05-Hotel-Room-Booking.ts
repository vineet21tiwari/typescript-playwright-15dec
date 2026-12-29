// SCENARIO
// A hotel needs a record for a guest's room booking. Booking ID and room number stay fixed, but the number of nights 
// and check-in status can change.
// Your program must:
// a. Store booking ID BK204, room number 305, guest name Ravi, price per night 2500, nights 2 and checked-in status false.
// b. Declare suitable typed variables; the guest name and nightly price are fixed.
// c. Print the original booking details.
// d. Extend the stay to 4 nights and update the check-in status to true. Print the updated details.
export {};
const BookingID:string = "BK204"
const RoomNumber:number = 305
const GuestName:string = "Ravi"
const PricePerNight:number = 2500
let NumberofNights:number = 2
let CheckedInStatus:boolean = false
console.log (BookingID, RoomNumber, GuestName, PricePerNight, NumberofNights, CheckedInStatus)
NumberofNights = 4
CheckedInStatus = true
console.log (BookingID, RoomNumber, GuestName, PricePerNight, NumberofNights, CheckedInStatus)