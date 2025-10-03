const { MongoClient } = require('mongodb');

// MongoDB connection URI and database name
const uri = 'mongodb://localhost:27017';
const dbName = 'school';

async function run() {
  const client = new MongoClient(uri);

  try {
    await client.connect();
    const db = client.db(dbName);
    const students = db.collection('students');

    // Optional: Insert sample data
    await students.insertMany([
      { name: 'Alice', marks: 85 },
      { name: 'Bob', marks: 78 },
      { name: 'Charlie', marks: 92 },
      { name: 'David', marks: 88 },
      { name: 'Eva', marks: 95 },
      { name: 'Frank', marks: 80 },
      { name: 'Grace', marks: 91 },
      { name: 'Helen', marks: 89 },
      { name: 'Ian', marks: 87 },
      { name: 'Jane', marks: 93 }
    ]);

    console.log('Sample student data inserted.');

    // Count students with marks > 90
    const count = await students.countDocuments({ marks: { $gt: 90 } });

    console.log(`\n📈 Number of students who scored more than 90: ${count}`);
  } catch (err) {
    console.error('Error:', err.message);
  } finally {
    await client.close();
  }
}

run();
