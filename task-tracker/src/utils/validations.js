/**
 *
 * @param {String} title - task title
 * @returns {boolean} true if title is valid, or false
 */

export const isValidTaskTitle = (title) => {
  //title must be a string
  if (typeof title !== "string") return false;
  const trimmed = title.trim();
  if (trimmed.length < 3) return false;

  const hasLetter = /[a-zA-Z]/.test(trimmed);

  return hasLetter;
};

/**
 *
 * @param {string} dateStr - date string
 * @returns {boolean} true if title is valid, or false
 */
export const isValidDeadline = (dateStr) => {
  if (!dateStr) return true;
  const inputDate = new Date(dateStr);
  if (isNaN(inputDate.getTime())) return false;

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  return inputDate >= today;
};
