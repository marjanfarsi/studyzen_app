// Enhanced Demo Data for Hackathon Presentation
const demoHomework = [
  {
    id: '1',
    title: 'React Task Manager - Full Stack Project',
    subject: 'Web Development',
    description: `Build a full-stack task management application using React, Node.js, and MongoDB.

Requirements:
- Create a React frontend with components for task creation, editing, and deletion
- Implement user authentication (login/signup)
- Build a RESTful API using Express.js
- Store tasks in MongoDB with proper schema design
- Include task filtering by status, priority, and due date
- Add drag-and-drop functionality for task reordering
- Implement responsive design for mobile devices
- Write unit tests for at least 3 components
- Deploy the application to a cloud platform

Grading Rubric (100 points):
- Functionality (40 points): All features work correctly
- Code Quality (25 points): Clean, well-organized, commented code
- UI/UX Design (15 points): Intuitive and attractive interface
- Testing (10 points): Comprehensive test coverage
- Documentation (10 points): README with setup instructions`,
    dueDate: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000).toISOString(),
    priority: 'high',
    status: 'in-progress',
    complexity: 'high',
    estimatedHours: 20,
    knowledgeAreas: ['Web Development', 'Programming', 'Database'],
    createdAt: new Date().toISOString()
  },
  {
    id: '2',
    title: 'Binary Search Tree Implementation and Analysis',
    subject: 'Data Structures & Algorithms',
    description: `Implement a Binary Search Tree (BST) data structure from scratch and analyze its performance.

Requirements:
- Implement BST with insert, delete, search, and traversal methods
- Include in-order, pre-order, and post-order traversal algorithms
- Implement tree balancing (AVL or Red-Black tree)
- Write a function to find the kth smallest element
- Analyze time complexity for all operations
- Compare BST performance with other data structures (array, linked list)
- Create visualization of tree operations
- Write comprehensive test cases

Deliverables:
- Source code with clear documentation
- Analysis report (3-5 pages) discussing:
  * Implementation approach
  * Time and space complexity analysis
  * Performance comparison with graphs
  * Real-world applications
- Test suite with edge cases`,
    dueDate: new Date(Date.now() + 10 * 24 * 60 * 60 * 1000).toISOString(),
    priority: 'high',
    status: 'todo',
    complexity: 'high',
    estimatedHours: 15,
    knowledgeAreas: ['Data Structures', 'Programming', 'Mathematics'],
    createdAt: new Date().toISOString()
  },
  {
    id: '3',
    title: 'AI in Healthcare: Research Paper',
    subject: 'Artificial Intelligence',
    description: `Write a comprehensive research paper on the applications of AI in healthcare.

Topic: Analyze current AI applications in medical diagnosis, treatment planning, and patient care.

Requirements:
- Minimum 10 pages (excluding references)
- Literature review of at least 15 academic sources
- Discuss 3-5 specific AI applications in detail
- Analyze ethical considerations and challenges
- Include case studies of successful implementations
- Discuss future trends and potential impact
- Proper academic formatting (APA or IEEE style)
- Original analysis and critical thinking

Structure:
1. Abstract (250 words)
2. Introduction
3. Literature Review
4. Current Applications
5. Case Studies
6. Ethical Considerations
7. Future Directions
8. Conclusion
9. References`,
    dueDate: new Date(Date.now() + 21 * 24 * 60 * 60 * 1000).toISOString(),
    priority: 'medium',
    status: 'todo',
    complexity: 'high',
    estimatedHours: 25,
    knowledgeAreas: ['Research', 'Writing', 'Artificial Intelligence'],
    createdAt: new Date().toISOString()
  },
  {
    id: '4',
    title: 'Database Design for E-commerce Platform',
    subject: 'Database Systems',
    description: `Design and implement a normalized database schema for an e-commerce platform.

Requirements:
- Design ER diagram for the database
- Implement schema in PostgreSQL
- Include tables for: users, products, orders, payments, reviews, inventory
- Apply proper normalization (at least 3NF)
- Create indexes for performance optimization
- Write complex SQL queries demonstrating:
  * Joins (inner, outer, self)
  * Subqueries
  * Aggregate functions
  * Window functions
- Implement triggers for inventory management
- Create views for common queries
- Write stored procedures for business logic
- Include transaction handling for orders

Deliverables:
- ER diagram
- SQL scripts for schema creation
- Sample data insertion scripts
- Query examples with explanations
- Performance analysis report`,
    dueDate: new Date(Date.now() + 12 * 24 * 60 * 60 * 1000).toISOString(),
    priority: 'high',
    status: 'todo',
    complexity: 'medium',
    estimatedHours: 12,
    knowledgeAreas: ['Database', 'Programming'],
    createdAt: new Date().toISOString()
  },
  {
    id: '5',
    title: 'Statistical Hypothesis Testing - Problem Set',
    subject: 'Statistics',
    description: `Complete a comprehensive problem set on hypothesis testing and statistical inference.

Problems to solve:
1. T-test for comparing two population means
2. Chi-square test for independence
3. ANOVA for comparing multiple groups
4. Linear regression analysis
5. Confidence interval calculations
6. Power analysis and sample size determination

For each problem:
- State null and alternative hypotheses
- Calculate test statistics
- Determine p-values
- Make conclusions with proper interpretation
- Discuss assumptions and their validity
- Show all work and calculations

Additional Requirements:
- Use R or Python for statistical computations
- Create visualizations for each analysis
- Write a summary report (2-3 pages) discussing:
  * Methodology
  * Results interpretation
  * Statistical significance vs practical significance
  * Potential limitations`,
    dueDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
    priority: 'medium',
    status: 'todo',
    complexity: 'medium',
    estimatedHours: 8,
    knowledgeAreas: ['Mathematics', 'Statistics', 'Programming'],
    createdAt: new Date().toISOString()
  },
  {
    id: '6',
    title: 'Machine Learning Model Deployment',
    subject: 'Machine Learning',
    description: `Train a machine learning model and deploy it as a web service.

Requirements:
- Choose a dataset (classification or regression problem)
- Perform exploratory data analysis
- Implement data preprocessing and feature engineering
- Train at least 3 different models (e.g., Random Forest, SVM, Neural Network)
- Compare model performance using appropriate metrics
- Optimize hyperparameters using cross-validation
- Create a REST API using Flask or FastAPI
- Deploy the model to a cloud platform (AWS, GCP, or Azure)
- Implement model versioning and monitoring
- Create a simple frontend to interact with the model

Deliverables:
- Jupyter notebook with analysis and model training
- API source code
- Deployment documentation
- Model performance report
- Live demo URL`,
    dueDate: new Date(Date.now() + 18 * 24 * 60 * 60 * 1000).toISOString(),
    priority: 'high',
    status: 'todo',
    complexity: 'high',
    estimatedHours: 22,
    knowledgeAreas: ['Machine Learning', 'Programming', 'Web Development'],
    createdAt: new Date().toISOString()
  }
];

