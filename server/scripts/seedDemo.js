const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const DB_PATH = path.join(__dirname, '../database.sqlite');

const demoTasks = [
  {
    title: 'React Task Manager - Build Interactive UI',
    description: 'Create a task management app with React. Must include: drag-and-drop, filtering, search, and local storage persistence. Use modern React hooks and component patterns.',
    course: 'CS 290 - Web Development',
    priority: 'high',
    dueDate: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toISOString(),
    estimatedTime: 12,
    completed: 0,
    tags: JSON.stringify(['react', 'javascript', 'frontend', 'ui/ux'])
  },
  {
    title: 'Database Design - E-Commerce Schema',
    description: 'Design normalized database schema for e-commerce platform. Include: users, products, orders, payments, reviews. Must reach 3NF and include ER diagram with cardinality.',
    course: 'CS 340 - Database Systems',
    priority: 'high',
    dueDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
    estimatedTime: 10,
    completed: 0,
    tags: JSON.stringify(['database', 'sql', 'schema-design', 'normalization'])
  },
  {
    title: 'Machine Learning - Sentiment Analysis',
    description: 'Build sentiment classifier for product reviews using NLP. Use Python, scikit-learn, and NLTK. Achieve minimum 85% accuracy. Submit Jupyter notebook with analysis.',
    course: 'CS 475 - Machine Learning',
    priority: 'high',
    dueDate: new Date(Date.now() + 10 * 24 * 60 * 60 * 1000).toISOString(),
    estimatedTime: 20,
    completed: 0,
    tags: JSON.stringify(['python', 'ml', 'nlp', 'scikit-learn'])
  },
  {
    title: 'Computer Networks - Protocol Simulation',
    description: 'Simulate TCP congestion control using NS-3. Compare Reno vs CUBIC algorithms. Generate graphs showing throughput, packet loss, and RTT under different conditions.',
    course: 'CS 372 - Computer Networks',
    priority: 'medium',
    dueDate: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000).toISOString(),
    estimatedTime: 15,
    completed: 0,
    tags: JSON.stringify(['networks', 'tcp', 'simulation', 'ns-3'])
  },
  {
    title: 'Algorithms - Dynamic Programming Problems',
    description: 'Solve 5 DP problems: LCS, knapsack, edit distance, coin change, matrix chain multiplication. Provide time/space complexity analysis and code in C++.',
    course: 'CS 325 - Analysis of Algorithms',
    priority: 'medium',
    dueDate: new Date(Date.now() + 4 * 24 * 60 * 60 * 1000).toISOString(),
    estimatedTime: 8,
    completed: 0,
    tags: JSON.stringify(['algorithms', 'dynamic-programming', 'c++', 'complexity-analysis'])
  },
  {
    title: 'Software Engineering - Team Project Sprint 2',
    description: 'Complete Sprint 2: User authentication, API integration, unit tests (80% coverage). Daily standups, code reviews required. Use Agile/Scrum methodology.',
    course: 'CS 361 - Software Engineering',
    priority: 'high',
    dueDate: new Date(Date.now() + 6 * 24 * 60 * 60 * 1000).toISOString(),
    estimatedTime: 25,
    completed: 0,
    tags: JSON.stringify(['software-engineering', 'agile', 'teamwork', 'testing'])
  }
];

const db = new sqlite3.Database(DB_PATH, (err) => {
  if (err) {
    console.error('Error connecting to database:', err);
    process.exit(1);
  }
  console.log('Connected to SQLite database');
});

// Clear existing tasks
db.run('DELETE FROM tasks', (err) => {
  if (err) {
    console.error('Error clearing tasks:', err);
    process.exit(1);
  }
  
  console.log('Cleared existing tasks');
  
  // Insert demo tasks
  const stmt = db.prepare('INSERT INTO tasks (title, description, course, priority, due_date, estimated_time, completed, tags, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)');
  
  demoTasks.forEach((task, index) => {
    stmt.run(
      task.title,
      task.description,
      task.course,
      task.priority,
      task.dueDate,
      task.estimatedTime,
      task.completed,
      task.tags,
      new Date().toISOString(),
      (err) => {
        if (err) {
          console.error(`Error inserting task ${index + 1}:`, err);
        } else {
          console.log(`✓ Added: ${task.title}`);
        }
      }
    );
  });
  
  stmt.finalize(() => {
    console.log('\n✓ Demo data loaded successfully!');
    console.log(`✓ Added ${demoTasks.length} assignments`);
    db.close();
  });
});