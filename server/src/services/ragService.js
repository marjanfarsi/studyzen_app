// RAG Service - Retrieval Augmented Generation for knowledge recommendations
const openaiService = require('./openaiService');

class RAGService {
  constructor() {
    this.knowledgeBase = this.initializeKnowledgeBase();
    this.vectorStore = new Map();
    this.initializeVectors();
  }

  initializeKnowledgeBase() {
    return {
      'Programming': {
        fundamentals: [
          'Variables and data types',
          'Control flow (if/else, loops)',
          'Functions and parameters',
          'Data structures (arrays, objects)',
          'Error handling'
        ],
        resources: [
          'MDN Web Docs for JavaScript',
          'Python.org official tutorial',
          'freeCodeCamp interactive courses'
        ],
        tips: [
          'Start with simple programs and gradually increase complexity',
          'Practice debugging systematically',
          'Write comments to explain your logic',
          'Test your code with different inputs'
        ]
      },
      'Data Structures': {
        fundamentals: [
          'Arrays and lists',
          'Linked lists',
          'Stacks and queues',
          'Trees (binary, BST)',
          'Hash tables',
          'Graphs'
        ],
        resources: [
          'VisuAlgo for interactive visualizations',
          'GeeksforGeeks data structures tutorials',
          'LeetCode for practice problems'
        ],
        tips: [
          'Draw diagrams to visualize data structures',
          'Understand time and space complexity',
          'Practice implementing from scratch',
          'Learn common algorithms for each structure'
        ]
      },
      'Web Development': {
        fundamentals: [
          'HTML structure and semantics',
          'CSS styling and layouts',
          'JavaScript DOM manipulation',
          'HTTP and REST APIs',
          'Frontend frameworks (React, Vue)',
          'Backend basics (Node.js, Express)'
        ],
        resources: [
          'MDN Web Docs',
          'W3Schools tutorials',
          'React official documentation',
          'Frontend Mentor for projects'
        ],
        tips: [
          'Build real projects, not just tutorials',
          'Learn browser DevTools',
          'Practice responsive design',
          'Understand the request-response cycle'
        ]
      },
      'Mathematics': {
        fundamentals: [
          'Algebra and equations',
          'Calculus basics',
          'Linear algebra',
          'Statistics and probability',
          'Discrete mathematics'
        ],
        resources: [
          'Khan Academy for step-by-step learning',
          'Paul\'s Online Math Notes',
          'MIT OpenCourseWare',
          '3Blue1Brown for visual explanations'
        ],
        tips: [
          'Practice problems daily',
          'Understand concepts before memorizing formulas',
          'Visualize problems with graphs and diagrams',
          'Check your work by substituting answers back'
        ]
      },
      'Research': {
        fundamentals: [
          'Defining research questions',
          'Literature review techniques',
          'Academic databases',
          'Citation management',
          'Critical analysis',
          'Writing academic papers'
        ],
        resources: [
          'Google Scholar for papers',
          'Zotero for citation management',
          'Purdue OWL for writing style',
          'ResearchGate for academic networking'
        ],
        tips: [
          'Start broad, then narrow your focus',
          'Take organized notes with sources',
          'Use multiple credible sources',
          'Keep track of citations from the start'
        ]
      },
      'Writing': {
        fundamentals: [
          'Thesis statements',
          'Paragraph structure',
          'Evidence and analysis',
          'Grammar and punctuation',
          'Revision and editing'
        ],
        resources: [
          'Grammarly for grammar checking',
          'Hemingway Editor for clarity',
          'Purdue OWL for style guides',
          'Thesaurus.com for vocabulary'
        ],
        tips: [
          'Create an outline before writing',
          'Write first, edit later',
          'Read your work aloud',
          'Get feedback from peers'
        ]
      },
      'Database': {
        fundamentals: [
          'Relational database concepts',
          'SQL queries (SELECT, JOIN, etc.)',
          'Database normalization',
          'Indexes and optimization',
          'Transactions and ACID properties'
        ],
        resources: [
          'SQLZoo for interactive practice',
          'PostgreSQL documentation',
          'Database Design course on Coursera',
          'Mode Analytics SQL tutorial'
        ],
        tips: [
          'Draw ER diagrams before implementation',
          'Test queries with sample data',
          'Understand query execution plans',
          'Practice with real-world datasets'
        ]
      }
    };
  }

  async initializeVectors() {
    // Create embeddings for knowledge base entries
    for (const [area, content] of Object.entries(this.knowledgeBase)) {
      const text = `${area} ${content.fundamentals.join(' ')} ${content.tips.join(' ')}`;
      const embedding = await openaiService.generateEmbedding(text);
      this.vectorStore.set(area, {
        embedding,
        content
      });
    }
  }

  async findRelevantKnowledge(query, topK = 3) {
    const queryEmbedding = await openaiService.generateEmbedding(query);
    
    // Calculate similarity with all knowledge base entries
    const similarities = [];
    for (const [area, data] of this.vectorStore.entries()) {
      const similarity = this.cosineSimilarity(queryEmbedding, data.embedding);
      similarities.push({ area, similarity, content: data.content });
    }
    
    // Sort by similarity and return top K
    return similarities
      .sort((a, b) => b.similarity - a.similarity)
      .slice(0, topK);
  }

