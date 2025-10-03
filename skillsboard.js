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
      { name: 'Alice', skills: ['Python', 'JavaScript', 'C++'] },
      { name: 'Bob', skills: ['Python'] },
      { name: 'Charlie', skills: ['Java', 'C#', 'Go', 'Rust'] },
      { name: 'David', skills: ['HTML', 'CSS'] },
      { name: 'Eva', skills: ['Python', 'AI', 'ML', 'Data Science', 'SQL'] }
    ]);

    console.log('Sample student data inserted.');

    // Step 1: Aggregate skill count and sort
    const leaderboard = await students.aggregate([
      {
        $project: {
          name: 1,
          skillCount: { $size: "$skills" },
          skills: 1
        }
      },
      {
        $sort: { skillCount: -1 }
      }
    ]).toArray();

    // Step 2: Display leaderboard
    console.log('\n🏆 Leaderboard: Students by Number of Skills');
    console.table(leaderboard.map((s, i) => ({
      Rank: i + 1,
      Name: s.name,
      Skills: s.skills.join(', '),
      SkillCount: s.skillCount
    })));
  } catch (err) {
    console.error('Error:', err.message);
  } finally {
    await client.close();
  }
}

run();
