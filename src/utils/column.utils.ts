/**
 * Utility functions for column and task reordering
 */

/**
 * Reorders tasks within the same column
 */
export const reorderTasks = (
  tasks: string[],
  startIndex: number,
  endIndex: number
): string[] => {
  const result = Array.from(tasks);
  const [removed] = result.splice(startIndex, 1);
  result.splice(endIndex, 0, removed);
  return result;
};

/**
 * Moves a task from one column to another
 */
export const moveTaskBetweenColumns = (
  sourceColumn: string[],
  destColumn: string[],
  sourceIndex: number,
  destIndex: number
): { source: string[]; destination: string[] } => {
  const sourceClone = Array.from(sourceColumn);
  const destClone = Array.from(destColumn);
  
  const [removed] = sourceClone.splice(sourceIndex, 1);
  destClone.splice(destIndex, 0, removed);
  
  return {
    source: sourceClone,
    destination: destClone,
  };
};

/**
 * Calculates if a column is near its WIP limit
 */
export const isNearWIPLimit = (
  currentCount: number,
  maxTasks?: number
): boolean => {
  if (!maxTasks) return false;
  return currentCount >= maxTasks * 0.8;
};

/**
 * Checks if a column has reached its WIP limit
 */
export const isAtWIPLimit = (
  currentCount: number,
  maxTasks?: number
): boolean => {
  if (!maxTasks) return false;
  return currentCount >= maxTasks;
};