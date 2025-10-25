const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const dbPath = path.join(__dirname, '../data/database.sqlite');

const db = new sqlite3.Database(dbPath, (err) => {
  if (err) {
    console.error('Database connection error:', err);
    process.exit(1);
  }
  console.log('Connected to database');
});

const demoGroups = [
  {
    name: 'React Study Group',
    description: 'Learn React hooks, state management, and best practices together',
    course: 'Computer Science',
    meetingSchedule: JSON.stringify({ day: 'Wednesday', time: '6:00 PM', location: 'Library Room 203' }),
    topics: JSON.stringify(['React Hooks', 'State Management', 'Component Design', 'Testing']),
    members: [
      { name: 'Sarah Johnson', email: 'sarah@example.com', role: 'admin' },
      { name: 'Mike Chen', email: 'mike@example.com', role: 'member' },
      { name: 'Emma Davis', email: 'emma@example.com', role: 'member' }
    ]
  },
  {
    name: 'Calculus Study Group',
    description: 'Weekly sessions to work through calculus problems and concepts',
    course: 'Mathematics',
    meetingSchedule: JSON.stringify({ day: 'Tuesday', time: '4:00 PM', location: 'Math Lab 101' }),
    topics: JSON.stringify(['Derivatives', 'Integrals', 'Limits', 'Series']),
    members: [
      { name: 'Alex Kim', email: 'alex@example.com', role: 'admin' },
      { name: 'Jordan Lee', email: 'jordan@example.com', role: 'member' },
      { name: 'Taylor Swift', email: 'taylor@example.com', role: 'member' },
      { name: 'Chris Brown', email: 'chris@example.com', role: 'member' }
    ]
  },
  {
    name: 'Physics Problem Solving',
    description: 'Collaborative problem-solving sessions for physics coursework',
    course: 'Physics',
    meetingSchedule: JSON.stringify({ day: 'Thursday', time: '5:30 PM', location: 'Science Building 305' }),
    topics: JSON.stringify(['Mechanics', 'Thermodynamics', 'Electromagnetism']),
    members: [
      { name: 'Nina Patel', email: 'nina@example.com', role: 'admin' },
      { name: 'David Wong', email: 'david@example.com', role: 'member' }
    ]
  },
  {
    name: 'Data Structures & Algorithms',
    description: 'Prepare for technical interviews and master algorithms',
    course: 'Computer Science',
    meetingSchedule: JSON.stringify({ day: 'Saturday', time: '2:00 PM', location: 'Online (Zoom)' }),
    topics: JSON.stringify(['Arrays', 'Trees', 'Graphs', 'Dynamic Programming', 'Sorting']),
    members: [
      { name: 'Raj Kumar', email: 'raj@example.com', role: 'admin' },
      { name: 'Lisa Zhang', email: 'lisa@example.com', role: 'member' },
      { name: 'Tom Anderson', email: 'tom@example.com', role: 'member' },
      { name: 'Maria Garcia', email: 'maria@example.com', role: 'member' }
    ]
  }
];

const seedData = () => {
  db.serialize(() => {
    // Clear existing data
    db.run('DELETE FROM study_group_members', (err) => {
      if (err) console.error('Error clearing members:', err);
    });
    
    db.run('DELETE FROM study_groups', (err) => {
      if (err) console.error('Error clearing groups:', err);
    });

    // Insert study groups
    const insertGroup = db.prepare(`
      INSERT INTO study_groups (name, description, course, meeting_schedule, topics, active)
      VALUES (?, ?, ?, ?, ?, 1)
    `);

    const insertMember = db.prepare(`
      INSERT INTO study_group_members (group_id, name, email, role)
      VALUES (?, ?, ?, ?)
    `);

    demoGroups.forEach((group, index) => {
      insertGroup.run(
        group.name,
        group.description,
        group.course,
        group.meetingSchedule,
        group.topics,
        function(err) {
          if (err) {
            console.error(`Error inserting group ${group.name}:`, err);
          } else {
            const groupId = this.lastID;
            console.log(`Inserted group: ${group.name} (ID: ${groupId})`);
            
            // Insert members
            group.members.forEach(member => {
              insertMember.run(groupId, member.name, member.email, member.role, (err) => {
                if (err) {
                  console.error(`Error inserting member ${member.name}:`, err);
                }
              });
            });
          }
        }
      );
    });

    insertGroup.finalize();
    insertMember.finalize();
  });

  setTimeout(() => {
    db.close((err) => {
      if (err) {
        console.error('Error closing database:', err);
      } else {
        console.log('Study groups seeded successfully');
      }
    });
  }, 1000);
};

seedData();