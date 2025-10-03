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
      { name: 'Frank', city: 'Hyderabad' },
      { name: 'Grace', city: 'Chennai' },
      { name: 'Helen', city: 'Hyderabad' }
    ]);

    console.log('Sample student data inserted.');

    // Step 1: Aggregate student count by city
    const result = await students.aggregate([
      {
        $group: {
          _id: "$city",
          studentCount: { $sum: 1 }
        }
      },
      {
        $sort: { studentCount: -1 }
      },
      {
        $limit: 1
      }
    ]).toArray();

    // Step 2: Display result
    if (result.length > 0) {
      console.log(`\n🏙️ City with the Highest Number of Students:`);
      console.table([{
        City: result[0]._id,
        StudentCount: result[0].studentCount
      }]);
    } else {
      console.log('\nNo student data found.');
    }
  } catch (err) {
    console.error('Error:', err.message);
  } finally {
    await client.close();
  }
}

run();
