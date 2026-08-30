// Populates the "students" and "courses" collections with sample data
// resembling the reference LMS report. Run with: npm run seed
const { MongoClient, ObjectId } = require('mongodb');

const uri = process.env.MONGODB_URI;
const dbName = process.env.MONGODB_DB || 'lms';

if (!uri) {
  console.error('Missing MONGODB_URI. Make sure .env.local is set up, then run: npm run seed');
  process.exit(1);
}

async function main() {
  const client = new MongoClient(uri);
  await client.connect();
  const db = client.db(dbName);

  await db.collection('courses').deleteMany({});
  await db.collection('students').deleteMany({});

  const courseDefs = [
    { title: 'Ultimate Photoshop Training: From Beginner', instructor: 'Ahmed Khan', status: 'Active', progress: 0 },
    { title: 'Project Management with Trello', instructor: 'Usman Tariq', status: 'Active', progress: 0 },
    { title: 'Wordpress for Beginners - Master Wordpress', instructor: 'Ahmed Khan', status: 'Active', progress: 45 },
    { title: 'Secret to Master Perfect Diet & Meal Plan', instructor: 'Fatima Noor', status: 'Active', progress: 67 },
    { title: 'Python for Everyone', instructor: 'Ahmed Khan', status: 'Active', progress: 70 },
    { title: 'SQL Fundamentals', instructor: 'Usman Tariq', status: 'Active', progress: 50 },
  ];

  const courseResult = await db.collection('courses').insertMany(
    courseDefs.map((c) => ({ ...c, createdAt: new Date().toISOString() }))
  );
  const courseIds = Object.values(courseResult.insertedIds).map((id) => id.toString());
  const byTitle = (title) => {
    const idx = courseDefs.findIndex((c) => c.title === title);
    return courseIds[idx];
  };

  const students = [
    {
      name: 'Simon L.',
      email: 'simon@nyinstitute.com',
      username: 'simon',
      gender: 'Male',
      age: 24,
      status: 'Active',
      registeredAt: '2022-11-10T08:46:00Z',
      questionsAsked: 0,
      enrollments: [
        {
          _id: new ObjectId(),
          courseId: byTitle('Ultimate Photoshop Training: From Beginner'),
          courseTitle: 'Ultimate Photoshop Training: From Beginner',
          enrollDate: '2022-11-14T09:42:00Z',
          lessonsCompleted: 0,
          lessonsTotal: 0,
          quizzesCompleted: 0,
          quizzesTotal: 0,
          assignmentsCompleted: 0,
          assignmentsTotal: 0,
        },
        {
          _id: new ObjectId(),
          courseId: byTitle('Project Management with Trello'),
          courseTitle: 'Project Management with Trello',
          enrollDate: '2022-11-14T08:08:00Z',
          lessonsCompleted: 0,
          lessonsTotal: 0,
          quizzesCompleted: 0,
          quizzesTotal: 0,
          assignmentsCompleted: 0,
          assignmentsTotal: 0,
        },
        {
          _id: new ObjectId(),
          courseId: byTitle('Wordpress for Beginners - Master Wordpress'),
          courseTitle: 'Wordpress for Beginners - Master Wordpress',
          enrollDate: '2022-11-14T08:02:00Z',
          lessonsCompleted: 0,
          lessonsTotal: 0,
          quizzesCompleted: 0,
          quizzesTotal: 0,
          assignmentsCompleted: 0,
          assignmentsTotal: 0,
        },
        {
          _id: new ObjectId(),
          courseId: byTitle('Secret to Master Perfect Diet & Meal Plan'),
          courseTitle: 'Secret to Master Perfect Diet & Meal Plan',
          enrollDate: '2022-11-10T08:46:00Z',
          lessonsCompleted: 3,
          lessonsTotal: 5,
          quizzesCompleted: 1,
          quizzesTotal: 1,
          assignmentsCompleted: 0,
          assignmentsTotal: 0,
        },
      ],
      reviews: [
        {
          _id: new ObjectId(),
          date: '2022-11-14T08:06:00Z',
          courseTitle: 'Wordpress for Beginners - Master Wordpress',
          rating: 3,
          feedback:
            "Hmm, honestly I'm very on the fence about this one. I wish this was better structured because I loved the teaching style but not the content and I bet there are loads more free courses out there that are less confusing.",
        },
        {
          _id: new ObjectId(),
          date: '2022-11-14T08:01:00Z',
          courseTitle: 'Secret to Master Perfect Diet & Meal Plan',
          rating: 5,
          feedback:
            "I only just started this course and it's honestly so brilliant and interesting. I really thought this would be another run of the mill course but I was so wrong. I'm really learning a lot and enjoying it too.",
        },
      ],
    },
    {
      name: 'Ali Raza',
      email: 'ali@nyinstitute.com',
      username: 'ali',
      gender: 'Male',
      age: 20,
      status: 'Active',
      registeredAt: '2022-10-02T10:00:00Z',
      questionsAsked: 1,
      enrollments: [
        {
          _id: new ObjectId(),
          courseId: byTitle('Python for Everyone'),
          courseTitle: 'Python for Everyone',
          enrollDate: '2022-10-03T09:00:00Z',
          lessonsCompleted: 7,
          lessonsTotal: 10,
          quizzesCompleted: 2,
          quizzesTotal: 3,
          assignmentsCompleted: 1,
          assignmentsTotal: 2,
        },
      ],
      reviews: [],
    },
    {
      name: 'Sara Ahmed',
      email: 'sara@nyinstitute.com',
      username: 'sara',
      gender: 'Female',
      age: 21,
      status: 'Active',
      registeredAt: '2022-09-18T14:20:00Z',
      questionsAsked: 0,
      enrollments: [
        {
          _id: new ObjectId(),
          courseId: byTitle('SQL Fundamentals'),
          courseTitle: 'SQL Fundamentals',
          enrollDate: '2022-09-19T09:00:00Z',
          lessonsCompleted: 5,
          lessonsTotal: 5,
          quizzesCompleted: 2,
          quizzesTotal: 2,
          assignmentsCompleted: 1,
          assignmentsTotal: 1,
        },
      ],
      reviews: [
        {
          _id: new ObjectId(),
          date: '2022-09-25T11:00:00Z',
          courseTitle: 'SQL Fundamentals',
          rating: 4,
          feedback: 'Clear and well paced. Would have liked a couple more practice exercises.',
        },
      ],
    },
    {
      name: 'Bilal Hussain',
      email: 'bilal@nyinstitute.com',
      username: 'bilal',
      gender: 'Male',
      age: 27,
      status: 'Inactive',
      registeredAt: '2022-06-05T09:00:00Z',
      questionsAsked: 0,
      enrollments: [],
      reviews: [],
    },
  ];

  await db.collection('students').insertMany(students);

  console.log(`Seeded ${courseDefs.length} courses and ${students.length} students into "${dbName}".`);
  await client.close();
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