const demoRubrics = {
  'react-task-manager': {
    name: 'React Task Manager Rubric',
    totalPoints: 100,
    criteria: [
      {
        name: 'Core Functionality',
        description: 'All CRUD operations work correctly, user authentication implemented',
        points: 25,
        weight: 0.25
      },
      {
        name: 'Advanced Features',
        description: 'Drag-and-drop, filtering, responsive design implemented',
        points: 15,
        weight: 0.15
      },
      {
        name: 'Code Quality',
        description: 'Clean code, proper component structure, meaningful variable names',
        points: 20,
        weight: 0.20
      },
      {
        name: 'Database Design',
        description: 'Proper schema, efficient queries, data validation',
        points: 15,
        weight: 0.15
      },
      {
        name: 'Testing',
        description: 'Unit tests for components, integration tests, test coverage > 70%',
        points: 10,
        weight: 0.10
      },
      {
        name: 'UI/UX Design',
        description: 'Intuitive interface, consistent styling, good user experience',
        points: 10,
        weight: 0.10
      },
      {
        name: 'Documentation',
        description: 'README with setup instructions, code comments, API documentation',
        points: 5,
        weight: 0.05
      }
    ]
  },
  'bst-implementation': {
    name: 'Binary Search Tree Rubric',
    totalPoints: 100,
    criteria: [
      {
        name: 'Correct Implementation',
        description: 'All BST operations (insert, delete, search) work correctly',
        points: 30,
        weight: 0.30
      },
      {
        name: 'Tree Balancing',
        description: 'AVL or Red-Black tree implementation with proper rotations',
        points: 20,
        weight: 0.20
      },
      {
        name: 'Complexity Analysis',
        description: 'Accurate time and space complexity analysis for all operations',
        points: 20,
        weight: 0.20
      },
      {
        name: 'Visualization',
        description: 'Clear visual representation of tree operations',
        points: 10,
        weight: 0.10
      },
      {
        name: 'Testing',
        description: 'Comprehensive test cases including edge cases',
        points: 10,
        weight: 0.10
      },
      {
        name: 'Report Quality',
        description: 'Well-written analysis with graphs and comparisons',
        points: 10,
        weight: 0.10
      }
    ]
  }
};

const demoStudyTips = {
  'Web Development': [
    'Build small projects to practice each concept',
    'Use browser DevTools to debug and understand behavior',
    'Follow the official documentation for React and Express',
    'Practice responsive design from the start',
    'Learn Git for version control'
  ],
  'Data Structures': [
    'Draw diagrams to visualize data structure operations',
    'Implement each structure from scratch before using libraries',
    'Practice with LeetCode or similar platforms',
    'Understand time complexity using Big O notation',
    'Compare trade-offs between different data structures'
  ],
  'Database': [
    'Practice writing SQL queries daily',
    'Learn to read and understand execution plans',
    'Study normalization through practical examples',
    'Experiment with different index strategies',
    'Use database visualization tools'
  ],
  'Machine Learning': [
    'Start with simple datasets and models',
    'Understand the math behind algorithms',
    'Practice feature engineering techniques',
    'Use Kaggle for real-world practice',
    'Read recent research papers in your area of interest'
  ]
};

module.exports = {
  demoHomework,
  demoRubrics,
  demoStudyTips
};