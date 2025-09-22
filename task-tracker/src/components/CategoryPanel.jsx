import { useState } from "react";
import TaskItem from "./TaskItem";

const categories = ["Work", "Personal", "Study", "Other"];

/**
 *
 * @param {Array} tasks - Array of task
 * @param {Function} toggleComplete - mark a task
 * @param {Function} editTask - Edit task
 * @param {Function} deleteTask - delete task
 * @param {boolean} show - check panel is visible
 * @param {Function} onClose - close panel
 */

const CategoryPanel = ({
  tasks,
  toggleComplete,
  editTask,
  deleteTask,
  show,
  onClose,
}) => {
  //state selected category
  const [selectedCategory, setSelectedCategory] = useState("Work");
  //state for filter
  const [filter, setFilter] = useState("all");

  //filter tasks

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
            onClick={() => setSelectedCategory(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      {/*task filter btn*/}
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

      {/*task list based on selected category & filter*/}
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
