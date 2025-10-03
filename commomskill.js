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
      { name: 'Alice', skills: ['AI', 'Python', 'MongoDB'] },
      { name: 'Bob', skills: ['Python', 'JavaScript'] },
      { name: 'Charlie', skills: ['AI', 'Python'] },
      { name: 'David', skills: ['AI', 'C++'] },
      { name: 'Eva', skills: ['Python', 'AI'] }
    ]);

    console.log('Sample student data inserted.');

    // Step 1: Aggregate skill frequencies
    const result = await students.aggregate([
      { $unwind: "$skills" },
      { $group: { _id: "$skills", count: { $sum: 1 } } },
      { $sort: { count: -1 } },
      { $limit: 1 }
    ]).toArray();

    // Step 2: Display most common skill
    if (result.length > 0) {
      console.log(`\n🏆 Most Common Skill: ${result[0]._id} (${result[0].count} students)`);
    } else {
      console.log('\nNo skills found in student records.');
    }
  } catch (err) {
    console.error('Error:', err.message);
  } finally {
    await client.close();
  }
}

run();
