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
      { name: 'David', skills: ['HTML', 'CSS'] }
    ]);

    console.log('Sample student data inserted.');

    // Find students with at least 3 programming skills
    const result = await students.find({
      skills: { $exists: true },
      $expr: { $gte: [{ $size: "$skills" }, 3] }
    }).toArray();

    console.log('\n💻 Students with at least 3 programming skills:');
    console.table(result.map(s => ({
      Name: s.name,
      Skills: s.skills.join(', ')
    })));
  } catch (err) {
    console.error('Error:', err.message);
  } finally {
    await client.close();
  }
}

run();
