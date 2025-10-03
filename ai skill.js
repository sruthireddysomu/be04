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
      { name: 'David', skills: ['AI', 'C++'] }
    ]);

    console.log('Sample student data inserted.');

    // Find students with both "AI" and "Python" in skills
    const result = await students.find({
      skills: { $all: ['AI', 'Python'] }
    }).toArray();

    console.log('\n🤖 Students with both "AI" and "Python" skills:');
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
