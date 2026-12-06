const fiveGbPerGb = 2500 / 5;
const tenGbPerGb = 4000 / 10;

console.log(`The 5GB bundle costs ₦${fiveGbPerGb} per GB.`);
console.log(`The 10GB bundle costs ₦${tenGbPerGb} per GB.`);

if (tenGbPerGb < fiveGbPerGb) {
  console.log("The 10GB bundle is cheaper per GB.");
} else if (fiveGbPerGb < tenGbPerGb) {
  console.log("The 5GB bundle is cheaper per GB.");
} else {
  console.log("Both bundles cost the same per GB.");
}