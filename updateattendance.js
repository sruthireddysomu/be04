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

    // Create today's attendance entry
    const today = new Date();
    const attendanceEntry = {
      date: today,
      present: true
    };

    // Update all students by pushing today's attendance
    const result = await students.updateMany(
      {},
      { $push: { attendance: attendanceEntry } }
    );

    console.log(`✅ Attendance updated for ${result.modifiedCount} students on ${today.toDateString()}`);
  } catch (err) {
    console.error('Error updating attendance:', err.message);
  } finally {
    await client.close();
  }
}

run();
