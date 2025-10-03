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

    // Optional: Insert sample data with attendance array
    await students.insertMany([
      {
        name: 'Alice',
        attendance: [
          { date: '2025-10-01', present: true },
          { date: '2025-10-02', present: false },
          { date: '2025-10-03', present: true }
        ]
      },
      {
        name: 'Bob',
        attendance: [
          { date: '2025-10-01', present: true },
          { date: '2025-10-02', present: true },
          { date: '2025-10-03', present: true }
        ]
      },
      {
        name: 'Charlie',
        attendance: [
          { date: '2025-10-01', present: false },
          { date: '2025-10-02', present: false },
          { date: '2025-10-03', present: false }
        ]
      }
    ]);

    console.log('Sample student data inserted.');

    // Step 1: Aggregate present count per student
    const result = await students.aggregate([
      {
        $project: {
          name: 1,
          presentCount: {
            $size: {
              $filter: {
                input: "$attendance",
                as: "day",
                cond: { $eq: ["$$day.present", true] }
              }
            }
          }
        }
      }
    ]).toArray();

    console.log('\n📅 Total Number of Presents per Student:');
    console.table(result.map(s => ({
      Name: s.name,
      Presents: s.presentCount
    })));
  } catch (err) {
    console.error('Error:', err.message);
  } finally {
    await client.close();
  }
}

run();
