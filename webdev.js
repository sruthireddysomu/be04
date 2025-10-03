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
      { name: 'Alice', skills: ['JavaScript', 'React', 'MongoDB'] },
      { name: 'Bob', skills: ['JavaScript', 'HTML', 'CSS'] },
      { name: 'Charlie', skills: ['React', 'MongoDB', 'Node.js'] },
      { name: 'David', skills: ['JavaScript', 'React', 'MongoDB', 'Express'] },
      { name: 'Eva', skills: ['Python', 'AI', 'Data Science'] }
    ]);

    console.log('Sample student data inserted.');

    // Find students with all required web dev skills
    const recommended = await students.find({
      skills: { $all: ['JavaScript', 'React', 'MongoDB'] }
    }).toArray();

    console.log('\n🌐 Recommended Students for Web Development Project:');
    console.table(recommended.map(s => ({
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
