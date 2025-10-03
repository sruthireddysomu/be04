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
      { name: 'Alice', branch: 'CSE', marks: 85 },
      { name: 'Bob', branch: 'ECE', marks: 78 },
      { name: 'Charlie', branch: 'MECH', marks: 92 },
      { name: 'David', branch: 'CSE', marks: 88 },
      { name: 'Eva', branch: 'ECE', marks: 95 },
      { name: 'Frank', branch: 'MECH', marks: 80 },
      { name: 'Grace', branch: 'CSE', marks: 91 },
      { name: 'Helen', branch: 'ECE', marks: 89 },
      { name: 'Ian', branch: 'MECH', marks: 87 },
      { name: 'Jane', branch: 'CSE', marks: 93 }
    ]);

    console.log('Sample student data inserted.');

    // Aggregation to find branch-wise toppers
    const toppers = await students.aggregate([
      {
        $sort: { branch: 1, marks: -1 } // Sort by branch and then by marks descending
      },
      {
        $group: {
          _id: "$branch",
          topper: { $first: "$name" },
          marks: { $first: "$marks" }
        }
      },
      {
        $sort: { marks: -1 } // Optional: rank branches by topper's marks
      }
    ]).toArray();

    console.log('\n🏅 Branch-Wise Toppers:');
    console.table(toppers.map((t, i) => ({
      Branch: t._id,
      Topper: t.topper,
      Marks: t.marks
    })));
  } catch (err) {
    console.error('Error:', err.message);
  } finally {
    await client.close();
  }
}

run();
