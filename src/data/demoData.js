// Realistic demo data for hackathon presentation

export const demoHomework = [
  {
    id: 1,
    title: "Build a React Task Manager",
    course: "Web Development CS401",
    description: "Create a full-stack task management application using React for the frontend and Node.js/Express for the backend. The application must include user authentication, CRUD operations for tasks, real-time updates, and responsive design. Include at least 5 unit tests and deploy to Heroku. Submit your GitHub repository link and a 2-page report explaining your architecture decisions.",
    dueDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
    priority: "high",
    status: "pending",
    tags: ["Programming", "Web Development", "Full Stack"]
  },
  {
    id: 2,
    title: "Data Structures: Implement Binary Search Tree",
    course: "Data Structures CS201",
    description: "Implement a balanced Binary Search Tree in Python with insert, delete, search, and traversal operations. Include methods for calculating tree height, checking if balanced, and finding the kth smallest element. Write comprehensive unit tests covering edge cases. Analyze time complexity for each operation in your documentation.",
    dueDate: new Date(Date.now() + 4 * 24 * 60 * 60 * 1000).toISOString(),
    priority: "high",
    status: "pending",
    tags: ["Programming", "Data Structures", "Algorithms"]
  },
  {
    id: 3,
    title: "Research Paper: AI in Healthcare",
    course: "Artificial Intelligence CS501",
    description: "Write a 10-page research paper analyzing the impact of AI in healthcare. Must include at least 15 peer-reviewed sources from the last 5 years. Compare different AI techniques used in medical diagnosis, discuss ethical implications, and provide case studies. Follow IEEE citation format.",
    dueDate: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000).toISOString(),
    priority: "medium",
    status: "pending",
    tags: ["Research", "Writing", "AI"]
  },
  {
    id: 4,
    title: "Database Design Project",
    course: "Database Systems CS301",
    description: "Design and implement a relational database for an e-commerce platform. Create an ER diagram, normalize to 3NF, write SQL queries for common operations, and implement stored procedures. Include sample data and a report explaining your design decisions. Database should handle products, customers, orders, and inventory.",
    dueDate: new Date(Date.now() + 10 * 24 * 60 * 60 * 1000).toISOString(),
    priority: "high",
    status: "in-progress",
    tags: ["Database", "SQL", "Design"]
  },
  {
    id: 5,
    title: "Statistics: Hypothesis Testing Assignment",
    course: "Statistics STAT301",
    description: "Complete problem sets 5.1-5.4 from the textbook. Perform hypothesis testing on provided datasets using t-tests, chi-square tests, and ANOVA. Calculate p-values, confidence intervals, and interpret results. Show all work and explain your reasoning for each test selection.",
    dueDate: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toISOString(),
    priority: "medium",
    status: "pending",
    tags: ["Mathematics", "Statistics"]
  }
];

export const demoRubrics = {
  webDevelopment: {
    name: "React Task Manager Rubric",
    totalPoints: 100,
    criteria: [
      {
        name: "Frontend Functionality",
        description: "React app works correctly with all CRUD operations, proper state management, and user-friendly interface",
        points: 25
      },
      {
        name: "Backend API",
        description: "Express server with RESTful routes, proper error handling, and database integration",
        points: 20
      },
      {
        name: "Authentication",
        description: "Secure user authentication system with JWT tokens and password hashing",
        points: 15
      },
      {
        name: "Code Quality",
        description: "Clean, well-organized code with proper comments and following best practices",
        points: 15
      },
      {
        name: "Testing",
        description: "Minimum 5 unit tests with good coverage of critical functionality",
        points: 10
      },
      {
        name: "Deployment",
        description: "Successfully deployed to Heroku with working demo link",
        points: 10
      },
      {
        name: "Documentation",
        description: "Clear README and 2-page architecture report",
        points: 5
      }
    ]
  },
  dataStructures: {
    name: "Binary Search Tree Rubric",
    totalPoints: 100,
    criteria: [
      {
        name: "Core Operations",
        description: "Insert, delete, and search operations work correctly",
        points: 30
      },
      {
        name: "Balancing",
        description: "Tree maintains balance after operations",
        points: 20
      },
      {
        name: "Additional Methods",
        description: "Height calculation, balance check, and kth smallest element work correctly",
        points: 20
      },
      {
        name: "Unit Tests",
        description: "Comprehensive tests including edge cases",
        points: 15
      },
      {
        name: "Complexity Analysis",
        description: "Accurate time complexity analysis for all operations",
        points: 10
      },
      {
        name: "Code Quality",
        description: "Clean, efficient, and well-documented code",
        points: 5
      }
    ]
  },
  researchPaper: {
    name: "AI in Healthcare Research Paper Rubric",
    totalPoints: 100,
    criteria: [
      {
        name: "Content & Analysis",
        description: "Thorough analysis of AI techniques in healthcare with deep insights",
        points: 35
      },
      {
        name: "Research & Sources",
        description: "15+ peer-reviewed sources from last 5 years, properly integrated",
        points: 25
      },
      {
        name: "Case Studies",
        description: "Relevant, well-analyzed case studies supporting arguments",
        points: 15
      },
      {
        name: "Ethical Discussion",
        description: "Comprehensive discussion of ethical implications",
        points: 10
      },
      {
        name: "Writing Quality",
        description: "Clear, professional writing with good flow and organization",
        points: 10
      },
      {
        name: "Citations & Format",
        description: "Proper IEEE format and citation style throughout",
        points: 5
      }
    ]
  }
};

export const demoStudyTips = {
  'Programming': [
    "Start with pseudocode before writing actual code",
    "Test each function independently before integration",
    "Use debugging tools and console.log strategically",
    "Review similar problems on LeetCode or HackerRank"
  ],
  'Web Development': [
    "Build component by component, testing as you go",
    "Use React DevTools to debug state issues",
    "Start with a simple version, then add features",
    "Check browser console for errors frequently"
  ],
  'Research': [
    "Use Google Scholar and IEEE Xplore for sources",
    "Take detailed notes with citations while reading",
    "Create an outline before writing",
    "Use Zotero or Mendeley for citation management"
  ],
  'Mathematics': [
    "Work through examples step-by-step",
    "Check answers by substituting back",
    "Use online calculators to verify complex calculations",
    "Study with classmates to compare approaches"
  ]
};

export const demoProgress = {
  weekly: [
    { day: 'Mon', completed: 3, pending: 5 },
    { day: 'Tue', completed: 4, pending: 4 },
    { day: 'Wed', completed: 5, pending: 3 },
    { day: 'Thu', completed: 3, pending: 5 },
    { day: 'Fri', completed: 6, pending: 2 },
    { day: 'Sat', completed: 2, pending: 3 },
    { day: 'Sun', completed: 1, pending: 4 }
  ],
  streak: 12,
  totalCompleted: 45,
  onTime: 38,
  late: 7
};