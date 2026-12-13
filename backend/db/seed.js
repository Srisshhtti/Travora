const fs = require('fs');
const path = require('path');
require('dotenv').config();
const pool = require('../src/config/db');

async function seed() {
  try {
    const seedSql = fs.readFileSync(path.join(__dirname, 'seed.sql'), 'utf8');
    await pool.query(seedSql);
    console.log('Seeding completed successfully');
  } catch (err) {
    console.error('Seeding failed', err);
    process.exitCode = 1;
  } finally {
    await pool.end();
  }
}

seed();
