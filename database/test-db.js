require('dotenv').config({ path: '.env' });
const { Client } = require('pg');

const client = new Client({
  connectionString: process.env.POSTGRESQL_URL,
});

async function testConnection() {
  console.log(`Connecting to: ${process.env.POSTGRESQL_URL}`);
  try {
    await client.connect();
    console.log('✅ Successfully connected to PostgreSQL!');
    
    // Querying the north.schools table
    console.log('\nQuerying north.schools table...');
    const res = await client.query('SELECT * FROM north.schools LIMIT 5');
    
    if (res.rows.length === 0) {
      console.log('Table is empty.');
    } else {
      console.table(res.rows);
    }
  } catch (err) {
    console.error('❌ Connection error:', err.message);
  } finally {
    await client.end();
  }
}

testConnection();
