const fs = require('fs');
const path = require('path');
require('dotenv').config();
const pool = require('../src/config/db');

async function migrate() {
  try {
    const schema = fs.readFileSync(path.join(__dirname, 'schema.sql'), 'utf8');
    await pool.query(schema);
    console.log('Migration completed successfully');
  } catch (err) {
    console.error('Migration failed', err);
    process.exitCode = 1;
  } finally {
    await pool.end();
  }
}

migrate();
