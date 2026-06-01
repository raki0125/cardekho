const { MongoClient } = require('mongodb');
const fs = require('fs');
const path = require('path');

// Manually parse .env to get DB_URL
let dbUrl = '';
try {
  const envContent = fs.readFileSync(path.join(__dirname, '../.env'), 'utf8');
  const lines = envContent.split('\n');
  for (const line of lines) {
    if (line.trim().startsWith('DB_URL=')) {
      dbUrl = line.split('DB_URL=')[1].trim();
    }
  }
} catch (err) {
  console.error('Could not read .env file:', err);
  process.exit(1);
}

if (!dbUrl) {
  console.error('DB_URL not found in .env file!');
  process.exit(1);
}

const seedData = require('../lib/seedData.json');

async function run() {
  console.log('Connecting to MongoDB database...');
  const client = new MongoClient(dbUrl);
  try {
    await client.connect();
    console.log('Connected successfully!');
    
    const db = client.db('cardekho');
    const carsCollection = db.collection('cars');
    
    // Clear collection
    console.log('Clearing existing cars catalog...');
    const deleteResult = await carsCollection.deleteMany({});
    console.log(`Cleared ${deleteResult.deletedCount} documents.`);
    
    // Insert new seed
    console.log('Inserting 26-car catalog...');
    const insertResult = await carsCollection.insertMany(seedData);
    console.log(`Success! Seeded ${insertResult.insertedCount} cars into the database!`);
  } catch (err) {
    console.error('\n❌ Error during database seeding:', err.message);
    console.error('\n💡 Troubleshooting Tips:');
    console.error('1. Check MongoDB Atlas IP Access List:');
    console.error('   The SSL "internal error" alert 80 indicates that your current IP address is not allowed to connect to this cluster.');
    console.error('   Go to cloud.mongodb.com -> Security -> Network Access and add "Allow Access from Anywhere" (0.0.0.0/0) or add your current IP address.');
    console.error('2. Double check your credentials (username/password) in the DB_URL inside the .env file.');
  } finally {
    await client.close();
  }
}

run();
