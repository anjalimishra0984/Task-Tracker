import { useState } from "react";
import TaskItem from "./TaskItem";

const categories = ["Work", "Personal", "Study", "Other"];

const CategoryPanel = ({
  tasks,
  toggleComplete,
  editTask,
  deleteTask,
  show,
  onClose,
}) => {
  const [selectedCategory, setSelectedCategory] = useState("Work");
  const [filter, setFilter] = useState("all");

  const categoryTasks = tasks.filter(
    (t) =>
      t.category === selectedCategory &&
      (filter === "all"
        ? true
        : filter === "completed"
        ? t.completed
        : !t.completed)
  );

  return (
    <div className={`category-panel ${show ? "open" : ""}`}>
      <div className="panel-header">
        <h2>{selectedCategory} Tasks</h2>
        <button className="close-button" onClick={onClose}>
          x
        </button>
      </div>

      <div className="category-buttons">
        {categories.map((cat) => (
          <button
            key={cat}
            className={selectedCategory === cat ? "active" : ""}
            onClick={() => selectedCategory(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="filters small-filters">
        {["all", "completed", "pending"].map((f) => (
          <button
            key={f}
            className={filter === f ? "active" : ""}
            onClick={() => setFilter(f)}
          >
            {f.charAt(0).toUpperCase() + f.slice(1)}
          </button>
        ))}
      </div>

      <ul className="task-list side-list">
        {categoryTasks.length > 0 ? (
          categoryTasks.map((task) => (
            <TaskItem
              key={task.id}
              task={task}
              toggleComplete={toggleComplete}
              editTask={editTask}
              deleteTask={deleteTask}
            />
          ))
        ) : (
          <p className="no-task-msg">No {selectedCategory} tasks</p>
        )}
      </ul>
    </div>
  );
};

export default CategoryPanel;
