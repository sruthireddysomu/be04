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
      { name: 'Alice', branch: 'CSE' },
      { name: 'Bob', branch: 'ECE' },
      { name: 'Charlie', branch: 'CSE' },
      { name: 'David', branch: 'EEE' },
      { name: 'Eva', branch: 'ECE' },
      { name: 'Frank', branch: 'MECH' },
      { name: 'Grace', branch: 'CSE' },
      { name: 'Helen', branch: 'CIVIL' },
      { name: 'Ian', branch: 'EEE' }
    ]);

    console.log('Sample student data inserted.');

    // Step 1: Aggregate branches with fewer than 5 students
    const result = await students.aggregate([
      {
        $group: {
          _id: "$branch",
          studentCount: { $sum: 1 }
        }
      },
      {
        $match: {
          studentCount: { $lt: 5 }
        }
      },
      {
        $sort: { studentCount: -1 }
      }
    ]).toArray();

    // Step 2: Display results
    console.log('\n📉 Branches with Fewer Than 5 Students:');
    console.table(result.map(r => ({
      Branch: r._id,
      StudentCount: r.studentCount
    })));
  } catch (err) {
    console.error('Error:', err.message);
  } finally {
    await client.close();
  }
}

run();
