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
      { name: 'Alice', city: 'Hyderabad', marks: 92 },
      { name: 'Bob', city: 'Mumbai', marks: 88 },
      { name: 'Charlie', city: 'Hyderabad', marks: 76 },
      { name: 'David', city: 'Hyderabad', marks: 89 },
      { name: 'Eva', city: 'Delhi', marks: 91 }
    ]);

    console.log('Sample student data inserted.');

    // Find students in Hyderabad with marks > 85
    const result = await students.find({
      city: 'Hyderabad',
      marks: { $gt: 85 }
    }).toArray();

    console.log('\n🎓 Students in Hyderabad with Marks > 85:');
    console.table(result.map(s => ({
      Name: s.name,
      City: s.city,
      Marks: s.marks
    })));
  } catch (err) {
    console.error('Error:', err.message);
  } finally {
    await client.close();
  }
}

run();
