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
      { name: 'Bob', marks: 38 },
      { name: 'Charlie', marks: 92 },
      { name: 'David', marks: 40 },
      { name: 'Eva', marks: 35 },
      { name: 'Frank', marks: 80 },
      { name: 'Grace', marks: 25 },
      { name: 'Helen', marks: 89 },
      { name: 'Ian', marks: 47 },
      { name: 'Jane', marks: 93 }
    ]);

    console.log('Sample student data inserted.');

    // Count total students
    const totalStudents = await students.countDocuments();

    // Count students who passed (marks ≥ 40)
    const passedStudents = await students.countDocuments({ marks: { $gte: 40 } });

    // Calculate percentage
    const percentage = ((passedStudents / totalStudents) * 100).toFixed(2);

    console.log(`\n✅ Total Students: ${totalStudents}`);
    console.log(`🎓 Passed Students (marks ≥ 40): ${passedStudents}`);
    console.log(`📊 Percentage Passed: ${percentage}%`);
  } catch (err) {
    console.error('Error:', err.message);
  } finally {
    await client.close();
  }
}

run();
