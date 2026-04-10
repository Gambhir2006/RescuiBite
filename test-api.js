const http = require('http');

// Sample food data
const sampleFoods = [
  {
    title: "Fresh Vegetables",
    type: "vegetables",
    quantity: 10,
    expiryTime: new Date(Date.now() + 2 * 60 * 60 * 1000).toISOString(), // 2 hours from now
    location: "Downtown Market",
    price: 5,
    provider: "Green Grocer"
  },
  {
    title: "Bread & Pastries",
    type: "bakery",
    quantity: 15,
    expiryTime: new Date(Date.now() + 4 * 60 * 60 * 1000).toISOString(), // 4 hours from now
    location: "City Bakery",
    price: 0,
    provider: "City Bakery"
  },
  {
    title: "Mixed Fruits",
    type: "fruits",
    quantity: 8,
    expiryTime: new Date(Date.now() + 1 * 60 * 60 * 1000).toISOString(), // 1 hour from now
    location: "Fresh Market",
    price: 3,
    provider: "Fresh Market"
  }
];

// Function to add food items
function addFoodItem(foodData) {
  return new Promise((resolve, reject) => {
    const postData = JSON.stringify(foodData);
    
    const options = {
      hostname: 'localhost',
      port: 5000,
      path: '/api/food',
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Content-Length': Buffer.byteLength(postData)
      }
    };

    const req = http.request(options, (res) => {
      let data = '';
      res.on('data', (chunk) => {
        data += chunk;
      });
      res.on('end', () => {
        console.log(`Added: ${foodData.title} - Status: ${res.statusCode}`);
        resolve(JSON.parse(data));
      });
    });

    req.on('error', (err) => {
      console.error('Error:', err.message);
      reject(err);
    });

    req.write(postData);
    req.end();
  });
}

// Add all sample foods
async function addSampleData() {
  console.log('Adding sample food data to RescueBite...\n');
  
  for (const food of sampleFoods) {
    try {
      await addFoodItem(food);
    } catch (err) {
      console.error(`Failed to add ${food.title}:`, err.message);
    }
  }
  
  console.log('\nSample data added successfully!');
  console.log('You can now test the GET endpoint at http://localhost:5000/api/food');
}

addSampleData().catch(console.error);
