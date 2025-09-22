import TaskItem from "./TaskItem";

/**
 *
 * @param {Array} tasks - Array of task
 * @param {string} filter - filter applied
 * @param {Function} toggleComplete - marks task as complete r incomplete
 * @param {Function} editTask - edits a task
 * @param {Function} deleteTask - deletes a task
 */
const TaskList = ({ tasks, filter, toggleComplete, editTask, deleteTask }) => {
  //msg shows when there is no task
  if (!tasks || tasks.length === 0) {
    return (
      <p className="no-task-msg">
        {filter === "all"
          ? "No tasks available!"
          : filter === "completed"
          ? "No completed tasks yet!"
          : "No pending tasks!"}
      </p>
    );
  }

  return (
    <ul className="task-list">
      {tasks.map((task) => (
        <TaskItem
          key={task.id}
          task={task}
          toggleComplete={toggleComplete}
          editTask={editTask}
          deleteTask={deleteTask}
        />
      ))}
    </ul>
  );
};

export default TaskList;
