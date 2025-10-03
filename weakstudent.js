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
      { name: 'Alice', marks: 35, skills: ['Python'] },
      { name: 'Bob', marks: 38, skills: [] },
      { name: 'Charlie', marks: 42, skills: ['Java', 'C++'] },
      { name: 'David', marks: 28, skills: ['HTML'] },
      { name: 'Eva', marks: 91, skills: ['Python', 'AI', 'ML'] }
    ]);

    console.log('Sample student data inserted.');

    // Find students with marks < 40 and skills.length < 2
    const result = await students.find({
      marks: { $lt: 40 },
      $expr: { $lt: [{ $size: "$skills" }, 2] }
    }).toArray();

    console.log('\n⚠️ Weak Students (Marks < 40 and < 2 Skills):');
    console.table(result.map(s => ({
      Name: s.name,
      Marks: s.marks,
      SkillCount: s.skills.length,
      Skills: s.skills.join(', ') || 'None'
    })));
  } catch (err) {
    console.error('Error:', err.message);
  } finally {
    await client.close();
  }
}

run();
