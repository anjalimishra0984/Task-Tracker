import TaskItem from "./TaskItem";

const TaskList = ({ tasks, filter, toggleComplete, editTask, deleteTask }) => {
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
