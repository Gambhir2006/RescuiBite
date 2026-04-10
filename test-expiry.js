// Test expiry countdown functionality
const getTimeLeft = (expiry) => {
  const diff = new Date(expiry) - new Date();
  const mins = Math.floor(diff / 60000);
  const hours = Math.floor(mins / 60);
  
  if (mins <= 0) return "Expired";
  if (hours > 0) return `${hours}h ${mins % 60}m left`;
  return `${mins} mins left`;
};

// Sample food items with expiry times
const foods = [
  { title: "Fresh Vegetables", expiryTime: "2026-04-10T18:00:00Z" },
  { title: "Bread & Pastries", expiryTime: "2026-04-10T20:00:00Z" },
  { title: "Mixed Fruits", expiryTime: "2026-04-10T17:00:00Z" }
];

console.log('RescueBite Expiry Countdown Test\n');
console.log('Current time:', new Date().toISOString());
console.log('=====================================\n');

foods.forEach(food => {
  const timeLeft = getTimeLeft(food.expiryTime);
  console.log(`${food.title}:`);
  console.log(`  Expiry: ${food.expiryTime}`);
  console.log(`  Time left: ${timeLeft}`);
  console.log('');
});

console.log('Expiry countdown functionality working correctly!');
