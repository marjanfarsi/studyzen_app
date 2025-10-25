// Notification Service - Smart timing for homework reminders
class NotificationService {
  constructor() {
    this.notifications = new Map();
  }

  generateSmartNotifications(homework) {
    const notifications = [];
    const now = new Date();
    const dueDate = new Date(homework.dueDate);
    const timeline = this.calculateTimeline(homework, dueDate);

    // Start notification
    if (new Date(timeline.startBy) > now) {
      notifications.push({
        id: `start-${homework.id}`,
        type: 'start',
        homeworkId: homework.id,
        title: `Time to start: ${homework.title}`,
        message: `Based on the complexity and your schedule, you should begin this ${homework.complexity} complexity assignment now to finish on time.`,
        scheduledFor: timeline.startBy,
        priority: homework.priority,
        actionable: true,
        actions: ['Start Now', 'Snooze 1 Day', 'View Details']
      });
    }

    // Halfway checkpoint
    const halfwayDate = new Date(
      new Date(timeline.startBy).getTime() + 
      (new Date(timeline.finishBy).getTime() - new Date(timeline.startBy).getTime()) / 2
    );
    if (halfwayDate > now) {
      notifications.push({
        id: `checkpoint-${homework.id}`,
        type: 'checkpoint',
        homeworkId: homework.id,
        title: `Halfway checkpoint: ${homework.title}`,
        message: `You should be about 50% done by now. Take a moment to review your progress and adjust your timeline if needed.`,
        scheduledFor: halfwayDate.toISOString(),
        priority: 'medium',
        actionable: true,
        actions: ['Mark Progress', 'Need Help', 'On Track']
      });
    }

    // Finish notification
    if (new Date(timeline.finishBy) > now) {
      notifications.push({
        id: `finish-${homework.id}`,
        type: 'finish',
        homeworkId: homework.id,
        title: `Time to wrap up: ${homework.title}`,
        message: `Aim to finish your first complete draft by today. This gives you time for review and improvements.`,
        scheduledFor: timeline.finishBy,
        priority: homework.priority,
        actionable: true,
        actions: ['Mark Complete', 'Need Extension', 'Almost Done']
      });
    }

    // Review notification
    if (new Date(timeline.reviewBy) > now) {
      notifications.push({
        id: `review-${homework.id}`,
        type: 'review',
        homeworkId: homework.id,
        title: `Final review: ${homework.title}`,
        message: `Review your work against the rubric, check for errors, and make final improvements before submission.`,
        scheduledFor: timeline.reviewBy,
        priority: 'high',
        actionable: true,
        actions: ['Run Rubric Check', 'Submit Now', 'Final Edits']
      });
    }

    // Due soon warning
    const oneDayBefore = new Date(dueDate);
    oneDayBefore.setDate(oneDayBefore.getDate() - 1);
    if (oneDayBefore > now) {
      notifications.push({
        id: `due-soon-${homework.id}`,
        type: 'warning',
        homeworkId: homework.id,
        title: `Due tomorrow: ${homework.title}`,
        message: `This assignment is due tomorrow. Make sure you've completed all requirements and submitted on time.`,
        scheduledFor: oneDayBefore.toISOString(),
        priority: 'high',
        actionable: true,
        actions: ['Submit Now', 'Check Requirements', 'Request Extension']
      });
    }

    return notifications.filter(n => new Date(n.scheduledFor) > now);
  }