  cosineSimilarity(vecA, vecB) {
    let dotProduct = 0;
    let normA = 0;
    let normB = 0;
    
    for (let i = 0; i < vecA.length; i++) {
      dotProduct += vecA[i] * vecB[i];
      normA += vecA[i] * vecA[i];
      normB += vecB[i] * vecB[i];
    }
    
    return dotProduct / (Math.sqrt(normA) * Math.sqrt(normB));
  }

  async getPersonalizedRecommendations(homeworkDescription, knowledgeAreas) {
    const recommendations = {
      studyPlan: [],
      resources: [],
      practiceExercises: [],
      prerequisites: []
    };

    // Find relevant knowledge for each area
    for (const area of knowledgeAreas) {
      const knowledge = this.knowledgeBase[area];
      if (knowledge) {
        recommendations.studyPlan.push({
          area,
          topics: knowledge.fundamentals,
          tips: knowledge.tips
        });
        recommendations.resources.push(...knowledge.resources);
      }
    }

    // Use RAG to find additional relevant content
    const relevant = await this.findRelevantKnowledge(homeworkDescription);
    relevant.forEach(item => {
      if (!knowledgeAreas.includes(item.area)) {
        recommendations.prerequisites.push({
          area: item.area,
          relevance: item.similarity,
          content: item.content
        });
      }
    });

    // Generate practice exercises
    recommendations.practiceExercises = this.generatePracticeExercises(knowledgeAreas);

    return recommendations;
  }

  generatePracticeExercises(knowledgeAreas) {
    const exercises = [];
    
    const exerciseTemplates = {
      'Programming': [
        'Write a function to solve a simple problem',
        'Debug a piece of code with intentional errors',
        'Refactor code to improve readability',
        'Implement a common algorithm from scratch'
      ],
      'Data Structures': [
        'Implement the data structure from scratch',
        'Solve traversal problems',
        'Analyze time complexity of operations',
        'Compare different implementations'
      ],
      'Web Development': [
        'Build a small component or feature',
        'Style a layout without looking at examples',
        'Create an API endpoint',
        'Debug browser console errors'
      ],
      'Mathematics': [
        'Solve problems without a calculator first',
        'Prove a theorem step by step',
        'Create your own practice problems',
        'Explain concepts to someone else'
      ],
      'Research': [
        'Summarize 3 academic papers',
        'Create an annotated bibliography',
        'Write a literature review outline',
        'Practice paraphrasing and citing'
      ],
      'Writing': [
        'Write a paragraph with a clear thesis',
        'Practice transitions between ideas',
        'Revise a draft for clarity',
        'Eliminate passive voice from a paragraph'
      ]
    };

    knowledgeAreas.forEach(area => {
      if (exerciseTemplates[area]) {
        exercises.push(...exerciseTemplates[area].map(ex => ({
          area,
          exercise: ex
        })));
      }
    });

    return exercises.slice(0, 5); // Return top 5 exercises
  }

  async generateStudyGuide(homework) {
    const { title, description, knowledgeAreas } = homework;
    
    const guide = {
      overview: `Study guide for: ${title}`,
      learningObjectives: [],
      keyTopics: [],
      resources: [],
      practiceActivities: [],
      timeManagement: []
    };

    // Extract learning objectives
    guide.learningObjectives = await this.extractLearningObjectives(description);

    // Get recommendations
    const recommendations = await this.getPersonalizedRecommendations(description, knowledgeAreas);
    
    guide.keyTopics = recommendations.studyPlan;
    guide.resources = this.deduplicateResources(recommendations.resources);
    guide.practiceActivities = recommendations.practiceExercises;

    // Time management suggestions
    guide.timeManagement = [
      'Break the assignment into smaller tasks',
      'Start with the hardest parts when you\'re fresh',
      'Take breaks every 45-60 minutes',
      'Review your work before the deadline',
      'Ask questions early if you\'re stuck'
    ];

    return guide;
  }

  async extractLearningObjectives(description) {
    const objectives = [];
    const text = description.toLowerCase();

    // Common learning objective patterns
    const patterns = [
      { regex: /learn to ([^.!?]+)/gi, prefix: 'Learn to' },
      { regex: /understand ([^.!?]+)/gi, prefix: 'Understand' },
      { regex: /be able to ([^.!?]+)/gi, prefix: 'Be able to' },
      { regex: /demonstrate ([^.!?]+)/gi, prefix: 'Demonstrate' }
    ];

    patterns.forEach(pattern => {
      const matches = description.matchAll(pattern.regex);
      for (const match of matches) {
        objectives.push(`${pattern.prefix} ${match[1].trim()}`);
      }
    });

    // If no explicit objectives found, infer from content
    if (objectives.length === 0) {
      if (text.includes('implement') || text.includes('code')) {
        objectives.push('Implement a working solution');
      }
      if (text.includes('analyze')) {
        objectives.push('Analyze and explain the problem');
      }
      if (text.includes('compare')) {
        objectives.push('Compare different approaches');
      }
    }

    return objectives.length > 0 ? objectives : ['Complete the assignment requirements'];
  }

  deduplicateResources(resources) {
    return [...new Set(resources)];
  }
}

module.exports = new RAGService();