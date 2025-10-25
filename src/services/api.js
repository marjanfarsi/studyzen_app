const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5001/api';

class ApiService {
  async request(endpoint, options = {}) {
    const config = {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        ...options.headers
      }
    };

    try {
      const response = await fetch(`${API_URL}${endpoint}`, config);
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Request failed');
      }

      return data;
    } catch (error) {
      console.error('API request error:', error);
      throw error;
    }
  }

  // Task endpoints
  async getTasks() {
    return this.request('/tasks');
  }

  async getTask(id) {
    return this.request(`/tasks/${id}`);
  }

  async createTask(taskData) {
    return this.request('/tasks', {
      method: 'POST',
      body: JSON.stringify(taskData)
    });
  }

  async updateTask(id, taskData) {
    return this.request(`/tasks/${id}`, {
      method: 'PUT',
      body: JSON.stringify(taskData)
    });
  }

  async deleteTask(id) {
    return this.request(`/tasks/${id}`, {
      method: 'DELETE'
    });
  }

  async toggleTaskComplete(id) {
    return this.request(`/tasks/${id}/toggle`, {
      method: 'PATCH'
    });
  }

  // AI endpoints
  async analyzeHomework(taskId) {
    return this.request(`/ai/analyze/${taskId}`);
  }

  async checkRubric(taskId, userWork) {
    return this.request('/ai/rubric-check', {
      method: 'POST',
      body: JSON.stringify({ taskId, userWork })
    });
  }

  async getYouTubeVideos(query) {
    return this.request('/ai/youtube', {
      method: 'POST',
      body: JSON.stringify({ query })
    });
  }

  async getRecommendations(taskId) {
    return this.request(`/ai/recommendations/${taskId}`);
  }

  // Calendar endpoints
  async getCalendarTasks(startDate, endDate) {
    const params = new URLSearchParams();
    if (startDate) params.append('startDate', startDate);
    if (endDate) params.append('endDate', endDate);
    return this.request(`/calendar/tasks?${params.toString()}`);
  }

  async getMonthTasks(year, month) {
    return this.request(`/calendar/month/${year}/${month}`);
  }

  // Analytics endpoints
  async getStats() {
    return this.request('/analytics/stats');
  }

  async getProductivityTrends(days = 7) {
    return this.request(`/analytics/trends?days=${days}`);
  }

  async getCourseStats() {
    return this.request('/analytics/courses');
  }

  // Study Groups endpoints
  async getStudyGroups() {
    return this.request('/study-groups');
  }

  async getStudyGroup(id) {
    return this.request(`/study-groups/${id}`);
  }

  async createStudyGroup(groupData) {
    return this.request('/study-groups', {
      method: 'POST',
      body: JSON.stringify(groupData)
    });
  }

  async updateStudyGroup(id, groupData) {
    return this.request(`/study-groups/${id}`, {
      method: 'PUT',
      body: JSON.stringify(groupData)
    });
  }

  async deleteStudyGroup(id) {
    return this.request(`/study-groups/${id}`, {
      method: 'DELETE'
    });
  }

  async joinStudyGroup(id, memberData) {
    return this.request(`/study-groups/${id}/join`, {
      method: 'POST',
      body: JSON.stringify(memberData)
    });
  }
}

export default new ApiService();