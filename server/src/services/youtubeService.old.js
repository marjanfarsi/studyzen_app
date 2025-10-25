// YouTube Service - Find learning resources
const fetch = require('node-fetch');

class YouTubeService {
  constructor() {
    this.apiKey = process.env.YOUTUBE_API_KEY || 'demo_mode';
    this.baseUrl = 'https://www.googleapis.com/youtube/v3';
  }

  async searchVideos(query, maxResults = 5) {
    // If no API key, return curated demo results
    if (this.apiKey === 'demo_mode') {
      return this.getDemoResults(query);
    }

    try {
      const url = `${this.baseUrl}/search?part=snippet&maxResults=${maxResults}&q=${encodeURIComponent(query)}&type=video&videoDuration=medium&key=${this.apiKey}`;
      
      const response = await fetch(url);
      const data = await response.json();
      
      if (data.error) {
        console.error('YouTube API Error:', data.error);
        return this.getDemoResults(query);
      }
      
      return this.formatResults(data.items);
    } catch (error) {
      console.error('YouTube search error:', error);
      return this.getDemoResults(query);
    }
  }

  formatResults(items) {
    return items.map(item => ({
      id: item.id.videoId,
      title: item.snippet.title,
      description: item.snippet.description,
      thumbnail: item.snippet.thumbnails.medium.url,
      channel: item.snippet.channelTitle,
      publishedAt: item.snippet.publishedAt,
      url: `https://www.youtube.com/watch?v=${item.id.videoId}`
    }));
  }

  getDemoResults(query) {
    const lowerQuery = query.toLowerCase();
    
    // Curated educational videos for common topics
    const demoVideos = {
      'javascript': [
        {
          id: 'PkZNo7MFNFg',
          title: 'Learn JavaScript - Full Course for Beginners',
          description: 'This complete 134-part JavaScript tutorial for beginners will teach you everything you need to know to get started with the JavaScript programming language.',
          thumbnail: 'https://i.ytimg.com/vi/PkZNo7MFNFg/mqdefault.jpg',
          channel: 'freeCodeCamp.org',
          url: 'https://www.youtube.com/watch?v=PkZNo7MFNFg',
          duration: '3:26:42'
        },
        {
          id: 'W6NZfCO5SIk',
          title: 'JavaScript Tutorial for Beginners: Learn JavaScript in 1 Hour',
          description: 'Learn JavaScript basics in 1 hour! This JavaScript tutorial for beginners teaches you the fundamentals of JavaScript.',
          thumbnail: 'https://i.ytimg.com/vi/W6NZfCO5SIk/mqdefault.jpg',
          channel: 'Programming with Mosh',
          url: 'https://www.youtube.com/watch?v=W6NZfCO5SIk',
          duration: '48:12'
        }
      ],
      'react': [
        {
          id: 'bMknfKXIFA8',
          title: 'React Course - Beginner\'s Tutorial for React JavaScript Library',
          description: 'Learn React in this full course. React is a popular JavaScript library for building user interfaces.',
          thumbnail: 'https://i.ytimg.com/vi/bMknfKXIFA8/mqdefault.jpg',
          channel: 'freeCodeCamp.org',
          url: 'https://www.youtube.com/watch?v=bMknfKXIFA8',
          duration: '11:55:27'
        }
      ],
      'algorithm': [
        {
          id: '8hly31xKli0',
          title: 'Data Structures and Algorithms in JavaScript - Full Course',
          description: 'Learn data structures and algorithms in JavaScript. This course covers fundamental concepts with practical examples.',
          thumbnail: 'https://i.ytimg.com/vi/8hly31xKli0/mqdefault.jpg',
          channel: 'freeCodeCamp.org',
          url: 'https://www.youtube.com/watch?v=8hly31xKli0',
          duration: '12:34:00'
        }
      ],
      'default': [
        {
          id: 'demo1',
          title: `${query} - Complete Tutorial`,
          description: `Comprehensive tutorial covering ${query} fundamentals and advanced concepts.`,
          thumbnail: 'https://via.placeholder.com/320x180?text=Tutorial',
          channel: 'Educational Channel',
          url: 'https://www.youtube.com/results?search_query=' + encodeURIComponent(query),
          duration: '45:30'
        },
        {
          id: 'demo2',
          title: `Learn ${query} in 2024`,
          description: `Up-to-date guide for learning ${query} with practical examples.`,
          thumbnail: 'https://via.placeholder.com/320x180?text=Learn',
          channel: 'Tech Academy',
          url: 'https://www.youtube.com/results?search_query=' + encodeURIComponent(query),
          duration: '32:15'
        }
      ]
    };
    
    // Find matching videos
    for (const [key, videos] of Object.entries(demoVideos)) {
      if (lowerQuery.includes(key)) {
        return videos;
      }
    }
    
    return demoVideos.default;
  }

  async getVideosByTopics(topics) {
    const allVideos = {};
    
    for (const topic of topics) {
      const videos = await this.searchVideos(topic, 3);
      allVideos[topic] = videos;
    }
    
    return allVideos;
  }
}

module.exports = new YouTubeService();