const fs = require('fs');
const path = require('path');
const pool = require('../db');

async function runSqlFile(filePath) {
  const sql = fs.readFileSync(filePath, 'utf8');
  const statements = sql.split(/;\s*$/m).map(s => s.trim()).filter(Boolean);
  for (const stmt of statements) {
    await pool.query(stmt);
  }
}

async function main() {
  try {
    const schemaPath = path.join(__dirname, '../migrations/schema.sql');
    const seedPath = path.join(__dirname, 'seed.sql');
    await runSqlFile(schemaPath);
    await runSqlFile(seedPath);
    console.log('DB schema created and seed applied.');
    process.exit(0);
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
}

main();
