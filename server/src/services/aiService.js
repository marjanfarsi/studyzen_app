// AI Service - Intelligent pattern matching for homework analysis
// Simulates AI behavior with smart algorithms

class AIService {
  // Analyze homework complexity and extract requirements
  analyzeHomework(title, description, dueDate) {
    const complexity = this.calculateComplexity(description);
    const requirements = this.extractRequirements(description);
    const estimatedHours = this.estimateTime(description, complexity);
    const knowledgeAreas = this.extractKnowledgeAreas(description);
    const startDate = this.calculateStartDate(dueDate, estimatedHours, complexity);
    
    return {
      complexity,
      requirements,
      estimatedHours,
      knowledgeAreas,
      timeline: {
        startBy: startDate.start,
        finishBy: startDate.finish,
        reviewBy: startDate.review
      },
      suggestions: this.generateSuggestions(description, complexity)
    };
  }

  calculateComplexity(description) {
    const text = description.toLowerCase();
    let score = 0;
    
    // Keywords indicating complexity
    const complexityIndicators = {
      high: ['research', 'analyze', 'implement', 'design', 'develop', 'algorithm', 'database', 'architecture', 'system'],
      medium: ['write', 'create', 'build', 'explain', 'compare', 'calculate', 'solve'],
      low: ['read', 'summarize', 'list', 'define', 'identify']
    };
    
    complexityIndicators.high.forEach(word => {
      if (text.includes(word)) score += 3;
    });
    complexityIndicators.medium.forEach(word => {
      if (text.includes(word)) score += 2;
    });
    complexityIndicators.low.forEach(word => {
      if (text.includes(word)) score += 1;
    });
    
    // Length factor
    if (description.length > 500) score += 2;
    if (description.length > 1000) score += 3;
    
    if (score >= 8) return 'high';
    if (score >= 4) return 'medium';
    return 'low';
  }

  extractRequirements(description) {
    const requirements = [];
    const text = description.toLowerCase();
    
    // Common requirement patterns
    const patterns = [
      { regex: /must\s+([^.!?]+)/gi, label: 'mandatory' },
      { regex: /should\s+([^.!?]+)/gi, label: 'recommended' },
      { regex: /include\s+([^.!?]+)/gi, label: 'content' },
      { regex: /submit\s+([^.!?]+)/gi, label: 'deliverable' },
      { regex: /minimum\s+(\d+\s+\w+)/gi, label: 'constraint' }
    ];
    
    patterns.forEach(pattern => {
      const matches = description.matchAll(pattern.regex);
      for (const match of matches) {
        requirements.push({
          type: pattern.label,
          text: match[1].trim(),
          met: false
        });
      }
    });
    
    // Add implicit requirements
    if (text.includes('code') || text.includes('program')) {
      requirements.push({ type: 'technical', text: 'Working code implementation', met: false });
    }
    if (text.includes('report') || text.includes('paper')) {
      requirements.push({ type: 'documentation', text: 'Written documentation', met: false });
    }
    
    return requirements;
  }

  estimateTime(description, complexity) {
    let baseHours = 2;
    
    if (complexity === 'high') baseHours = 8;
    else if (complexity === 'medium') baseHours = 4;
    
    // Adjust based on content
    const text = description.toLowerCase();
    if (text.includes('research')) baseHours += 2;
    if (text.includes('presentation')) baseHours += 1;
    if (text.includes('code') || text.includes('program')) baseHours += 3;
    if (text.includes('test')) baseHours += 1;
    
    return Math.min(baseHours, 20); // Cap at 20 hours
  }

  extractKnowledgeAreas(description) {
    const areas = [];
    const text = description.toLowerCase();
    
    const knowledgeMap = {
      'Programming': ['code', 'program', 'javascript', 'python', 'java', 'algorithm', 'function'],
      'Data Structures': ['array', 'list', 'tree', 'graph', 'hash', 'stack', 'queue'],
      'Web Development': ['html', 'css', 'react', 'api', 'frontend', 'backend', 'database'],
      'Mathematics': ['calculate', 'equation', 'formula', 'proof', 'statistics', 'probability'],
      'Research': ['research', 'analyze', 'literature review', 'sources', 'citations'],
      'Writing': ['essay', 'report', 'paper', 'documentation', 'write'],
      'Design': ['design', 'ui', 'ux', 'interface', 'mockup', 'wireframe']
    };
    
    Object.entries(knowledgeMap).forEach(([area, keywords]) => {
      if (keywords.some(keyword => text.includes(keyword))) {
        areas.push(area);
      }
    });
    
    return areas.length > 0 ? areas : ['General Study'];
  }

  calculateStartDate(dueDate, estimatedHours, complexity) {
    const due = new Date(dueDate);
    const now = new Date();
    
    // Calculate buffer based on complexity
    const bufferMultiplier = complexity === 'high' ? 1.5 : complexity === 'medium' ? 1.3 : 1.2;
    const totalHours = estimatedHours * bufferMultiplier;
    
    // Assume 3 productive hours per day
    const daysNeeded = Math.ceil(totalHours / 3);
    
    const startDate = new Date(due);
    startDate.setDate(startDate.getDate() - daysNeeded - 1);
    
    const finishDate = new Date(due);
    finishDate.setDate(finishDate.getDate() - 1);
    
    const reviewDate = new Date(due);
    reviewDate.setHours(reviewDate.getHours() - 12);
    
    return {
      start: startDate > now ? startDate.toISOString() : now.toISOString(),
      finish: finishDate.toISOString(),
      review: reviewDate.toISOString()
    };
  }

