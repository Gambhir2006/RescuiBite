const http = require('http');
const fs = require('fs');

// Read sample data
const sampleFoods = JSON.parse(fs.readFileSync('test-data.json', 'utf8'));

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
}

addSampleData().catch(console.error);
