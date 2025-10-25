// OpenAI Service - Real AI integration for homework analysis
const OpenAI = require('openai');

class OpenAIService {
  constructor() {
    this.client = null;
    this.enabled = false;
    this.initialize();
  }

  initialize() {
    const apiKey = process.env.OPENAI_API_KEY;
    if (apiKey && apiKey !== 'your-openai-api-key-here') {
      this.client = new OpenAI({ apiKey });
      this.enabled = true;
      console.log('✓ OpenAI service initialized');
    } else {
      console.log('⚠ OpenAI API key not found - using fallback AI');
    }
  }

  async analyzeHomework(title, description, dueDate) {
    if (!this.enabled) {
      return this.fallbackAnalysis(title, description, dueDate);
    }

    try {
      const prompt = `Analyze this homework assignment and provide a detailed breakdown:

Title: ${title}
Description: ${description}
Due Date: ${dueDate}

Provide analysis in JSON format with:
1. complexity (low/medium/high)
2. estimatedHours (realistic time estimate)
3. knowledgeAreas (array of required knowledge domains)
4. requirements (array of key requirements extracted)
5. suggestions (array of study tips)
6. timeline (optimal start, finish, review dates)

Be specific and actionable.`;

      const response = await this.client.chat.completions.create({
        model: 'gpt-4',
        messages: [
          { role: 'system', content: 'You are an expert educational AI assistant specializing in homework analysis and student success.' },
          { role: 'user', content: prompt }
        ],
        temperature: 0.7,
        max_tokens: 1500
      });

      const analysis = JSON.parse(response.choices[0].message.content);
      return this.enhanceAnalysis(analysis, dueDate);
    } catch (error) {
      console.error('OpenAI analysis error:', error.message);
      return this.fallbackAnalysis(title, description, dueDate);
    }
  }

  async checkRubric(homeworkContent, rubric) {
    if (!this.enabled) {
      return this.fallbackRubricCheck(homeworkContent, rubric);
    }

    try {
      const prompt = `Review this student work against the grading rubric:

STUDENT WORK:
${homeworkContent}

RUBRIC:
${JSON.stringify(rubric, null, 2)}

Provide detailed feedback in JSON format:
1. score (total points earned)
2. maxScore (total possible points)
3. criteriaAnalysis (array with {name, earned, possible, met, feedback})
4. strengths (what's done well)
5. improvements (specific areas to improve)
6. extraMileIdeas (5 impressive additions to exceed expectations)

Be constructive and specific.`;

      const response = await this.client.chat.completions.create({
        model: 'gpt-4',
        messages: [
          { role: 'system', content: 'You are a supportive professor providing constructive feedback to help students excel.' },
          { role: 'user', content: prompt }
        ],
        temperature: 0.8,
        max_tokens: 2000
      });

      return JSON.parse(response.choices[0].message.content);
    } catch (error) {
      console.error('OpenAI rubric check error:', error.message);
      return this.fallbackRubricCheck(homeworkContent, rubric);
    }
  }

  async generateEmbedding(text) {
    if (!this.enabled) {
      // Simple hash-based fallback
      return this.simpleEmbedding(text);
    }

    try {
      const response = await this.client.embeddings.create({
        model: 'text-embedding-ada-002',
        input: text
      });
      return response.data[0].embedding;
    } catch (error) {
      console.error('Embedding error:', error.message);
      return this.simpleEmbedding(text);
    }
  }

  async suggestLearningPath(knowledgeAreas, currentLevel) {
    if (!this.enabled) {
      return this.fallbackLearningPath(knowledgeAreas);
    }

    try {
      const prompt = `Create a learning path for a student who needs to master these areas:
${knowledgeAreas.join(', ')}

Current level: ${currentLevel}

Provide a structured learning plan in JSON:
1. prerequisites (what to review first)
2. coreTopics (main topics to learn)
3. practiceActivities (hands-on exercises)
4. advancedTopics (optional depth)
5. estimatedTimeHours (realistic timeline)`;

      const response = await this.client.chat.completions.create({
        model: 'gpt-4',
        messages: [
          { role: 'system', content: 'You are an expert educator creating personalized learning paths.' },
          { role: 'user', content: prompt }
        ],
        temperature: 0.7,
        max_tokens: 1000
      });

      return JSON.parse(response.choices[0].message.content);
    } catch (error) {
      console.error('Learning path error:', error.message);
      return this.fallbackLearningPath(knowledgeAreas);
    }
  }

  // Fallback methods when OpenAI is not available
  fallbackAnalysis(title, description, dueDate) {
    const aiService = require('./aiService');
    return aiService.analyzeHomework(title, description, dueDate);
  }

  fallbackRubricCheck(content, rubric) {
    const aiService = require('./aiService');
    return aiService.analyzeAgainstRubric(content, rubric);
  }

  fallbackLearningPath(knowledgeAreas) {
    return {
      prerequisites: knowledgeAreas.map(area => `Review fundamentals of ${area}`),
      coreTopics: knowledgeAreas,
      practiceActivities: ['Complete practice problems', 'Build small projects', 'Teach concepts to others'],
      advancedTopics: knowledgeAreas.map(area => `Advanced ${area} techniques`),
      estimatedTimeHours: knowledgeAreas.length * 4
    };
  }

  enhanceAnalysis(analysis, dueDate) {
    // Add calculated timeline if not provided
    if (!analysis.timeline) {
      const due = new Date(dueDate);
      const daysNeeded = Math.ceil(analysis.estimatedHours / 3);
      
      const start = new Date(due);
      start.setDate(start.getDate() - daysNeeded - 1);
      
      const finish = new Date(due);
      finish.setDate(finish.getDate() - 1);
      
      const review = new Date(due);
      review.setHours(review.getHours() - 12);
      
      analysis.timeline = {
        startBy: start.toISOString(),
        finishBy: finish.toISOString(),
        reviewBy: review.toISOString()
      };
    }
    
    return analysis;
  }

  simpleEmbedding(text) {
    // Create a simple 384-dimensional embedding based on text characteristics
    const embedding = new Array(384).fill(0);
    const words = text.toLowerCase().split(/\s+/);
    
    words.forEach((word, idx) => {
      const hash = this.simpleHash(word);
      embedding[hash % 384] += 1;
    });
    
    // Normalize
    const magnitude = Math.sqrt(embedding.reduce((sum, val) => sum + val * val, 0));
    return embedding.map(val => val / (magnitude || 1));
  }

  simpleHash(str) {
    let hash = 0;
    for (let i = 0; i < str.length; i++) {
      const char = str.charCodeAt(i);
      hash = ((hash << 5) - hash) + char;
      hash = hash & hash;
    }
    return Math.abs(hash);
  }
}

module.exports = new OpenAIService();