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

    // Optional: Insert sample students
    await students.insertMany([
      { name: 'Alice', marks: 85 },
      { name: 'Bob', marks: 78 },
      { name: 'Charlie', marks: 92 }
    ]);

    console.log('Sample student data inserted.');

    // Define attendance records
    const attendanceRecord = [
      { date: new Date('2025-10-01'), present: true },
      { date: new Date('2025-10-02'), present: false },
      { date: new Date('2025-10-03'), present: true }
    ];

    // Update all students to add attendance field
    const result = await students.updateMany(
      {},
      { $set: { attendance: attendanceRecord } }
    );

    console.log(`\n✅ Attendance field added to ${result.modifiedCount} students.`);
  } catch (err) {
    console.error('Error:', err.message);
  } finally {
    await client.close();
  }
}

run();
