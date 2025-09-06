/**
 * Generates a unique ID with a prefix
 * @param prefix - The prefix for the ID (e.g., 'project', 'task')
 * @returns A unique string ID
 */
export const generateId = (prefix: string): string => {
  const timestamp = Date.now();
  const random = Math.random().toString(36).substr(2, 9);
  return `${prefix}_${timestamp}_${random}`;
};

/**
 * Generates a unique project ID
 */
export const generateProjectId = (): string => generateId('project');

/**
 * Generates a unique task ID
 */
export const generateTaskId = (): string => generateId('task');
