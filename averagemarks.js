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
      { name: 'Alice', city: 'Hyderabad', marks: 85 },
      { name: 'Bob', city: 'Delhi', marks: 78 },
      { name: 'Charlie', city: 'Mumbai', marks: 92 },
      { name: 'David', city: 'Hyderabad', marks: 88 },
      { name: 'Eva', city: 'Delhi', marks: 95 },
      { name: 'Frank', city: 'Mumbai', marks: 80 },
      { name: 'Grace', city: 'Hyderabad', marks: 91 },
      { name: 'Helen', city: 'Delhi', marks: 89 },
      { name: 'Ian', city: 'Mumbai', marks: 87 },
      { name: 'Jane', city: 'Hyderabad', marks: 93 }
    ]);

    console.log('Sample student data inserted.');

    // Aggregation: City-wise average marks
    const cityAverages = await students.aggregate([
      {
        $group: {
          _id: "$city",
          averageMarks: { $avg: "$marks" },
          studentCount: { $sum: 1 }
        }
      },
      {
        $sort: { averageMarks: -1 }
      }
    ]).toArray();

    console.log('\n📊 City-Wise Average Marks of Students:');
    console.table(cityAverages.map(city => ({
      City: city._id,
      AverageMarks: city.averageMarks.toFixed(2),
      StudentCount: city.studentCount
    })));
  } catch (err) {
    console.error('Error:', err.message);
  } finally {
    await client.close();
  }
}

run();
