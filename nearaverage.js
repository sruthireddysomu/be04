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

    // Step 1: Calculate class average
    const result = await students.aggregate([
      {
        $group: {
          _id: null,
          averageMarks: { $avg: "$marks" }
        }
      }
    ]).toArray();

    const average = result[0].averageMarks;
    const lowerBound = average - 5;
    const upperBound = average + 5;

    console.log(`\n📊 Class Average Marks: ${average.toFixed(2)}`);
    console.log(`🔍 Searching for students with marks between ${lowerBound.toFixed(2)} and ${upperBound.toFixed(2)}...`);

    // Step 2: Find students within ±5 of average
    const nearAverageStudents = await students
      .find({ marks: { $gte: lowerBound, $lte: upperBound } })
      .toArray();

    console.log('\n🎯 Students Within ±5 of Class Average:');
    console.table(nearAverageStudents);
  } catch (err) {
    console.error('Error:', err.message);
  } finally {
    await client.close();
  }
}

run();
