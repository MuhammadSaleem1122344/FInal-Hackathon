const analyzeRequest = (title, description) => {
  const text = (title + ' ' + description).toLowerCase();
  
  // Simple Urgency Detection
  let urgency = 'low';
  if (text.includes('urgent') || text.includes('asap') || text.includes('emergency') || text.includes('immediately')) {
    urgency = 'urgent';
  } else if (text.includes('quick') || text.includes('today')) {
    urgency = 'high';
  }

  // Simple Category Detection
  let category = 'General';
  if (text.includes('code') || text.includes('programming') || text.includes('software')) {
    category = 'Technology';
  } else if (text.includes('food') || text.includes('grocery') || text.includes('meal')) {
    category = 'Food & Supplies';
  } else if (text.includes('fix') || text.includes('repair') || text.includes('plumbing')) {
    category = 'Home Maintenance';
  } else if (text.includes('teach') || text.includes('learn') || text.includes('tutor')) {
    category = 'Education';
  }

  // Simple Tag Suggestion
  const commonTags = ['help', 'community', 'support'];
  if (category !== 'General') commonTags.push(category.toLowerCase().split(' ')[0]);
  if (urgency === 'urgent') commonTags.push('immediate');

  return { urgency, category, tags: commonTags };
};

module.exports = { analyzeRequest };
