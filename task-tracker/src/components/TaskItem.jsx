const TaskItem = ({ task, toggleComplete, editTask, deleteTask }) => {
  const isOverdue = task.deadline && new Date(task.deadline) < new Date();
  return (
    <li
      className={`task-item
       ${task.completed ? "completed" : ""}
       ${isOverdue && !task.completed ? "overdue" : ""}`}
    >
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
