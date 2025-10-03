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

    // Step 1: Count total students
    const totalStudents = await students.countDocuments();
    const topCount = Math.ceil(totalStudents * 0.2); // Top 20%

    // Step 2: Find top 20% students by marks
    const topStudents = await students
      .find({})
      .sort({ marks: -1 })
      .limit(topCount)
      .toArray();

    console.log(`\n🎯 Top 20% Students by Marks (out of ${totalStudents}):`);
    console.table(topStudents);
  } catch (err) {
    console.error('Error:', err.message);
  } finally {
    await client.close();
  }
}

run();
