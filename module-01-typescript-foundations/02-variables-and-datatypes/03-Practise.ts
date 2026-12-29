// Create a TypeScript program to manage the following order details:
// Property	Initial value	 Behaviour
// Order ID	"""ORD1001"""	 Cannot change
// Customer name	"""Shashank"""	Cannot change
// Product name	"""Laptop"""	Cannot change
// Product price	50000	Cannot change
// Quantity	1	Can change
// Delivery address	"""Hyderabad"""	Can change
// Order status	"""Pending"""	Can change
// Payment completed	false	Can change
// Requirements
// 1. Declare all variables using appropriate data types and choose between let and const.
// 2. Print all the initial order details.
// 3. The customer decides to purchase two laptops. Update the quantity to 2.
// 4. The customer changes the delivery address to "Bangalore".
// 5. The customer completes the payment. Update the payment status to true.
// 6. Update the order status to "Confirmed".
// 7. Print all the updated order details
const OrderID = "ORD1001"
const CustomerName = "Shashank"
const ProductName = "Laptop"
const ProductPrice = 50000
let Quantity = 1
let deliveryAddress = "Hyderabad"
let OrderStatus = "Pending"
let PaymentCompleted:boolean = false
console.log (OrderID, CustomerName, ProductName, ProductPrice, Quantity, deliveryAddress, OrderStatus, PaymentCompleted)
Quantity = 2
deliveryAddress = "Bangalore"
PaymentCompleted = true
OrderStatus = "confirmed"
console.log (OrderID, CustomerName, ProductName, ProductPrice, Quantity, deliveryAddress, OrderStatus, PaymentCompleted)