export const isValidTaskTitle = (title) => {
  if (typeof title !== "string") return false;
  const trimmed = title.trim();
  if (trimmed.length < 3) return false;

  const hasLetter = /[a-zA-Z]/.test(trimmed);

  return hasLetter;
};

export const isValidDeadline = (dateStr) => {
  if (!dateStr) return true;
  const d = new Date(dateStr);
  return !isNaN(d.getTime());
};
