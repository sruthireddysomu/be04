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
          { date: '2025-10-02', present: true },
          { date: '2025-10-03', present: false },
          { date: '2025-10-04', present: true }
        ]
      },
      {
        name: 'Bob',
        attendance: [
          { date: '2025-10-01', present: false },
          { date: '2025-10-02', present: false },
          { date: '2025-10-03', present: false },
          { date: '2025-10-04', present: true }
        ]
      },
      {
        name: 'Charlie',
        attendance: [
          { date: '2025-10-01', present: true },
          { date: '2025-10-02', present: true },
          { date: '2025-10-03', present: true },
          { date: '2025-10-04', present: true }
        ]
      }
    ]);

    console.log('Sample student data inserted.');

    // Step 1: Aggregate students with >75% attendance
    const result = await students.aggregate([
      {
        $project: {
          name: 1,
          totalClasses: { $size: "$attendance" },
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
      },
      {
        $addFields: {
          attendancePercentage: {
            $multiply: [
              { $divide: ["$presentCount", "$totalClasses"] },
              100
            ]
          }
        }
      },
      {
        $match: {
          attendancePercentage: { $gt: 75 }
        }
      }
    ]).toArray();

    console.log('\n🎯 Students with >75% Attendance:');
    console.table(result.map(s => ({
      Name: s.name,
      Present: s.presentCount,
      Total: s.totalClasses,
      Percentage: s.attendancePercentage.toFixed(2) + '%'
    })));
  } catch (err) {
    console.error('Error:', err.message);
  } finally {
    await client.close();
  }
}

run();
