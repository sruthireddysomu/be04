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
      { name: 'Alice', branch: 'CSE', skills: ['Python', 'AI', 'ML'] },
      { name: 'Bob', branch: 'ECE', skills: ['C', 'VHDL', 'Python'] },
      { name: 'Charlie', branch: 'CSE', skills: ['Python', 'Java', 'AI'] },
      { name: 'David', branch: 'EEE', skills: ['Matlab', 'C'] },
      { name: 'Eva', branch: 'ECE', skills: ['Python', 'Embedded C'] },
      { name: 'Frank', branch: 'CSE', skills: ['AI', 'Python', 'Data Science'] }
    ]);

    console.log('Sample student data inserted.');

    // Step 1: Aggregate most common skill per branch
    const result = await students.aggregate([
      { $unwind: "$skills" },
      {
        $group: {
          _id: { branch: "$branch", skill: "$skills" },
          count: { $sum: 1 }
        }
      },
      {
        $sort: {
          "_id.branch": 1,
          count: -1
        }
      },
      {
        $group: {
          _id: "$_id.branch",
          mostCommonSkill: { $first: "$_id.skill" },
          frequency: { $first: "$count" }
        }
      },
      {
        $sort: { _id: 1 }
      }
    ]).toArray();

    // Step 2: Display results
    console.log('\n📚 Most Common Skill per Branch:');
    console.table(result.map(r => ({
      Branch: r._id,
      Skill: r.mostCommonSkill,
      Count: r.frequency
    })));
  } catch (err) {
    console.error('Error:', err.message);
  } finally {
    await client.close();
  }
}

run();
