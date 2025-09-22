/**
 *
 * @param {Object}  task - task object
 * @param {Function} toggleComplete - toggle task completion
 * @param {Function} editTask - open edit mode
 * @param {Function} deleteTask - deletes task
 */
const TaskItem = ({ task, toggleComplete, editTask, deleteTask }) => {
  //check if the task is overdue
  const isOverdue = task.deadline && new Date(task.deadline) < new Date();
  return (
    <li
      className={`task-item
       ${task.completed ? "completed" : ""}
       ${isOverdue && !task.completed ? "overdue" : ""}`}
    >
      {/*left section */}
      <div className="task-left">
        <input
          type="checkbox"
          checked={task.completed}
          onChange={() => toggleComplete(task.id)}
        />
        <div className="task-info">
          <p className="task-title">{task.title}</p>
          <small className="task-meta">
            {task.category} | {task.deadline || "No deadline"}
          </small>
        </div>
      </div>
      {/*edit & del btn */}
      <div className="actions">
        <button className="edit-button" onClick={() => editTask(task)}>
          Edit
        </button>
        <button className="del-button" onClick={() => deleteTask(task.id)}>
          Delete
        </button>
      </div>
    </li>
  );
};

export default TaskItem;
