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

    // Step 1: Aggregate attendance percentage and rank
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
            $cond: [
              { $eq: ["$totalClasses", 0] },
              0,
              { $multiply: [{ $divide: ["$presentCount", "$totalClasses"] }, 100] }
            ]
          }
        }
      },
      {
        $sort: { attendancePercentage: -1 }
      }
    ]).toArray();

    console.log('\n📊 Students Ranked by Attendance Percentage:');
    console.table(result.map((s, i) => ({
      Rank: i + 1,
      Name: s.name,
      Presents: s.presentCount,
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
