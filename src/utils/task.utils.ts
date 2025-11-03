/**
 * Utility functions for task management
 */

/**
 * Checks if a task is overdue based on its due date
 */
export const isOverdue = (dueDate: Date): boolean => {
  return new Date() > dueDate;
};

/**
 * Extracts initials from a person's name
 * Returns up to 2 uppercase initials
 */
export const getInitials = (name: string): string => {
  return name
    .split(' ')
    .map(part => part[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);
};

/**
 * Formats a date to a readable string (e.g., "Jan 15")
 */
export const formatDate = (date: Date): string => {
  const options: Intl.DateTimeFormatOptions = { 
    month: 'short', 
    day: 'numeric' 
  };
  return date.toLocaleDateString('en-US', options);
};

/**
 * Returns Tailwind classes for priority-based card styling
 */
export const getPriorityColor = (priority: string): string => {
  const colors = {
    low: 'border-l-4 border-blue-500 bg-blue-50',
    medium: 'border-l-4 border-yellow-500 bg-yellow-50',
    high: 'border-l-4 border-orange-500 bg-orange-50',
    urgent: 'border-l-4 border-red-500 bg-red-50',
  };
  return colors[priority as keyof typeof colors] || '';
};

/**
 * Returns Tailwind classes for priority badge styling
 */
export const getPriorityBadgeColor = (priority: string): string => {
  const colors = {
    low: 'bg-blue-100 text-blue-700',
    medium: 'bg-yellow-100 text-yellow-700',
    high: 'bg-orange-100 text-orange-700',
    urgent: 'bg-red-100 text-red-700',
  };
  return colors[priority as keyof typeof colors] || 'bg-gray-100 text-gray-700';
};