const aiService = require('../services/aiService');
const youtubeService = require('../services/youtubeService');

// Analyze homework with AI
exports.analyzeHomework = async (req, res) => {
  try {
    const { title, description, dueDate } = req.body;
    
    if (!description || !dueDate) {
      return res.status(400).json({ error: 'Description and due date are required' });
    }
    
    const analysis = aiService.analyzeHomework(title, description, dueDate);
    
    // Get learning resources
    const videos = await youtubeService.getVideosByTopics(analysis.knowledgeAreas);
    
    res.json({
      success: true,
      analysis: {
        ...analysis,
        learningResources: videos
      }
    });
  } catch (error) {
    console.error('Analysis error:', error);
    res.status(500).json({ error: 'Failed to analyze homework' });
  }
};

// Check homework against rubric
exports.checkRubric = async (req, res) => {
  try {
    const { homeworkContent, rubric } = req.body;
    
    if (!homeworkContent || !rubric) {
      return res.status(400).json({ error: 'Homework content and rubric are required' });
    }
    
    const rubricAnalysis = aiService.analyzeAgainstRubric(homeworkContent, rubric);
    
    res.json({
      success: true,
      rubricAnalysis
    });
  } catch (error) {
    console.error('Rubric check error:', error);
    res.status(500).json({ error: 'Failed to check rubric' });
  }
};

// Get learning resources for topics
exports.getLearningResources = async (req, res) => {
  try {
    const { topics } = req.query;
    
    if (!topics) {
      return res.status(400).json({ error: 'Topics are required' });
    }
    
    const topicArray = topics.split(',').map(t => t.trim());
    const videos = await youtubeService.getVideosByTopics(topicArray);
    
    res.json({
      success: true,
      resources: videos
    });
  } catch (error) {
    console.error('Resources error:', error);
    res.status(500).json({ error: 'Failed to get learning resources' });
  }
};

// Get AI suggestions for improvement
exports.getSuggestions = async (req, res) => {
  try {
    const { description, complexity } = req.body;
    
    const suggestions = aiService.generateSuggestions(description, complexity || 'medium');
    
    res.json({
      success: true,
      suggestions
    });
  } catch (error) {
    console.error('Suggestions error:', error);
    res.status(500).json({ error: 'Failed to get suggestions' });
  }
};