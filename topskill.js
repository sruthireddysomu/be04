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
      { name: 'Alice', marks: 92, skills: ['Python', 'AI', 'ML', 'SQL'] },
      { name: 'Bob', marks: 88, skills: ['JavaScript', 'React'] },
      { name: 'Charlie', marks: 95, skills: ['Python', 'AI', 'ML', 'Data Science', 'SQL'] },
      { name: 'David', marks: 91, skills: ['C++', 'Java', 'Python'] },
      { name: 'Eva', marks: 89, skills: ['Python', 'AI', 'ML', 'SQL'] }
    ]);

    console.log('Sample student data inserted.');

    // Find students with marks > 90 and skills.length > 3
    const result = await students.find({
      marks: { $gt: 90 },
      $expr: { $gt: [{ $size: "$skills" }, 3] }
    }).toArray();

    console.log('\n🎯 Students with High Marks and Many Skills:');
    console.table(result.map(s => ({
      Name: s.name,
      Marks: s.marks,
      SkillCount: s.skills.length,
      Skills: s.skills.join(', ')
    })));
  } catch (err) {
    console.error('Error:', err.message);
  } finally {
    await client.close();
  }
}

run();