  generateSuggestions(description, complexity) {
    const suggestions = [];
    const text = description.toLowerCase();
    
    // Time management suggestions
    if (complexity === 'high') {
      suggestions.push('Break this into smaller subtasks for better management');
      suggestions.push('Schedule dedicated focus time blocks');
    }
    
    // Content-specific suggestions
    if (text.includes('code') || text.includes('program')) {
      suggestions.push('Start with pseudocode before implementation');
      suggestions.push('Test your code with edge cases');
      suggestions.push('Comment your code for clarity');
    }
    
    if (text.includes('research')) {
      suggestions.push('Use academic databases for credible sources');
      suggestions.push('Take organized notes while researching');
    }
    
    if (text.includes('presentation')) {
      suggestions.push('Practice your presentation multiple times');
      suggestions.push('Prepare for potential questions');
    }
    
    // General suggestions
    suggestions.push('Start early to avoid last-minute stress');
    suggestions.push('Review the grading rubric carefully');
    
    return suggestions;
  }

  // Analyze against grading rubric
  analyzeAgainstRubric(homeworkContent, rubric) {
    const analysis = {
      score: 0,
      maxScore: 0,
      criteria: [],
      suggestions: [],
      extraMileIdeas: []
    };
    
    rubric.criteria.forEach(criterion => {
      const met = this.checkCriterion(homeworkContent, criterion);
      analysis.criteria.push({
        name: criterion.name,
        points: criterion.points,
        earned: met ? criterion.points : 0,
        met: met,
        feedback: this.generateFeedback(criterion, met)
      });
      
      analysis.score += met ? criterion.points : 0;
      analysis.maxScore += criterion.points;
    });
    
    // Generate improvement suggestions
    analysis.criteria.forEach(c => {
      if (!c.met) {
        analysis.suggestions.push(`Improve: ${c.name} - ${c.feedback}`);
      }
    });
    
    // Generate "extra mile" ideas
    analysis.extraMileIdeas = this.generateExtraMileIdeas(rubric, homeworkContent);
    
    return analysis;
  }

  checkCriterion(content, criterion) {
    const text = content.toLowerCase();
    const criterionText = criterion.description.toLowerCase();
    
    // Extract keywords from criterion
    const keywords = criterionText.split(' ').filter(w => w.length > 4);
    const matchCount = keywords.filter(k => text.includes(k)).length;
    
    // If more than 30% of keywords match, consider criterion met
    return matchCount / keywords.length > 0.3;
  }

  generateFeedback(criterion, met) {
    if (met) {
      return `Good work on ${criterion.name}. Consider adding more depth.`;
    }
    return `This section needs more attention. Review the requirement: ${criterion.description}`;
  }

  generateExtraMileIdeas(rubric, content) {
    const ideas = [
      'Add visual diagrams or charts to illustrate key concepts',
      'Include real-world examples or case studies',
      'Provide additional analysis beyond the minimum requirements',
      'Create a summary or executive overview',
      'Add references to recent research or developments'
    ];
    
    const text = content.toLowerCase();
    
    if (text.includes('code')) {
      ideas.push('Add comprehensive error handling');
      ideas.push('Include unit tests for your code');
      ideas.push('Document your API or functions');
      ideas.push('Optimize for performance');
    }
    
    if (text.includes('research')) {
      ideas.push('Compare multiple perspectives on the topic');
      ideas.push('Include primary sources');
    }
    
    return ideas.slice(0, 5); // Return top 5 ideas
  }

  // Get learning resources for a topic
  async findLearningResources(topic, knowledgeAreas) {
    // This will be enhanced with YouTube API
    const resources = {
      videos: [],
      articles: [],
      tips: []
    };
    
    // Add study tips based on knowledge areas
    knowledgeAreas.forEach(area => {
      resources.tips.push(...this.getStudyTips(area));
    });
    
    return resources;
  }

  getStudyTips(area) {
    const tipsMap = {
      'Programming': [
        'Write code by hand first to understand the logic',
        'Debug systematically - isolate the problem',
        'Use online IDEs like Repl.it for quick testing'
      ],
      'Mathematics': [
        'Work through examples step by step',
        'Check your work by substituting answers back',
        'Visualize problems with diagrams'
      ],
      'Writing': [
        'Create an outline before writing',
        'Read your work aloud to catch errors',
        'Use the Pomodoro technique for focused writing sessions'
      ],
      'Research': [
        'Start with broad sources, then narrow down',
        'Use citation management tools',
        'Take detailed notes with source information'
      ]
    };
    
    return tipsMap[area] || ['Break the work into smaller chunks', 'Start early and review regularly'];
  }
}

module.exports = new AIService();