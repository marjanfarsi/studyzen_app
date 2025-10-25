// AI Controller - Enhanced with OpenAI and RAG
const openaiService = require('../services/openaiService');
const ragService = require('../services/ragService');
const youtubeService = require('../services/youtubeService');
const aiService = require('../services/aiService'); // Fallback

class AIController {
  async analyzeHomework(req, res) {
    try {
      const { title, description, dueDate } = req.body;

      if (!title || !description || !dueDate) {
        return res.status(400).json({
          error: 'Missing required fields: title, description, dueDate'
        });
      }

      // Use OpenAI service (with fallback to pattern matching)
      const analysis = await openaiService.analyzeHomework(title, description, dueDate);
      
      // Get personalized learning recommendations using RAG
      const recommendations = await ragService.getPersonalizedRecommendations(
        description,
        analysis.knowledgeAreas || []
      );

      // Get YouTube videos for learning
      const videos = await youtubeService.getVideosByTopics(
        analysis.knowledgeAreas || []
      );

      res.json({
        success: true,
        analysis: {
          ...analysis,
          learningResources: {
            studyPlan: recommendations.studyPlan,
            videos: videos,
            practiceExercises: recommendations.practiceExercises,
            prerequisites: recommendations.prerequisites
          }
        }
      });
    } catch (error) {
      console.error('Homework analysis error:', error);
      res.status(500).json({
        error: 'Failed to analyze homework',
        message: error.message
      });
    }
  }

  async checkRubric(req, res) {
    try {
      const { homeworkContent, rubric } = req.body;

      if (!homeworkContent || !rubric) {
        return res.status(400).json({
          error: 'Missing required fields: homeworkContent, rubric'
        });
      }

      // Use OpenAI for intelligent rubric checking
      const analysis = await openaiService.checkRubric(homeworkContent, rubric);

      res.json({
        success: true,
        rubricAnalysis: analysis
      });
    } catch (error) {
      console.error('Rubric check error:', error);
      res.status(500).json({
        error: 'Failed to check rubric',
        message: error.message
      });
    }
  }

  async getLearningResources(req, res) {
    try {
      const { topic, knowledgeAreas, difficulty = 'beginner' } = req.body;

      // Get YouTube playlist
      const playlist = await youtubeService.getPlaylist(
        knowledgeAreas || [topic],
        difficulty
      );

      // Find relevant knowledge from RAG
      const relevant = await ragService.findRelevantKnowledge(topic, 5);

      res.json({
        success: true,
        resources: {
          playlist,
          knowledgeBase: relevant,
          tips: relevant.flatMap(r => r.content.tips || [])
        }
      });
    } catch (error) {
      console.error('Resource fetch error:', error);
      res.status(500).json({
        error: 'Failed to fetch learning resources',
        message: error.message
      });
    }
  }

  async generateStudyGuide(req, res) {
    try {
      const { homework } = req.body;

      if (!homework || !homework.title || !homework.description) {
        return res.status(400).json({
          error: 'Missing required homework information'
        });
      }

      // Generate comprehensive study guide using RAG
      const studyGuide = await ragService.generateStudyGuide(homework);

      res.json({
        success: true,
        studyGuide
      });
    } catch (error) {
      console.error('Study guide generation error:', error);
      res.status(500).json({
        error: 'Failed to generate study guide',
        message: error.message
      });
    }
  }

  async getSuggestions(req, res) {
    try {
      const { homework, currentProgress } = req.body;

      if (!homework) {
        return res.status(400).json({
          error: 'Missing homework information'
        });
      }

      // Get AI-powered suggestions
      const suggestions = await openaiService.suggestLearningPath(
        homework.knowledgeAreas || [],
        currentProgress || 'beginner'
      );

      res.json({
        success: true,
        suggestions
      });
    } catch (error) {
      console.error('Suggestions error:', error);
      res.status(500).json({
        error: 'Failed to generate suggestions',
        message: error.message
      });
    }
  }

  async analyzeComplexity(req, res) {
    try {
      const { description } = req.body;

      if (!description) {
        return res.status(400).json({
          error: 'Missing description'
        });
      }

      // Quick complexity analysis
      const complexity = aiService.calculateComplexity(description);
      const estimatedHours = aiService.estimateTime(description, complexity);
      const knowledgeAreas = aiService.extractKnowledgeAreas(description);

      res.json({
        success: true,
        complexity,
        estimatedHours,
        knowledgeAreas
      });
    } catch (error) {
      console.error('Complexity analysis error:', error);
      res.status(500).json({
        error: 'Failed to analyze complexity',
        message: error.message
      });
    }
  }

  async getExtraMileIdeas(req, res) {
    try {
      const { homework, rubric } = req.body;

      if (!homework) {
        return res.status(400).json({
          error: 'Missing homework information'
        });
      }

      // Generate impressive "extra mile" ideas
      const ideas = aiService.generateExtraMileIdeas(
        rubric || { criteria: [] },
        homework.description || ''
      );

      res.json({
        success: true,
        extraMileIdeas: ideas
      });
    } catch (error) {
      console.error('Extra mile ideas error:', error);
      res.status(500).json({
        error: 'Failed to generate ideas',
        message: error.message
      });
    }
  }
}

module.exports = new AIController();