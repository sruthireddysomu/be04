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

    // Optional: Insert sample data for testing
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

    // Aggregation: Average marks per branch, ranked
    const rankedBranches = await students.aggregate([
      {
        $group: {
          _id: "$branch",
          averageMarks: { $avg: "$marks" }
        }
      },
      {
        $sort: { averageMarks: -1 }
      }
    ]).toArray();

    console.log('\n🏆 Branch Ranking by Average Marks:');
    console.table(rankedBranches.map((b, i) => ({
      Rank: i + 1,
      Branch: b._id,
      AverageMarks: b.averageMarks.toFixed(2)
    })));
  } catch (err) {
    console.error('Error:', err.message);
  } finally {
    await client.close();
  }
}

run();
