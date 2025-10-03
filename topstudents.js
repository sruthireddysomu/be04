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

    // Step 1: Insert sample student data (optional for testing)
    await students.insertMany([
      { name: 'Alice', branch: 'CSE', marks: 85 },
      { name: 'Bob', branch: 'ECE', marks: 78 },
      { name: 'Charlie', branch: 'MECH', marks: 92 },
      { name: 'David', branch: 'CSE', marks: 88 },
      { name: 'Eva', branch: 'ECE', marks: 95 },
      { name: 'Frank', branch: 'MECH', marks: 80 },
      { name: 'Grace', branch: 'CSE', marks: 91 },
      { name: 'Helen', branch: 'ECE', marks: 89 },
      { name: 'Ian', branch: 'MECH', marks: 87 },
      { name: 'Jane', branch: 'CSE', marks: 93 },
      { name: 'Kevin', branch: 'ECE', marks: 90 },
      { name: 'Liam', branch: 'MECH', marks: 86 }
    ]);

    console.log('Sample student data inserted.');

    // Step 2: Find top 10 students by marks across all branches
    const topStudents = await students
      .find({})
      .sort({ marks: -1 })
      .limit(10)
      .toArray();

    console.log('\n🎓 Top 10 Students by Marks Across All Branches:');
    console.table(topStudents);
  } catch (err) {
    console.error('Error:', err.message);
  } finally {
    await client.close();
  }
}

run();
