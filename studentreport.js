const { MongoClient, ObjectId } = require('mongodb');

// MongoDB connection URI and database name
const uri = 'mongodb://localhost:27017';
const dbName = 'school';

async function run() {
  const client = new MongoClient(uri);

  try {
    await client.connect();
    const db = client.db(dbName);
    const students = db.collection('students');
    const attendance = db.collection('attendance');

    // Optional: Insert sample student data
    const insertedStudents = await students.insertMany([
      { name: 'Alice', branch: 'CSE', marks: 92 },
      { name: 'Bob', branch: 'ECE', marks: 78 },
      { name: 'Charlie', branch: 'MECH', marks: 85 }
    ]);

    // Optional: Insert sample attendance data
    const studentIds = Object.values(insertedStudents.insertedIds);
    await attendance.insertMany([
      { studentId: studentIds[0], present: true },
      { studentId: studentIds[0], present: true },
      { studentId: studentIds[0], present: false },
      { studentId: studentIds[1], present: true },
      { studentId: studentIds[1], present: false },
      { studentId: studentIds[2], present: true },
      { studentId: studentIds[2], present: true },
      { studentId: studentIds[2], present: true }
    ]);

    console.log('Sample data inserted.');

    // Step 1: Aggregate report with $lookup and average attendance
    const report = await students.aggregate([
      {
        $lookup: {
          from: 'attendance',
          localField: '_id',
          foreignField: 'studentId',
          as: 'attendanceRecords'
        }
      },
      {
        $addFields: {
          totalClasses: { $size: "$attendanceRecords" },
          presentCount: {
            $size: {
              $filter: {
                input: "$attendanceRecords",
                as: "record",
                cond: { $eq: ["$$record.present", true] }
              }
            }
          },
          averageAttendance: {
            $cond: [
              { $eq: [{ $size: "$attendanceRecords" }, 0] },
              0,
              {
                $multiply: [
                  { $divide: [
                    {
                      $size: {
                        $filter: {
                          input: "$attendanceRecords",
                          as: "record",
                          cond: { $eq: ["$$record.present", true] }
                        }
                      }
                    },
                    { $size: "$attendanceRecords" }
                  ] },
                  100
                ]
              }
            ]
          }
        }
      },
      {
        $project: {
          name: 1,
          branch: 1,
          marks: 1,
          averageAttendance: { $round: ["$averageAttendance", 2] }
        }
      }
    ]).toArray();

    // Step 2: Display report
    console.log('\n📋 Student Report:');
    console.table(report.map(s => ({
      Name: s.name,
      Branch: s.branch,
      Marks: s.marks,
      'Avg Attendance (%)': s.averageAttendance
    })));
  } catch (err) {
    console.error('Error:', err.message);
  } finally {
    await client.close();
  }
}

run();
