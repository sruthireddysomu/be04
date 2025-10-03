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
      { name: 'Alice', city: 'Hyderabad' },
      { name: 'Bob', city: 'Mumbai' },
      { name: 'Charlie', city: 'Hyderabad' },
      { name: 'David', city: 'Delhi' },
      { name: 'Eva', city: 'Mumbai' },
      { name: 'Frank', city: 'Chennai' },
      { name: 'Grace', city: 'Hyderabad' }
    ]);

    console.log('Sample student data inserted.');

    // Step 1: Aggregate distribution by city
    const distribution = await students.aggregate([
      {
        $group: {
          _id: "$city",
          count: { $sum: 1 }
        }
      },
      {
        $sort: { count: -1 }
      }
    ]).toArray();

    // Step 2: Display results
    console.log('\n🌍 Distribution of Students by City:');
    console.table(distribution.map(d => ({
      City: d._id,
      StudentCount: d.count
    })));
  } catch (err) {
    console.error('Error:', err.message);
  } finally {
    await client.close();
  }
}

run();
