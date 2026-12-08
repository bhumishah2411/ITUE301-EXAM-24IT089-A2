require('dotenv').config();
const mongoose = require('mongoose');
const connectDB = require('./config/db');
const Hub = require('./models/Hub');

const seedHubs = [
  { name: 'Ahmedabad Central Hub', city: 'Ahmedabad', pincode: '380001', isOperational: true },
  { name: 'Vadodara Express Hub', city: 'Vadodara', pincode: '390001', isOperational: true },
  { name: 'Surat South Hub', city: 'Surat', pincode: '395003', isOperational: true },
  { name: 'Rajkot Maintenance Hub', city: 'Rajkot', pincode: '360001', isOperational: false },
];

async function runSeed() {
  try {
    await connectDB();
    await Hub.deleteMany({});
    const inserted = await Hub.insertMany(seedHubs);
    console.log(`Seeded ${inserted.length} hubs.`);
  } catch (err) {
    console.error('Seed failed:', err.message);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
}

runSeed();