  calculateTimeline(homework, dueDate) {
    const complexity = homework.complexity || 'medium';
    const estimatedHours = homework.estimatedHours || this.estimateHours(complexity);
    const now = new Date();

    // Calculate buffer based on complexity
    const bufferMultiplier = {
      'high': 1.5,
      'medium': 1.3,
      'low': 1.2
    }[complexity] || 1.3;

    const totalHours = estimatedHours * bufferMultiplier;
    const productiveHoursPerDay = 3; // Realistic productive hours
    const daysNeeded = Math.ceil(totalHours / productiveHoursPerDay);

    // Start date (with 1 day buffer)
    const startDate = new Date(dueDate);
    startDate.setDate(startDate.getDate() - daysNeeded - 1);
    const finalStartDate = startDate > now ? startDate : now;

    // Finish date (1 day before due for review)
    const finishDate = new Date(dueDate);
    finishDate.setDate(finishDate.getDate() - 1);

    // Review date (12 hours before due)
    const reviewDate = new Date(dueDate);
    reviewDate.setHours(reviewDate.getHours() - 12);

    return {
      startBy: finalStartDate.toISOString(),
      finishBy: finishDate.toISOString(),
      reviewBy: reviewDate.toISOString()
    };
  }

  estimateHours(complexity) {
    const baseHours = {
      'high': 15,
      'medium': 8,
      'low': 4
    };
    return baseHours[complexity] || 8;
  }

  getUpcomingNotifications(homeworkList, daysAhead = 7) {
    const upcoming = [];
    const cutoffDate = new Date();
    cutoffDate.setDate(cutoffDate.getDate() + daysAhead);

    homeworkList.forEach(homework => {
      const notifications = this.generateSmartNotifications(homework);
      notifications.forEach(notification => {
        if (new Date(notification.scheduledFor) <= cutoffDate) {
          upcoming.push(notification);
        }
      });
    });

    // Sort by scheduled time
    return upcoming.sort((a, b) => 
      new Date(a.scheduledFor) - new Date(b.scheduledFor)
    );
  }

  getDailyDigest(homeworkList) {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    const todayNotifications = [];
    
    homeworkList.forEach(homework => {
      const notifications = this.generateSmartNotifications(homework);
      notifications.forEach(notification => {
        const scheduledDate = new Date(notification.scheduledFor);
        if (scheduledDate >= today && scheduledDate < tomorrow) {
          todayNotifications.push(notification);
        }
      });
    });

    return {
      date: today.toISOString(),
      count: todayNotifications.length,
      notifications: todayNotifications,
      summary: this.generateDigestSummary(todayNotifications)
    };
  }

  generateDigestSummary(notifications) {
    const byType = notifications.reduce((acc, n) => {
      acc[n.type] = (acc[n.type] || 0) + 1;
      return acc;
    }, {});

    const messages = [];
    if (byType.start) messages.push(`${byType.start} assignment(s) to start`);
    if (byType.finish) messages.push(`${byType.finish} to finish`);
    if (byType.review) messages.push(`${byType.review} to review`);
    if (byType.warning) messages.push(`${byType.warning} due soon`);

    return messages.length > 0 
      ? `Today: ${messages.join(', ')}`
      : 'No tasks scheduled for today';
  }

  getPriorityInsights(homeworkList) {
    const insights = {
      overdue: [],
      urgent: [],
      upcoming: [],
      needsAttention: []
    };

    const now = new Date();

    homeworkList.forEach(homework => {
      const dueDate = new Date(homework.dueDate);
      const timeline = this.calculateTimeline(homework, dueDate);
      const startBy = new Date(timeline.startBy);
      const daysUntilDue = Math.ceil((dueDate - now) / (1000 * 60 * 60 * 24));

      // Overdue
      if (dueDate < now && homework.status !== 'completed') {
        insights.overdue.push({
          homework,
          daysOverdue: Math.abs(daysUntilDue),
          severity: 'critical'
        });
      }
      // Urgent (due within 2 days and not started)
      else if (daysUntilDue <= 2 && homework.status === 'todo') {
        insights.urgent.push({
          homework,
          daysUntilDue,
          severity: 'high'
        });
      }
      // Should have started
      else if (startBy < now && homework.status === 'todo') {
        insights.needsAttention.push({
          homework,
          reason: 'Should have started',
          recommendedAction: 'Start immediately'
        });
      }
      // Upcoming (due within a week)
      else if (daysUntilDue <= 7) {
        insights.upcoming.push({
          homework,
          daysUntilDue,
          timeline
        });
      }
    });

    return insights;
  }
}

module.exports = new NotificationService();