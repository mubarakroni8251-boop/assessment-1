const age = 25;
const distance = 12;

let fare;

if (distance < 10) {
  fare = 500;
} else {
  fare = 800;
}

if (age < 12 || age >= 60) {
  fare = fare / 2;
}

console.log(`The bus fare for a ${age}-year-old travelling ${distance} km is ₦${fare}.`);