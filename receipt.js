const bread = 1200;
const milk = 850;
const eggs = 2500;

const subtotal = bread + milk + eggs;
const vat = subtotal * 0.075;
const total = subtotal + vat;

console.log(`Your subtotal is ₦${subtotal}.`);
console.log(`The 7.5% VAT is ₦${vat}.`);
console.log(`Your total comes to ₦${total}.`);